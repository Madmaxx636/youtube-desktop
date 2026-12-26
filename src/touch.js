// Touch gestures: on the picture, on the small corner player, and pulling a page down to refresh it.
// (What holding, the screen edges and Shorts do is with the rest of the touch code in app.js.)
(() => {
  const on = (key) => settings[key] !== false;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const spread = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);

  // What a gesture says while it happens: "2× speed", "1:23 +15 s", "Volume 60%".
  const hud = document.createElement('div'); hud.id = 'p-hud'; hud.hidden = true; pbox.appendChild(hud);
  let hudT = 0;
  const say = (big, small, ms) => { clearTimeout(hudT); hud.innerHTML = `<b>${esc(big)}</b>${small ? `<span>${esc(small)}</span>` : ''}`; hud.hidden = false; if (ms) hudT = setTimeout(() => (hud.hidden = true), ms); };
  const hush = (ms) => { clearTimeout(hudT); hudT = setTimeout(() => (hud.hidden = true), ms); };

  // the controls thin out when the player is too narrow for all of them
  new ResizeObserver(([entry]) => { const w = entry.contentRect.width; pbox.classList.toggle('p-narrow', w > 0 && w < 720); pbox.classList.toggle('p-tiny', w > 0 && w < 460); }).observe(pbox);

  // ---------- the picture ----------
  // Tap: controls. Double-tap a side: 10 seconds, and each further tap adds 10 more. Hold: double speed. Slide sideways: move
  // through the video. In full screen, slide up or down on the right for volume, on the left for brightness, in the middle to
  // leave; spread two fingers to fill the screen.
  const fingers = new Map();
  let g = null, streak = null, tapTimer = 0, lastTap = { t: 0, x: 0 }, light = 1;
  const resetPicture = () => { video.style.objectFit = ''; video.style.filter = ''; light = 1; };
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) resetPicture(); });
  video.addEventListener('emptied', resetPicture);

  const skip = (side, total) => { video.currentTime = clamp(video.currentTime + side * 10, 0, vdur() || 1e9); flashSkip(side < 0 ? 'l' : 'r', total); };
  function tap(e, from) {
    if (inShorts()) return void (video.paused ? video.play().catch(() => {}) : video.pause());
    const at = (e.clientX - from.r.left) / from.r.width, side = at < 0.4 ? -1 : at > 0.6 ? 1 : 0, now = Date.now();
    if (streak && side === streak.side && now - streak.t < 700) { streak.t = now; streak.total += 10; return skip(side, streak.total); }
    streak = null; clearTimeout(tapTimer);
    if (now - lastTap.t < 320 && Math.abs(e.clientX - lastTap.x) < 80) {
      lastTap = { t: 0, x: 0 };
      if (!side) return toggleFs();
      streak = { side, t: now, total: 10 }; return skip(side, 10);
    }
    lastTap = { t: now, x: e.clientX };
    const show = pbox.classList.contains('ctl-hide'); // decided by what was on screen when it was tapped
    tapTimer = setTimeout(() => { if (show) showBar(); else if (!video.paused) pbox.classList.add('ctl-hide'); }, 320);
  }
  function release() { // whatever a held finger was doing stops
    if (!g) return;
    clearTimeout(g.timer);
    if (g.kind === 'hold') { video.playbackRate = g.rate; hud.hidden = true; }
  }
  video.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'touch' || awayNow()) return;
    fingers.set(e.pointerId, e);
    if (fingers.size === 2) { release(); g = { kind: 'pinch', from: spread(...fingers.values()) }; return; }
    if (fingers.size > 2) return;
    const mine = g = { id: e.pointerId, x: e.clientX, y: e.clientY, r: video.getBoundingClientRect(), kind: '', time: video.currentTime, vol: video.muted ? 0 : video.volume, light };
    if (on('holdSpeed') && !video.paused) mine.timer = setTimeout(() => {
      if (g !== mine || mine.kind) return;
      mine.kind = 'hold'; mine.rate = video.playbackRate; video.playbackRate = Math.max(2, mine.rate); say(`${video.playbackRate}× speed`);
    }, 450);
  });
  video.addEventListener('pointermove', (e) => {
    if (!g || e.pointerType !== 'touch') return;
    if (fingers.has(e.pointerId)) fingers.set(e.pointerId, e);
    if (g.kind === 'pinch') {
      if (fingers.size !== 2 || !document.fullscreenElement || !on('videoSwipes')) return;
      const by = spread(...fingers.values()) / g.from;
      if (by > 1.15) { video.style.objectFit = 'cover'; say('Filling the screen', '', 900); } else if (by < 0.87) { video.style.objectFit = ''; say('Whole picture', '', 900); }
      return;
    }
    if (e.pointerId !== g.id) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.kind) {
      if (Math.hypot(dx, dy) < 18) return;
      clearTimeout(g.timer);
      const at = (g.x - g.r.left) / g.r.width;
      g.kind = !on('videoSwipes') || inShorts() ? 'moved'
        : Math.abs(dx) > Math.abs(dy) * 1.4 && vdur() ? 'scrub'
          : document.fullscreenElement && Math.abs(dy) > Math.abs(dx) * 1.4 ? (at > 0.67 ? 'volume' : at < 0.33 ? 'light' : 'leave') : 'moved';
    }
    if (g.kind === 'scrub') { // the whole width is two minutes (less for a shorter video)
      g.to = clamp(g.time + (dx / g.r.width) * Math.min(vdur(), 120), 0, Math.max(0, vdur() - 0.5));
      const d = Math.round(g.to - g.time); say(fmtDur(g.to), `${d < 0 ? '−' : '+'}${Math.abs(d)} s`);
    } else if (g.kind === 'volume') {
      const v = clamp(g.vol - dy / (g.r.height * 0.8), 0, 1); video.muted = v === 0; video.volume = v; say(`${Math.round(v * 100)}%`, 'Volume');
    } else if (g.kind === 'light') {
      light = clamp(g.light - dy / (g.r.height * 0.8), 0.2, 1); video.style.filter = light < 1 ? `brightness(${light})` : ''; say(`${Math.round(light * 100)}%`, 'Brightness');
    }
  });
  const lift = (e) => {
    if (e.pointerType !== 'touch') return;
    fingers.delete(e.pointerId);
    if (!g) return;
    if (g.kind === 'pinch') { if (!fingers.size) g = null; return; }
    if (e.pointerId !== g.id) return;
    release();
    const was = g, done = e.type === 'pointerup'; g = null;
    if (was.kind === 'scrub') { if (done) video.currentTime = was.to; hush(400); return; }
    if (was.kind === 'volume' || was.kind === 'light') return hush(400);
    if (was.kind === 'leave') { if (done && e.clientY - was.y > 90 && document.fullscreenElement) document.exitFullscreen(); return; }
    if (!was.kind && done) tap(e, was);
  };
  video.addEventListener('pointerup', lift); video.addEventListener('pointercancel', lift);
  // holding the picture speeds it up, so the menu a long press would open stays shut (it is under the ⋮ button)
  video.addEventListener('contextmenu', (e) => { if (fingerOn() && on('holdSpeed')) { e.preventDefault(); e.stopPropagation(); } });

  // ---------- the small corner player: drag it to another corner, or flick it off the side to close it ----------
  let drag = null, justDragged = false;
  pbox.addEventListener('pointerdown', (e) => { if (awayNow() && e.button === 0 && !e.target.closest('button, #mini-ask')) drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false }; });
  pbox.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved) { if (Math.hypot(dx, dy) < 12) return; drag.moved = true; try { pbox.setPointerCapture(e.pointerId); } catch {} }
    pbox.style.transform = `translate(${dx}px, ${dy}px)`;
  });
  const drop = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const was = drag; drag = null;
    if (!was.moved) return;
    const r = pbox.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    pbox.style.transform = '';
    justDragged = true; setTimeout(() => (justDragged = false), 60);
    if (e.type !== 'pointerup' || !awayNow()) return;
    if (x < r.width * 0.15 || x > innerWidth - r.width * 0.15) return closePlayer(); // most of the way off the window
    save({ floatCorner: (y < innerHeight / 2 ? 't' : 'b') + (x < innerWidth / 2 ? 'l' : 'r') });
  };
  pbox.addEventListener('pointerup', drop); pbox.addEventListener('pointercancel', drop);
  pbox.addEventListener('click', (e) => { if (justDragged) { e.preventDefault(); e.stopImmediatePropagation(); } }, true); // the end of a drag is not a click

  // ---------- pull a page down to refresh it ----------
  const main = $('#main'), pull = document.createElement('div'); pull.id = 'pull'; pull.hidden = true; pull.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 3v5h-5"/></svg>'; document.body.appendChild(pull);
  let p = null, busy = false;
  const rest = () => { pull.hidden = true; pull.className = ''; pull.style.transform = ''; };
  async function refresh() {
    const here = navStack[navIdx]; if (!here || busy) return rest();
    busy = true; navBusy = true; pull.className = 'spin';
    try { await (here.type === 'subs' ? showSubs(true) : runNav(here)); } catch (e) { toast('Could not refresh: ' + e.message); }
    finally { navBusy = false; busy = false; rest(); }
  }
  main.addEventListener('touchstart', (e) => {
    p = on('pullRefresh') && !busy && !navBusy && e.touches.length === 1 && main.scrollTop <= 0 && navStack[navIdx] && navStack[navIdx].type !== 'video'
      && !e.target.closest('#chips, #filters, #chan-tabs, input, select') ? { x: e.touches[0].clientX, y: e.touches[0].clientY, d: 0 } : null;
  }, { passive: true });
  main.addEventListener('touchmove', (e) => {
    if (!p) return;
    const dx = e.touches[0].clientX - p.x, dy = e.touches[0].clientY - p.y;
    if (main.scrollTop > 0 || dy < 0 || (!p.d && Math.abs(dx) > dy)) { p = null; return rest(); }
    p.d = Math.min(110, dy * 0.5);
    pull.hidden = p.d < 8; pull.style.transform = `translate(-50%, ${p.d}px) rotate(${p.d * 3}deg)`; pull.classList.toggle('ready', p.d >= 70);
  }, { passive: true });
  const letGo = () => { const go = p && p.d >= 70; p = null; if (go) { pull.style.transform = 'translate(-50%, 70px)'; refresh(); } else if (!busy) rest(); };
  main.addEventListener('touchend', letGo); main.addEventListener('touchcancel', letGo);
})();
