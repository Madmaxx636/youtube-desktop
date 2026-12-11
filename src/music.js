// Music mode: one click turns the whole window into a YouTube Music style app (Home, Explore, Library, search, albums, artists, playlists,
// a player bar, a queue and lyrics) until it is switched off. It plays through its own <audio>, so the video player is left alone (and paused).
(() => {
  const P = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">${d}</svg>`;
  const I = {
    play: P('<path d="M8 5v14l11-7z"/>'), pause: P('<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>'),
    next: P('<path d="M6 6l9 6-9 6zM16 6h2v12h-2z"/>'), prev: P('<path d="M18 6l-9 6 9 6zM6 6h2v12H6z"/>'),
    shuffle: P('<path d="M16 3h5v5l-2-2-4 4-1.4-1.4L17.6 4.6zM3 6h4l9 12h5v-2l-2 2zM3 18h4l2-3-1.4-1.9L6 16H3z"/>'),
    repeat: P('<path d="M7 7h10v3l4-4-4-4v3H5v6h2zM17 17H7v-3l-4 4 4 4v-3h12v-6h-2z"/>'),
    like: P('<path d="M2 21h4V9H2zM22 10c0-1.1-.9-2-2-2h-6l1-4.6v-.3c0-.4-.2-.8-.4-1.1L13.6 1 7.3 7.3C7.1 7.5 7 7.8 7 8v11c0 1.1.9 2 2 2h9c.8 0 1.5-.5 1.8-1.2l3-7c.1-.2.2-.5.2-.8z"/>'),
    home: P('<path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3z"/>'), explore: P('<path d="M12 2a10 10 0 100 20 10 10 0 000-20zm3.5 6.5l-2 5-5 2 2-5z"/>'),
    lib: P('<path d="M4 4h2v16H4zM8 4h2v16H8zM12.5 4.5l1.9-.5 4 15.5-1.9.5z"/>'), search: P('<path d="M15.5 14h-.8l-.3-.3A6.5 6.5 0 109.5 16a6.5 6.5 0 004.2-1.6l.3.3v.8l5 5 1.5-1.5zm-6 0a4.5 4.5 0 110-9 4.5 4.5 0 010 9z"/>'),
    queue: P('<path d="M3 6h12v2H3zM3 10h12v2H3zM3 14h8v2H3zM17 12v7l5-3.5z"/>'), video: P('<path d="M4 6h11a2 2 0 012 2v2l5-3v10l-5-3v2a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z"/>'),
    vol: P('<path d="M3 9v6h4l5 5V4L7 9zM16.5 12A4.5 4.5 0 0014 8v8a4.5 4.5 0 002.5-4z"/>'), note: P('<path d="M12 3v10.6A4 4 0 1014 17V7h4V3z"/>'),
  };
  const api = window.api, $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
  const say = (m) => { try { toast(m); } catch {} };
  const signed = () => { try { return !!signedIn(); } catch { return false; } };

  const M = { on: false, tab: 'home', stack: [], queue: [], idx: -1, now: null, shuffle: false, repeat: 'off', radio: false, panel: '', token: 0 };
  const audio = new Audio(); audio.preload = 'auto';
  let root, pageEl, barEl, panelEl, loadSeq = 0;

  const thumb = (u) => (u ? `<img src="${esc(u)}" alt="" loading="lazy" onerror="this.classList.add('noimg')">` : '<img class="noimg" alt="">');
  const fmt = (s) => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const dataOf = (el) => { const t = el.closest('[data-i]'); return t ? JSON.parse(t.dataset.i) : null; };
  const pack = (it) => esc(JSON.stringify({ kind: it.kind, id: it.id, title: it.title, sub: it.sub, thumb: it.thumb, auth: it.auth || undefined }));

  // ---------- pages ----------
  async function fill(host, load, render) {
    host.innerHTML = '<div class="mu-skel"></div>';
    try { const r = await load(); host.innerHTML = ''; const out = render(r); host.append(...[].concat(out).filter(Boolean)); mark(); requestAnimationFrame(fitShelves); }
    catch (e) { host.innerHTML = ''; const d = document.createElement('div'); d.className = 'mu-empty'; d.innerHTML = `<h3>Could not load this</h3><p>${esc(e.message || e)}</p><button class="mu-pill">Try again</button>`; d.querySelector('button').onclick = () => fill(host, load, render); host.append(d); }
  }
  const el = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; };
  function card(it) {
    const round = it.kind === 'artist' ? ' round' : '';
    return `<div class="mu-card${round}" data-i="${pack(it)}"><div class="mu-art">${thumb(it.thumb)}${it.kind === 'song' ? `<span class="mu-hov">${I.play}</span>` : ''}</div><b>${esc(it.title)}</b><span>${esc(it.sub || (it.kind === 'artist' ? 'Artist' : ''))}</span></div>`;
  }
  function row(it, list, o = {}) {
    return `<div class="mu-row" data-id="${esc(it.id)}" data-i="${pack(it)}" data-n="${list}"><span class="mu-idx">${o.index || ''}</span><div class="mu-th">${thumb(it.thumb)}<span class="mu-hov">${I.play}</span></div><div class="mu-tx"><b>${esc(it.title)}</b><span>${esc(it.sub)}</span></div><span class="mu-dur">${esc(it.duration || '')}</span></div>`;
  }
  const lists = new Map(); let listN = 0;   // song lists that rows point at (by number), so a click knows which queue to build
  const reg = (tracks) => { lists.set(++listN, tracks); if (lists.size > 40) lists.delete(lists.keys().next().value); return listN; };
  function shelf(s) {
    if (!s.items.length) return null;
    const songs = s.items.filter((x) => x.kind === 'song');
    const asRows = songs.length === s.items.length && s.items.length > 4;
    const n = asRows ? reg(songs) : 0;
    const d = el(`<section class="mu-shelf"><div class="mu-shead"><div class="mu-sht"><h2>${esc(s.title || '')}</h2>${s.sub ? `<p class="mu-ss">${esc(s.sub)}</p>` : ''}</div><button class="mu-arrow" data-dir="-1" title="Back" hidden>‹</button><button class="mu-arrow" data-dir="1" title="More" hidden>›</button></div><div class="mu-track ${asRows ? 'mu-cols' : 'mu-scroll'}">${asRows ? s.items.slice(0, 24).map((it, i) => row(it, n)).join('') : s.items.map(card).join('')}</div></section>`);
    if (asRows) d.dataset.list = n;
    const track = d.querySelector('.mu-track');
    for (const b of d.querySelectorAll('.mu-arrow')) b.onclick = () => { const gap = parseFloat(getComputedStyle(track).columnGap) || 0; track.scrollBy({ left: +b.dataset.dir * (track.clientWidth + gap), behavior: 'smooth' }); setTimeout(() => paintArrows(d), 600); };
    return d;
  }
  // Shelves fit the window exactly: as many whole cards as there is room for, no scrollbar, and the arrows page through the rest (like YouTube Music on a computer).
  function paintArrows(sec) {
    const t = sec.querySelector('.mu-track'); if (!t) return;
    const [back, more] = sec.querySelectorAll('.mu-arrow');
    back.hidden = more.hidden = t.scrollWidth <= t.clientWidth + 2;
    back.disabled = t.scrollLeft <= 2; more.disabled = t.scrollLeft + t.clientWidth >= t.scrollWidth - 2;
  }
  function fitShelves() {
    if (!pageEl) return;
    const w = pageEl.clientWidth - 64; if (w <= 0) return;
    const cards = Math.max(2, Math.floor((w + 18) / (176 + 18))), cols = Math.max(1, Math.floor((w + 24) / (300 + 24)));
    pageEl.style.setProperty('--mu-n', cards); pageEl.style.setProperty('--mu-c', cols);
    for (const sec of pageEl.querySelectorAll('.mu-shelf')) { const t = sec.querySelector('.mu-track'); if (t) t.scrollLeft = 0; paintArrows(sec); }
  }
  const sections = (r) => r.sections.map(shelf);
  function homePage(chip) {
    const host = document.createElement('div');
    const recent = store.get('mu.recent', []);
    const chips = el('<div class="mu-chips"></div>');
    const body = document.createElement('div');
    host.append(chips, body);
    const run = (c) => fill(body, () => api.muHome(c || ''), (r) => {
      if (!c && !chips.children.length) r.chips.forEach((x) => { const b = el(`<button class="mu-chip">${esc(x)}</button>`); b.onclick = () => { chips.querySelectorAll('.on').forEach((e) => e.classList.remove('on')); if (chips._on === x) { chips._on = ''; run(''); } else { chips._on = x; b.classList.add('on'); run(x); } }; chips.append(b); });
      const out = [];
      if (!c && recent.length) out.push(shelf({ title: 'Listen again', items: recent.slice(0, 20) }));
      return out.concat(sections(r));
    });
    run('');
    return host;
  }
  function explorePage() { const h = document.createElement('div'); fill(h, () => api.muExplore(), sections); return h; }
  function libraryPage() {
    const h = document.createElement('div');
    if (!signed()) { h.innerHTML = '<div class="mu-empty"><h3>Sign in to see your library</h3><p>Your liked songs and playlists show up here.</p></div>'; return h; }
    fill(h, async () => { try { return { lib: await api.muLibrary() }; } catch (er) { return { pls: await api.mePlaylists() }; } }, (r) => {
      const rec = store.get('mu.recent', []), out = [];
      if (r.lib) {
        const L = r.lib, liked = L.liked || { kind: 'playlist', id: 'LM', auth: true, title: 'Liked music', sub: 'Auto playlist' };
        out.push(shelf({ title: 'Your library', items: [liked] }));
        if (rec.length) out.push(shelf({ title: 'Recently played', items: rec.slice(0, 20) }));
        for (const [t, k] of [['Playlists', 'playlists'], ['Albums', 'albums'], ['Artists', 'artists']]) if (L[k].length) out.push(shelf({ title: t, items: L[k] }));
        return out;
      }
      const items = r.pls.filter((p) => p.id !== 'WL').map((p) => ({ kind: 'playlist', id: p.id, title: p.id === 'LL' ? 'Liked songs' : p.title, sub: p.meta || 'Playlist', thumb: p.thumb }));
      return [rec.length ? shelf({ title: 'Recently played', items: rec.slice(0, 20) }) : null, shelf({ title: 'Playlists', items })];
    });
    return h;
  }
  function searchPage(q) {
    const h = document.createElement('div'); h.innerHTML = `<h1 class="mu-h1">Results for “${esc(q)}”</h1>`;
    const b = document.createElement('div'); h.append(b);
    fill(b, () => api.muSearch(q), (r) => {
      if (!r.sections.length) return el('<div class="mu-empty"><h3>No results</h3></div>');
      const [top, ...rest] = r.sections, all = rest.flatMap((x) => x.items), seen = new Set(top.items.map((x) => x.kind + x.id));
      const block = (title, items) => { const songs = items.filter((x) => x.kind === 'song'); const n = reg(songs); return el(`<section class="mu-shelf"><h2>${esc(title)}</h2><div class="mu-list">${items.map((t) => row(t, n)).join('')}</div></section>`); };
      const out = [block('Top result', top.items)];
      for (const [name, f] of [['Songs', (x) => x.kind === 'song' && !x.video], ['Videos', (x) => x.kind === 'song' && x.video], ['Albums', (x) => x.kind === 'album'], ['Artists', (x) => x.kind === 'artist'], ['Playlists', (x) => x.kind === 'playlist']]) {
        const items = all.filter((x) => f(x) && !seen.has(x.kind + x.id)); if (items.length) out.push(block(name, items));
      }
      return out;
    });
    return h;
  }
  function header(title, sub, img, round) { return el(`<div class="mu-head"><div class="mu-cover${round ? ' round' : ''}">${thumb(img)}</div><div class="mu-hx"><h1>${esc(title)}</h1><p>${esc(sub || '')}</p><div class="mu-act"></div></div></div>`); }
  function actions(h, tracks) {
    const a = $('.mu-act', h); a.innerHTML = `<button class="mu-pill pri">${I.play}<span>Play</span></button><button class="mu-pill">${I.shuffle}<span>Shuffle</span></button>`;
    a.children[0].onclick = () => tracks.length && playList(tracks, 0);
    a.children[1].onclick = () => { if (!tracks.length) return; M.shuffle = true; paintBar(); playList(tracks, Math.floor(Math.random() * tracks.length)); };
  }
  function trackPage(seed, load, paged) {
    const h = document.createElement('div'); const hd = header(seed.title, seed.sub, seed.thumb); const b = document.createElement('div'); h.append(hd, b);
    fill(b, load, (a) => {
      $('h1', hd).textContent = a.title || seed.title || ''; $('p', hd).textContent = [a.artist, a.sub].filter(Boolean).join(' • ') || seed.sub || '';
      if (a.thumb) $('.mu-cover', hd).innerHTML = thumb(a.thumb);
      if (a.artistId) { $('p', hd).classList.add('link'); $('p', hd).onclick = () => open('artist', { id: a.artistId, title: a.artist }); }
      if (paged && seed.sub) $('p', hd).textContent = seed.sub;
      actions(hd, a.tracks); const n = reg(a.tracks);
      const list = el(`<div class="mu-list">${a.tracks.map((t, i) => row(t, n, { index: i + 1 })).join('')}</div>`), out = [list];
      if (paged && a.next) {   // long lists of your own come in pieces: the button reads the next piece into the same queue
        let cursor = a.next; const more = el('<div class="mu-more"><button class="mu-pill">Show more</button></div>'), btn = $('button', more);
        btn.onclick = async () => {
          btn.disabled = true; btn.textContent = 'Loading…';
          try {
            const r = await api.muPrivate(seed.id, cursor), have = new Set(a.tracks.map((x) => x.id));
            for (const t of r.tracks.filter((x) => !have.has(x.id))) { a.tracks.push(t); list.insertAdjacentHTML('beforeend', row(t, n, { index: a.tracks.length })); }
            cursor = r.next; if (!cursor) more.remove(); else { btn.disabled = false; btn.textContent = 'Show more'; } mark();
          } catch { btn.disabled = false; btn.textContent = 'Try again'; }
        };
        out.push(more);
      }
      if (a.description) out.push(el(`<p class="mu-desc">${esc(a.description)}</p>`));
      return out;
    });
    return h;
  }
  function artistPage(seed) {
    const h = document.createElement('div'); const hd = header(seed.title, '', seed.thumb, true); const b = document.createElement('div'); h.append(hd, b);
    fill(b, () => api.muArtist(seed.id), (a) => {
      $('h1', hd).textContent = a.name || seed.title || ''; $('p', hd).textContent = a.sub || ''; if (a.thumb) $('.mu-cover', hd).innerHTML = thumb(a.thumb);
      const top = a.sections.find((s) => s.items.every((x) => x.kind === 'song'));
      if (top) actions(hd, top.items);
      return [...a.sections.map(shelf), a.description ? el(`<p class="mu-desc">${esc(a.description)}</p>`) : null];
    });
    return h;
  }

  // ---------- navigation ----------
  function show(page) { pageEl.replaceChildren(page); pageEl.scrollTop = 0; markNav(); mark(); requestAnimationFrame(fitShelves); }
  function open(kind, seed) {
    M.stack.push({ kind, seed });
    const make = { album: () => trackPage(seed, () => api.muAlbum(seed.id)), playlist: () => trackPage(seed, () => (seed.auth ? api.muPrivate(seed.id) : api.muPlaylist(seed.id)), seed.auth), artist: () => artistPage(seed), search: () => searchPage(seed.q) }[kind];
    show(make()); $('#mu-back').hidden = false;
  }
  function tab(t) { M.tab = t; M.stack = []; $('#mu-back').hidden = true; show({ home: homePage, explore: explorePage, library: libraryPage }[t]()); }
  function back() { M.stack.pop(); const t = M.stack[M.stack.length - 1]; if (!t) return tab(M.tab); const s = t.seed; M.stack.pop(); open(t.kind, s); }
  const markNav = () => { for (const b of root.querySelectorAll('#mu-side button')) b.classList.toggle('on', b.dataset.tab === M.tab && !M.stack.length); };

  // ---------- playing ----------
  function playList(tracks, i) { M.queue = tracks.slice(); M.idx = i; M.radio = false; start(); }
  async function start() {
    const t = M.queue[M.idx]; if (!t) return;
    M.now = t; paintBar(); mark(); const my = ++loadSeq;
    const rec = store.get('mu.recent', []).filter((x) => x.id !== t.id); rec.unshift({ kind: 'song', id: t.id, title: t.title, sub: t.sub, thumb: t.thumb }); store.set('mu.recent', rec.slice(0, 40));
    try {
      const s = await api.stream(t.id, 'audio', false, false, {});
      if (my !== loadSeq) return;
      audio.src = s.audio || s.video; await audio.play();
    } catch (e) { if (my === loadSeq) { say('Could not play “' + t.title + '”: ' + (e.message || e)); setTimeout(() => { if (my === loadSeq) next(true); }, 1200); } return; }
    meta(t); extend(t); if (M.panel) panel(M.panel);
  }
  async function extend(t) {   // keep the queue filled with YouTube Music's own radio for the song
    if (M.radio || M.queue.length - M.idx > 3) return; M.radio = true;
    try { const r = await api.muUpNext(t.id); const have = new Set(M.queue.map((x) => x.id)); const more = r.items.filter((x) => !have.has(x.id)); if (more.length) { M.queue.push(...more); if (M.panel === 'queue') panel('queue'); } } catch {}
    M.radio = false;
  }
  function next(auto) {
    if (!M.queue.length) return;
    if (auto && M.repeat === 'one') { audio.currentTime = 0; audio.play(); return; }
    if (M.shuffle && M.queue.length - M.idx > 1) { M.idx = M.idx + 1 + Math.floor(Math.random() * Math.min(5, M.queue.length - M.idx - 1)); start(); }
    else if (M.idx < M.queue.length - 1) { M.idx++; start(); }
    else if (M.repeat === 'all') { M.idx = 0; start(); }
    else if (!auto) say('Nothing left to play');
    else paintBar();
  }
  function prev() { if (audio.currentTime > 4 || M.idx === 0) { audio.currentTime = 0; return; } M.idx--; start(); }
  const toggle = () => { if (!M.now) return; if (audio.paused) audio.play().catch(() => {}); else audio.pause(); };
  function meta(t) {
    try {
      if (!navigator.mediaSession) return;
      navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist || t.sub || '', artwork: t.thumb ? [{ src: t.thumb, sizes: '544x544' }] : [] });
      for (const [a, f] of [['play', toggle], ['pause', toggle], ['nexttrack', () => next(false)], ['previoustrack', prev]]) navigator.mediaSession.setActionHandler(a, f);
    } catch {}
  }
  const mark = () => { for (const r of document.querySelectorAll('#music .mu-row')) r.classList.toggle('cur', !!M.now && r.dataset.id === M.now.id); };

  // ---------- player bar and side panel ----------
  function buildBar() {
    barEl.innerHTML = `<div id="mu-prog"><input type="range" min="0" max="1000" value="0" step="1" aria-label="Seek"></div>
      <div class="mu-bar"><div class="mu-ctl"><button data-a="prev" title="Previous">${I.prev}</button><button data-a="play" class="big" title="Play / pause">${I.play}</button><button data-a="next" title="Next">${I.next}</button><span class="mu-time">0:00 / 0:00</span></div>
      <div class="mu-now"><div class="mu-th">${thumb('')}</div><div class="mu-tx"><b></b><span></span></div></div>
      <div class="mu-end"><button data-a="like" title="Like">${I.like}</button><button data-a="shuffle" title="Shuffle">${I.shuffle}</button><button data-a="repeat" title="Repeat">${I.repeat}</button><span class="mu-vol">${I.vol}<input type="range" min="0" max="1" step="0.02" value="${store.get('mu.vol', 1)}" aria-label="Volume"></span><button data-a="queue" title="Up next">${I.queue}</button></div></div>`;
    barEl.onclick = (e) => {
      const a = e.target.closest('[data-a]'); if (!a) return;
      ({ prev, next: () => next(false), play: toggle, shuffle: () => { M.shuffle = !M.shuffle; paintBar(); }, repeat: () => { M.repeat = { off: 'all', all: 'one', one: 'off' }[M.repeat]; paintBar(); }, queue: () => panel(M.panel === 'queue' ? '' : 'queue'),
        like: async () => { if (!M.now) return; if (!signed()) return say('Sign in to like songs.'); try { M.liked = !M.liked; await api.rate(M.now.id, M.liked ? 'like' : 'none'); paintBar(); } catch (er) { M.liked = !M.liked; say('Could not like this: ' + er.message); } } }[a.dataset.a] || (() => {}))();
    };
    const seek = $('#mu-prog input', barEl);
    seek.oninput = () => { if (isFinite(audio.duration)) audio.currentTime = (seek.value / 1000) * audio.duration; };
    $('.mu-vol input', barEl).oninput = (e) => { audio.volume = +e.target.value; store.set('mu.vol', +e.target.value); };
    audio.volume = store.get('mu.vol', 1);
  }
  function paintBar() {
    const t = M.now, b = barEl; b.hidden = !t; root.classList.toggle('has-bar', !!t); if (!t) return;
    $('.mu-now b', b).textContent = t.title; $('.mu-now span', b).textContent = t.sub || t.artist || ''; $('.mu-now .mu-th', b).innerHTML = thumb(t.thumb);
    $('[data-a=play]', b).innerHTML = audio.paused ? I.play : I.pause;
    $('[data-a=shuffle]', b).classList.toggle('on', M.shuffle); $('[data-a=repeat]', b).classList.toggle('on', M.repeat !== 'off'); $('[data-a=repeat]', b).title = 'Repeat: ' + M.repeat;
    $('[data-a=like]', b).classList.toggle('on', !!M.liked); $('[data-a=queue]', b).classList.toggle('on', !!M.panel);
  }
  function tick() {
    if (!barEl || !M.now) return; const d = audio.duration, c = audio.currentTime || 0;
    $('.mu-time', barEl).textContent = fmt(c) + ' / ' + fmt(isFinite(d) ? d : 0);
    if (isFinite(d) && d > 0) { const r = $('#mu-prog input', barEl); if (document.activeElement !== r) r.value = Math.round((c / d) * 1000); r.style.setProperty('--p', (c / d) * 100 + '%'); }
  }
  audio.addEventListener('timeupdate', tick); audio.addEventListener('play', paintBar); audio.addEventListener('pause', paintBar); audio.addEventListener('ended', () => next(true));
  audio.addEventListener('error', () => { if (M.now && audio.src) { /* a dead stream: ask again once */ if (!audio._retried) { audio._retried = true; const at = audio.currentTime; start().then(() => { audio.currentTime = at; }); } } });
  audio.addEventListener('playing', () => { audio._retried = false; });

  async function panel(kind) {
    M.panel = kind; panelEl.hidden = !kind; root.classList.toggle('has-panel', !!kind); paintBar(); if (!kind) return;
    panelEl.innerHTML = `<div class="mu-tabs"><button data-p="queue"${kind === 'queue' ? ' class="on"' : ''}>UP NEXT</button><button data-p="lyrics"${kind === 'lyrics' ? ' class="on"' : ''}>LYRICS</button><button data-x title="Close">✕</button></div><div class="mu-pbody"></div>`;
    panelEl.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.x != null) panel(''); else if (b.dataset.p) panel(b.dataset.p); };
    const body = $('.mu-pbody', panelEl);
    if (kind === 'queue') { const n = reg(M.queue); body.innerHTML = M.queue.slice(Math.max(0, M.idx)).map((t) => row(t, n)).join('') || '<p class="mu-desc">Nothing queued.</p>'; body.querySelectorAll('.mu-row').forEach((r, i) => { r.dataset.q = Math.max(0, M.idx) + i; }); mark(); }
    else if (M.now) { body.innerHTML = '<div class="mu-skel"></div>'; const id = M.now.id; try { const l = await api.muLyrics(id); if (M.now && M.now.id === id && M.panel === 'lyrics') body.innerHTML = l.text ? `<pre class="mu-lyr">${esc(l.text)}</pre><p class="mu-ss">${esc(l.source)}</p>` : '<p class="mu-desc">No lyrics for this song.</p>'; } catch { body.innerHTML = '<p class="mu-desc">Could not load lyrics.</p>'; } }
  }

  // ---------- clicks ----------
  function clicks(e) {
    const rowEl = e.target.closest('.mu-row');
    if (rowEl) {
      if (rowEl.dataset.q != null) { M.idx = +rowEl.dataset.q; return start(); }
      const it = dataOf(rowEl);
      if (it.kind === 'artist') return open('artist', it);
      if (it.kind === 'album' || it.kind === 'playlist') return open(it.kind, it);
      const list = lists.get(+rowEl.dataset.n) || []; const i = list.findIndex((x) => x.id === it.id);
      return playList(list.length ? list : [it], Math.max(0, i));
    }
    const c = e.target.closest('.mu-card'); if (!c) return; const it = dataOf(c);
    if (it.kind === 'song') return playList([it], 0);
    if (it.kind === 'artist') return open('artist', it);
    open(it.kind === 'album' ? 'album' : 'playlist', it);
  }

  // ---------- on and off ----------
  function enter() {
    if (M.on) return; M.on = true;
    try { const v = $('#video'); if (v && !v.paused) v.pause(); } catch {}
    document.body.classList.add('music-on'); root.hidden = false; store.set('mu.on', true);
    if (!pageEl.firstChild) tab(M.tab); paintBar();
  }
  function leave() {
    if (!M.on) return; M.on = false; audio.pause(); audio.removeAttribute('src'); audio.load(); M.now = null; M.queue = []; M.idx = -1; loadSeq++; panel('');
    barEl.hidden = true; root.classList.remove('has-bar'); document.body.classList.remove('music-on'); root.hidden = true; store.set('mu.on', false);
    try { navigator.mediaSession.metadata = null; } catch {}
  }
  const toggleMode = () => (M.on ? leave() : enter());

  function init() {
    root = el(`<div id="music" hidden>
      <header id="mu-top"><button id="mu-back" class="mu-ib" title="Back" hidden>‹</button><div class="mu-logo">${I.note}<span>Music</span></div>
        <div class="mu-search">${I.search}<input id="mu-q" placeholder="Search songs, albums, artists" autocomplete="off" spellcheck="false"></div><span class="grow"></span>
        <button id="mu-off" class="mu-pill" title="Back to YouTube">${I.video}<span>Video</span></button></header>
      <div id="mu-body"><nav id="mu-side"><button data-tab="home" class="on">${I.home}<span>Home</span></button><button data-tab="explore">${I.explore}<span>Explore</span></button><button data-tab="library">${I.lib}<span>Library</span></button></nav>
        <main id="mu-page"></main><aside id="mu-panel" hidden></aside></div><footer id="mu-player" hidden></footer></div>`);
    document.body.append(root);
    pageEl = $('#mu-page', root); barEl = $('#mu-player', root); panelEl = $('#mu-panel', root);
    buildBar(); root.addEventListener('click', clicks);
    new ResizeObserver(() => fitShelves()).observe(pageEl);
    $('#mu-side', root).onclick = (e) => { const b = e.target.closest('button'); if (b) tab(b.dataset.tab); };
    $('#mu-off', root).onclick = leave; $('#mu-back', root).onclick = back;
    $('#mu-q', root).addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.value.trim()) open('search', { q: e.target.value.trim() }); });
    document.addEventListener('keydown', (e) => {
      if (!M.on) return; const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName || '')) && e.target.type !== 'range';
      if (e.key === ' ' && !typing) { e.preventDefault(); toggle(); }
      else if (e.key === 'ArrowRight' && e.altKey) next(false); else if (e.key === 'ArrowLeft' && e.altKey) prev();
      else if (e.key === 'Escape' && M.stack.length && !typing) back();
    }, true);
    const btn = el(`<button id="music-btn" title="Music mode" aria-label="Music mode">${I.note}</button>`);
    btn.onclick = toggleMode; const top = $('#top'); top.insertBefore(btn, $('#perf-chip') || $('#bell-btn'));
    if (store.get('mu.on', false)) enter();
  }
  const media = (c) => { if (!M.on || !M.now) return false; if (c === 'toggle') toggle(); else if (c === 'next') next(false); else if (c === 'prev') prev(); else return false; return true; };
  window.musicMode = { toggle: toggleMode, enter, leave, active: () => M.on, media };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
