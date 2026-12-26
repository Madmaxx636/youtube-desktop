// Declarative settings: each tab lists groups of controls. The panel renderer in app.js builds the UI and its
// search from this, and DEFAULTS is the single source for first-run values.
// Every setting has one home. `section` is the heading a tab sits under; `keys` are extra words the search
// finds it by (what someone might call it, when the label says it differently).
const opt = (...pairs) => pairs.map((p) => (Array.isArray(p) ? p : [String(p), String(p)]));
const RES = opt(['auto', 'Highest available (maximum bitrate)'], ['2160', '2160p (4K)'], ['1440', '1440p'], ['1080', '1080p (default)'], ['720', '720p'], ['480', '480p'], ['360', '360p'], ['240', '240p'], ['144', '144p'], ['audio', 'Audio only']);
const DL_RES = opt(['0', 'Highest available'], ['2160', '2160p (4K)'], ['1440', '1440p'], ['1080', '1080p'], ['720', '720p'], ['480', '480p'], ['360', '360p']);
const CODECS = opt(['auto', 'Automatic'], ['avc1', 'H.264 (AVC)'], ['vp9', 'VP9'], ['av01', 'AV1']);
const THEME_LIST = opt(['auto', 'Match system'], ['dark', 'Dark'], ['light', 'Light'], ['amoled', 'AMOLED black'], ['nord', 'Nord'], ['dracula', 'Dracula'], ['solarized', 'Solarized dark'], ['custom', 'Custom colors…']);
const LANGS = [['en', 'English'], ['es', 'Spanish'], ['fr', 'French'], ['de', 'German'], ['pt', 'Portuguese'], ['it', 'Italian'], ['ru', 'Russian'], ['ja', 'Japanese'], ['ko', 'Korean'], ['hi', 'Hindi'], ['id', 'Indonesian'], ['ar', 'Arabic'], ['tr', 'Turkish'], ['zh', 'Chinese']];
const PAGES = opt(['home', 'Home'], ['subs', 'Subscriptions'], ['playlists', 'Playlists'], ['history', 'History']);
const SB_CATS = [['sponsor', 'Sponsor'], ['selfpromo', 'Self promotion'], ['interaction', 'Interaction reminder'], ['intro', 'Intro'], ['outro', 'Outro / credits'], ['preview', 'Preview / recap'], ['music_offtopic', 'Non-music section'], ['filler', 'Filler tangent']];

const SCHEMA = {
  defaults: {
    volumeBoost: '0', rememberPerChannel: true, startPage: 'home', logoGoes: 'home', sidePanel: true, relatedChips: true, relatedCount: '60', tabsBar: true, classicMode: 'auto', notifyOn: true, notifyWhen: 'background', notifySound: true, notifyUploadsOn: true, notifyUploadMode: 'bell', notifyInterval: 30, notifySleep: true, notifyQueue: true, notifyUpdate: true, notifyPlaying: false, autoUpdateCheck: true, playerTheme: 'modern', playerAccentOn: false, playerAccent: '#ff3b3b', pbSide: 'right', pbAutoplay: true, seekPreview: true, stableAudio: 'levels', stableBoost: true, stableCompress: 'strong', dimWatched: true, pageAnim: 'slide', swipeNav: true, swipeDistance: 150, swipeInvert: false, hideShorts: true, chatHidden: false, closeToTray: false, windowSystem: 'auto',
    commentsPlace: 'below', commentsSideHeight: 75, commentsAuto: true, commentsSortDefault: 'TOP_COMMENTS', commentsSize: 100, commentsDensity: 'comfortable', commentsLines: '5', commentsAvatars: true, commentsLikes: true, commentsBadges: true, commentsActions: true, commentsBlock: '', commentsHideLinks: false, composerStyle: 'expand', composerSubmit: 'ctrl', composerDrafts: true, composerCounter: true, afterPost: 'newest',
    autoplayMode: 'endless', dataSaver: false, powerSaver: false, powerAuto: 'off', dataSaverRes: '480', powerRes: '720', touchMode: 'auto', holdSpeed: true, videoSwipes: true, pullRefresh: true, watchedAt: '50', syncHistory: true, endScreen: true, endGrid: '3x1', autoplayDelay: '8', rememberVolume: true, searchView: 'list', resume: true, rememberSpeed: true, defaultSpeed: '1', defaultVolume: 100, sleepFade: '0', sleepAction: 'pause',
    quality: '1080', maxBitrate: true, audioLang: 'original', fps: '0', codec: 'auto', maxVideoBitrate: '0', audioCodec: 'auto', maxAudioBitrate: '0', bufferProxy: true, bufferSeconds: '180', bufferMaxMB: '1024', prefetchNext: true, bellOn: true, floatPlayer: true, floatSize: 'medium', floatCorner: 'br',
    dlContainer: 'mp4', dlMaxHeight: '1080', dlCodec: 'auto', dlFps: '0', dlAudioFormat: 'mp3', dlAudioQuality: '0',
    dlEmbedMeta: true, dlEmbedThumb: true, dlEmbedSubs: false, dlSubLangs: 'en.*,en', dlSponsorRemove: false,
    dlTemplate: '%(title)s [%(id)s].%(ext)s', dlRateLimit: '', dlFragments: '4', dlPlaylistFolders: true, dlNotify: true,
    subDefaultOn: false, subLang: 'en', subAllowAuto: true, subSize: 100, subFont: 'sans', subColor: '#ffffff', subBg: '#000000', subBgOpacity: 75, subEdge: 'none',
    miniSize: 'medium', miniCorner: 'bottom-right', miniOnTop: true, miniOpacity: 100, miniFrameless: true, miniOnMinimize: false, miniMargin: 16,
    skin: 'modern', theme: 'dark', accent: '#ff0000', cBg: '#0f0f0f', cSurface: '#272727', cText: '#f1f1f1', cLink: '#3ea6ff', uiScalePct: 100, fontSize: 14, iconSize: 20, density: 'comfortable', css: '',
    gridSize: 300, thumbHD: true, sidebarDefault: true, sidebarWidth: 240, sidebarAutoHide: 'watch', relatedWidth: 400, toolbarSize: 40, toolLabels: false, showToolbar: false, pbTheater: true, pbCaptions: true, pbSleep: true, pbQuality: true, pbSpeed: false, menuActions: null, nav_home: true, nav_shorts: true, nav_subs: true, nav_playlists: true, nav_history: true, nav_watchlater: true, nav_downloads: true,
    watchRelated: 'side', theater: false, commentsHidden: false, descExpanded: false,
    subsView: 'grouped', subsGroupBy: 'date', subsHideWatched: true, subsSort: 'new', subsLayout: 'list',
    sponsorblock: true, sbc_sponsor: true, sbc_selfpromo: true, sbc_interaction: true, sbc_intro: true, sbc_outro: true, sbc_preview: false, sbc_music_offtopic: false, sbc_filler: false,
    dearrow: true, ryd: true, pauseHistory: false, signinFallback: true, cookiesBrowser: 'none', cookiesFile: '', autocorrect: true, miniConfirmClose: true, devMode: false, devVerbose: false,
  },
  tabs: [
    // ---------- the app ----------
    { id: 'general', section: 'App', label: 'General', groups: [
      { title: 'Startup', items: [
        { key: 'startPage', type: 'select', label: 'Open the app on', options: PAGES, keys: 'start page first launch' },
        { key: 'logoGoes', type: 'select', label: 'Clicking the YouTube logo opens', options: PAGES },
        { key: 'closeToTray', type: 'toggle', label: 'Keep running in the tray after the window is closed', keys: 'quit exit background' },
      ] },
      { title: 'Typing', items: [
        { key: 'autocorrect', type: 'toggle', label: 'Correct spelling as I type', hint: 'In comments, replies and the search box. A word is corrected when you press space; Ctrl+Z undoes it. Misspelled words are underlined, with suggestions on right-click.', keys: 'autocorrect spell check dictionary' },
      ] },
      { title: 'Tablet and touch screen', items: [
        { key: 'touchMode', type: 'select', label: 'Touch layout', options: opt(['auto', 'Automatic'], ['tablet', 'Only in tablet mode'], ['on', 'Always on'], ['off', 'Always off']), hint: 'Bigger buttons and spacing for fingers. Automatic uses it in tablet mode, and while you are using the touch screen.', keys: 'touch mode tablet laptop fingers big buttons surface 2-in-1' },
        { type: 'status', label: 'Tablet or laptop', keys: 'touch mode tablet laptop detect' },
        { key: 'holdSpeed', type: 'toggle', label: 'Hold a video to play it at double speed', hint: 'It goes back to your speed when you let go.', keys: 'long press 2x fast forward gesture touch' },
        { key: 'videoSwipes', type: 'toggle', label: 'Swipe on the video', hint: 'Sideways to move through it. In full screen: up or down on the right for volume, on the left for brightness, down the middle to leave, and two fingers apart to fill the screen.', keys: 'gesture scrub seek volume brightness pinch zoom touch' },
        { key: 'pullRefresh', type: 'toggle', label: 'Pull down to refresh', hint: 'At the top of Home, Subscriptions and other lists.', keys: 'reload gesture touch' },
      ] },
      { title: 'Trackpad', items: [
        { key: 'swipeNav', type: 'toggle', label: 'Swipe with two fingers to go back and forward', hint: 'Swipe right to go back and left to go forward, like in a browser.', keys: 'gesture navigation' },
        { key: 'swipeDistance', type: 'range', label: 'How far to swipe', min: 60, max: 400, step: 10, unit: ' px', when: (s) => s.swipeNav, keys: 'swipe sensitivity' },
        { key: 'swipeInvert', type: 'toggle', label: 'Reverse the swipe direction', when: (s) => s.swipeNav },
      ] },
    ] },
    { id: 'appearance', section: 'App', label: 'Appearance', groups: [
      { title: 'Theme and colors', items: [
        { key: 'theme', type: 'select', label: 'Color scheme', options: THEME_LIST, keys: 'dark mode light mode night black amoled theme' },
        { key: 'accent', type: 'color', label: 'Accent color', keys: 'highlight red' },
        { key: 'cBg', type: 'color', label: 'Background color', when: (s) => s.theme === 'custom' },
        { key: 'cSurface', type: 'color', label: 'Panel and button color', when: (s) => s.theme === 'custom' },
        { key: 'cText', type: 'color', label: 'Text color', when: (s) => s.theme === 'custom' },
        { key: 'cLink', type: 'color', label: 'Link color', when: (s) => s.theme === 'custom' },
        { key: 'skin', type: 'select', label: 'YouTube theme', options: opt(['modern', 'Modern (2026, the newest)'], ['2022', '2022 to 2025'], ['2017', 'Material (2017)'], ['classic', 'Classic (2012)']), hint: 'How YouTube looked after each big redesign. Modern shows the video details and comments in a side panel; the others show them under the video.', keys: 'old layout design look retro side panel' },
        { key: 'classicMode', type: 'select', label: 'Classic theme: light or dark', options: opt(['auto', 'Follow the color scheme'], ['light', 'Always light'], ['dark', 'Always dark']), when: (s) => s.skin === 'classic' },
      ] },
      { title: 'Player bar', items: [
        { key: 'playerTheme', type: 'select', label: 'Player bar style', options: opt(['modern', 'Modern (like YouTube today, blue)'], ['youtube', 'YouTube (dark fade, red)'], ['classic', 'Classic (solid bar, blue)'], ['glass', 'Glass (floating, blurred)'], ['minimal', 'Minimal (thin line)'], ['amoled', 'AMOLED black (green)'], ['light', 'Light (white bar)']), hint: 'With the 2017 and 2022 YouTube themes, "Modern" gives the red bar of those years.', keys: 'player theme skin controls seek bar' },
        { key: 'playerAccentOn', type: 'toggle', label: 'Give the player its own color' },
        { key: 'playerAccent', type: 'color', label: 'Player color', when: (s) => s.playerAccentOn },
      ] },
      { title: 'Size and spacing', items: [
        { key: 'uiScalePct', type: 'range', label: 'Zoom the whole app', min: 70, max: 200, step: 5, unit: '%', keys: 'interface scale bigger smaller size' },
        { key: 'fontSize', type: 'range', label: 'Text size', min: 11, max: 22, step: 1, unit: ' px', keys: 'font bigger smaller' },
        { key: 'iconSize', type: 'range', label: 'Icon size', min: 14, max: 32, step: 1, unit: ' px' },
        { key: 'density', type: 'select', label: 'Spacing', options: opt(['compact', 'Compact'], ['comfortable', 'Comfortable'], ['spacious', 'Spacious']), keys: 'density padding' },
        { key: 'gridSize', type: 'range', label: 'Thumbnail size', min: 200, max: 460, step: 20, unit: ' px', keys: 'grid columns cards' },
      ] },
      { title: 'Animation', items: [
        { key: 'pageAnim', type: 'select', label: 'Animation when changing pages', options: opt(['slide', 'Slide'], ['fade', 'Fade'], ['none', 'None']), keys: 'motion transition back forward' },
      ] },
      { title: 'Custom CSS', items: [{ key: 'css', type: 'textarea', label: 'Your own styles', keys: 'advanced userstyle' }] },
    ] },
    { id: 'home', section: 'App', label: 'Home and sidebar', groups: [
      { title: 'Video lists', items: [
        { key: 'hideShorts', type: 'toggle', label: 'Hide Shorts', hint: 'Takes Shorts out of Home, search and suggested videos.' },
        { key: 'dimWatched', type: 'toggle', label: 'Fade videos I have watched', hint: 'Off shows them normally, with just the red progress bar.', keys: 'dim greyed' },
        { key: 'searchView', type: 'select', label: 'Show search results as', options: opt(['list', 'List (with descriptions)'], ['grid', 'Grid']), hint: 'The buttons above the results switch this too.' },
        { key: 'thumbHD', type: 'toggle', label: 'Sharper thumbnails', hint: 'About three times the data for each picture. Shows once a list is loaded again.', keys: 'hd image quality blurry' },
      ] },
      { title: 'Sidebar', items: [
        { key: 'sidebarDefault', type: 'toggle', label: 'Show the sidebar', keys: 'menu navigation left' },
        { key: 'sidebarWidth', type: 'range', label: 'Sidebar width', min: 150, max: 420, step: 5, unit: ' px', hint: 'You can also drag its edge.' },
        { key: 'sidebarAutoHide', type: 'select', label: 'Hide the sidebar automatically', options: opt(['never', 'Never'], ['watch', 'While watching a video']), hint: 'While watching, the menu button slides it in over the video.' },
      ] },
      { title: 'Buttons in the sidebar', items: [
        { key: 'nav_home', type: 'toggle', label: 'Home' }, { key: 'nav_shorts', type: 'toggle', label: 'Shorts' }, { key: 'nav_subs', type: 'toggle', label: 'Subscriptions' },
        { key: 'nav_playlists', type: 'toggle', label: 'Playlists' }, { key: 'nav_history', type: 'toggle', label: 'History' },
        { key: 'nav_watchlater', type: 'toggle', label: 'Watch later' }, { key: 'nav_downloads', type: 'toggle', label: 'Downloads' },
      ] },
      { title: 'Subscriptions page', items: [
        { key: 'subsView', type: 'select', label: 'Subscriptions layout', options: opt(['grouped', 'Grouped (2016 to 2018)'], ['box', 'Subscription box with channel list (2012)']) },
        { key: 'subsGroupBy', type: 'select', label: 'Group videos by', options: opt(['date', 'Day and week'], ['channel', 'Channel']), when: (s) => s.subsView === 'grouped' },
        { key: 'subsLayout', type: 'select', label: 'Show videos as', options: opt(['list', 'List'], ['grid', 'Grid']), when: (s) => s.subsView === 'box' },
        { key: 'subsSort', type: 'select', label: 'Order', options: opt(['new', 'Newest first'], ['old', 'Oldest first']), keys: 'sort' },
        { key: 'subsHideWatched', type: 'toggle', label: 'Hide videos I have watched' },
        { type: 'file', label: 'Import subscriptions', hint: 'From the subscriptions.csv file in a Google Takeout.', button: 'Choose file…', accept: '.csv', action: 'importSubs', keys: 'takeout csv channels transfer' },
      ] },
    ] },

    // ---------- watching ----------
    { id: 'playback', section: 'Watching', label: 'Playback', groups: [
      { title: 'When a video ends', items: [
        { key: 'autoplayMode', type: 'select', label: 'Autoplay the next video', options: opt(['endless', 'Always, from the suggested videos'], ['queue', 'Only in a queue or playlist'], ['off', 'Off']), keys: 'autoplay continue stop' },
        { key: 'endScreen', type: 'toggle', label: 'Show suggestions on the video when it ends', hint: 'With autoplay on, a countdown runs that you can cancel.', keys: 'end screen up next' },
        { key: 'endGrid', type: 'select', label: 'Number of suggestions shown', options: opt(['3x1', '3 in a row (like YouTube)'], ['2x2', '4 (2 × 2)'], ['3x3', '9 (3 × 3)'], ['4x4', '16 (4 × 4)']), hint: 'Can also be changed on the end screen itself.', when: (s) => s.endScreen !== false, keys: 'end screen grid' },
        { key: 'autoplayDelay', type: 'select', label: 'Countdown before the next video', options: opt(['0', 'None'], ['3', '3 seconds'], ['5', '5 seconds'], ['8', '8 seconds'], ['12', '12 seconds'], ['20', '20 seconds']), when: (s) => s.endScreen !== false && s.autoplayMode !== 'off', keys: 'autoplay wait timer' },
      ] },
      { title: 'Picking up where you left off', items: [
        { key: 'resume', type: 'toggle', label: 'Resume videos where I stopped', keys: 'continue position remember' },
        { key: 'watchedAt', type: 'select', label: 'Count a video as watched after', options: opt(['1', 'Any of it'], ['25', '25%'], ['50', '50%'], ['75', '75%'], ['90', '90%']), hint: 'Until then it keeps its red progress bar and stays in Subscriptions when watched videos are hidden.' },
      ] },
      { title: 'Speed and volume', items: [
        { key: 'rememberSpeed', type: 'toggle', label: 'Remember the playback speed' },
        { key: 'defaultSpeed', type: 'select', label: 'Playback speed to start with', options: opt(['0.5', '0.5×'], ['0.75', '0.75×'], ['1', 'Normal'], ['1.25', '1.25×'], ['1.5', '1.5×'], ['1.75', '1.75×'], ['2', '2×']), when: (s) => !s.rememberSpeed, keys: 'default speed' },
        { key: 'rememberVolume', type: 'toggle', label: 'Remember volume and mute' },
        { key: 'defaultVolume', type: 'range', label: 'Volume to start with', min: 0, max: 100, step: 5, unit: '%', keys: 'default volume' },
        { key: 'rememberPerChannel', type: 'toggle', label: 'Remember speed and subtitles for each channel', keys: 'per channel' },
      ] },
      { title: 'Sleep timer', hint: 'Start the timer from the moon button on the video.', items: [
        { key: 'sleepAction', type: 'select', label: 'When the sleep timer ends', options: opt(['pause', 'Pause the video'], ['quit', 'Pause and quit the app']) },
        { key: 'sleepFade', type: 'select', label: 'Fade the sound out before it ends', options: opt(['0', 'No fade'], ['10', 'Over 10 seconds'], ['30', 'Over 30 seconds'], ['60', 'Over 1 minute']) },
      ] },
    ] },
    { id: 'watch', section: 'Watching', label: 'Watch page', groups: [
      { title: 'Around the video', items: [
        { key: 'theater', type: 'toggle', label: 'Theater mode (wide player)', keys: 'cinema big' },
        { key: 'watchRelated', type: 'select', label: 'Suggested videos', options: opt(['side', 'Beside the video'], ['below', 'Below the video'], ['hidden', 'Hidden']), keys: 'related recommendations sidebar' },
        { key: 'relatedWidth', type: 'range', label: 'Width of the side column', min: 280, max: 600, step: 10, unit: ' px', when: (s) => s.watchRelated === 'side' || s.skin === 'modern', keys: 'related panel' },
        { key: 'relatedCount', type: 'select', label: 'How many suggested videos to load', options: opt(['20', 'About 20'], ['40', 'About 40'], ['60', 'About 60'], ['100', 'About 100'], ['150', 'About 150']), hint: 'Data saver keeps the short list.', keys: 'related' },
        { key: 'relatedChips', type: 'toggle', label: 'Filter chips above the suggested videos', keys: 'related' },
        { key: 'sidePanel', type: 'toggle', label: 'Chapters and transcript panel', hint: 'The "In this video" panel beside the video.', keys: 'in this video' },
        { key: 'descExpanded', type: 'toggle', label: 'Show full descriptions', keys: 'expand description' },
        { key: 'tabsBar', type: 'toggle', label: 'Open videos as tabs at the top', hint: 'Middle-click, Ctrl+click or a three-finger tap on a video adds a tab.', keys: 'tab bar multiple' },
      ] },
      { title: 'Buttons on the video', hint: 'Every action is also in the ⋮ menu on the video, where "Customize this menu" chooses what it shows.', items: [
        { key: 'pbAutoplay', type: 'toggle', label: 'Autoplay switch' },
        { key: 'pbTheater', type: 'toggle', label: 'Theater mode button' },
        { key: 'pbCaptions', type: 'toggle', label: 'Subtitles button', keys: 'captions cc' },
        { key: 'pbSleep', type: 'toggle', label: 'Sleep timer button' },
        { key: 'pbQuality', type: 'toggle', label: 'Quality button' },
        { key: 'pbSpeed', type: 'toggle', label: 'Speed button' },
        { key: 'pbSide', type: 'select', label: 'Where these buttons sit', options: opt(['left', 'Next to the volume'], ['right', 'Next to full screen']) },
        { key: 'seekPreview', type: 'toggle', label: 'Picture preview when pointing at the seek bar', keys: 'thumbnail scrub hover' },
      ] },
      { title: 'Buttons under the video', items: [
        { key: 'showToolbar', type: 'toggle', label: 'Show a row of buttons under the video', keys: 'toolbar' },
        { key: 'toolbarSize', type: 'range', label: 'Button size', min: 28, max: 64, step: 2, unit: ' px', when: (s) => s.showToolbar, keys: 'toolbar' },
        { key: 'toolLabels', type: 'toggle', label: 'Text labels on the buttons', when: (s) => s.showToolbar, keys: 'toolbar' },
        { type: 'button', label: 'Put the menu and buttons back to how they came', button: 'Reset', action: 'resetToolbar', keys: 'default toolbar' },
      ] },
    ] },
    { id: 'video', section: 'Watching', label: 'Quality and data', groups: [
      { title: 'Video quality', hint: 'Applies to the next video you open. If a video does not have the choice you made, the closest one plays.', items: [
        { key: 'quality', type: 'select', label: 'Resolution', options: RES, keys: 'quality 1080p 720p 4k hd' },
        { key: 'fps', type: 'select', label: 'Frame rate limit', options: opt(['0', 'No limit'], ['30', '30 fps'], ['60', '60 fps']), keys: 'fps' },
        { key: 'codec', type: 'select', label: 'Video codec', options: CODECS, hint: 'Automatic uses H.264 up to 1080p, which plays most smoothly.', keys: 'h264 vp9 av1 format' },
        { key: 'maxBitrate', type: 'toggle', label: 'Prefer the highest bitrate', hint: 'Takes the version with the most picture and sound data, for playing and downloading. Off prefers newer, smaller formats.' },
        { key: 'maxVideoBitrate', type: 'select', label: 'Video bitrate limit', options: opt(['0', 'No limit'], ['1000', '1 Mbps'], ['2500', '2.5 Mbps'], ['5000', '5 Mbps'], ['8000', '8 Mbps'], ['15000', '15 Mbps']), keys: 'bandwidth' },
      ] },
      { title: 'Saving data and battery', items: [
        { key: 'dataSaver', type: 'toggle', label: 'Data saver', hint: 'Smaller video, a short buffer, and nothing extra that downloads: DeArrow, dislike counts, seek bar previews, new video checks, and comments until you ask for them.', keys: 'mobile data metered bandwidth slow' },
        { key: 'dataSaverRes', type: 'select', label: 'Resolution while saving data', options: opt(['240', '240p'], ['360', '360p'], ['480', '480p'], ['720', '720p']), when: (s) => s.dataSaver },
        { key: 'powerSaver', type: 'toggle', label: 'Power saving', hint: 'For older devices: no animations or blur, smaller H.264 video, no sound processing and a smaller buffer.', keys: 'battery low-end performance slow computer' },
        { key: 'powerAuto', type: 'select', label: 'Turn power saving on automatically', options: opt(['off', 'Never'], ['battery', 'On battery'], ['low', 'On battery at 20% or less']), keys: 'battery performance' },
        { key: 'powerRes', type: 'select', label: 'Resolution while saving power', options: opt(['360', '360p'], ['480', '480p'], ['720', '720p'], ['1080', '1080p']), when: (s) => s.powerSaver || s.powerAuto !== 'off', keys: 'battery' },
      ] },
      { title: 'Loading ahead', hint: 'The app downloads ahead of what you are watching, so a slow connection does not stutter.', items: [
        { key: 'prefetchNext', type: 'toggle', label: 'Get videos ready before I open them', hint: 'Looks a video up when the pointer rests on it, and the next one while this one plays. Off in data saver and power saving.', keys: 'prefetch preload faster start' },
        { key: 'bufferProxy', type: 'toggle', label: 'Buffer ahead', keys: 'cache buffering stutter lag' },
        { key: 'bufferSeconds', type: 'select', label: 'How far ahead to buffer', options: opt(['15', '15 seconds'], ['30', '30 seconds'], ['60', '1 minute'], ['120', '2 minutes'], ['180', '3 minutes'], ['300', '5 minutes'], ['600', '10 minutes'], ['1200', '20 minutes'], ['1800', '30 minutes']), when: (s) => s.bufferProxy !== false, hint: 'Applies to the next video.', keys: 'cache buffering' },
        { key: 'bufferMaxMB', type: 'select', label: 'Largest buffer on disk', options: opt(['256', '256 MB'], ['512', '512 MB'], ['1024', '1 GB'], ['2048', '2 GB'], ['4096', '4 GB']), hint: 'Emptied when you quit. A few minutes of 4K is about a gigabyte.', when: (s) => s.bufferProxy !== false, keys: 'cache storage space' },
      ] },
    ] },
    { id: 'audio', section: 'Watching', label: 'Audio', groups: [
      { title: 'Loudness', items: [
        { key: 'volumeBoost', type: 'select', label: 'Volume boost', hint: 'Makes quiet videos louder than the system volume allows, with a limiter against crackling. Also in the ⋮ menu on the video.', options: opt(['0', 'Off'], ['3', '+3 dB'], ['6', '+6 dB'], ['9', '+9 dB'], ['12', '+12 dB (about 4 times)']), keys: 'louder quiet' },
        { key: 'stableAudio', type: 'select', label: 'Stable volume', options: opt(['off', 'Off'], ['levels', 'Same loudness from video to video'], ['compress', 'Also soften loud parts inside a video']), keys: 'stable audio normalize loudness compressor night' },
        { key: 'stableBoost', type: 'toggle', label: 'Also raise videos that are too quiet', when: (s) => s.stableAudio !== 'off', keys: 'stable volume' },
        { key: 'stableCompress', type: 'select', label: 'How much to soften', options: opt(['light', 'A little'], ['strong', 'A lot (night listening)']), when: (s) => s.stableAudio === 'compress', keys: 'compressor squeeze' },
      ] },
      { title: 'Language and format', items: [
        { key: 'audioLang', type: 'select', label: 'Audio language', options: opt(['original', 'Original (never dubbed)'], ['any', 'Whichever has the best sound'], ...LANGS), hint: 'For videos with dubbed tracks, when playing and downloading. Without a track in this language, the original plays.', keys: 'dub dubbed translation' },
        { key: 'audioCodec', type: 'select', label: 'Audio codec', options: opt(['auto', 'Automatic'], ['aac', 'AAC'], ['opus', 'Opus']), keys: 'format' },
        { key: 'maxAudioBitrate', type: 'select', label: 'Audio bitrate limit', options: opt(['0', 'No limit'], ['64', '64 kbps'], ['96', '96 kbps'], ['128', '128 kbps'], ['160', '160 kbps']) },
      ] },
    ] },
    { id: 'subtitles', section: 'Watching', label: 'Subtitles', groups: [
      { title: 'When to show them', items: [
        { key: 'subDefaultOn', type: 'toggle', label: 'Turn subtitles on automatically', keys: 'captions cc closed' },
        { key: 'subLang', type: 'select', label: 'Subtitle language', options: opt(...LANGS), keepOther: true, hint: 'Used when a video has it.', keys: 'captions cc' },
        { key: 'subAllowAuto', type: 'toggle', label: 'Include auto-generated subtitles', keys: 'captions automatic' },
      ] },
      { title: 'How they look', items: [
        { type: 'subpreview' },
        { key: 'subSize', type: 'range', label: 'Subtitle size', min: 50, max: 250, step: 10, unit: '%', keys: 'captions text bigger' },
        { key: 'subFont', type: 'select', label: 'Font', options: opt(['sans', 'Sans-serif'], ['serif', 'Serif'], ['mono', 'Monospace'], ['casual', 'Casual']), keys: 'subtitles captions' },
        { key: 'subColor', type: 'color', label: 'Subtitle text color', keys: 'captions' },
        { key: 'subBg', type: 'color', label: 'Subtitle background color', keys: 'captions' },
        { key: 'subBgOpacity', type: 'range', label: 'Background strength', min: 0, max: 100, step: 5, unit: '%', keys: 'subtitles captions opacity transparent' },
        { key: 'subEdge', type: 'select', label: 'Text edge', options: opt(['none', 'None'], ['shadow', 'Shadow'], ['outline', 'Outline']), keys: 'subtitles captions' },
      ] },
    ] },
    { id: 'comments', section: 'Watching', label: 'Comments', groups: [
      { title: 'Showing comments', items: [
        { key: 'commentsHidden', type: 'toggle', label: 'Hide all comments', keys: 'turn off disable' },
        { key: 'commentsAuto', type: 'toggle', label: 'Load comments automatically', hint: 'Off shows a "Show comments" button instead, which saves data.' },
        { key: 'commentsSortDefault', type: 'select', label: 'Sort comments by', options: opt(['TOP_COMMENTS', 'Top'], ['NEWEST_FIRST', 'Newest first']) },
        { type: 'info', text: 'With the Modern theme, comments are in the side panel. Older YouTube themes (under Appearance) let you choose where they go.', when: (s) => s.skin === 'modern' },
        { key: 'commentsPlace', when: (s) => s.skin !== 'modern', type: 'select', label: 'Where comments go', options: opt(['below', 'Below the video'], ['side', 'In the side column'], ['side-normal', 'In the side column, below in theater mode']), hint: 'The button on the comments heading switches this too.' },
        { key: 'commentsSideHeight', type: 'range', label: 'Height of the comments column', min: 40, max: 95, step: 5, unit: '% of the window', when: (s) => s.skin !== 'modern' && (s.commentsPlace === 'side' || s.commentsPlace === 'side-normal') },
      ] },
      { title: 'How they look', items: [
        { key: 'commentsSize', type: 'range', label: 'Comment text size', min: 85, max: 140, step: 5, unit: '%' },
        { key: 'commentsDensity', type: 'select', label: 'Spacing between comments', options: opt(['comfortable', 'Comfortable'], ['compact', 'Compact']) },
        { key: 'commentsLines', type: 'select', label: 'Shorten long comments after', options: opt(['3', '3 lines'], ['5', '5 lines'], ['8', '8 lines'], ['12', '12 lines'], ['0', 'Never']), keys: 'collapse read more' },
        { key: 'commentsAvatars', type: 'toggle', label: 'Profile pictures', keys: 'avatar' },
        { key: 'commentsLikes', type: 'toggle', label: 'Like counts' },
        { key: 'commentsBadges', type: 'toggle', label: 'Creator, pinned, member and creator-liked badges' },
        { key: 'commentsActions', type: 'toggle', label: 'Like and Reply buttons', hint: 'Liking and replying need you to be signed in.' },
      ] },
      { title: 'Filtering', items: [
        { key: 'commentsBlock', type: 'textarea', label: 'Hide comments with these words or names', hint: 'One per line. Matches the comment and the author, ignoring case.', keys: 'block filter mute spam' },
        { key: 'commentsHideLinks', type: 'toggle', label: 'Hide comments that contain links', keys: 'spam filter' },
      ] },
      { title: 'Writing comments', items: [
        { key: 'composerStyle', type: 'select', label: 'Comment box', options: opt(['expand', 'One line until clicked (like YouTube)'], ['full', 'Always open'], ['hidden', 'Hidden']) },
        { key: 'composerSubmit', type: 'select', label: 'Send a comment with', options: opt(['ctrl', 'Ctrl + Enter'], ['enter', 'Enter (Shift + Enter for a new line)'], ['button', 'The button only']) },
        { key: 'composerDrafts', type: 'toggle', label: 'Keep unposted comments as drafts' },
        { key: 'composerCounter', type: 'toggle', label: 'Character counter' },
        { key: 'afterPost', type: 'select', label: 'After posting', options: opt(['newest', 'Show newest comments, so I see mine'], ['keep', 'Keep the current order']) },
      ] },
    ] },
    { id: 'mini', section: 'Watching', label: 'Mini player', groups: [
      { title: 'While you browse the app', items: [
        { key: 'floatPlayer', type: 'toggle', label: 'Keep the video playing in a corner while I browse', hint: 'Going to Home, a channel or a playlist keeps the video going in a small player. Click it to go back.', keys: 'floating miniplayer small' },
        { key: 'floatSize', type: 'select', label: 'Corner player size', options: opt(['small', 'Small'], ['medium', 'Medium'], ['large', 'Large']), when: (s) => s.floatPlayer !== false, keys: 'floating miniplayer' },
        { key: 'floatCorner', type: 'select', label: 'Corner player position', options: opt(['br', 'Bottom right'], ['bl', 'Bottom left'], ['tr', 'Top right'], ['tl', 'Top left']), when: (s) => s.floatPlayer !== false, keys: 'floating miniplayer' },
        { key: 'miniConfirmClose', type: 'toggle', label: 'Ask before closing the corner player', keys: 'floating miniplayer confirm' },
      ] },
      { title: 'Separate window', hint: 'Opened with the Mini player button or the I key.', items: [
        { type: 'info', text: 'You are on Wayland, which ignores the corner and stay-on-top choices below. To use them, set "Window system" below to X11 and restart.', when: (s) => IS_WAYLAND && s.windowSystem !== 'x11' },
        { key: 'miniOnMinimize', type: 'toggle', label: 'Open it when I minimize a playing video', keys: 'mini player popout' },
        { key: 'miniOnTop', type: 'toggle', label: 'Stay on top of other windows', keys: 'always on top pin' },
        { key: 'miniSize', type: 'select', label: 'Window size', options: opt(['small', 'Small (360 px)'], ['medium', 'Medium (480 px)'], ['large', 'Large (640 px)'], ['xl', 'Extra large (800 px)']), keys: 'mini player popout' },
        { key: 'miniCorner', type: 'select', label: 'Where it opens', options: opt(['bottom-right', 'Bottom right'], ['bottom-left', 'Bottom left'], ['top-right', 'Top right'], ['top-left', 'Top left'], ['remember', 'Where I left it']), keys: 'mini player corner position' },
        { key: 'miniMargin', type: 'range', label: 'Distance from the screen edge', min: 0, max: 80, step: 4, unit: ' px', keys: 'mini player margin' },
        { key: 'miniFrameless', type: 'toggle', label: 'Hide the title bar', hint: 'Drag the top edge to move the window.', keys: 'mini player frameless border' },
        { key: 'miniOpacity', type: 'range', label: 'Window opacity', min: 30, max: 100, step: 5, unit: '%', keys: 'mini player transparent' },
        { key: 'windowSystem', type: 'select', label: 'Window system (Linux)', options: opt(['auto', 'Automatic'], ['x11', 'X11 (XWayland)']), hint: 'On Wayland, apps cannot place their own windows or keep them on top. X11 allows both. Needs a restart.', keys: 'wayland x11 xwayland' },
        { type: 'button', label: 'Restart to apply a window system change', button: 'Restart now', action: 'relaunch', keys: 'relaunch' },
      ] },
    ] },

    // ---------- more ----------
    { id: 'downloads', section: 'More', label: 'Downloads', groups: [
      { title: 'Where files go', items: [
        { key: 'downloadDir', type: 'dir', label: 'Download folder', keys: 'location directory save path' },
        { key: 'dlTemplate', type: 'text', label: 'File name pattern', hint: 'A yt-dlp template, such as %(uploader)s - %(title)s.%(ext)s.', keys: 'filename template rename' },
        { key: 'dlPlaylistFolders', type: 'toggle', label: 'A numbered folder for each playlist' },
      ] },
      { title: 'Video downloads', items: [
        { key: 'dlContainer', type: 'select', label: 'Video file type', options: opt(['mp4', 'MP4'], ['mkv', 'MKV'], ['webm', 'WebM']), keys: 'format container' },
        { key: 'dlMaxHeight', type: 'select', label: 'Highest resolution to download', options: DL_RES, keys: 'quality download' },
        { key: 'dlCodec', type: 'select', label: 'Video codec for downloads', options: CODECS },
        { key: 'dlFps', type: 'select', label: 'Frame rate limit for downloads', options: opt(['0', 'No limit'], ['30', '30 fps'], ['60', '60 fps']), keys: 'fps' },
      ] },
      { title: 'Audio downloads', items: [
        { key: 'dlAudioFormat', type: 'select', label: 'Audio file type', options: opt(['mp3', 'MP3'], ['m4a', 'M4A (AAC)'], ['opus', 'Opus'], ['flac', 'FLAC (lossless)'], ['wav', 'WAV']), keys: 'mp3 music format' },
        { key: 'dlAudioQuality', type: 'select', label: 'Audio quality', options: opt(['0', 'Best'], ['320', '320 kbps'], ['256', '256 kbps'], ['192', '192 kbps'], ['128', '128 kbps'], ['96', '96 kbps']), hint: 'Does not apply to FLAC or WAV.', keys: 'mp3 bitrate music' },
      ] },
      { title: 'Added to the files', items: [
        { key: 'dlEmbedMeta', type: 'toggle', label: 'Title, artist and description', keys: 'metadata tags embed' },
        { key: 'dlEmbedThumb', type: 'toggle', label: 'Thumbnail as cover art', keys: 'embed album art' },
        { key: 'dlEmbedSubs', type: 'toggle', label: 'Subtitles (video downloads)', keys: 'embed captions' },
        { key: 'dlSubLangs', type: 'text', label: 'Subtitle languages to include', hint: 'Separated by commas, such as en.*,es', when: (s) => s.dlEmbedSubs, keys: 'captions download' },
        { key: 'dlSponsorRemove', type: 'toggle', label: 'Cut out sponsor, self-promotion and reminder segments', hint: 'Slower, because the cuts are re-encoded.', keys: 'sponsorblock ads remove' },
      ] },
      { title: 'Speed', items: [
        { key: 'dlRateLimit', type: 'select', label: 'Download speed limit', options: opt(['', 'No limit'], ['500K', '500 KB/s'], ['1M', '1 MB/s'], ['2M', '2 MB/s'], ['5M', '5 MB/s'], ['10M', '10 MB/s']), keys: 'bandwidth rate' },
        { key: 'dlFragments', type: 'select', label: 'Parallel connections', options: opt('1', '2', '4', '8', '16'), keys: 'faster download' },
      ] },
    ] },
    { id: 'notifications', section: 'More', label: 'Notifications', groups: [
      { title: 'On this computer', items: [
        { key: 'notifyOn', type: 'toggle', label: 'Desktop notifications', keys: 'popup alerts' },
        { key: 'notifyWhen', type: 'select', label: 'Show them', options: opt(['background', 'Only when the app is out of sight'], ['always', 'Always']), when: (s) => s.notifyOn, keys: 'notifications' },
        { key: 'notifySound', type: 'toggle', label: 'Play a sound', when: (s) => s.notifyOn, keys: 'notification sound silent' },
        { key: 'bellOn', type: 'toggle', label: 'Notification bell at the top of the app', hint: 'Keeps a list of new videos, finished downloads and updates, even with desktop notifications off.', keys: 'header icon' },
        { type: 'button', label: 'Try it out', button: 'Send a test', action: 'testNotify', keys: 'test notification' },
      ] },
      { title: 'Tell me when', when: (s) => s.notifyOn, items: [
        { key: 'notifyUploadsOn', type: 'toggle', label: 'A subscription posts a new video', hint: 'The app checks while it is running. Clicking a notification opens the video.', when: (s) => s.notifyOn, keys: 'upload notify' },
        { key: 'notifyUploadMode', type: 'select', label: 'Which channels', options: opt(['bell', 'Only those with the bell turned on'], ['all', 'Every channel I subscribe to']), hint: 'The bell is next to Subscribe.', when: (s) => s.notifyOn && s.notifyUploadsOn, keys: 'notifications bell' },
        { key: 'notifyInterval', type: 'select', label: 'Check for new videos every', options: opt(['10', '10 minutes'], ['30', '30 minutes'], ['60', 'Hour'], ['180', '3 hours']), when: (s) => s.notifyOn && s.notifyUploadsOn, keys: 'notifications interval' },
        { key: 'dlNotify', type: 'toggle', label: 'A download finishes', when: (s) => s.notifyOn, keys: 'notify download' },
        { key: 'notifySleep', type: 'toggle', label: 'The sleep timer pauses a video', when: (s) => s.notifyOn },
        { key: 'notifyQueue', type: 'toggle', label: 'The queue or autoplay runs out', when: (s) => s.notifyOn },
        { key: 'notifyPlaying', type: 'toggle', label: 'The next video starts in the background', when: (s) => s.notifyOn },
        { key: 'notifyUpdate', type: 'toggle', label: 'A new version of this app is out', when: (s) => s.notifyOn, keys: 'update' },
      ] },
    ] },
    { id: 'extras', section: 'More', label: 'SponsorBlock and extras', groups: [
      { title: 'SponsorBlock', hint: 'Skips parts of videos that viewers have marked.', items: [
        { key: 'sponsorblock', type: 'toggle', label: 'Skip marked segments', keys: 'sponsorblock ads skip sponsors' },
        ...SB_CATS.map(([k, l]) => ({ key: 'sbc_' + k, type: 'toggle', label: l, when: (s) => s.sponsorblock, keys: 'sponsorblock skip' })),
      ] },
      { title: 'Community extras', items: [
        { key: 'dearrow', type: 'toggle', label: 'DeArrow titles and thumbnails', hint: 'Replaces clickbait with titles and pictures written by viewers. Only a short code made from the video address is sent.', keys: 'clickbait' },
        { key: 'ryd', type: 'toggle', label: 'Show dislike counts', hint: 'Estimates from Return YouTube Dislike.', keys: 'dislikes return youtube' },
      ] },
    ] },
    { id: 'privacy', section: 'More', label: 'Privacy and data', groups: [
      { title: 'Watch history', items: [
        { key: 'pauseHistory', type: 'toggle', label: 'Pause watch history', hint: 'Stops recording what you watch in this app.', keys: 'incognito private' },
        { key: 'syncHistory', type: 'toggle', label: 'Add what I watch to my YouTube history', hint: 'When signed in. Has no effect while watch history is paused.', keys: 'sync account' },
        { type: 'button', label: 'Clear watch history', hint: 'Also forgets watched marks and resume positions on this computer.', button: 'Clear…', action: 'clearHistory', danger: true, keys: 'delete erase' },
        { type: 'button', label: 'Remove subscriptions saved on this computer', button: 'Remove…', action: 'clearSubs', danger: true, keys: 'delete clear subscriptions' },
      ] },
      { title: 'Blocked channels', items: [
        { type: 'button', label: 'Channels you chose not to see', button: 'Unblock…', action: 'blockedChannels', keys: 'blocked channels dont recommend' },
      ] },
      { title: 'Backup and reset', items: [
        { type: 'button', label: 'Back up settings to a file', hint: 'Your sign-in is never included.', button: 'Save backup', action: 'backupSettings', keys: 'export transfer' },
        { type: 'file', label: 'Restore settings from a backup', button: 'Choose file…', accept: '.json', action: 'restoreSettings', keys: 'import backup' },
        { type: 'button', label: 'Reset all settings', hint: 'Accounts, history and subscriptions are kept.', button: 'Reset…', action: 'resetAll', danger: true, keys: 'defaults factory' },
      ] },
    ] },
    { id: 'help', section: 'More', label: 'Help and updates', groups: [
      { title: 'Updates', items: [
        { type: 'updatepanel', label: 'Check for updates', keys: 'new version upgrade' },
        { key: 'autoUpdateCheck', type: 'toggle', label: 'Check for new versions automatically', hint: 'When the app starts and every few hours. Nothing is installed without your OK.', keys: 'update' },
      ] },
      { title: 'Something not working?', items: [
        { type: 'button', label: 'Check and repair', hint: 'Tests the connection, sign-in, video engine and app version, and fixes what it can.', button: 'Run check', action: 'checkRepair', keys: 'fix problem broken error not playing troubleshoot' },
        { type: 'button', label: 'Update the video engine (yt-dlp)', hint: 'Try this when videos stop playing. YouTube changes often.', button: 'Update now', action: 'updateYtdlp', keys: 'yt-dlp not playing fix' },
        { type: 'button', label: 'Playback log', hint: 'What went wrong with the sound or picture, to paste into a report.', button: 'Copy', action: 'copyMediaLog', keys: 'bug report sound audio' },
      ] },
      { title: 'If YouTube asks you to prove you are not a bot', hint: 'This mostly happens on a VPN. Videos then play at 360p or not at all.', items: [
        { key: 'signinFallback', type: 'toggle', label: 'Look videos up through my YouTube sign-in', hint: 'Works when you are signed in (the account button at the top). Nothing on the account is changed.', keys: 'bot check 360p' },
        { key: 'cookiesBrowser', type: 'select', label: 'Borrow the sign-in from a browser', options: opt(['none', 'None'], ['firefox', 'Firefox'], ['chrome', 'Chrome'], ['chromium', 'Chromium'], ['brave', 'Brave'], ['edge', 'Edge'], ['vivaldi', 'Vivaldi'], ['opera', 'Opera']), hint: 'Read when a video is looked up, and never stored or sent anywhere else.', keys: 'cookies bot check 360p' },
        { key: 'cookiesFile', type: 'text', label: 'Or use a cookies.txt file', hint: 'The full path to a file exported from a browser. Used instead of the browser above.', keys: 'cookies bot check' },
      ] },
      { title: 'About', items: [{ type: 'about', label: 'About and bug report', keys: 'version bug report logs developer' }] },
    ] },
    { id: 'dev', section: 'More', label: 'Developer', hidden: (s) => !s.devMode, groups: [
      { title: 'Log', items: [
        { key: 'devVerbose', type: 'toggle', label: 'Verbose logging', hint: 'Also records every request the app makes to its own backend and the player\'s buffering, seeking and stream events.' },
        { type: 'logview' },
        { type: 'button', label: 'Copy the log', button: 'Copy', action: 'copyDevLog' },
        { type: 'button', label: 'Clear the log', button: 'Clear', action: 'clearDevLog' },
      ] },
      { title: 'Developer options', items: [
        { type: 'button', label: 'Turn developer options off and hide this page', button: 'Turn off', action: 'devOff', danger: true },
      ] },
    ] },
  ],
};
