const { contextBridge, ipcRenderer, webFrame } = require('electron');

const call = async (name, ...args) => {
  const r = await ipcRenderer.invoke(name, ...args);
  if (!r.ok) throw new Error(r.error);
  return r.data;
};

// Blocked channels and videos marked "Not interested" drop out of every feed before the page sees them.
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
const low = (s) => String(s || '').trim().toLowerCase();
function filterFeed(r) {
  const blocked = read('x.blocked'), hidden = new Set(read('x.hidden'));
  if (!blocked.length && !hidden.size) return r;
  const keep = (v) => !v || (!hidden.has(v.id) && !blocked.some((c) => (c.id && c.id === v.channelId) || (c.name && low(c.name) === low(v.channel))));
  if (Array.isArray(r)) return r.filter(keep);
  if (r && typeof r === 'object') {
    const out = { ...r };
    for (const k of ['videos', 'related']) if (Array.isArray(out[k])) out[k] = out[k].filter(keep);
    if (Array.isArray(out.channels)) out.channels = out.channels.filter((c) => keep({ channelId: c.id, channel: c.name }));
    return out;
  }
  return r;
}
const feed = (name) => (...args) => call(name, ...args).then(filterFeed);

contextBridge.exposeInMainWorld('api', {
  feedback: (token) => call('me:feedback', token),
  home: feed('yt:home'),
  search: feed('yt:search'),
  suggest: (q) => call('yt:suggest', q),
  postComments: (p, c) => call('yt:postComments', p, c),
  chatOpen: (id) => call('yt:chatOpen', id),
  chatRead: (t) => call('yt:chatRead', t),
  chatFilter: (t, f) => call('yt:chatFilter', t, f),
  chatClose: (t) => call('yt:chatClose', t),
  shorts: feed('yt:shorts'),
  shortsMore: feed('yt:shortsMore'),
  video: feed('yt:video'),
  comments: (id, sort, cont) => call('yt:comments', id, sort, cont),
  replies: (cid, more) => call('yt:replies', cid, more),
  commentReply: (cid, text) => call('me:commentReply', cid, text),
  commentLike: (cid, on) => call('me:commentLike', cid, on),
  channel: (id) => call('yt:channel', id),
  channelInfo: (id) => call('yt:channelInfo', id),
  channelAvatar: (id) => call('yt:avatar', id),
  channelTab: (id, tab, sort, cont) => call('yt:channelTab', id, tab, sort, cont),
  meProgress: () => call('me:progress'),
  stream: (id, q, force, safe, perf) => call('yt:stream', id, q, force, safe, perf),
  download: (id, kind, opts) => call('yt:download', id, kind, opts),
  openDownloads: () => call('app:openDownloads'),
  relaunch: () => call('app:relaunch'),
  quit: () => call('app:quit'),
  relatedMore: feed('yt:related-more'),
  // The built-in spell checker (answers once its dictionary has been downloaded the first time).
  spellSuggest: (w) => { try { return webFrame.isWordMisspelled(w) ? webFrame.getWordSuggestions(w) : null; } catch { return null; } },
  devLog: (since) => call('dev:log', since),
  pageLog: (level, msg) => call('dev:pageLog', level, msg).catch(() => {}),
  report: () => call('app:report'),
  updateYtdlp: () => call('app:updateYtdlp'),
  diagnose: () => call('app:diagnose'),
  repair: (what) => call('app:repair', what),
  openLogs: () => call('app:openLogs'),
  devLogClear: () => call('dev:logClear'),
  devVerbose: (on) => call('dev:verbose', on),
  session: process.env.XDG_SESSION_TYPE || '',
  showFile: (p) => call('app:showFile', p),
  setZoom: (f) => webFrame.setZoomFactor(Math.min(2, Math.max(0.5, f))),
  authStatus: () => call('auth:status'),
  authBegin: () => call('auth:begin'),
  authCancel: () => call('auth:cancel'),
  authSwitch: (id) => call('auth:switch', id),
  authRemove: (id) => call('auth:remove', id),
  authChannels: () => call('auth:channels'),
  authSetChannel: (t, n) => call('auth:setChannel', t, n),
  onAuth: (cb) => ipcRenderer.on('auth', (_e, m) => cb(m)),
  meSubs: feed('me:subs'),
  meSubsMore: (c) => call('me:subs-more', c),
  meHistory: (cursor) => call('me:history', cursor),
  meHistoryRemove: (token) => call('me:historyRemove', token),
  createPlaylist: (t, v, p) => call('me:createPlaylist', t, v, p),
  renamePlaylist: (id, t) => call('me:renamePlaylist', id, t),
  removeFromPlaylist: (p, v) => call('me:removeFromPlaylist', p, v),
  deletePlaylist: (id) => call('me:deletePlaylist', id),
  muHome: (chip) => call('mu:home', chip),
  muExplore: () => call('mu:explore'),
  muSearch: (q, f) => call('mu:search', q, f),
  muAlbum: (id) => call('mu:album', id),
  muArtist: (id) => call('mu:artist', id),
  muPlaylist: (id) => call('mu:playlist', id),
  muUpNext: (v, p) => call('mu:upnext', v, p),
  muSave: (id, on) => call('mu:save', id, on),
  muLibraryIds: () => call('mu:libraryIds'),
  muRadio: (p) => call('mu:radio', p),
  muRelated: (v) => call('mu:related', v),
  muBrowse: (id, p) => call('mu:browse', id, p),
  muLyrics: (v) => call('mu:lyrics', v),
  muTuners: (v) => call('mu:tuners', v),
  muTune: (v, p, q) => call('mu:tune', v, p, q),
  muKeep: (song) => call('mu:keep', song),
  muOffline: () => call('mu:offline'),
  muOfflineRemove: (id) => call('mu:offlineRemove', id),
  muLibrary: () => call('mu:library'),
  muPrivate: (id, c) => call('mu:private', id, c),
  mePlaylists: () => call('me:playlists'),
  rate: (id, k) => call('me:rate', id, k),
  subscribe: (c, on) => call('me:subscribe', c, on),
  postComment: (id, t) => call('me:comment', id, t),
  addToPlaylist: (p, v) => call('me:addToPlaylist', p, v),
  playlist: (id) => call('yt:playlist', id),
  subsList: (id) => call('yt:subs-list', id),
  subsGet: (id, l, a) => call('yt:subs-get', id, l, a),
  downloadPlaylist: (id, k, o) => call('yt:download-playlist', id, k, o),
  cancelDownload: (k) => call('dl:cancel', k),
  getSettings: () => call('settings:get'),
  setSettings: (p) => call('settings:set', p),
  pickDir: () => call('app:pickDir'),
  openExternal: (u) => call('app:openExternal', u),
  mini: (on) => call('app:mini', on),
  copy: (t) => call('app:copy', t),
  historyStart: (id, t) => call('me:historyStart', id, t),
  historyTime: (id, t, mode) => call('me:historyTime', id, t, mode),
  prefetch: (id, perf, urgent) => call('yt:prefetch', id, perf, urgent),
  notify: (kind, title, body, vid) => call('app:notify', kind, title, body, vid),
  onOpenVideo: (cb) => ipcRenderer.on('open-video', (_e, v) => cb(v)),
  updateCheck: () => call('update:check'),
  updateState: () => call('update:state'),
  updateInstall: () => call('update:install'),
  updateRestart: () => call('update:restart'),
  onUpdate: (cb) => ipcRenderer.on('update', (_e, u) => cb(u)),
  contextMenu: (items) => ipcRenderer.invoke('ctx:menu', items),
  tabletState: (hasTouch) => ipcRenderer.invoke('tablet:state', hasTouch),
  onTablet: (cb) => ipcRenderer.on('tablet', (_e, s) => cb(s)),
  onMedia: (cb) => ipcRenderer.on('media', (_e, c) => cb(c)),
  onDownload: (cb) => ipcRenderer.on('download-progress', (_e, p) => cb(p)),
  miniCmd: (c) => ipcRenderer.send('mini-cmd', c),
  sendState: (s) => ipcRenderer.send('player-state', s),
  onMiniState: (cb) => ipcRenderer.on('mini-state', (_e, s) => cb(s)),
});
