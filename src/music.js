// Music mode: one click turns the whole window into a YouTube Music style app (Home, Explore, Library, search, albums, artists, playlists,
// a player bar, a now-playing page with the queue, lyrics and related songs) until it is switched off. It plays through its own <audio>,
// so the video player is left alone (and paused).
(() => {
  const P = (d) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">${d}</svg>`;
  const L = (d) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    play: P('<path d="M8 5v14l11-7z"/>'), pause: P('<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>'),
    next: P('<path d="M6 6l9 6-9 6zM16 6h2v12h-2z"/>'), prev: P('<path d="M18 6l-9 6 9 6zM6 6h2v12H6z"/>'),
    shuffle: L('<path d="M3 7h3c6 0 6 10 12 10h3M3 17h3c2 0 3.200-1 4.200-2.500M13.800 9.500C14.800 8 16 7 18 7h3M18 4l3 3-3 3M18 14l3 3-3 3"/>'),
    repeat: L('<path d="M17 3l4 4-4 4M3 11V9a2 2 0 0 1 2-2h16M7 21l-4-4 4-4M21 13v2a2 2 0 0 1-2 2H3"/>'),
    one: L('<path d="M17 3l4 4-4 4M3 11V9a2 2 0 0 1 2-2h16M7 21l-4-4 4-4M21 13v2a2 2 0 0 1-2 2H3M11 10.500l1.500-.800V15"/>'),
    like: L('<path d="M7 11v9H4v-9zM7 11l4-7a2 2 0 0 1 2 2v4h5.500a2 2 0 0 1 2 2.300l-1.200 6a2 2 0 0 1-2 1.700H7"/>'),
    dislike: L('<g transform="rotate(180 12 12)"><path d="M7 11v9H4v-9zM7 11l4-7a2 2 0 0 1 2 2v4h5.500a2 2 0 0 1 2 2.300l-1.200 6a2 2 0 0 1-2 1.700H7"/></g>'),
    home: L('<path d="M3.500 10L12 3l8.500 7v10.500H15V14H9v6.500H3.500z"/>'), homeOn: P('<path d="M3 10l9-7.500L21 10v11h-6v-7H9v7H3z"/>'),
    explore: L('<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>'), exploreOn: P('<path d="M12 2a10 10 0 100 20 10 10 0 000-20zm3.800 6.200l-2.200 5.400-5.400 2.200 2.200-5.400z"/>'),
    lib: L('<path d="M6 3.500h12v17l-6-4-6 4z"/>'), libOn: P('<path d="M5 2.500h14v19.800l-7-4.600-7 4.600z"/>'),
    search: L('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.800-3.800"/>'), menu: L('<path d="M4 6h16M4 12h16M4 18h16"/>'),
    left: L('<path d="M15 6l-6 6 6 6"/>'), right: L('<path d="M9 6l6 6-6 6"/>'), up: L('<path d="M6 15l6-6 6 6"/>'), down: L('<path d="M6 9l6 6 6-6"/>'),
    video: P('<path d="M4 6h11a2 2 0 012 2v2l5-3v10l-5-3v2a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z"/>'), vol: P('<path d="M3 9v6h4l5 5V4L7 9zM16.500 12A4.500 4.500 0 0014 8v8a4.500 4.500 0 002.500-4z"/>'),
    mute: L('<path d="M11 5L6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6"/>'), note: P('<path d="M12 3v10.600A4 4 0 1014 17V7h4V3z"/>'),
    dots: P('<circle cx="12" cy="5" r="1.800"/><circle cx="12" cy="12" r="1.800"/><circle cx="12" cy="19" r="1.800"/>'),
    mix: L('<circle cx="12" cy="12" r="1.500" fill="currentColor"/><path d="M8.500 15.500a5 5 0 0 1 0-7M15.500 8.500a5 5 0 0 1 0 7M5.600 18.400a9 9 0 0 1 0-12.800M18.400 5.600a9 9 0 0 1 0 12.800"/>'),
    newrel: L('<circle cx="12" cy="12" r="9"/><circle cx="10.500" cy="14.500" r="2"/><path d="M12.500 14.500V7.500l3 1.500"/>'),
    chart: L('<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>'), mood: L('<circle cx="12" cy="12" r="9"/><path d="M8 14c1 1.500 2.400 2.200 4 2.200s3-.700 4-2.200M9 9.500h.01M15 9.500h.01"/>'),
    podcast: L('<circle cx="12" cy="11" r="2"/><path d="M12 16v5M7.500 15a6 6 0 1 1 9 0"/>'), plus: L('<path d="M12 5v14M5 12h14"/>'),
  };
  const api = window.api, $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
  const say = (m, ms) => { try { toast(m, ms); } catch {} };
  const signed = () => { try { return !!signedIn(); } catch { return false; } };

  const M = { on: false, tab: 'home', stack: [], queue: [], idx: -1, now: null, shuffle: false, repeat: 'off', radio: false, panel: '', token: 0, rating: '', speed: 1, sleepAt: 0, resume: null };
  let tuners = { id: '', list: [], on: '' }, lyr = null, lyrTouched = 0;
  const audio = new Audio(); audio.preload = 'auto';
  let root, pageEl, barEl, panelEl, loadSeq = 0, fails = 0, avoid = { id: "", list: [] };   // avoid: sound formats (itags) that could not be played for the song now starting

  const thumb = (u) => (u ? `<img src="${esc(u)}" alt="" loading="lazy">` : '<img class="noimg" alt="">');
  const fmt = (s) => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const dataOf = (el) => { const t = el.closest('[data-i]'); return t ? JSON.parse(t.dataset.i) : null; };
  const pack = (it) => esc(JSON.stringify({ kind: it.kind, id: it.id, title: it.title, sub: it.sub, thumb: it.thumb, auth: it.auth || undefined, artist: it.artist || undefined, artistId: it.artistId || undefined, albumId: it.album?.id || it.albumId || undefined }));
  const el = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; };
  const dotted = (list) => (list || []).filter(Boolean).join(' • ');
  const shuffled = (list) => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- building blocks ----------
  async function fill(host, load, render) {
    host.innerHTML = '<div class="mu-wrap"><div class="mu-skel"></div></div>';
    try { const r = await load(); host.innerHTML = ''; const out = render(r); host.append(...[].concat(out).filter(Boolean)); mark(); requestAnimationFrame(fitShelves); }
    catch (e) { host.innerHTML = ''; const d = el(`<div class="mu-wrap"><div class="mu-empty"><h3>Could not load this</h3><p>${esc(e.message || e)}</p><button class="mu-pill">Try again</button></div></div>`); $('button', d).onclick = () => fill(host, load, render); host.append(d); }
  }
  const wrap = (...kids) => { const d = el('<div class="mu-wrap"></div>'); d.append(...kids.flat().filter(Boolean)); return d; };
  // the soft colour wash behind a page, taken from its artwork
  const wash = (url) => { const d = el('<div class="mu-wash" aria-hidden="true"></div>'); if (url) d.style.backgroundImage = `url("${url.replace(/["\\\n]/g, '')}")`; return d; };
  function card(it) {
    const round = it.kind === 'artist' ? ' round' : '';
    const hov = it.kind === 'artist' ? '' : `<span class="mu-hov"></span><button class="mu-cardplay" data-play title="Play" aria-label="Play">${I.play}</button>`;
    return `<div class="mu-card${round}" data-i="${pack(it)}"><div class="mu-art">${thumb(it.thumb)}${hov}</div><b title="${esc(it.title)}">${esc(it.title)}</b><span>${esc(it.sub || (it.kind === 'artist' ? 'Artist' : ''))}</span></div>`;
  }
  // A row: { index } numbers it (album), { art: false } drops the picture, { line } is the grey text under the title, { cols } are table columns.
  function row(it, list, o = {}) {
    const line = o.line != null ? o.line : it.sub;
    const cols = o.cols ? o.cols.map((c) => `<span class="mu-col">${esc(c)}</span>`).join('') : '';
    return `<div class="mu-row${o.cols ? ' table' : ''}" data-id="${esc(it.id)}" data-i="${pack(it)}" data-n="${list}">${o.index ? `<span class="mu-idx"><i>${o.index}</i>${I.play}</span>` : ''}${o.art === false ? '' : `<div class="mu-th${it.kind === 'artist' ? ' round' : ''}">${thumb(it.thumb)}<span class="mu-hov">${I.play}</span></div>`}<div class="mu-tx"><b>${esc(it.title)}</b>${o.cols ? '' : `<span>${esc(line)}</span>`}</div>${cols}<button class="mu-dots" data-menu title="More" aria-label="More">${I.dots}</button><span class="mu-dur">${esc(it.duration || '')}</span></div>`;
  }
  const lists = new Map(); let listN = 0;   // song lists that rows point at (by number), so a click knows which queue to build
  const reg = (tracks) => { lists.set(++listN, tracks); if (lists.size > 60) lists.delete(lists.keys().next().value); return listN; };
  function shelf(s) {
    const navs = s.navs || [];
    if (!s.items.length && !navs.length) return null;
    const songs = s.items.filter((x) => x.kind === 'song');
    const asRows = !navs.length && songs.length === s.items.length && s.items.length > 4;
    const n = asRows ? reg(songs) : 0;
    const body = navs.length ? navs.map(navBtn).join('') : asRows ? s.items.slice(0, 24).map((it) => row(it, n, { line: it.sub || dotted(it.cols) })).join('') : s.items.map(card).join('');
    const d = el(`<section class="mu-shelf"><div class="mu-shead"><div class="mu-sht">${s.sub ? `<p class="mu-over">${esc(s.sub)}</p>` : ''}<h2>${esc(s.title || '')}</h2></div>${s.more ? '<button class="mu-more-btn">More</button>' : ''}<button class="mu-arrow" data-dir="-1" title="Back" aria-label="Back" hidden>${I.left}</button><button class="mu-arrow" data-dir="1" title="More" aria-label="Forward" hidden>${I.right}</button></div><div class="mu-track ${navs.length ? 'mu-navs' : asRows ? 'mu-cols' : 'mu-scroll'}">${body}</div></section>`);
    const track = d.querySelector('.mu-track');
    for (const b of d.querySelectorAll('.mu-arrow')) b.onclick = () => { const gap = parseFloat(getComputedStyle(track).columnGap) || 0; track.scrollBy({ left: +b.dataset.dir * (track.clientWidth + gap), behavior: 'smooth' }); setTimeout(() => paintArrows(d), 600); };
    if (s.more) $('.mu-more-btn', d).onclick = () => open('browse', { ...s.more, title: s.title });
    return d;
  }
  // the coloured "Moods & genres" buttons: the stripe colour follows the name, so it stays the same from one visit to the next
  const STRIPES = ['#a9c7ff', '#a8ffa8', '#b388ff', '#ff9140', '#8b4bea', '#3d7eff', '#17b512', '#d9d9d9', '#d90c0c', '#ffee80', '#0ea5c9', '#ff66b2'];
  const hue = (s) => STRIPES[[...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7) % STRIPES.length];
  const navBtn = (n) => `<button class="mu-nav" style="border-left-color:${hue(n.title)}" data-nav="${esc(JSON.stringify(n))}">${esc(n.title)}</button>`;
  // Shelves fit the window exactly: as many whole cards as there is room for, no scrollbar, and the arrows page through the rest (like YouTube Music on a computer).
  function paintArrows(sec) {
    const t = sec.querySelector('.mu-track'); if (!t) return;
    const [back, more] = sec.querySelectorAll('.mu-arrow'); if (!back) return;
    back.hidden = more.hidden = t.scrollWidth <= t.clientWidth + 2;
    back.disabled = t.scrollLeft <= 2; more.disabled = t.scrollLeft + t.clientWidth >= t.scrollWidth - 2;
  }
  function fitShelves() {
    if (!pageEl) return;
    const box = pageEl.querySelector('.mu-shelf'); if (!box) return;
    const w = box.clientWidth; if (w <= 0) return;
    const cards = Math.max(2, Math.floor((w + 24) / (144 + 24))), cols = Math.max(1, Math.floor((w + 24) / (300 + 24)));
    pageEl.style.setProperty('--mu-n', cards); pageEl.style.setProperty('--mu-c', cols);
    for (const sec of pageEl.querySelectorAll('.mu-shelf')) { const t = sec.querySelector('.mu-track'); if (t) t.scrollLeft = 0; paintArrows(sec); }
  }
  const sections = (r) => r.sections.map(shelf);

  // ---------- pages ----------
  function homePage() {
    const host = el('<div></div>'), bg = wash(''), chips = el('<div class="mu-chips"></div>'), body = el('<div></div>');
    host.append(bg, wrap(chips), body);
    const recent = store.get('mu.recent', []);
    const run = (c) => fill(body, () => api.muHome(c || ''), (r) => {
      if (!c && !chips.children.length) r.chips.forEach((x) => { const b = el(`<button class="mu-chip">${esc(x)}</button>`); b.onclick = () => { chips.querySelectorAll('.on').forEach((e) => e.classList.remove('on')); if (chips._on === x) { chips._on = ''; run(''); } else { chips._on = x; b.classList.add('on'); run(x); } }; chips.append(b); });
      const first = r.sections.flatMap((s) => s.items).find((x) => x.thumb);
      if (first) bg.style.backgroundImage = `url("${first.thumb.replace(/["\\\n]/g, '')}")`;
      return wrap(!c && recent.length ? shelf({ title: 'Listen again', items: recent.slice(0, 20) }) : null, sections(r));
    });
    run('');
    return host;
  }
  const TILES = { FEmusic_new_releases: I.newrel, FEmusic_charts: I.chart, FEmusic_moods_and_genres: I.mood, FEmusic_non_music_audio: I.podcast };
  function explorePage() {
    const h = el('<div></div>');
    fill(h, () => api.muExplore(), (r) => {
      const tiles = el(`<div class="mu-tiles">${(r.buttons || []).map((b) => `<button class="mu-tile" data-nav="${esc(JSON.stringify(b))}">${TILES[b.browseId] || I.note}<span>${esc(b.title)}</span></button>`).join('')}</div>`);
      return wrap(tiles, sections(r));
    });
    return h;
  }
  function browsePage(seed) {
    const h = el('<div></div>'), body = el('<div></div>');
    h.append(wrap(el(`<h1 class="mu-h1">${esc(seed.title || '')}</h1>`)), body);
    fill(body, () => api.muBrowse(seed.browseId, seed.params), (r) => {
      if (!r.sections.length) return wrap(el('<div class="mu-empty"><h3>Nothing here</h3></div>'));
      // the "all moods" page is a wall of buttons rather than a sideways shelf
      return wrap(r.sections.map((s) => (seed.browseId === 'FEmusic_moods_and_genres' && s.navs.length ? el(`<section class="mu-shelf"><div class="mu-shead"><div class="mu-sht"><h2>${esc(s.title)}</h2></div></div><div class="mu-navwall">${s.navs.map(navBtn).join('')}</div></section>`) : shelf(s))));
    });
    return h;
  }
  const LIBS = [['all', 'All'], ['playlists', 'Playlists'], ['albums', 'Albums'], ['artists', 'Artists'], ['songs', 'Songs'], ['downloads', 'Downloads'], ['history', 'History']];
  const empty = (title, text) => el(`<div class="mu-wrap"><div class="mu-empty"><h3>${esc(title)}</h3><p>${esc(text)}</p></div></div>`);
  const songList = (tracks) => { const n = reg(tracks); return el(`<div class="mu-list">${tracks.map((x) => row(x, n, { line: x.artist || x.sub })).join('')}</div>`); };
  const playBar = (tracks) => {
    const bar = el(`<div class="mu-act mu-bulk"><button class="mu-pill pri">${I.play}<span>Play</span></button><button class="mu-pill line">${I.shuffle}<span>Shuffle</span></button></div>`), [a, b] = bar.children;
    a.onclick = () => playList(tracks, 0); b.onclick = () => playList(shuffled(tracks), 0); return bar;
  };
  function libraryPage() {
    const h = el('<div></div>'), top = el(`<div class="mu-wrap"><div class="mu-libtop"><div class="mu-chips"></div><span class="grow"></span><button class="mu-pill line" data-sort></button><button class="mu-pill line" data-new>New playlist</button></div></div>`), body = el('<div></div>');
    h.append(top, body);
    const chips = $('.mu-chips', top), sortBtn = $('[data-sort]', top), newBtn = $('[data-new]', top);
    let chip = store.get('mu.libChip', 'all'), az = store.get('mu.libAz', false), lib = null;
    const sorted = (list) => (az ? [...list].sort((a, b) => String(a.title).localeCompare(String(b.title))) : list);
    const grid = (items, none) => (items.length ? wrap(el(`<div class="mu-grid">${sorted(items).map(card).join('')}</div>`)) : empty(none[0], none[1]));
    const loadLib = async () => {
      if (lib) return lib;
      try { lib = await api.muLibrary(); }
      catch { const pls = await api.mePlaylists(); lib = { liked: null, albums: [], artists: [], playlists: pls.filter((p) => !['WL', 'LL'].includes(p.id)).map((p) => ({ kind: 'playlist', id: p.id, title: p.title, sub: p.meta || 'Playlist', thumb: p.thumb })) }; }
      return lib;
    };
    function draw() {
      chips.replaceChildren(...LIBS.map(([k, l]) => { const b = el(`<button class="mu-chip${k === chip ? ' on' : ''}">${l}</button>`); b.onclick = () => { chip = k; store.set('mu.libChip', k); draw(); }; return b; }));
      sortBtn.textContent = az ? 'A–Z' : 'Recent'; sortBtn.hidden = chip === 'history';
      newBtn.hidden = !signed() || !(chip === 'all' || chip === 'playlists');
      if (chip === 'downloads') return fill(body, () => loadOffline(), () => {
        const list = sorted(OFF.list), getting = OFF.queue.length + (OFF.busy ? 1 : 0), out = [];
        if (getting) out.push(el(`<p class="mu-desc">Downloading ${getting} song${getting === 1 ? '' : 's'}…</p>`));
        if (!list.length) return getting ? wrap(out) : empty('No downloads yet', 'Choose Download on a song, album or playlist to listen without a connection.');
        out.push(el(`<p class="mu-desc">${list.length} song${list.length === 1 ? '' : 's'}, ${Math.max(1, Math.round(list.reduce((n, x) => n + (x.bytes || 0), 0) / 1048576))} MB</p>`), playBar(list), songList(list));
        return wrap(out);
      });
      if (chip === 'history') return fill(body, async () => store.get('mu.history', []), (all) => {
        if (!all.length) return empty('Nothing played yet', 'Songs you play on this computer are listed here.');
        const day = (at) => { const d = new Date(at), now = new Date(); if (d.toDateString() === now.toDateString()) return 'Today'; now.setDate(now.getDate() - 1); return d.toDateString() === now.toDateString() ? 'Yesterday' : d.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }); };
        const groups = new Map(); for (const x of all) { const k = day(x.at); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(x); }
        const clear = el('<div class="mu-act mu-bulk"><button class="mu-pill line">Clear history</button></div>');
        clear.onclick = () => { store.set('mu.history', []); draw(); };
        return wrap(clear, [...groups].flatMap(([k, list]) => [el(`<h2 class="mu-day">${esc(k)}</h2>`), songList(list)]));
      });
      if (!signed()) return void body.replaceChildren(empty('Sign in to see your library', 'Your liked songs and playlists show up here. Downloads and history work without signing in.'));
      if (chip === 'songs') return fill(body, () => api.muPrivate('LM'), (r) => {
        if (!r.tracks.length) return empty('No liked songs yet', 'Songs you like are listed here.');
        const tracks = r.tracks.slice(), list = songList(sorted(tracks)), out = [playBar(tracks), list];
        if (r.next) {
          let cursor = r.next; const more = el('<div class="mu-more"><button class="mu-pill">Show more</button></div>'), btn = $('button', more);
          btn.onclick = async () => {
            btn.disabled = true; btn.textContent = 'Loading…';
            try { const n = await api.muPrivate('LM', cursor), have = new Set(tracks.map((x) => x.id)); tracks.push(...n.tracks.filter((x) => !have.has(x.id))); list.replaceWith(songList(sorted(tracks))); cursor = n.next; chip = 'songs'; if (!cursor) more.remove(); else { btn.disabled = false; btn.textContent = 'Show more'; } mark(); }
            catch { btn.disabled = false; btn.textContent = 'Try again'; }
          };
          out.push(more);
        }
        return wrap(out);
      });
      fill(body, loadLib, (l) => {
        const liked = l.liked || { kind: 'playlist', id: 'LM', auth: true, title: 'Liked music', sub: 'Auto playlist' };
        if (chip === 'playlists') return grid([liked, ...l.playlists], ['No playlists yet', 'Make one with the New playlist button.']);
        if (chip === 'albums') return grid(l.albums, ['No saved albums', 'Save an album from its page to see it here.']);
        if (chip === 'artists') return grid(l.artists, ['No artists yet', 'Subscribe to an artist to see them here.']);
        const rec = store.get('mu.recent', []), out = [shelf({ title: 'Your library', items: [liked] })];
        if (rec.length) out.push(shelf({ title: 'Recently played', items: rec.slice(0, 20) }));
        for (const [name, k] of [['Playlists', 'playlists'], ['Albums', 'albums'], ['Artists', 'artists']]) if (l[k].length) out.push(shelf({ title: name, items: sorted(l[k]) }));
        return wrap(out);
      });
    }
    sortBtn.onclick = () => { az = !az; store.set('mu.libAz', az); draw(); };
    newBtn.onclick = async () => { if (await makePlaylist()) setTimeout(() => { lib = null; draw(); }, 1500); };
    h.redraw = draw; draw();
    return h;
  }
  const FILTERS = [['song', 'Songs'], ['video', 'Videos'], ['album', 'Albums'], ['artist', 'Artists'], ['playlist', 'Playlists']];
  const KIND = { song: 'Song', album: 'Album', artist: 'Artist', playlist: 'Playlist' };
  // the grey line under a search result: "Song • Daft Punk • 8.1M plays"
  const resultLine = (x, filtered) => { const t = dotted(x.cols) || x.sub || ''; const kind = x.video ? 'Video' : KIND[x.kind]; return !filtered && t && !/^(Song|Video|Album|Single|EP|Artist|Playlist|Episode|Podcast|Profile)\b/.test(t) ? `${kind} • ${t}` : t || kind; };
  function searchPage(seed) {
    const h = el('<div class="mu-search-page"></div>'), body = el('<div></div>');
    const chips = el(`<div class="mu-chips">${FILTERS.map(([k, l]) => `<button class="mu-chip${seed.f === k ? ' on' : ''}" data-f="${k}">${l}</button>`).join('')}</div>`);
    chips.onclick = (e) => { const b = e.target.closest('[data-f]'); if (!b) return; M.stack.pop(); open('search', { q: seed.q, f: seed.f === b.dataset.f ? '' : b.dataset.f }); };
    h.append(wrap(chips), body);
    fill(body, () => api.muSearch(seed.q, seed.f || ''), (r) => {
      if (!r.card && !r.items.length) return wrap(el('<div class="mu-empty"><h3>No results</h3></div>'));
      const out = [];
      if (r.card) out.push(topCard(r.card));
      const songs = r.items.filter((x) => x.kind === 'song'), n = reg(songs);
      out.push(el(`<div class="mu-list results">${r.items.map((x) => row(x, n, { line: resultLine(x, !!seed.f) })).join('')}</div>`));
      return wrap(out);
    });
    return h;
  }
  function topCard(c) {
    const songs = c.items.filter((x) => x.kind === 'song'), n = reg(songs);
    const artist = c.kind === 'artist';
    const d = el(`<section class="mu-top-card"><div class="mu-tc-main" data-i="${pack(c)}"><div class="mu-tc-art${artist ? ' round' : ''}">${thumb(c.thumb)}</div><div class="mu-tc-tx"><h2>${esc(c.title)}</h2><p>${esc(c.sub)}</p><div class="mu-act">
      <button class="mu-pill pri" data-tc="play">${artist ? I.shuffle : I.play}<span>${artist ? 'Shuffle' : 'Play'}</span></button><button class="mu-pill line" data-tc="mix">${I.mix}<span>Mix</span></button></div></div></div>
      <div class="mu-tc-songs">${songs.slice(0, 3).map((x) => row(x, n, { line: resultLine(x, false) })).join('')}</div></section>`);
    d.querySelector('.mu-act').onclick = (e) => {
      e.stopPropagation(); const b = e.target.closest('[data-tc]'); if (!b) return;
      const id = b.dataset.tc === 'mix' ? c.lists[1] : c.lists[0];
      if (c.kind === 'song') return playList([c], 0);
      if (id) return playRadio(id);
      playCollection(c, b.dataset.tc !== 'mix');
    };
    return d;
  }
  // Album and playlist pages: the cover and its buttons stay on the left, the songs scroll on the right.
  function trackPage(seed, load, o = {}) {
    const h = el('<div></div>'), bg = wash(seed.thumb);
    const left = el(`<div class="mu-side-head"><div class="mu-by" hidden></div><div class="mu-cover">${thumb(seed.thumb)}</div><h1>${esc(seed.title || '')}</h1><p class="mu-meta">${esc(seed.sub || '')}</p><p class="mu-meta mu-second"></p><p class="mu-blurb" hidden></p><div class="mu-circles"></div></div>`);
    const right = el('<div class="mu-tracks"></div>'); const two = el('<div class="mu-two"></div>'); two.append(left, right);
    h.append(bg, wrap(two));
    fill(right, load, (a) => {
      $('h1', left).textContent = a.title || seed.title || '';
      $('.mu-meta', left).textContent = o.album ? a.sub || seed.sub || '' : [a.artist, a.sub].filter(Boolean).join(' • ') || seed.sub || '';
      $('.mu-second', left).textContent = a.second || (a.next ? '' : `${a.tracks.length} songs`);
      if (a.thumb) { $('.mu-cover', left).innerHTML = thumb(a.thumb); bg.style.backgroundImage = `url("${a.thumb.replace(/["\\\n]/g, '')}")`; }
      if (o.album && a.artist) {
        const by = $('.mu-by', left); by.hidden = false; by.innerHTML = `${a.artistThumb ? thumb(a.artistThumb) : ''}<span>${esc(a.artist)}</span>`;
        if (a.artistId) { by.classList.add('link'); by.onclick = () => open('artist', { id: a.artistId, title: a.artist }); }
      }
      if (a.description) { const p = $('.mu-blurb', left); p.hidden = false; p.textContent = a.description; p.onclick = () => p.classList.toggle('open'); }
      const c = $('.mu-circles', left);
      // your own playlists can be renamed and deleted; other people's playlists and albums can be saved to the library
      const own = !!seed.auth && /^PL/.test(seed.id), listId = o.album ? a.playlistId : seed.id === 'LM' ? '' : seed.id;
      if (own) right.dataset.own = seed.id;
      let saved = false;
      const paintSave = () => { const b = $('[data-c=save]', c); if (b) { b.innerHTML = saved ? I.libOn : I.lib; b.title = saved ? 'Remove from library' : 'Save to library'; b.setAttribute('aria-label', b.title); } };
      if (!own && listId && signed()) api.muLibraryIds().then((x) => { saved = x.playlists.includes(listId); paintSave(); }).catch(() => {});
      c.innerHTML = `<button class="mu-circle" data-c="shuffle" title="Shuffle" aria-label="Shuffle">${I.shuffle}</button><button class="mu-circle big" data-c="play" title="Play" aria-label="Play">${I.play}</button><button class="mu-circle" data-c="more" title="More" aria-label="More">${I.dots}</button>`;
      if (!own && listId) { c.insertAdjacentHTML('afterbegin', `<button class="mu-circle" data-c="save">${I.lib}</button>`); paintSave(); }
      c.onclick = (e) => {
        const b = e.target.closest('[data-c]'); if (!b) return;
        if (b.dataset.c === 'save') {
          if (needSignIn('Sign in to save music to your library.')) return;
          return void api.muSave(listId, !saved).then(() => { saved = !saved; paintSave(); say(saved ? 'Saved to library' : 'Removed from library'); }, (er) => say('Could not save: ' + er.message));
        }
        if (!a.tracks.length && b.dataset.c !== 'more') return;
        if (b.dataset.c === 'play') playList(a.tracks, 0);
        else if (b.dataset.c === 'shuffle') playList(shuffled(a.tracks), 0);
        else {
          const items = [['Play next', () => enqueue(a.tracks, true)], ['Add to queue', () => enqueue(a.tracks, false)], ['Save to playlist…', () => pickPlaylist(e, a.tracks)]];
          items.push(['Download all', () => keep(a.tracks)]);
          if (listId) items.push(['Save as files', () => startPlaylistDownload(listId, a.title || seed.title, 'audio').then(() => say('Download started'), (er) => say('Could not download: ' + er.message))]);
          items.push(['Copy link', () => copy(seed.kind === 'album' || o.album ? `https://music.youtube.com/browse/${seed.id}` : `https://music.youtube.com/playlist?list=${seed.id}`)]);
          if (own) items.push(['Rename playlist…', async () => { const name = await askText('Rename playlist', a.title || seed.title); if (!name) return; try { await api.renamePlaylist(seed.id, name); $('h1', left).textContent = seed.title = a.title = name; say('Renamed'); } catch (er) { say('Could not rename: ' + er.message); } }],
            ['Delete playlist', async () => { if (!confirm(`Delete “${a.title || seed.title}” from your account? This cannot be undone.`)) return; try { await api.deletePlaylist(seed.id); say('Playlist deleted'); tab('library'); } catch (er) { say('Could not delete: ' + er.message); } }]);
          menu(e, items);
        }
      };
      const n = reg(a.tracks);
      const one = (t, i) => (o.album ? row(t, n, { index: i + 1, art: false, line: dotted([t.cols?.[0] || t.artist, t.cols?.[1]]) }) : row(t, n));
      const list = el(`<div class="mu-list${o.album ? ' album' : ''}">${a.tracks.map(one).join('')}</div>`), out = [list];
      if (o.paged && a.next) {   // long lists of your own come in pieces: the button reads the next piece into the same queue
        let cursor = a.next; const more = el('<div class="mu-more"><button class="mu-pill">Show more</button></div>'), btn = $('button', more);
        btn.onclick = async () => {
          btn.disabled = true; btn.textContent = 'Loading…';
          try {
            const r = await api.muPrivate(seed.id, cursor), have = new Set(a.tracks.map((x) => x.id));
            for (const t of r.tracks.filter((x) => !have.has(x.id))) { a.tracks.push(t); list.insertAdjacentHTML('beforeend', one(t, a.tracks.length - 1)); }
            cursor = r.next; if (!cursor) more.remove(); else { btn.disabled = false; btn.textContent = 'Show more'; } mark();
          } catch { btn.disabled = false; btn.textContent = 'Try again'; }
        };
        out.push(more);
      }
      return out;
    });
    return h;
  }
  // Artist pages: a wide picture with the name and buttons over it, top songs as a table, then the shelves.
  function artistPage(seed) {
    const h = el('<div></div>'), body = el('<div></div>'); h.append(body);
    fill(body, () => api.muArtist(seed.id), (a) => {
      const name = a.name || seed.title || '';
      const subbed = () => { try { return isSub(seed.id); } catch { return false; } };
      const hero = el(`<div class="mu-hero"><div class="mu-wrap"><h1>${esc(name)}</h1><p class="mu-meta">${esc(a.listeners || '')}</p>${a.description ? `<p class="mu-blurb">${esc(a.description)}</p><button class="mu-morelink">MORE</button>` : ''}
        <div class="mu-act"><button class="mu-pill pri wide" data-h="shuffle">${I.shuffle}<span>Shuffle</span></button><button class="mu-pill pri wide" data-h="mix">${I.mix}<span>Mix</span></button><button class="mu-pill sub" data-h="sub"></button><button class="mu-circle plain" data-h="more" title="More" aria-label="More">${I.dots}</button></div></div></div>`);
      if (a.banner) hero.style.backgroundImage = `url("${a.banner.replace(/["\\\n]/g, '')}")`;
      const paintSub = () => { $('[data-h=sub]', hero).textContent = `${subbed() ? 'Subscribed' : 'Subscribe'}${a.subscribers ? ' ' + a.subscribers : ''}`; };
      paintSub();
      const more = $('.mu-morelink', hero); if (more) more.onclick = () => { const o = $('.mu-blurb', hero).classList.toggle('open'); more.textContent = o ? 'LESS' : 'MORE'; };
      const top = a.sections.find((s) => s.items.length && s.items.every((x) => x.kind === 'song'));
      $('.mu-act', hero).onclick = async (e) => {
        const b = e.target.closest('[data-h]'); if (!b) return; const k = b.dataset.h;
        if (k === 'sub') { try { await setSub({ id: seed.id, name, avatar: a.thumb }); paintSub(); } catch (er) { say('Could not change the subscription: ' + er.message); } return; }
        if (k === 'more') return menu(e, [['Copy link', () => copy(`https://music.youtube.com/channel/${seed.id}`)], ['Open the YouTube channel', () => { leave(); openChannel(seed.id); }]]);
        const id = k === 'mix' ? a.mix : a.shuffle;
        if (id) return playRadio(id);
        if (top) playList(k === 'shuffle' ? shuffled(top.items) : top.items, 0);
      };
      const rest = a.sections.map((s) => {
        if (s !== top) return shelf(s);
        const n = reg(s.items);
        return el(`<section class="mu-shelf"><div class="mu-shead"><div class="mu-sht"><h2>${esc(s.title || 'Top songs')}</h2></div></div><div class="mu-list table">${s.items.map((t) => row(t, n, { cols: [t.cols?.[0] || '', t.cols?.[1] || '', t.cols?.[2] || ''] })).join('')}</div></section>`);
      });
      return [hero, wrap(rest)];
    });
    return h;
  }

  // ---------- navigation ----------
  function show(page) { panel(''); pageEl.replaceChildren(page); pageEl.scrollTop = 0; scrolled(); markNav(); mark(); requestAnimationFrame(fitShelves); }
  const MAKE = {
    album: (seed) => trackPage(seed, () => api.muAlbum(seed.id), { album: true }),
    playlist: (seed) => trackPage(seed, () => (seed.auth ? api.muPrivate(seed.id) : api.muPlaylist(seed.id)), { paged: seed.auth }),
    artist: (seed) => artistPage(seed), search: (seed) => searchPage(seed), browse: (seed) => browsePage(seed),
  };
  function open(kind, seed) { M.stack.push({ kind, seed }); $('#mu-back').hidden = false; show(MAKE[kind](seed)); }
  function tab(t) { M.tab = t; M.stack = []; $('#mu-back').hidden = true; $('#mu-q').value = ''; show({ home: homePage, explore: explorePage, library: libraryPage }[t]()); }
  function back() { if (M.panel) return panel(''); M.stack.pop(); const t = M.stack[M.stack.length - 1]; if (!t) return tab(M.tab); M.stack.pop(); open(t.kind, t.seed); }
  const markNav = () => {
    for (const b of root.querySelectorAll('#mu-side [data-tab]')) { const on = b.dataset.tab === M.tab && !M.stack.length; if (b.classList.contains('on') !== on || !b.firstElementChild) { b.classList.toggle('on', on); const k = { home: 'home', explore: 'explore', library: 'lib' }[b.dataset.tab]; b.innerHTML = `${I[on ? k + 'On' : k]}<span>${b.dataset.label}</span>`; } }
  };
  // the top bar is clear over the page's artwork and turns solid once you scroll
  const scrolled = () => root.classList.toggle('scrolled', !!M.panel || pageEl.scrollTop > 8);

  // ---------- playing ----------
  function playList(tracks, i) { M.queue = tracks.slice(); M.idx = i; M.radio = false; tuners = { id: '', list: [], on: '' }; start(); }
  async function playRadio(id) {
    try { const r = await api.muRadio(id); if (!r.items.length) return say('Nothing to play there.'); playList(r.items, 0); }
    catch (e) { say('Could not start that: ' + e.message); }
  }
  // Play a whole album or playlist from its card, without opening it first.
  async function playCollection(it, mix) {
    try {
      if (it.kind === 'artist') { const a = await api.muArtist(it.id); const id = mix ? a.shuffle : a.mix; if (id) return playRadio(id); const top = a.sections.find((s) => s.items.every((x) => x.kind === 'song')); return top ? playList(top.items, 0) : say('Nothing to play there.'); }
      const r = await (it.kind === 'album' ? api.muAlbum(it.id) : it.auth ? api.muPrivate(it.id) : api.muPlaylist(it.id));
      if (!r.tracks.length) return say('Nothing to play there.');
      playList(r.tracks, 0);
    } catch (e) {
      // (radio-style playlists only open as a queue)
      if (it.kind === 'playlist') return playRadio(it.id);
      say('Could not play that: ' + e.message);
    }
  }
  function enqueue(tracks, next) {
    if (!M.now) return playList(tracks, 0);
    M.queue.splice(next ? M.idx + 1 : M.queue.length, 0, ...tracks); say(next ? 'Plays next' : 'Added to the queue'); if (M.panel === 'queue') panel('queue');
  }
  const copy = (text) => { api.copy(text); say('Link copied'); };
  async function start() {
    const t = M.queue[M.idx]; if (!t) return;
    M.now = t; M.rating = ''; loaded = ''; paintBar(); mark(); const my = ++loadSeq;
    const rec = store.get('mu.recent', []).filter((x) => x.id !== t.id); rec.unshift({ kind: 'song', id: t.id, title: t.title, sub: t.sub, thumb: t.thumb }); store.set('mu.recent', rec.slice(0, 40));
    const past = store.get('mu.history', []); if (past[0]?.id !== t.id) { past.unshift({ ...plain(t), at: Date.now() }); store.set('mu.history', past.slice(0, 200)); }
    if (M.resume && M.resume.id !== t.id) M.resume = null;
    const from = M.resume ? M.resume.at : 0;
    paintStage(); keepQueue();
    try {
      if (avoid.id !== t.id) avoid = { id: t.id, list: [] };
      // a downloaded song plays from the file: no lookup, no connection needed
      const s = OFF.ids.has(t.id) ? { audio: 'offline://song/' + t.id } : await api.stream(t.id, 'audio', false, false, { avoid: avoid.list.slice() });
      if (my !== loadSeq) return;
      const itag = s.info?.audio?.itag;
      audio.src = s.audio || s.video; audio.defaultPlaybackRate = audio.playbackRate = M.speed; loaded = t.id; M.resume = null;
      if (from) audio.currentTime = from;
      try { await audio.play(); }
      catch (pe) {
        // This sound format cannot be played here (the Dolby tracks of surround songs): ask for another format, a few times, before giving up on the song.
        if (my === loadSeq && pe && pe.name === 'NotSupportedError' && itag && avoid.list.length < 4 && !avoid.list.includes(itag)) { avoid.list.push(itag); return start(); }
        throw pe;
      }
      if (my !== loadSeq) return;   // another song was chosen while this one was starting
      fails = 0;
    } catch (e) {
      if (my === loadSeq) {
        let fixed = false; try { fixed = await offerYtdlpUpdate(e); } catch {}   // an old yt-dlp: offered once, then this song is tried again
        if (fixed && my === loadSeq) return start();
        fails++;
        // the song before must not carry on under the new name; play tries this one again
        audio.pause(); audio.removeAttribute('src'); audio.load(); loaded = ''; paintBar();
        const why = String(e.message || e), line = (why.split('\n').find((l) => /^ERROR/.test(l)) || why.split('\n')[0]).slice(0, 180);
        // a few in a row mean the problem is not this song: stop going through the queue and say what is wrong
        say('Could not play “' + t.title + '”: ' + line + (fails >= 3 ? ' (Several songs in a row failed. Settings → Help and updates → Check and repair may help.)' : ''), fails >= 3 ? 12000 : 4000);
        if (fails < 3) setTimeout(() => { if (my === loadSeq) next(true); }, 1200);
      }
      return;
    }
    meta(t); extend(t); if (M.panel) panel(M.panel);
    clearTimeout(warmT); warmT = setTimeout(() => { const n = M.queue[M.idx + 1]; if (n && my === loadSeq && !OFF.ids.has(n.id) && !perf.data && !perf.power) api.prefetch(n.id, { data: false, power: false }, false).catch(() => {}); }, 6000);
  }
  async function extend(t) {   // keep the queue filled with YouTube Music's own radio for the song
    if (!autoplay() || M.radio || M.repeat === 'all' || M.queue.length - M.idx > 3) return; M.radio = true;
    const queue = M.queue;
    try {
      const r = await api.muUpNext(t.id), have = new Set(M.queue.map((x) => x.id)), more = r.items.filter((x) => !have.has(x.id));
      // if the queue was replaced meanwhile, these belong to the old one
      if (M.queue === queue && more.length) { M.queue.push(...more); if (M.panel === 'queue') panel('queue'); }
    } catch {}
    M.radio = false;
  }
  function next(auto) {
    if (!M.queue.length) return;
    if (auto && M.sleepAt === -1) { M.sleepAt = 0; say('Sleep timer: stopped at the end of the song'); paintBar(); return; }
    if (auto && M.repeat === 'one') { audio.currentTime = 0; audio.play(); return; }
    if (M.shuffle && M.queue.length - M.idx > 1) { M.idx = M.idx + 1 + Math.floor(Math.random() * Math.min(5, M.queue.length - M.idx - 1)); start(); }
    else if (M.idx < M.queue.length - 1) { M.idx++; start(); }
    else if (M.repeat === 'all') { M.idx = 0; start(); }
    else if (!auto) say('Nothing left to play');
    else paintBar();
  }
  function prev() { if ((loaded === M.now?.id && audio.currentTime > 4) || M.idx === 0) { audio.currentTime = 0; return; } M.idx--; start(); }
  // a queue brought back from last time is not loaded until play is pressed
  const toggle = () => { if (!M.now) return; if (!audio.getAttribute('src')) return void start(); if (audio.paused) audio.play().catch(() => {}); else audio.pause(); };
  function meta(t) {
    try {
      if (!navigator.mediaSession) return;
      navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist || t.sub || '', artwork: t.thumb ? [{ src: t.thumb, sizes: '544x544' }] : [] });
      for (const [a, f] of [['play', toggle], ['pause', toggle], ['nexttrack', () => next(false)], ['previoustrack', prev]]) navigator.mediaSession.setActionHandler(a, f);
    } catch {}
  }
  const mark = () => { for (const r of document.querySelectorAll('#music .mu-row')) { r.classList.toggle('cur', !!M.now && r.dataset.id === M.now.id); r.classList.toggle('have', OFF.ids.has(r.dataset.id)); } };

  // ---------- kept between visits ----------
  const plain = (x) => ({ kind: 'song', id: x.id, title: x.title, sub: x.sub, thumb: x.thumb, artist: x.artist, artistId: x.artistId, albumId: x.albumId || x.album?.id, duration: x.duration });
  const autoplay = () => store.get('mu.autoplay', true);
  let warmT = 0, keptAt = 0, loaded = '';   // loaded: the song the player element holds
  function keepQueue() {
    if (!M.now || M.idx < 0) return;
    const from = Math.max(0, M.idx - 10);
    store.set('mu.queue', { q: M.queue.slice(from, from + 100).map(plain), idx: M.idx - from, at: M.resume ? M.resume.at : loaded === M.now.id ? Math.floor(audio.currentTime || 0) : 0, shuffle: M.shuffle, repeat: M.repeat });
    keptAt = Date.now();
  }
  function bringBack() {
    const s = store.get('mu.queue', null);
    if (M.now || !s?.q?.[s.idx]) return;
    M.queue = s.q; M.idx = s.idx; M.now = s.q[s.idx]; M.shuffle = !!s.shuffle; M.repeat = s.repeat || 'off'; M.resume = { id: M.now.id, at: s.at || 0 };
    paintBar(); mark(); $('.mu-time', barEl).textContent = fmt(s.at || 0);
  }

  // ---------- downloads: songs kept in the app ----------
  const OFF = { ids: new Set(), list: [], queue: [], busy: '' };
  async function loadOffline() { try { OFF.list = await api.muOffline(); OFF.ids = new Set(OFF.list.map((x) => x.id)); } catch {} return OFF.list; }
  function redrawDownloads() { const lib = pageEl?.firstElementChild; if (lib?.redraw && store.get('mu.libChip', 'all') === 'downloads') lib.redraw(); }
  function keep(tracks) {
    const add = tracks.filter((x) => x && x.kind === 'song' && !OFF.ids.has(x.id) && OFF.busy !== x.id && !OFF.queue.some((q) => q.id === x.id));
    if (!add.length) return say('Already downloaded, or on its way.');
    OFF.queue.push(...add.map(plain)); say(add.length > 1 ? `Downloading ${add.length} songs…` : 'Downloading…'); pumpOffline();
  }
  async function pumpOffline() { // one at a time, so playing is not starved
    if (OFF.busy || !OFF.queue.length) return;
    const x = OFF.queue.shift(); OFF.busy = x.id; redrawDownloads();
    let failed = '';
    try { await api.muKeep(x); } catch (e) { failed = (String(e.message || e).split('\n').find((l) => /^ERROR/.test(l)) || String(e.message || e).split('\n')[0]).slice(0, 160); }
    OFF.busy = ''; await loadOffline(); mark(); redrawDownloads();
    if (failed) say(`Could not download “${x.title}”: ${failed}`, 6000); else if (!OFF.queue.length) say('Downloaded. It is in Library, Downloads.');
    pumpOffline();
  }
  async function unkeep(id) { try { await api.muOfflineRemove(id); await loadOffline(); mark(); redrawDownloads(); say('Download removed'); } catch (e) { say('Could not remove it: ' + e.message); } }

  // ---------- sleep timer and speed ----------
  let sleepT = 0;
  function setSleep(min) {
    clearTimeout(sleepT); M.sleepAt = min === -1 ? -1 : min ? Date.now() + min * 60000 : 0;
    if (min > 0) sleepT = setTimeout(() => { M.sleepAt = 0; audio.pause(); say('Sleep timer: stopped'); }, min * 60000);
    say(min === -1 ? 'Stops at the end of this song' : min ? `Stops in ${min} minutes` : 'Sleep timer off');
  }
  const tick_ = (on) => (on ? '✓ ' : '');
  const sleepMenu = (e) => menu(e, [...[5, 10, 15, 30, 45, 60].map((m) => [`${m} minutes`, () => setSleep(m)]), [tick_(M.sleepAt === -1) + 'End of this song', () => setSleep(-1)], ['Turn off', () => setSleep(0)]]);
  const speedMenu = (e) => menu(e, [0.5, 0.75, 1, 1.25, 1.5, 2].map((v) => [tick_(M.speed === v) + (v === 1 ? 'Normal' : v + '×'), () => { M.speed = v; audio.defaultPlaybackRate = audio.playbackRate = v; }]));
  function watchIt() {
    const x = M.now, at = audio.currentTime || M.resume?.at || 0; leave();
    openVideo({ id: x.id, title: x.title, channel: x.artist || x.sub });
    if (at > 5) video.addEventListener('loadedmetadata', () => { video.currentTime = at; }, { once: true });
  }
  async function rate(kind) {
    if (!M.now) return; if (!signed()) return say('Sign in to rate songs.');
    const was = M.rating, want = was === kind ? '' : kind; M.rating = want; paintBar();
    try { await api.rate(M.now.id, want || 'none'); } catch (er) { M.rating = was; paintBar(); say('Could not rate this song: ' + er.message); }
  }

  // ---------- small menus ----------
  function menu(e, items) {
    $('#mu-menu-pop')?.remove();
    if (fingerOn()) return void askMenu(items.map(([l], i) => ({ id: String(i), label: l }))).then((k) => k != null && items[+k][1]());
    const m = el(`<div id="mu-menu-pop">${items.map(([l], i) => `<button data-k="${i}">${esc(l)}</button>`).join('')}</div>`);
    root.append(m);
    const x = Math.min(e.clientX, innerWidth - m.offsetWidth - 8), y = e.clientY + m.offsetHeight + 8 > innerHeight ? e.clientY - m.offsetHeight : e.clientY;
    m.style.left = Math.max(8, x) + 'px'; m.style.top = Math.max(8, y) + 'px';
    const close = (ev) => { if (ev && m.contains(ev.target)) return; m.remove(); document.removeEventListener('mousedown', close, true); };
    m.onclick = (ev) => { ev.stopPropagation(); const b = ev.target.closest('[data-k]'); if (!b) return; close(); items[+b.dataset.k][1](); };
    document.addEventListener('mousedown', close, true);
  }
  // moves a song that is still to come; it stays after the one playing
  let dragFrom = -1;
  function move(from, to) {
    to = Math.max(to, M.idx + 1);
    if (from <= M.idx || from === to || !M.queue[from] || !M.queue[to]) return;
    const [t] = M.queue.splice(from, 1);
    M.queue.splice(to, 0, t);
    if (M.panel === 'queue') panel('queue');
  }

  // ---------- your library: saving, playlists, downloads ----------
  const needSignIn = (why) => { if (signed()) return false; promptLogin(why); return true; };
  async function addTo(p, tracks) {
    try { for (const t of tracks.slice(0, 100)) await api.addToPlaylist(p.id, t.id); say(tracks.length > 1 ? `${Math.min(100, tracks.length)} songs saved to ${p.title}` : 'Saved to ' + p.title); }
    catch (er) { say('Could not save: ' + er.message); }
  }
  async function makePlaylist(tracks = []) {
    if (needSignIn('Sign in to make playlists.')) return false;
    const name = await askText('New playlist', '', 'Create'); if (!name) return false;
    const who = await askMenu([{ id: 'PRIVATE', label: 'Private: only you' }, { id: 'UNLISTED', label: 'Unlisted: anyone with the link' }, { id: 'PUBLIC', label: 'Public: anyone can find it' }]); if (!who) return false;
    try { await api.createPlaylist(name, tracks.slice(0, 100).map((t) => t.id), who); say(`Made “${name}”`); return true; }
    catch (er) { say('Could not make the playlist: ' + er.message); return false; }
  }
  async function pickPlaylist(e, tracks) {
    if (needSignIn('Sign in to save songs to playlists.')) return;
    let pls; try { pls = await api.mePlaylists(); } catch (er) { return say(er.message); }
    menu(e, [['New playlist…', () => makePlaylist(tracks)], ...pls.filter((p) => !['WL', 'LL'].includes(p.id)).slice(0, 40).map((p) => [p.title, () => addTo(p, tracks)])]);
  }
  function songMenu(e, it, o = {}) {
    const own = e.target.closest?.('[data-own]')?.dataset.own, rowEl = e.target.closest?.('.mu-row'), at = rowEl?.dataset.q;
    const items = [['Start mix', () => playList([it], 0)], ['Play next', () => enqueue([it], true)], ['Add to queue', () => enqueue([it], false)],
      ['Save to playlist…', () => pickPlaylist(e, [it])],
      OFF.ids.has(it.id) ? ['Remove download', () => unkeep(it.id)] : ['Download', () => keep([it])],
      ['Save as a file', () => startDownload('audio', {}, { id: it.id, title: it.title })]];
    if (at != null && +at !== M.idx) items.push(['Remove from queue', () => { M.queue.splice(+at, 1); if (+at < M.idx) M.idx--; panel('queue'); keepQueue(); }]);
    if (own) items.push(['Remove from playlist', async () => { try { await api.removeFromPlaylist(own, it.id); rowEl?.remove(); say('Removed from the playlist'); } catch (er) { say('Could not remove: ' + er.message); } }]);
    if (it.albumId) items.push(['Go to album', () => open('album', { id: it.albumId, title: '' })]);
    if (it.artistId) items.push(['Go to artist', () => open('artist', { id: it.artistId, title: it.artist })]);
    if (o.now) items.push(['Watch the video', watchIt], ['Sleep timer…', () => sleepMenu(e)], [`Speed (${M.speed === 1 ? 'normal' : M.speed + '×'})…`, () => speedMenu(e)]);
    items.push(['Copy link', () => copy(`https://music.youtube.com/watch?v=${it.id}`)]);
    menu(e, items);
  }

  // ---------- player bar and now-playing page ----------
  function buildBar() {
    barEl.innerHTML = `<div id="mu-prog"><input type="range" min="0" max="1000" value="0" step="1" aria-label="Seek"></div>
      <div class="mu-bar"><div class="mu-ctl"><button data-a="prev" title="Previous">${I.prev}</button><button data-a="play" class="big" title="Play / pause">${I.play}</button><button data-a="next" title="Next">${I.next}</button><span class="mu-time">0:00 / 0:00</span></div>
      <div class="mu-mid"><div class="mu-now" data-a="page"><div class="mu-th">${thumb('')}</div><div class="mu-tx"><b></b><span></span></div></div><button data-a="dislike" title="Dislike">${I.dislike}</button><button data-a="like" title="Like">${I.like}</button><button data-a="more" title="More">${I.dots}</button></div>
      <div class="mu-end"><span class="mu-vol"><input type="range" min="0" max="1" step="0.02" value="${store.get('mu.vol', 1)}" aria-label="Volume"><button data-a="mute" title="Mute">${I.vol}</button></span><button data-a="repeat" title="Repeat">${I.repeat}</button><button data-a="shuffle" title="Shuffle">${I.shuffle}</button><button data-a="page" title="Open player" class="mu-chev">${I.up}</button></div></div>`;
    barEl.onclick = (e) => {
      const a = e.target.closest('[data-a]'); if (!a) { if (e.target.closest('.mu-bar') && !e.target.closest('input')) panel(M.panel ? '' : 'queue'); return; }
      ({ prev, next: () => next(false), play: toggle, page: () => panel(M.panel ? '' : 'queue'), like: () => rate('like'), dislike: () => rate('dislike'), more: () => M.now && songMenu(e, M.now, { now: true }),
        mute: () => { audio.muted = !audio.muted; paintBar(); },
        shuffle: () => { M.shuffle = !M.shuffle; paintBar(); }, repeat: () => { M.repeat = { off: 'all', all: 'one', one: 'off' }[M.repeat]; paintBar(); } }[a.dataset.a] || (() => {}))();
    };
    const seek = $('#mu-prog input', barEl);
    seek.oninput = () => { if (isFinite(audio.duration)) audio.currentTime = (seek.value / 1000) * audio.duration; };
    $('.mu-vol input', barEl).oninput = (e) => { audio.volume = +e.target.value; audio.muted = false; store.set('mu.vol', +e.target.value); paintBar(); };
    audio.volume = store.get('mu.vol', 1);
  }
  function paintBar() {
    const t = M.now, b = barEl; b.hidden = !t; root.classList.toggle('has-bar', !!t); if (!t) return;
    $('.mu-now b', b).textContent = t.title; $('.mu-now span', b).textContent = [t.artist || t.sub, t.album?.name].filter(Boolean).join(' • ');
    const th = $('.mu-now .mu-th', b); if (th.dataset.src !== t.thumb) { th.dataset.src = t.thumb; th.innerHTML = thumb(t.thumb); }
    $('[data-a=play]', b).innerHTML = audio.paused ? I.play : I.pause;
    $('[data-a=mute]', b).innerHTML = audio.muted || !audio.volume ? I.mute : I.vol;
    $('[data-a=shuffle]', b).classList.toggle('on', M.shuffle);
    const rep = $('[data-a=repeat]', b); rep.classList.toggle('on', M.repeat !== 'off'); rep.title = 'Repeat: ' + M.repeat; rep.innerHTML = M.repeat === 'one' ? I.one : I.repeat;
    $('[data-a=like]', b).classList.toggle('on', M.rating === 'like'); $('[data-a=dislike]', b).classList.toggle('on', M.rating === 'dislike');
    $('.mu-chev', b).innerHTML = M.panel ? I.down : I.up;
  }
  function tick() {
    if (!barEl || !M.now) return; const d = audio.duration, c = audio.currentTime || 0;
    $('.mu-time', barEl).textContent = fmt(c) + ' / ' + fmt(isFinite(d) ? d : 0);
    if (isFinite(d) && d > 0) { const r = $('#mu-prog input', barEl); if (document.activeElement !== r) r.value = Math.round((c / d) * 1000); r.style.setProperty('--p', (c / d) * 100 + '%'); }
  }
  audio.addEventListener('timeupdate', tick); audio.addEventListener('play', paintBar); audio.addEventListener('pause', paintBar); audio.addEventListener('ended', () => { if (loaded === M.now?.id) next(true); });
  audio.addEventListener('error', () => { if (audio.error && audio.error.code === 4 && /not.?supported|no supported streams/i.test(audio.error.message || '')) return; /* a format that cannot be played: start() asks for another one */ if (M.now && audio.src) { /* a dead stream: ask again once */ if (!audio._retried) { audio._retried = true; const at = audio.currentTime; start().then(() => { audio.currentTime = at; }); } } });
  audio.addEventListener('playing', () => { audio._retried = false; });

  // The big artwork on the left of the now-playing page.
  function paintStage() {
    const s = panelEl && $('.mu-stage', panelEl); if (!s || !M.now) return;
    if (s.dataset.id !== M.now.id) { s.dataset.id = M.now.id; s.innerHTML = thumb(M.now.thumb); }
  }
  async function panel(kind) {
    M.panel = kind; panelEl.hidden = !kind; root.classList.toggle('has-panel', !!kind); paintBar(); scrolled(); if (!kind) return;
    if (!M.now) { M.panel = ''; panelEl.hidden = true; root.classList.remove('has-panel'); return; }
    if (!$('.mu-stage', panelEl)) {
      panelEl.innerHTML = `<div class="mu-stage"></div><div class="mu-pside"><div class="mu-tabs"><button data-p="queue">UP NEXT</button><button data-p="lyrics">LYRICS</button><button data-p="related">RELATED</button></div><div class="mu-pbody"></div></div>`;
      $('.mu-tabs', panelEl).onclick = (e) => { const b = e.target.closest('[data-p]'); if (b) panel(b.dataset.p); };
      swipes($('.mu-stage', panelEl), { left: () => next(false), right: prev, down: () => panel('') });
      for (const ev of ['wheel', 'touchmove']) $('.mu-pbody', panelEl).addEventListener(ev, () => { lyrTouched = Date.now(); }, { passive: true }); // reading ahead: stop following for a moment
    }
    paintStage();
    for (const b of panelEl.querySelectorAll('[data-p]')) b.classList.toggle('on', b.dataset.p === kind);
    const body = $('.mu-pbody', panelEl), id = M.now.id, stale = () => !M.now || M.now.id !== id || M.panel !== kind;
    body.dataset.kind = kind;
    if (kind === 'queue') {
      const n = reg(M.queue), from = Math.max(0, M.idx);
      body.innerHTML = `<div class="mu-qhead"><label class="mu-auto"><span><b>Autoplay</b><small>Keeps adding similar songs</small></span><span class="sw"><input type="checkbox"${autoplay() ? ' checked' : ''}><i></i></span></label><button class="mu-pill line">Save queue</button></div><div class="mu-chips mu-tuners"></div>${M.queue.slice(from).map((t) => row(t, n, { line: t.artist || t.sub })).join('') || '<p class="mu-desc">Nothing queued.</p>'}`;
      $('.mu-auto input', body).onchange = (e) => { store.set('mu.autoplay', e.target.checked); if (e.target.checked && M.now) extend(M.now); };
      $('.mu-qhead button', body).onclick = (e) => { e.stopPropagation(); pickPlaylist(e, M.queue); };
      paintTuners($('.mu-tuners', body));
      body.querySelectorAll('.mu-row').forEach((r, i) => {
        r.dataset.q = from + i; r.draggable = i > 0;
        r.ondragstart = (e) => { dragFrom = from + i; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/x-q', r.dataset.q); };
        r.ondragover = (e) => { if (e.dataTransfer.types.includes('text/x-q')) { e.preventDefault(); r.classList.add('drop'); r.classList.toggle('below', i === 0 || dragFrom < from + i); } };
        r.ondragleave = () => r.classList.remove('drop');
        r.ondrop = (e) => { e.preventDefault(); move(+e.dataTransfer.getData('text/x-q'), +r.dataset.q); };
        if (!i) return;
        const grip = el('<span class="mu-grip" title="Drag to reorder" aria-hidden="true">≡</span>'); r.append(grip);
        fingerDrag(grip, r, '.mu-pbody .mu-row', (t) => { t.classList.add('drop'); t.classList.toggle('below', +t.dataset.q === from || from + i < +t.dataset.q); }, (t) => move(from + i, +t.dataset.q));
      });
      mark(); return;
    }
    body.innerHTML = '<div class="mu-skel"></div>';
    try {
      if (kind === 'lyrics') {
        const l = await api.muLyrics(id); if (stale()) return;
        if (l.lines) { // words that light up as they are sung; choosing a line jumps to it
          body.innerHTML = `<div class="mu-lines">${l.lines.map((x) => `<button data-t="${x.t}">${esc(x.text || '♪')}</button>`).join('')}</div><p class="mu-ss">${esc(l.source)}</p>`;
          lyr = { id, lines: l.lines, at: -1 };
          $('.mu-lines', body).onclick = (e) => { const b = e.target.closest('[data-t]'); if (!b) return; e.stopPropagation(); lyrTouched = 0; if (!audio.getAttribute('src')) M.resume = { id, at: +b.dataset.t }; else audio.currentTime = +b.dataset.t; if (audio.paused) toggle(); };
          follow();
        } else body.innerHTML = l.text ? `<pre class="mu-lyr">${esc(l.text)}</pre><p class="mu-ss">${esc(l.source)}</p>` : '<p class="mu-desc">No lyrics for this song.</p>';
      }
      else { const r = await api.muRelated(id); if (stale()) return; body.replaceChildren(...r.sections.map(shelf).filter(Boolean)); if (!r.sections.length) body.innerHTML = '<p class="mu-desc">Nothing related to this song.</p>'; body.querySelectorAll('.mu-shelf').forEach(paintArrows); }
    } catch { if (!stale()) body.innerHTML = `<p class="mu-desc">Could not load ${kind === 'lyrics' ? 'lyrics' : 'related songs'}.</p>`; }
  }

  function follow() {
    if (!lyr || M.panel !== 'lyrics' || lyr.id !== M.now?.id || loaded !== lyr.id) return;
    const body = $('.mu-pbody', panelEl), lines = body.querySelectorAll('.mu-lines button'); if (!lines.length) return;
    const at = (audio.currentTime || 0) + 0.25; let i = -1; while (i + 1 < lyr.lines.length && lyr.lines[i + 1].t <= at) i++;
    if (i === lyr.at && lines[Math.max(0, i)].classList.contains('on')) return;
    lyr.at = i; lines.forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('past', k < i); });
    if (i >= 0 && Date.now() - lyrTouched > 4000) body.scrollBy({ top: lines[i].getBoundingClientRect().top - body.getBoundingClientRect().top - body.clientHeight * 0.4, behavior: 'smooth' });
  }
  async function paintTuners(host) {
    const x = M.now; if (!x) return;
    if (!tuners.id) tuners = { id: x.id, list: [], on: '', load: api.muTuners(x.id).catch(() => []) };
    const mine = tuners; mine.list = await mine.load;
    if (mine !== tuners || !host.isConnected || !tuners.list.length) return;
    host.replaceChildren(...[{ title: 'All' }, ...tuners.list].map((c) => {
      const b = el(`<button class="mu-chip${(c.playlistId ? c.title === tuners.on : !tuners.on) ? ' on' : ''}">${esc(c.title)}</button>`);
      b.onclick = (e) => { e.stopPropagation(); tune(c); };
      return b;
    }));
  }
  async function tune(c) {
    const seed = tuners.id, now = M.now; if (!seed || !now) return;
    try {
      const r = c.playlistId ? await api.muTune(seed, c.playlistId, c.params) : await api.muUpNext(seed);
      if (M.now !== now) return;
      const more = r.items.filter((x) => x.id !== now.id); if (!more.length) return say('Nothing there.');
      M.queue = [now, ...more]; M.idx = 0; tuners.on = c.playlistId ? c.title : ''; keepQueue(); if (M.panel === 'queue') panel('queue');
    } catch (e) { say('Could not change the queue: ' + e.message); }
  }

  // Sideways and up or down swipes with one finger.
  function swipes(node, on) {
    let s = null;
    node.addEventListener('touchstart', (e) => { s = e.touches.length === 1 && !e.target.closest('input') ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }, { passive: true });
    node.addEventListener('touchend', (e) => {
      if (!s) return; const dx = e.changedTouches[0].clientX - s.x, dy = e.changedTouches[0].clientY - s.y; s = null;
      if (Math.abs(dx) > 70 && Math.abs(dx) > 1.5 * Math.abs(dy)) on[dx < 0 ? 'left' : 'right']?.(e);
      else if (Math.abs(dy) > 70 && Math.abs(dy) > 1.5 * Math.abs(dx)) on[dy < 0 ? 'up' : 'down']?.(e);
    }, { passive: true });
  }

  // ---------- clicks ----------
  function clicks(e) {
    const nav = e.target.closest('[data-nav]');
    if (nav) { const n = JSON.parse(nav.dataset.nav); return open('browse', n); }
    const rowEl = e.target.closest('.mu-row');
    if (rowEl) {
      const it = dataOf(rowEl);
      if (e.target.closest('[data-menu]')) return it.kind === 'song' ? songMenu(e, it) : menu(e, [['Open', () => open(it.kind, it)], ['Play', () => playCollection(it)]]);
      if (rowEl.dataset.q != null) { M.idx = +rowEl.dataset.q; return start(); }
      if (it.kind === 'artist') return open('artist', it);
      if (it.kind === 'album' || it.kind === 'playlist') return open(it.kind, it);
      const list = lists.get(+rowEl.dataset.n) || []; const i = list.findIndex((x) => x.id === it.id);
      return playList(list.length ? list : [it], Math.max(0, i));
    }
    const main = e.target.closest('.mu-tc-main');
    if (main && !e.target.closest('.mu-act')) { const it = dataOf(main); return it.kind === 'song' ? playList([it], 0) : open(it.kind, it); }
    const c = e.target.closest('.mu-card'); if (!c) return; const it = dataOf(c);
    if (it.kind === 'song') return playList([it], 0);
    if (e.target.closest('[data-play]')) return playCollection(it);
    if (it.kind === 'artist') return open('artist', it);
    open(it.kind === 'album' ? 'album' : 'playlist', it);
  }

  // Right-click, or press and hold, on a song, album, playlist or artist.
  function itemMenu(e) {
    const at = e.target.closest('.mu-row, .mu-card, .mu-tc-main'); if (!at) return;
    const it = dataOf(at); if (!it) return; e.preventDefault(); e.stopPropagation();
    if (it.kind === 'song') return songMenu(e, it);
    const items = [['Open', () => open(it.kind, it)]];
    if (it.kind !== 'artist') items.push(['Play', () => playCollection(it)]);
    menu(e, items);
  }

  // ---------- sidebar: your playlists, or a nudge to sign in ----------
  let plsFor = null;
  async function sidebarLists() {
    const box = $('#mu-plists', root), who = signed();
    if (plsFor === who) return; plsFor = who;
    if (!who) {
      box.innerHTML = '<button class="mu-signin">Sign in</button><p>Sign in to see your playlists and liked songs.</p>';
      $('.mu-signin', box).onclick = (e) => { e.stopPropagation(); $('#acct-btn')?.click(); };
      return;
    }
    box.innerHTML = '';
    try {
      const lib = await api.muLibrary();
      const all = [lib.liked || { kind: 'playlist', id: 'LM', auth: true, title: 'Liked music', sub: 'Auto playlist' }, ...lib.playlists];
      box.innerHTML = all.slice(0, 40).map((p) => `<button class="mu-pl" data-i="${pack(p)}"><b>${esc(p.title)}</b><span>${esc(p.sub || 'Playlist')}</span></button>`).join('');
      box.onclick = (e) => { const b = e.target.closest('.mu-pl'); if (b) open('playlist', dataOf(b)); };
    } catch { plsFor = null; }
  }

  // ---------- on and off ----------
  function enter() {
    if (M.on) return; M.on = true;
    try { const v = $('#video'); if (v && !v.paused) v.pause(); } catch {}
    document.body.classList.add('music-on'); root.hidden = false; store.set('mu.on', true);
    sidebarLists();
    if (!pageEl.firstChild) tab(M.tab); paintBar();
    loadOffline().then(() => { mark(); bringBack(); });
  }
  function leave() {
    if (!M.on) return; keepQueue(); M.on = false; audio.pause(); audio.removeAttribute('src'); audio.load(); M.now = null; M.queue = []; M.idx = -1; loadSeq++; panel(''); $('#mu-menu-pop')?.remove();
    barEl.hidden = true; root.classList.remove('has-bar'); document.body.classList.remove('music-on'); root.hidden = true; store.set('mu.on', false);
    try { navigator.mediaSession.metadata = null; } catch {}
  }
  const toggleMode = () => (M.on ? leave() : enter());

  function init() {
    const side = [['home', 'Home'], ['explore', 'Explore'], ['library', 'Library']].map(([k, l]) => `<button data-tab="${k}" data-label="${l}"></button>`).join('');
    root = el(`<div id="music" hidden>
      <div id="mu-body">
        <aside id="mu-left"><div class="mu-brand"><button id="mu-menu" class="mu-ib" title="Menu" aria-label="Menu">${I.menu}</button><div class="mu-logo">${I.note}<span>Music</span></div></div>
          <nav id="mu-side">${side}<div id="mu-plists"></div></nav></aside>
        <div id="mu-main">
          <header id="mu-top"><button id="mu-back" class="mu-ib" title="Back" aria-label="Back" hidden>${I.left}</button>
            <div class="mu-search">${I.search}<input id="mu-q" placeholder="Search songs, albums, artists, podcasts" autocomplete="off" spellcheck="false"></div><span class="grow"></span>
            <button id="mu-off" class="mu-pill" title="Back to YouTube">${I.video}<span>Video</span></button></header>
          <main id="mu-page"></main><section id="mu-panel" hidden></section>
        </div>
      </div><footer id="mu-player" hidden></footer></div>`);
    document.body.append(root);
    pageEl = $('#mu-page', root); barEl = $('#mu-player', root); panelEl = $('#mu-panel', root);
    buildBar(); markNav(); $('#mu-main', root).addEventListener('click', clicks); root.addEventListener('contextmenu', itemMenu);
    new ResizeObserver(() => fitShelves()).observe(pageEl);
    pageEl.addEventListener('scroll', scrolled, { passive: true });
    // the sidebar narrows by itself in a small window; the menu button chooses in a large one
    const narrow = matchMedia('(max-width: 935px)'), paintMini = () => root.classList.toggle('mini', narrow.matches || store.get('mu.mini', false));
    narrow.addEventListener('change', paintMini); paintMini();
    $('#mu-menu', root).onclick = () => { const on = root.classList.toggle('mini'); if (!narrow.matches) store.set('mu.mini', on); };
    $('#mu-side', root).addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) tab(b.dataset.tab); });
    $('#mu-off', root).onclick = leave; $('#mu-back', root).onclick = back;
    const q = $('#mu-q', root), drop = el('<div id="mu-suggest" hidden></div>'); $('.mu-search', root).append(drop);
    let seq = 0, dropT = 0, pick = -1;
    const past = () => store.get('mu.searches', []);
    const hide = () => { drop.hidden = true; pick = -1; seq++; };
    const search = (text) => { const v = text.trim(); if (!v) return; store.set('mu.searches', [v, ...past().filter((x) => x !== v)].slice(0, 20)); q.value = v; hide(); q.blur(); open('search', { q: v }); };
    const show = (rows) => { drop.hidden = !rows.length; pick = -1; drop.innerHTML = rows.map(([text, kind]) => `<div class="mu-sg" data-q="${esc(text)}">${kind === 'past' ? I.lib : I.search}<span>${esc(text)}</span>${kind === 'past' ? '<button title="Remove from past searches" aria-label="Remove">×</button>' : ''}</div>`).join(''); };
    const suggest = () => {
      const v = q.value.trim(), my = ++seq; clearTimeout(dropT);
      const mine = past().filter((x) => !v || x.toLowerCase().startsWith(v.toLowerCase())).slice(0, v ? 3 : 8).map((x) => [x, 'past']);
      show(mine);
      if (v) dropT = setTimeout(async () => { try { const s = await api.suggest(v); if (my === seq) show([...mine, ...s.filter((x) => !mine.some(([m]) => m === x)).slice(0, 8).map((x) => [x, 'new'])]); } catch {} }, 180);
    };
    q.addEventListener('input', suggest); q.addEventListener('focus', suggest); q.addEventListener('blur', () => setTimeout(() => { if (document.activeElement !== q) hide(); }, 200));
    drop.addEventListener('pointerdown', (e) => e.preventDefault()); // keep the box focused while choosing
    drop.addEventListener('click', (e) => {
      e.stopPropagation(); const r = e.target.closest('.mu-sg'); if (!r) return;
      if (e.target.closest('button')) { store.set('mu.searches', past().filter((x) => x !== r.dataset.q)); return suggest(); }
      search(r.dataset.q);
    });
    q.addEventListener('keydown', (e) => {
      const rows = [...drop.querySelectorAll('.mu-sg')];
      if (e.key === 'Enter') return search(pick >= 0 && rows[pick] ? rows[pick].dataset.q : q.value);
      if (e.key === 'Escape') { e.stopPropagation(); hide(); return q.blur(); }
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && rows.length) { e.preventDefault(); pick = (pick + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length; rows.forEach((r, i) => r.classList.toggle('on', i === pick)); }
    });
    swipes(barEl, { left: () => next(false), right: prev, up: () => panel(M.panel || 'queue') });
    audio.addEventListener('timeupdate', () => { follow(); if (Date.now() - keptAt > 5000) keepQueue(); });
    audio.addEventListener('pause', keepQueue); window.addEventListener('pagehide', keepQueue);
    const keys = (e) => { // the rest of the player's keys; true when one was used
      const k = e.key.toLowerCase();
      if (k === 'arrowright') audio.currentTime += 5;
      else if (k === 'arrowleft') audio.currentTime -= 5;
      else if (k === 'k') toggle();
      else if (e.shiftKey && k === 'n') next(false);
      else if (e.shiftKey && k === 'p') prev();
      else if (k === 'm') { audio.muted = !audio.muted; paintBar(); }
      else if (k === 's') { M.shuffle = !M.shuffle; paintBar(); say('Shuffle ' + (M.shuffle ? 'on' : 'off')); }
      else if (k === 'r') { M.repeat = { off: 'all', all: 'one', one: 'off' }[M.repeat]; paintBar(); say('Repeat: ' + M.repeat); }
      else if (k === '/') $('#mu-q', root).focus();
      else if (k === '?') showShortcuts();
      else return false;
      return true;
    };
    document.addEventListener('keydown', (e) => {
      if (!M.on) return; const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName || '')) && e.target.type !== 'range';
      if (e.key === ' ' && !typing) { e.preventDefault(); toggle(); }
      else if (e.key === 'ArrowRight' && e.altKey) next(false); else if (e.key === 'ArrowLeft' && e.altKey) prev();
      else if (!typing && !e.ctrlKey && !e.metaKey && !e.altKey && keys(e)) { e.preventDefault(); e.stopPropagation(); }
      else if (e.key === 'Escape' && !typing) { if ($('#hmodal')) $('#hmodal').remove(); else if ($('#mu-menu-pop')) $('#mu-menu-pop').remove(); else if (M.panel) panel(''); else if (M.stack.length) back(); }
    }, true);
    const btn = el(`<button id="music-btn" title="Music mode" aria-label="Music mode">${I.note}</button>`);
    btn.onclick = toggleMode; const top = $('#top'); top.insertBefore(btn, $('#perf-chip') || $('#bell-btn'));
    if (store.get('mu.on', false)) enter();
  }
  const media = (c) => { if (!M.on || !M.now) return false; if (c === 'toggle') toggle(); else if (c === 'next') next(false); else if (c === 'prev') prev(); else return false; return true; };
  window.musicMode = { toggle: toggleMode, enter, leave, active: () => M.on, media, state: () => ({ paused: audio.paused, t: audio.currentTime, err: audio.error ? audio.error.code : 0, src: !!audio.src, from: audio.src.split(':')[0], speed: audio.playbackRate, id: M.now?.id || '', idx: M.idx, queued: M.queue.length }), play: (id, title) => playList([{ id, title: title || id, sub: '', thumb: '' }], 0) };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
