// Is this computer being used as a tablet or as a laptop? The best source there is answers:
//   KDE Plasma  - KWin decides this itself (tablet mode switch, or the keyboard and touchpad coming off) and says when it changes.
//   Windows     - "slate mode", which convertibles and detachables set.
//   other Linux - by what is plugged in: a touch screen with no mouse or touchpad is a tablet.
const fs = require('fs');
const { execFile, spawn } = require('child_process');

const KWIN = ['--session', '--dest', 'org.kde.KWin', '--object-path', '/org/kde/KWin'];
const IFACE = 'org.kde.KWin.TabletModeManager';

// What the list in /proc/bus/input/devices says is attached: is there a touch screen, and is there a mouse or touchpad.
function readDevices(text) {
  let touchScreen = false, pointer = false;
  for (const block of String(text).split('\n\n')) {
    const field = (re) => (re.exec(block) || [])[1] || '';
    const bits = (name) => { const hex = field(new RegExp('^B: ' + name + '=(.+)$', 'm')).trim().split(/\s+/).map((w) => w.padStart(16, '0')).join(''); return hex ? BigInt('0x' + hex) : 0n; };
    const has = (v, n) => ((v >> BigInt(n)) & 1n) === 1n;
    const prop = bits('PROP'), rel = bits('REL'), abs = bits('ABS');
    const direct = has(prop, 1); // you touch the picture itself
    if (direct && has(abs, 53) && !/stylus|pen\b/i.test(field(/^N: Name="(.*)"$/m))) touchScreen = true;
    // made-up devices (on-screen keyboards, automation tools) do not count; Bluetooth ones sit under /devices/virtual/misc and do
    if (!direct && !/^S: Sysfs=\/devices\/virtual\/input\//m.test(block) && (has(prop, 0) || (has(rel, 0) && has(rel, 1)))) pointer = true;
  }
  return { touchScreen, pointer };
}

module.exports = function watchTabletMode(onChange) {
  let state = { mode: 'unknown', source: '' }, stopped = false, child = null, watcher = null, timer = 0, debounce = 0;
  const set = (mode, source, extra) => {
    if (stopped || (mode === state.mode && source === state.source)) return;
    state = { mode, source, ...extra };
    onChange(state);
  };
  const run = (cmd, args) => new Promise((resolve) => execFile(cmd, args, { timeout: 4000, windowsHide: true }, (e, out) => resolve(e ? '' : String(out))));

  async function kde() {
    const get = async (prop) => /<(true|false)>/.exec(await run('gdbus', ['call', ...KWIN, '--method', 'org.freedesktop.DBus.Properties.Get', IFACE, prop]))?.[1];
    // (its "available" property is not asked: it is false where nothing can switch it, even with tablet mode forced on in KDE's settings)
    const now = await get('tabletMode'); if (now === undefined || stopped) return false;
    set(now === 'true' ? 'tablet' : 'laptop', 'kde');
    child = spawn('gdbus', ['monitor', ...KWIN], { stdio: ['ignore', 'pipe', 'ignore'] });
    child.on('error', () => {});
    let rest = '';
    child.stdout.on('data', (d) => {
      const lines = (rest + d).split('\n'); rest = lines.pop();
      for (const line of lines) {
        const m = /TabletModeManager\.tabletModeChanged \((true|false)/.exec(line) || /'tabletMode': <(true|false)>/.exec(line);
        if (m) set(m[1] === 'true' ? 'tablet' : 'laptop', 'kde');
      }
    });
    return true;
  }

  async function windows() {
    const out = await run('reg', ['query', 'HKLM\\SYSTEM\\CurrentControlSet\\Control\\PriorityControl', '/v', 'ConvertibleSlateMode']);
    const v = /ConvertibleSlateMode\s+REG_DWORD\s+0x(\d+)/.exec(out)?.[1];
    // some machines that never were tablets report slate mode too, so the page also asks for a touch screen
    if (v !== undefined) set(v === '0' ? 'tablet' : 'laptop', 'windows', { needsTouch: true });
    return v !== undefined;
  }

  function devices() {
    let text; try { text = fs.readFileSync('/proc/bus/input/devices', 'utf8'); } catch { return false; }
    const d = readDevices(text);
    set(d.touchScreen && !d.pointer ? 'tablet' : 'laptop', 'devices');
    return true;
  }

  (async () => {
    if (process.platform === 'win32') {
      if (await windows()) { timer = setInterval(windows, 5000); timer.unref?.(); }
      return;
    }
    if (process.platform !== 'linux' || (await kde()) || stopped) return;
    if (!devices()) return;
    // plugging a keyboard base in or out changes what is listed here
    try { watcher = fs.watch('/dev/input', () => { clearTimeout(debounce); debounce = setTimeout(devices, 600); }); } catch {}
  })();

  return {
    state: () => state,
    stop() { stopped = true; clearInterval(timer); clearTimeout(debounce); try { child?.kill(); } catch {} try { watcher?.close(); } catch {} },
  };
};
module.exports.readDevices = readDevices;
