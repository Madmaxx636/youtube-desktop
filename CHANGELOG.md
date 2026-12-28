# Changelog

## Unreleased

- Fixed: in a half-screen or upright window, the video's title and details could be squeezed into a narrow strip beside the suggestions. It happened with the "In this video" box showing and theater mode on, or suggested videos set to below or hidden.
- Fixed: the "Up next" heading took up a video's place in the grid of suggestions, leaving a gap.
- Fixed: in a narrow window with suggested videos hidden, comments and live chat did not show.

## 0.20.0

Better on touch screens and tablets, the missing features in Music, and settings that are easier to find.

Settings:

- Settings has a search box. Type what you are after ("dark mode", "subtitles", "not playing") and the matching settings appear, ready to change.
- The settings pages are reorganized, and each option has one home:
  - Trackpad swipes, touch mode, spelling and what the app opens on: General.
  - Colors, themes and sizes: Appearance. Lists, the sidebar and the Subscriptions page: Home and sidebar.
  - The area around the video and the buttons on it: Watch page.
  - Resolution, data saver, power saving and buffering: Quality and data. Sound: Audio.
  - Both small players (the corner one and the separate window, with the Linux window system option): Mini player.
  - SponsorBlock, DeArrow and dislike counts: SponsorBlock and extras.
  - History, blocked channels, backup and reset: Privacy and data.
  - Check and repair, updating the video engine, the "not a bot" sign-in options, updates and the bug report: Help and updates.
- Settings have shorter, plainer names with the explanation underneath, and actions have short buttons instead of whole sentences on them.
- "Show dislike counts" was two separate switches and is now one. If you had turned either off, it stays off.
- The subtitle language is picked from a list instead of typed as a code.
- "Subtitle settings…", "Notification settings…", the data saver label and update notices open the page they name.
- Arrow keys keep working on the sliders in Settings; they used to stop after one step.
- Menus, dialogs and pictures ease in instead of popping into place, and the scrollbars are slimmer.

Touch screens and tablets:

- The app knows whether a convertible is in tablet mode or laptop mode (KDE and Windows; on other Linux desktops it goes by whether a keyboard and pointer are attached). Settings, General shows which it sees, and "Touch layout" can be set to follow it.
- On the video: double-tap a side to skip 10 seconds, and keep tapping to add more; double-tap the middle for full screen; hold for 2× speed; slide sideways to seek. In full screen, slide up or down on the right for volume and on the left for brightness, pinch to fill the screen, and swipe down to leave. Each can be switched off.
- Pull down to refresh Home and Subscriptions.
- Drag the corner player to any corner, or flick it off the side to close it.
- Held upright, the watch page is one column, with Up next and Comments as two tabs under the video.
- Bigger targets in touch layout, and controls that no longer get cut off in a narrow window.

Music:

- Lyrics light up line by line as the song plays. Choose a line to jump to it.
- Up next has the Popular, Discover, Deep cuts and mood buttons, an Autoplay switch and Save queue.
- Download a song, album or playlist and play it without a connection, from Library, Downloads.
- Library has filters, sorting, and a history of what you played.
- The search box suggests as you type and remembers your searches.
- Sleep timer, playback speed, "Watch the video", and "Remove from queue".
- The queue and your place in it are still there next time.
- New playlists can be private, unlisted or public.
- Swipe the player bar or the artwork to change songs; swipe up on the bar to open the queue.
- More keys: arrows seek, M mutes, S shuffles, R repeats, / searches.
- Fixed: skipping to a new list while the last one was still loading could mix songs from the old one into it, and a song that failed to load left the previous one playing under its name.

## 0.19.1

A fuller home page when signed out, and a tidy-up: lighter on memory and disk, and less left lying around.

- Fixed: signed out, Home could show only a few videos, or none, once you had watched something. It searched for your recent channels, got mostly Shorts back and then hid them. It now asks for videos, looks further back in your history for different channels, and fills the page even when you have only watched one.
- Fixed: when YouTube refused every search, Home went blank without a word and forgot the page it had saved. It now keeps that page and shows the error.
- After its first launch, the app takes about 150 MB less memory while starting and is ready to talk to YouTube about two seconds sooner. It now keeps its analysis of YouTube's player script between launches instead of redoing it every time. Signed out, the fuller Home takes back most of that time, because the search behind it is slower.
- Fixed: with DeArrow on, memory kept growing as you browsed (about 4 MB for every dozen pages).
- Fixed: the web cache had no limit and could pass a gigabyte. It is now held to 256 MB, and an existing large one shrinks as you use the app.
- Fixed: every captions file loaded stayed in memory until the app was closed.
- Lists of videos no longer re-read your whole watch history for every card.
- A yt-dlp lookup, caption download or update check that hangs is now given up on.
- Downloads still running when you quit are stopped.
- The app's own package went from 21 MB to 6 MB by leaving out files of its libraries that are never used. The installers are only a few MB smaller, since nearly all their size is Electron.
- Removed unused code, including two developer commands the page could still call, one of which used your signed-in account.

## 0.19.0

Follows the changes youtube.com has been making, and lets you keep an older look.

- New: a YouTube theme switch, under Settings, Appearance, with one choice for each of YouTube's big redesigns:
  - Modern (2026), the default. The video with the suggested videos in a grid under it, and one panel on the right with a strip of buttons for the description, the comments, the chapters and transcript, and the live chat. Pressing the open one again closes the panel and widens the video. Counts are written short ("23M", "12y ago"), channel pages show subscriber and video counts as an icon with a number, and Share and Save are round icon buttons. Narrow windows, theater mode and Shorts keep the older arrangement. (YouTube is still testing this layout, so not everyone sees it on the web.)
  - 2022 to 2025: description and comments under the video, full counts, labelled buttons, the red player bar.
  - Material (2017): the same arrangement with square corners, a red Subscribe button and capitals on the actions.
  - Classic (2012), as before. If you used the Classic skin, it is still selected.
- The "Theme" setting for colors is now called "Colors".
- The description shows the date a video was uploaded ("Nov 10, 2014") in place of "12 years ago", and so does Video details.
- New installs start at 1080p at its highest bitrate instead of the highest resolution on offer, which could buffer or stutter. An existing install keeps what it had; you can pick 1080p under Settings, Video & audio, Resolution.
- Fixed: with a resolution limit, vertical videos such as Shorts were held to a much lower one (a 1080p limit gave 480p). The limit now goes by the shorter side, for playing and for downloads, and so does the HD badge on the quality button.
- Fixed: when a stream failed to load, the error was written over the views and date. It has its own line now.
- Fixed: the view count was missing when YouTube refused the anonymous player.
- Fixed: suggested videos showed no view count. YouTube now sends it without the word "views", which the app relied on.
- Channel pages show a verified tick.

## 0.18.4

- Fixed: no sound (and a picture that stopped after a few seconds) on a computer whose copy of yt-dlp is old, such as the one from a Linux package manager. YouTube hands such a copy addresses through its android_vr client that serve only the first megabyte of the sound and the first few megabytes of the picture, then refuse everything (HTTP 403). The check added in 0.18.3 asked for the first two bytes of each address, which always pass, so it never saw this. It now asks for the last two bytes, which a cut-short address refuses.
- When the video engine is the reason, the app now says so and offers the fix. If yt-dlp is more than three months old and no way of finding the video works, the error names the version, and the first time in a session (video player or Music) a question offers to update it, then plays the video or song again. The update is the one in Settings, Video & audio, Update yt-dlp now: downloaded from the yt-dlp project and checked against its published checksum. Answering no is remembered until the app restarts.
- Videos hovered over or queued next are no longer downloaded ahead when their addresses would be refused, which filled the log with HTTP 403 warnings.
- The log line for a refused address now says which one (format number, picture or sound, and YouTube client) and the yt-dlp version, so a log from another computer shows the cause.

## 0.18.3

- Fixed: in the installed app (not when run from source), a video whose page YouTube sends with something the app's YouTube library cannot read yet failed to open, with "Cannot read properties of undefined (reading 'url')" and no related videos, comments or details. The library's own error handler reads a field of its package file that the packaged app leaves out, so the handler itself failed. The app now installs a handler of its own that only notes the unreadable part and goes on. This was in every earlier installed version; the Rick Astley and "Numb" videos were two that showed it.
- Fixed: a video could fail to play at all because YouTube refused the stream addresses it had just handed out (HTTP 403). The app now tries each address once before the player gets it. If it is refused, the app asks another way, and failing that plays the plain 360p stream with sound. A message says the quality is lower and that opening the video again in a few minutes may bring it back. Before, the player failed on the refused address, retried the same lookup, and gave up with "The usual lookup did not play this video."
- The last-resort 360p stream was asked from YouTube's old "android" client, which no longer returns any format, so it never worked. It now tries the tv_simply, android_vr, mweb and web_safari clients in turn and keeps the first one whose address is not refused.
- When no way of asking works, the message now says YouTube refused the stream addresses, that this often passes after a few minutes, and points to Check and repair.
- Music: thumbnails no longer log a blocked-script error each (an inline handler the page's security policy never allowed to run; the app-wide image fallback already hides pictures that fail to load).
- Updated Electron to 45.8.2 and moved electron-updater onto a patched semver (two moderate ReDoS advisories in the copy it bundled). `npm audit` for the shipped dependencies reports nothing.
- Internal: a Music playlist-filter failure goes to the app log instead of the console, and a lookup that fails through a programming error now logs the line it came from.

## 0.18.2

- Fixed: videos and songs with surround sound had no sound on Linux (Music seemed to do nothing). For those, YouTube also offers Dolby tracks (AC-3 and E-AC-3) with the highest bitrate, and the app picked one by bitrate, but the player cannot decode them. The sound is now chosen from AAC and Opus only, stereo first, and the TV lookup does the same. Shorts and plain videos were never affected, which is why they kept playing.
- If a sound format still cannot be played, the player now notices at once and asks for another format for that video or song, with the picture unchanged. Before, it retried the same address and used up all its tries within three seconds.
- The playback log (Settings, Video & audio, Troubleshooting) now names the format picked for the picture and the sound, says why the player refused one ("no supported streams" for a format it cannot decode, "Format error" for a download that failed), logs lookups that fail while recovering, and starts with what this player can decode.

## 0.18.1

- Linux: "Update yt-dlp now" (and the fix offered by Check and repair) now installs the official yt-dlp in ~/.local/bin when the copy in use comes from the package manager, or there is none. Before, it only said to do that yourself. The download is checked against the checksum the yt-dlp project publishes, and has to start, before it is used. Check and repair also says which yt-dlp copy the app is running.
- A video whose sound cannot be loaded now says so on screen and points to Check and repair, instead of playing without sound and saying nothing.
- Music no longer skips through the whole queue when songs will not play: after three in a row it stops and keeps the reason on screen.
- When a part of a video or song cannot be downloaded, that is now noted in the log, so Check and repair shows it under "Recent problems".

## 0.18.0

- Touch screens: what a finger can do no longer depends on the Touch mode setting, so it all works on a laptop with a touch screen and a touchpad. Press and hold on a video, song, album, playlist or the player opens its menu. With a finger, menus show as a large list instead of the small system pop-up.
- Tapping the video shows or hides the controls, with a play/pause button in the middle. Double-tap the left or right to jump 10 seconds, the middle for full screen. In Shorts, flick up or down to move and tap to pause.
- With a finger, the ⋮ and quick-action buttons, music play buttons and the remove button in History are shown without hovering. Tap the speaker to open the volume slider and tap it again to mute.
- You can drag the sidebar divider by finger, and drag songs in Up next (by the grip on the right) and toolbar buttons (while customizing) to reorder them.
- "Automatic" touch mode now switches to the bigger layout when you touch the screen and back when you use the mouse. It used to turn on only for screens with no mouse at all, which a laptop with a touchpad never is.
- Music mode has a right-click menu on songs, albums, playlists and artists.
- Fixed: in touch mode, tapping the video never brought up the controls, and double-tapping a side to skip also switched to full screen.

## 0.17.0

- Shorts have their own feed: pick Shorts in the sidebar for a tall player with like, comments and share, and move with the arrow keys, the mouse wheel or the buttons beside it.
- Live streams show their chat beside the video, as Top chat or all messages. It is read only; a link opens YouTube to write.
- Channel pages have a Posts tab with pictures, polls, videos and each post's comments.
- Your playlists: make new ones, rename and delete them, and remove videos from them.
- Music mode: save albums and playlists to your library, add songs to playlists, make, rename and delete playlists, download a song or a whole album, and drag songs in Up next to reorder them.
- Fixed: the Movie search filter found nothing.

## 0.16.0

The app now looks and behaves much more like youtube.com and music.youtube.com.

Video:

- Home has topic chips (All, Music, Gaming, Live, News, Sports and more), and each video shows its channel's picture and verified tick.
- The sidebar is grouped like YouTube's (You, your subscriptions, Explore, Settings). Closed, it becomes a narrow strip of icons, and it does that by itself in a small window.
- The sidebar now hides while you watch a video; the menu button slides it over. To keep it on screen, set Settings, Appearance, "Hide the sidebar automatically" to Never.
- Search has chips (Videos, Unwatched, Recently uploaded, Live, Channels, Playlists) and a Filters window in place of the four drop-downs.
- Fixed: the Duration and Sort by search filters did nothing.
- Channel pages have bigger headers, and their rows use arrow buttons instead of a scrollbar.
- Comments sit on the page under the video, not in a box. Suggested videos have bigger thumbnails.

Music mode:

- Album and playlist pages: cover, details and buttons on the left, songs with play counts on the right.
- Artist pages: a wide picture, monthly listeners, Shuffle, Mix and Subscribe, and top songs as a table.
- Search shows a top result with Shuffle and Mix, one list of results, and chips for Songs, Videos, Albums, Artists and Playlists.
- A full player page with large artwork beside Up next, Lyrics and Related (click the player bar).
- Explore has New releases, Charts, Moods & genres and Podcasts pages.
- Menus on songs (Start mix, Play next, Add to queue, Go to album or artist, Copy link), a play button on covers, Dislike in the player bar, and your playlists in the sidebar when signed in.

## 0.15.2

- Music mode: the rows of albums and playlists no longer show a sideways scrollbar or slide left and right. Each row fits the window exactly (as many whole cards as there is room for, more in a wider window), and ‹ › buttons beside the row's title page through the rest, as in YouTube Music on a computer.

## 0.15.1

- Volume boost: make quiet videos louder than the system volume allows, by +3, +6, +9 or +12 dB (up to about 4 times as loud). Set it in Settings, Video & audio, or from the player's menu while watching. A limiter keeps loud parts from crackling. Turning it on mid-video reloads that video at the same spot, since the sound has to come through the app's own stream cache to be boosted.

## 0.15.0

Features adapted from how SmartTube does them (the Android app got the same):

- Video menu: Not interested and Don't recommend channel (YouTube is told when it offers that for the video; either way it is hidden on this computer) and Play without history. Blocked channels drop out of Home, Search, suggestions and Subscriptions; unblock in Settings, About.
- Speed and subtitles are remembered for each channel (can be turned off in Settings, About).
- Back up settings and blocked channels to a file and restore them. The sign-in and file paths on your computer are never included.
- Sturdier playback: a video that will not start (or fails twice) is looked up a different way, a failure in the last few seconds counts as the end instead of restarting, repeated retries wait longer, and the app waits when YouTube's video servers ask it to.

## 0.14.5

- Licences of the included components are now listed in `THIRD-PARTY-NOTICES.md` and installed with the app, with the GPL text beside `yt-dlp.exe` on Windows. Nothing about how the app works changes.

## 0.14.4

- Electron updated to 45.6.1 (security and stability fixes), and the build tools' dependencies updated (`npm audit fix`).

## 0.14.3

- Check and repair (Settings, Video & audio, Troubleshooting): tests the internet connection through both of the app's network paths, whether YouTube asks this connection to prove it is not a bot (common on VPNs), the sign-in, the yt-dlp version against the newest release, the app version, recent problems in the log and the settings. Each problem comes with a plain explanation and a button to fix it (reset the connections, start the YouTube session again, clear caches, update yt-dlp, reset broken settings, sign in, show the app update), plus "Fix everything" and "Copy the report".
- The app now repairs itself when several requests fail on the network within a minute: it starts its connections and YouTube session again on its own, and notes that in the log.
- Video title, channel, view count and description now come through when YouTube refuses the anonymous player (they were empty on many VPN connections).

- Fixes video details, chapters, comments, history and subscriptions failing with "fetch failed". The cause: the app's background requests use Node's network code, which gives up when YouTube answers with very large headers (it does for many VPN addresses) and can be left with dead connections after a VPN reconnects or the computer wakes. Such a request is now sent again through Chromium's network code, the same one the window uses, and the log says when that happened.
- Captions and the transcript come back when YouTube refuses the anonymous player ("Sign in to confirm you're not a bot", common on VPNs): signed in, the caption list is taken from the signed-in player. Signed out, the yt-dlp fallback now really runs instead of the list staying empty.
- The log now includes the underlying network error (for example a timeout or a reset connection) next to "fetch failed".

## 0.14.2

- Music mode: messages ("Sign in to like songs", "Could not play …"), the sign-in window, Settings and the account menu now show on top of the music screen. They were hidden behind it before.
- Music mode: Space, the arrow keys and the keyboard media keys now control the music only. Before, they also acted on the hidden video player (Space would start the paused video playing behind the music).

## 0.14.1

- Comments are more reliable: the comment list is kept when "Show more" fails on a dropped connection (so "Try again" works instead of saying the list expired), a failed first request right after start-up is retried, a second way of asking is used when YouTube answers the first with an empty page, and videos with comments turned off now say so instead of showing an error. The error message now says what went wrong.

- Music mode's Library is now your real YouTube Music library when you are signed in: Liked music (90 songs at a time with a Show more button), your playlists, the albums you saved, and your artists. Before, it showed your ordinary video playlists.

## 0.14.0

- Music mode: a music-note button in the top bar turns the whole window into a YouTube Music style app until you switch it off (the Video button, or the same note). Home with category chips and "Listen again", Explore, Library (your playlists and liked songs when signed in), search grouped into Songs, Videos, Albums, Artists and Playlists, album, playlist and artist pages with Play and Shuffle, a player bar (seek, volume, shuffle, repeat, like), an Up next queue that keeps filling from YouTube Music's radio, and lyrics. It plays audio only through its own player and pauses the video player while it is on. Space plays and pauses, Alt+Left and Alt+Right skip.

## 0.13.4

- Watch history now mirrors YouTube's: signed in, the History page shows your account's own list in YouTube's order and keeps loading as you scroll (it stopped after the first page, and mixed in what this app had recorded under separate headings). Each entry has a ✕ that removes it from your YouTube watch history; success is only reported when YouTube confirms it. YouTube gives this sign-in type no watch dates, so there are no day headings. Signed out, History still shows what this app recorded, grouped by day.

## 0.13.3

- Thumbnails, for real this time: for many videos (your Skyrim list) YouTube's 1280x720 pictures ("hq720" in 0.13.1, "maxresdefault" in 0.13.2) are a stale frame it picked long ago, not the uploader's thumbnail, and for others a grey placeholder. The normal 480x360 picture is the real one, and "sddefault" (640x480) is exactly the same picture one step larger that exists for every video, so that is what lists use now (the normal one when it is missing). Addresses saved by 0.13.0 to 0.13.2 are corrected as they load. Checked against the real thumbnails of the videos that showed wrong.

## 0.13.2

- Thumbnails (fix for 0.13.1): the 1280x720 "hq720" picture that 0.13.1 asked for is a grey placeholder for many older videos and, for others, a frame YouTube picked instead of the real thumbnail. Lists now ask for the uploader's own full-size thumbnail ("maxresdefault", up to 1280x720) and go back to the normal original (480x360) when a video has none, or when YouTube answers with its small placeholder. Addresses saved by 0.13.1 are corrected as they load.

## 0.13.1

- Sharper thumbnails: lists carry 480x360 pictures with black bars or 320x180 ones; videos and playlist covers now load the 1280x720 version of the same picture (the page falls back to the smaller sizes when YouTube has none). Settings, Appearance: "Sharper thumbnails" turns it off (about a third of the data per thumbnail).
- The channel-picture watcher no longer wakes up for changes inside the player's own controls (the time counting up), only for changes in the pages.

## 0.13.0

- Playlists: previous and next buttons beside the play button (Shift+P and Shift+N too), and a playlist panel in the right column with the whole list, the current video highlighted and a counter. Click any entry to jump to it. "Play all", "Shuffle play" and pasted links that carry a playlist (`watch?v=…&list=…`) now all play through the list.
- Comments no longer wait for the video details, so they load even when the details are slow or fail. A failed load is retried, and then shows a "Try again" button.
- Channel pictures that YouTube left out of its lists (search rows, subscriptions, the watch page) are now looked up and remembered, and replaced when an address has gone stale.
- The CC button in the player is now a plain on/off switch. Choosing the language lives in the three-dots menu under Subtitles.

## 0.12.0

- A second way to get streams, for when YouTube turns yt-dlp away ("Sign in to confirm you're not a bot", mostly a VPN or a hosting-company address). It works the way SmartTube does, and needs you to be signed in (Settings, Accounts). If yt-dlp fails, the app asks YouTube as a TV app would, with your account's own login, gets the stream addresses and unscrambles them itself, then plays them through the usual buffer. In tests it played 1080p and seeked through a one-hour video, and a lookup took about a fifth of a second once warm, against about three seconds for yt-dlp.
- How it fits together: YouTube now gives the newest TV app only "server-side streaming" (no addresses a plain player can read), so the app uses the older TV identities, which still get ordinary addresses. They are tried in turn; the later ones also carry a proof-of-origin token made by running YouTube's own BotGuard script (the part SmartTube relies on). The scripts YouTube sends (BotGuard, and the function that unscrambles an address) run only in hidden, locked-down windows with no access to the app or to the network, never in the app itself.
- It is a fallback only: with a working yt-dlp nothing changes. Nothing is written to your account (no history, likes or comments); it reads what a TV app reads. Settings, Video & audio, "When YouTube turns lookups away" switches it off. A one-time notice says when a video was looked up this way, and the bug report (Settings, About) shows the last lookup it made.
- If neither works the error now says what to try (sign in, update yt-dlp, the cookies setting, or switch off the VPN).
- Tested on a really blocked connection too: with a VPN on a hosting-company address, yt-dlp was refused for every video, and the installed build played one through the sign-in at 1080p (it needed the first, token-free identity) and seeked in it.

## 0.11.12

- yt-dlp now gets a JavaScript runtime. YouTube hides some stream addresses behind a small puzzle (the "n" and signature challenges); yt-dlp can only solve it with a JavaScript runtime and looks for Deno by default, so on a computer without one it quietly lost formats (it printed "No supported JavaScript runtime could be found"). SmartTube ships the same solver for this. The app now starts yt-dlp with its own engine as the runtime (the app's program started as plain Node), so nothing extra has to be installed, on Linux or Windows. On a test video yt-dlp found 57 formats instead of 49 (including the 360p combined stream and more 720p and audio choices), with no slower lookups.
- The bug report (Settings, About) says which JavaScript runtime yt-dlp uses.

## 0.11.11

- "Sign in to confirm you're not a bot" no longer ends in a raw error. Cause of the report: YouTube changed what it asks of yt-dlp, and an older yt-dlp (2026.10.26) got that answer for every video. Updating yt-dlp to 2026.11.23 fixed it here, and now the app can do that itself: Settings, Video & audio, Troubleshooting, "Update yt-dlp now" (only for a copy that can replace itself, such as the one in ~/.local/bin or the Windows app's own; a package-manager copy is updated with the system).
- If YouTube still wants a sign-in for a video, the app asks as the Android app does, which still gives one plain 360p stream, and says so ("YouTube asked for a sign-in, so this plays at 360p"). If even that fails, the error now says what to do instead of printing yt-dlp's message.
- New Settings, Video & audio, "Sign-in cookies": choose the browser you are signed in to YouTube with (Firefox, Chrome, Chromium, Brave, Edge, Vivaldi, Opera), or a cookies.txt file, and yt-dlp uses that sign-in for lookups, subtitles and downloads. Off by default. (In my test the cookies alone did not help with this change; the yt-dlp update did.)
- Toasts can stay longer than 3.5 seconds.

## 0.11.10

- Bug reports are easy to find now. Settings, About has "Copy a bug report" and "Open the log folder" (and Settings, General, Advanced has a shortcut that opens About). The report has the app version, Electron and Chromium versions, your system, the yt-dlp version, whether you are signed in, your settings and the recent warnings and errors; home folder paths, IP addresses and tokens are removed. The hidden Developer tab (hold the app name in About for five seconds) is still there for the live log.
- Warnings and errors are now written to a log file that is kept across restarts (`logs/youtube-desktop.log` in the app's data folder, about 2 MB at most), so a problem that closed the app can still be reported. It records errors from the app and from the page, the page's or another process's crashes and "stopped responding", and the sound and stream problems the player recovers from. The YouTube library's parser notes and Electron's deprecation notices are left out as noise.

## 0.11.9

- Suggested videos are back to the plain list with the filter chips (no more "Show more suggestions" button or loading as you scroll), but with more results: after a video opens, the app fetches more pages in the background until it has about 60 (about 25 before). Settings, Layout, "Suggested videos to load" sets 20, 40, 60, 100 or 150. Data saver keeps the short list.
- The filter chips get an arrow at the end that scrolls them when they do not all fit.

## 0.11.8

- "In this video" panel: chapters are shown as soon as a video has them. The x collapses the panel to its header and tabs instead of removing it (click the x again, or a tab, to open it). Video pages without chapters keep the panel collapsed.
- More suggested videos: the list beside the video used to stop at about twenty. It now fetches the next pages as you scroll to its end (up to six by itself), and a "Show more suggestions" button goes on after that. Data saver still shows a short list.
- Subscriptions load more: the first load reads five pages of the feed instead of three, and the end of the list loads the next pages as you scroll (or press "Load more"). Without signing in, each channel now contributes up to 30 uploads instead of 15.

## 0.11.7

- New option to remove the countdown before the next video: Settings, Playback, "Countdown before the next video", "None: start the next video right away". With it, the next video starts as soon as one ends, with no countdown and no end screen. The other choices (3 to 20 seconds) work as before, and autoplay "Off" still stops after each video.

## 0.11.6

- Autocorrect: in comments, replies and the search box, a misspelled word is corrected when you press space ("teh" becomes "the", "recieve" becomes "receive", "dont" becomes "don't"). It only changes a word when the spell checker's first suggestion is a single slip away (two letters swapped, one missing, one extra or one wrong), and leaves names, @handles, #tags, links and numbers alone. Ctrl+Z puts back what you typed. Misspelled words are also underlined, and the right-click menu offers suggestions and "Add to dictionary". Settings, General, Typing turns it off. The spell checker downloads its English dictionary the first time the app runs, so it needs a connection once.
- Floating player: the x now asks "Close the player?" over the video (Close or Keep playing), so a stray click does not stop what is playing. Settings, Mini player turns the question off.
- Comments and replies are posted straight away, without the "Post this publicly?" confirmation. The "Ask before posting" setting is gone.

## 0.11.5

- Fixed: videos you watch here now show as watched, with their progress, on YouTube on the web and on the phone. Cause: the signed-in player request the app made to get its tracking addresses was being refused by YouTube ("The page needs to be reloaded"), so the app silently fell back to the signed-out addresses, and YouTube never tied the views to your account. The TV player needs its own signature timestamp format (the usual five digits with 001 added) and a playback context, as SmartTube sends. With that, the request is accepted and the pings are recorded: in a test the video appeared at the top of the account's history with its progress.
- The signed-in session no longer sends a visitor id made up for the signed-out one.
- The transcript is looked up from every caption track the video has, so it still appears (under the chapters and in its own tab) when auto-generated captions are switched off for display.
- Chapters and the transcript are always in the side panel ("In this video"), whichever way the suggested videos are shown (beside, below or hidden); the panel keeps its column. The "Chapters go" setting is gone. The panel can still be turned off in Settings, Layout, which brings back the chapter strip below the video.
- Developer tab: the log now says what the signed-in player answered when history is reported (status, whether streams and tracking were returned).

## 0.11.4

- Chapters now have their transcript: each chapter in the "In this video" panel has a "Transcript" button that opens the words spoken during that chapter underneath it (click a line to jump there). It is collapsed until you press it.
- Watch history on YouTube: the pings now follow SmartTube's working requests. The playback id is sent in the signed-in player request and reused in the pings (it used to be made up afterwards), the pings carry only the standard parameters and the starting position. YouTube accepts them (HTTP 204), but in testing with the signed-in account the video still did not show up in the account's history, so this is still not confirmed to work.

## 0.11.3

- New Settings, About tab (version and a short description). Press and hold the app name there for five seconds, like tapping the build number on Android, to unlock hidden developer options. A Developer tab appears.
- Developer tab: a live log of what the app and the page are doing (the last 1,000 lines each). It records errors, failed requests with how long they took, unhandled exceptions, and the sound and stream problems the player recovers from. Filter it to warnings or errors, copy it, or clear it. "Verbose logging" also records every request and the player's buffering, seeking and stream events. IP addresses and tokens are removed from the log and long dumps are cut short, so it is safe to paste. "Turn developer options off" hides the tab again.

## 0.11.2

- "In this video" panel: it now starts collapsed, showing only its header and the Chapters / Transcript tabs (Transcript appears whenever the video has captions, even if captions are not shown). Click a tab to open it. The X closes the panel and it stays gone for other videos until you restart the app.
- Opening a half-watched video now continues where you left off. If this app has no saved position for the video (for example you watched it on your phone), it continues from the point YouTube says you reached. Positions under two seconds are ignored.
- Watch history on YouTube: the pings now come from a signed-in player request and report real watched ranges (start and end of each stretch, playing or paused, and a final report when you leave), every 30 seconds instead of one zero-length report. YouTube accepts them (HTTP 204), but in testing with the signed-in account the video still did not appear in the account's history or progress list, so this is not confirmed to fix the watched marks on the web and phone. The sign-in this app uses (the TV-style login) may simply not be allowed to write watch history.

## 0.11.1

- Fixed: the sound dropping out for good, after a long pause or after skipping ahead or back. Cause: the local stream cache forgot a stream's address after 20 minutes without a request, and the sound track is downloaded in the first few seconds and then not asked for again, so in a longer video (or after a long pause) its address was gone. The next skip needed the sound again, got "not found", and the sound stayed dead for the rest of the video while the picture carried on. Addresses now stay valid for six hours (only the cached data is freed when a stream has been idle), and a stream that is in the middle of being read is never cut off.
- The player now looks after the sound itself. Once a second while a video plays it restarts the sound if it was paused, starts it if its clock was lost, wakes the audio engine if it fell asleep, and replaces the sound element if it errors or has been stuck for six seconds (first with a fresh element for the same address, then by looking the video up again). A dropped stream reconnects up to four times in two minutes instead of once per video. In testing, each of these (a dead sound element, a suspended audio engine, a sound paused behind the player's back, a stuck element, a dead sound address after a skip) recovered within one to seven seconds.
- The stream cache asks again for a chunk it had cancelled instead of cutting the response, which would also have made the sound fail.
- A paused sound is no longer "re-synced" by seeking it, which hid a stalled sound from the check above.
- Settings, Video & audio, Troubleshooting: "Copy the playback log" copies a short record of anything that went wrong with the sound or the stream (errors, restarts, reconnects), so a drop I cannot reproduce can be looked at.
- A stream kept in memory (the sound and short videos) is capped at 128 MB; it could grow to the whole cache limit before.


## 0.11.0

- Floating player: going to the home page, a channel, a playlist, subscriptions or any other page no longer stops the video. It keeps playing in a small player in the bottom-right corner (size and corner are in Settings, Layout) that you can close with the x, or click to go back to the video with no reload. The next video of a queue or playlist loads there too, and Space, M, J, L and Shift+N work on it. Esc on the video page now minimizes it instead of stopping it.
- Notification bell next to your profile: a list of new videos from channels where you turned the bell on, finished downloads, updates and the sleep timer, with an unread count. Click one to open the video. It keeps working even when desktop pop-ups are off. (This is the app's own list; YouTube's own notification feed is not available to this kind of sign-in.)
- Fixed: a video starting with a black picture, the first seconds repeating, then playing normally. The sound now starts only once the picture is really moving, small drifts are corrected by nudging the speed instead of jumping back, and the video starts at your resume position from the first frame.
- Faster to open a video: the details, comments and suggestions no longer wait for the stream (they show in about a second), the captions come with the details instead of a second yt-dlp run (loading a caption file takes a fraction of a second instead of several), yt-dlp's HLS lookup is skipped (saves most of a second), the video you were watching stops downloading the moment you open another, and the picture of the new video shows at once with a spinner.
- Videos are looked up before you open them: rest the pointer on a video for a moment, or let the current one play for a few seconds (for the next one), and its stream address and first chunks are fetched ahead. A prefetched 4K video started playing in about a second in testing, an unprefetched one in 4 to 6 seconds (most of that is yt-dlp). Turn it off in Settings, Performance. It is off in data saver and power saving.
- Bigger and faster buffer: choose up to 30 minutes (default 3). Big buffers are kept on disk in your cache folder (not memory) up to a limit you choose, 1 GB by default, and removed when you quit. The part of the video that is about to play is downloaded first, with the look-ahead held back until it has arrived, and a seek forgets the look-ahead meant for the old spot. In testing a 4K stream filled at about 3.5 MB/s while playing without a stall.
- Fixed: rewinding after a video has ended (or any seek back) was sometimes slow. Version 0.10 threw away everything behind the playhead except one chunk, so every rewind downloaded the video again. Now the part you already watched stays in the buffer up to your limit, the first and last chunks of the file (its header and index) are never dropped, and when playback reaches the end the start is fetched again so a replay begins at once. A seek cancels the downloads meant for the old spot (they were taking the bandwidth), fetches the new spot in two halves at the same time with the next chunk beside it, dragging the seek bar moves the video about seven times a second instead of dozens, the sound is no longer re-seeked over and over while it loads, and scrubbing back clears the end screen and stops its countdown to the next video. In testing on a 4K video, rewinding to a watched part after the end resumed in 0.15 to 0.33 seconds. With a deliberately tiny buffer limit that forces the watched part to be dropped, a rewind to the start went from 2.0 seconds to 0.15 and to a spot in the middle from 5.2 to about 2 to 3.7 (a dropped spot has to come from the network again).
- Correction to 0.9.0: its "highest bitrate" pick ranked formats by the peak bitrate YouTube lists for HLS streams, which is an estimate far above what the file holds (the same file, in fact), so it gained nothing and made videos start slowly. It now ranks the real bitrates of the plain formats, which start fast and go through the buffer. The 4K VP9 pick (about 17 Mbps against 9 Mbps for AV1 on the test video) is unchanged.
- Faster app: the home page shows last time's feed straight away (0.2 s instead of 4 s to the first videos) and refreshes behind it; searches, playlists and channel pages you have just seen come back instantly when you go back to them; the web session and yt-dlp are warmed up at start; the signed-in watch-progress sync waits a few seconds after start-up; and the player bar and pictures do less work.


## 0.10.1

- Fixed: on videos that carry dubbed audio tracks, the app could play a dub (for example Indonesian) instead of the original audio. The highest-bitrate pick added in 0.9.0 chose by bitrate alone. The original audio now always comes first.
- New setting, Settings, Video & audio, "Audio language": Original (never a dubbed track, the default), Whatever has the highest bitrate, or a specific language (English, Spanish, French and others). If the video has no track in that language, the original is used. It applies to playback and downloads.


## 0.10.0

- Touch / tablet mode (Settings, Performance): automatic on touch screens without a mouse, or always on or off. Bigger buttons and a taller header, nothing that needs hovering (the video menu dots, quick actions and chapter buttons are always visible), a big play button on the video, tap the picture to show or hide the controls, double-tap the left or right of the video to jump 10 seconds, swipe in from the screen edge to go back or forward, and larger menus and tabs.
- Full titles: hover a video title for about half a second and a tooltip shows the whole title (and the original title when DeArrow has replaced it).
- Data saver (Settings, Performance): video capped at 480p by default (your choice: 240p to 720p) with a smaller audio bitrate, a 15-second buffer, and no DeArrow, dislike counts, seek-bar previews or new-video checks. Comments load only when you ask, and the suggested list is shorter.
- Power saving / low-end mode: no animations or blur, H.264 video capped at 720p by default (your choice: 360p to 1080p), no audio processing (stable audio is skipped), a 20-second and 48 MB buffer, the player bar repainting about once a second, and slower background timers. It can turn on by itself whenever the device is on battery, or only when the battery is at 20% or less. A chip in the header shows when a mode is on.
- Lower CPU and memory in general: the player bar only touches the page when a value changed (it used to rewrite its icons on every tick), long lists skip layout for rows that are off screen, and the stream cache is capped at 192 MB instead of 384 MB (and the 4K high-bitrate pick no longer needs the cache at all).


## 0.9.0

- Maximum bitrate: playback and downloads now pick the highest-bitrate stream at your chosen resolution instead of yt-dlp's default order. A 4K60 test video went from about 9 Mbps (AV1) to about 28 Mbps (VP9), and the "Auto" quality now means the highest the video offers instead of stopping at 1080p. Turn it off in Settings, Video & audio ("Always pick the highest-bitrate stream"). If a stream will not play, the app reconnects once with a standard pick. Downloads still honour your own height limit (Settings, Downloads): set it to "Highest available" to go all the way.
- Seek-bar preview: hovering or dragging on the seek bar shows a picture of the video at that moment (YouTube's own preview frames) above the time and chapter name. Switch it off in Settings, Appearance.
- Stable audio (Settings, Video & audio, or the in-player menu): evens out loudness between videos using the level YouTube reports, trimming loud ones and (optionally, up to 6 dB) lifting quiet ones, with a limiter so nothing clips. A second mode also squeezes the loud and quiet parts of one video together (light or strong) for late-night listening. It only affects playback, not downloads. It needs the local stream cache, so the app uses it automatically while stable audio is on.


## 0.8.1

- Clean-up release after a full code audit: unused styles, an unused icon and a leftover test hook were removed, and a record of notifications that was only meant for testing no longer grows while the app runs. A lint pass found no undefined names.
- Re-tested end to end: every settings tab, all themes and skins, search, the chapters panel and bar, tabs, autoplay modes and notification rules.


## 0.8.0

- Chapters: the current chapter's name sits in the player's control bar (click it for the full list), and the seek bar shows chapter breaks. Chapters now come with their own thumbnails.
- New "In this video" panel above the suggested videos, like YouTube: a Chapters tab (thumbnail, title, time; share a chapter's link or loop a chapter) and a Transcript tab (click a line to jump there; the current line follows the video). Hide it with the X, or put the chapters back under the video in Settings, Layout.
- Suggested videos have filter chips: All, From this channel, Not watched, Under 10 min, Over 30 min.
- Tabs: middle-click, Ctrl+click or a 3-finger tap (most touchpads send a middle click) on any video adds it to a tab strip at the top. Click a tab to switch to it (the video you leave stays as a tab), x or middle-click to close one. Turn the strip off in Settings, Layout.
- Under the title: a bell for new-video notifications, Share (copy link, link at the current time), Save (Watch later, playlist, queue), Download and a More menu, next to the Like / Dislike pill. They collapse to icons when the page is narrow.
- Classic skin has a dark version: it follows a dark theme, or pick Light / Dark in Settings, Appearance.
- Fixed: Like, Dislike and removing a rating failed with "status code 400". YouTube now needs the video in a different form than the library sends; the app sends it correctly.
- Security and cleanup: video ids and subtitle languages are checked before anything is passed to yt-dlp, the window can no longer navigate away from the app's own pages, every browser permission except full screen is refused, update downloads must come from this project's releases, and the interval for new-video checks now applies without a restart.
- Autoplay has three modes (Settings, Playback; also the Autoplay box above the suggested videos, the in-player menu, and right-click on the switch in the player bar): Endless keeps going into suggested videos, "Only when there is a queue or a playlist" moves on through your queue (tabs) and the playlist you started from and then stops, and Off stops after every video. The switch in the bar turns it on or off. The Next button and Shift+N always go to the next video.
- Fixed: playing a playlist did not continue through the playlist, because the suggested videos replaced it once the page loaded. It now plays the playlist in order (and Shuffle keeps its order).
- Player bar cleaned up to match YouTube: the seek bar is cut into chapter segments, the chapter name sits next to the time, and the buttons on the right run captions, quality (HD tag), sleep timer, theater, ⋮, full screen. The autoplay switch shows its mode.
- Signed in, what you watch is now reported to YouTube so it can show in your history on the web (Settings, General, "Add what I watch here to my YouTube history"; off while "Pause watch history" is on). If YouTube refuses, the app says so once.
- Marking videos as watched is now up to you: Settings, Playback, "Mark a video as watched once I have seen" (any of it, 25%, 50%, 75% or 90%; default 50%). Until then they keep their red progress bar.
- Desktop notifications (new Settings tab): new videos from channels where you turned the bell on (or every subscription), finished downloads, the sleep timer, the queue running out, the next video starting while you are away, and new app versions. They show only when the app is minimized or in the background unless you choose Always. Clicking one opens the video.


## 0.7.2

- Fixed: closing the window left the app running in the background, so opening it again started a second copy. Closing the window now quits the app (unless "Keep running in the tray" is on, which hides the window as before).
- Only one copy can run. Opening the app while it is already running brings the existing window forward instead of starting another.


## 0.7.1

- Settings, General, Updates is now a proper panel: your version, whether a newer one exists, what is new in it, a progress bar, and buttons to check, update and restart.
- Updating works inside the app on every kind of install except the portable .exe: the Windows installer and the AppImage update themselves, and a .deb install downloads the new .deb, checks it against the release's published checksum, and installs it through the system password prompt before offering to restart.
- The portable .exe still opens the download page.


## 0.7.0

- Update notice: the app checks this project's GitHub releases at start-up and every six hours and shows "Version X is available" with Update / Later. Nothing installs without your click. The Windows installer and the AppImage download the update and restart into it; the .deb and the portable .exe open the release page instead.
- Settings, General, Updates: turn the automatic check off, or check right now.
- The check contacts api.github.com only. This is the first version that can update itself, so 0.6.1 and older need one manual install of 0.7.0.


## 0.6.1

- Windows build: an installer (YouTube-Desktop-0.6.1-Setup.exe) and a portable .exe, with yt-dlp.exe bundled. Downloads that merge video and audio, and MP3 conversion, still need ffmpeg on PATH.
- New default player look, "Modern", matching YouTube's current bar: a thin full-width timeline with a blue dot, play and volume on the left with the time in a rounded pill, and on the right an autoplay switch, theater, captions, sleep timer, a quality gear that shows HD / 2K / 4K for the current stream, the ⋮ menu and full screen. Round, larger icons.
- The autoplay switch in the bar turns Autoplay on or off (and can be hidden in Settings, Appearance). The buttons now default to the right side; "Next to the volume" is still a choice.
- The earlier "YouTube" red look is still available as a theme.


## 0.6.0

- The video now has its own control bar instead of the browser's: play, volume (slides out on hover), the theater / captions / sleep / quality buttons right next to the volume, the time, ⋮, and full screen. Seek bar shows buffered video, SponsorBlock segments and chapter breaks, with a time and chapter tooltip when you hover. Click the picture to pause, double-click for full screen. The bar fades away while the video plays and comes back when you move the mouse.
- Player themes (Settings, Appearance): YouTube, Classic, Glass, Minimal, AMOLED black and Light, plus your own accent color. The theater / captions / sleep / quality buttons can sit next to the volume or next to full screen.
- Going back or forward (buttons, Alt+arrows, trackpad swipe) animates the page: slide, fade or none (Settings, Appearance).
- New option: stop fading out watched videos. With "Fade out videos I have watched" off, they show normally with just the red progress bar (a full bar if you marked it watched by hand).
- Captions lift above the bar while it is showing.


## 0.5.6

- The YouTube logo can go to Home, Subscriptions, Playlists or History. Pick it in Settings, General ("The YouTube logo goes to"). The tooltip follows your choice.

## 0.5.5

- The extra buttons (theater, captions, sleep, quality, ⋮) now sit on the same row as play, volume and full screen, instead of down on the timeline. The browser's own second ⋮ is hidden, so there is only one. They also stay up while the video is paused, like the rest of the bar.
- Starting a video no longer marks it watched. It keeps its red progress bar in Subscriptions and everywhere else, and counts as watched (and drops out of "hide watched") once you pass 90%. Videos already marked watched stay that way; use "Mark as unwatched" on them.

## 0.5.4

- Fixed buttons in the video's bottom bar, just left of the ⋮: theater mode (lit while on), captions, sleep timer (shows minutes left) and quality (shows the current choice). Captions, sleep and quality open their list right above the bar. Settings, Layout lets you turn each one off, and add a speed button.

## 0.5.3

- Two-finger trackpad swipe goes back and forward in the app: swipe right for back, left for forward. Settings, General, Trackpad: turn it off, set how far you have to swipe, or reverse the direction. It steps aside over anything that scrolls sideways.

## 0.5.2

- The ⋮ actions button now sits in the video's bottom control bar, where the browser's own ⋮ used to be (that one is emptied, so there is only one). Its menu opens upward from there. Picture in picture still works from the menu.
- Full screen from the control bar now keeps the ⋮ button and menu.

## 0.5.1

- Comments placement: below the video (as before), in the side column where live chat sits, or in the side column except in theater mode, where they drop back below the video. Pick it in Settings, Comments, or flip it with the new button in the comments header.
- Side panel height is adjustable (Settings, Comments). The comments scroll inside it and the header stays put. Works with related videos on the side, below, or hidden.

## 0.5.0

- Comments: the real total in the title, "Show more comments" paging, replies you can expand and page through, creator / pinned / member / creator-liked badges, a search box over the loaded comments, and Like and Reply buttons (signed in).
- New Settings tab, Comments. Viewing: load automatically or on click, default sort, text size, spacing, how many lines before "Read more", and whether to show avatars, like counts, badges and the action buttons. Hiding: words or names to hide, and hide comments with links. Writing: a one-line box that opens when clicked (or always open, or hidden), send with Ctrl+Enter, Enter or the button, ask before posting, per-video drafts, a character counter, and what to show after you post.
- Comment box keeps what you typed when you change its style.
- Reply fetching works with YouTube's current comment format (the library's own helper does not).

## 0.4.4

- End screen grid is adjustable: one row of three (like YouTube's own), 2 x 2, 3 x 3 or 4 x 4. Switch it right on the end screen, or in Settings, Playback. Cards are sized to fit the player, so bigger players (theater mode, full screen) get bigger thumbnails.

## 0.4.3

- End screen: when a video finishes, a grid of suggested videos appears over the player with Replay and Close buttons. Your queue comes first, then the rest of the playlist you came from, then related videos.
- With autoplay on, an "Up next in N seconds" countdown runs with a Cancel button, so the grid is never skipped past. With autoplay off, the grid just stays.
- Settings, Playback: turn the end screen off, or change the countdown (3 to 20 seconds).

## 0.4.2

- The three-dot (⋮) button on the video now holds every action that used to sit in the row under it: loop, theater mode, picture in picture, mini player, save to Watch later or a playlist, download (with presets), audio only, copy link, copy link at the current time, open on youtube.com and next video. Quality, speed, subtitles, sleep timer and buffer are below them.
- "Customize this menu" in the menu chooses which actions show.
- The row under the video is hidden by default; Settings, Layout can bring it back.
- A small yellow dot on the ⋮ button shows that a sleep timer is running.

## 0.4.1

- Playlist pages follow the desktop layout: a gradient card with the cover, title, owner, description, view count and Play all, Save, Share and More buttons, beside a list of videos with the channel, views and date, a three-dot menu, and Watch later / Add to queue buttons on hover. Watch later uses the same page.
- Watch history follows the desktop layout: filter chips (All, Videos, Shorts), day headings, large rows, and a side panel with search, clear, pause and manage links. Videos you watch in the app are grouped by day; your YouTube history appears in its own section because YouTube gives no dates for it.
- "Pause watch history" stops the app recording what you watch (also in Settings).
- Playlist videos now show their channel, views, date and channel link.
- "Save playlist" keeps a playlist in the app; saved playlists appear on the Playlists page.

## 0.4.0

- Three-dot menu on every video (grids, lists, playlists, related videos): play, play next, add to queue, save to Watch later or a playlist, mark watched, video details, downloads, copy link, go to channel, subscribe.
- Video details: search results and history show each video as a row with its views, date, channel (with avatar and verified tick), description and badges. The "Video details" panel shows the full description, likes and dislikes, duration and tags.
- Search results can be shown as a list (default) or a grid, with a switch above the results and a setting.
- Back and forward buttons in the header, the mouse back/forward buttons, and Alt+Left / Alt+Right. Each page remembers its scroll position.
- Up next: an autoplay switch and a play queue next to the video.
- Chapters from the description, with the current chapter shown and click to jump.
- Search history in the search box, with removable entries.
- More keyboard shortcuts (C subtitles, 0-9 seek, Home/End, frame step, Shift+N / Shift+P, I mini player) and a shortcut sheet on ?.
- The volume and mute state are remembered between sessions.
- Fix: after changing any setting, the app forgot the defaults of settings you had not touched (for example it could start showing Shorts again).
- History and Watch later are shown as lists.

## 0.3.0

- Channel pages now work like the desktop site: banner, avatar, handle, subscriber and video counts, and tabs for Home (the channel's own shelves), Videos, Shorts, Live, Playlists and About (description, stats, links). Videos, Shorts and Live can be sorted Latest, Popular or Oldest, and load more as you scroll.
- Playlist pages are a numbered list with the cover, title, Play all, Shuffle and download buttons in a side panel.
- Fix: the Playlists page listed every playlist twice.
- Watch-progress bars now appear on every thumbnail (channels, playlists, search, subscriptions), using your YouTube history when signed in. They also update right after you close a video, instead of only after the page reloads.
- Test mode: with YT_TEST_HIDDEN=1 the app never shows or focuses a window.

## 0.2.0

- Subtitles are centered and plain: YouTube's left-pinned positioning and grey "not yet spoken" word styling are removed.
- Minimal line icons everywhere instead of emoji.
- Quality, speed, subtitles, sleep timer and buffer moved into a settings menu on the video itself (the slider button, top right of the player).
- Larger, rounded player buttons with a size setting and optional text labels; "Customize" replaces the pencil.
- Sleep timer (15 minutes to 2 hours, or end of video) with optional volume fade and an option to quit the app.
- Sidebar: drag its edge to resize, and optionally hide it automatically while watching (the menu button slides it back in).
- Buffering: streams go through a local cache that downloads ahead in steady chunks; choose 15 seconds to 5 minutes. Fixes stutters from slow or throttled connections. A dropped stream reconnects once automatically.
- Watched progress bars on thumbnails (thicker, with a track), using YouTube's own resume positions when signed in.
- More scaling controls: interface scale (70-200%), text size, icon size, player button size, sidebar width and related-column width.

## 0.1.2

- Fix: after opening the grouped subscriptions page, it stayed on screen under every other page, so the sidebar buttons, Manage and channel pages looked dead.
- Fix: channel icons did not load (YouTube returns addresses without "https:").
- A failed DeArrow thumbnail now falls back to the original image.
- Grouped layout: your subscriptions now live in the sidebar, with unwatched counts and a Manage link.
- The logo click now highlights Home.

## 0.1.1

- Fix: after signing in, every request failed with HTTP 400 (home, search, playback, comments, subscriptions). Public data now uses an anonymous session, and account data uses a separate session that talks to YouTube as the TV client, which is the client the sign-in token is valid for.
- Signed in, you now get your own recommendations on Home, your subscriptions (with the full channel list), history, and all your playlists including Watch later and Liked videos.
- Right-click menus on videos, playlists, the player, links and text fields.
- Removed notifications and "add to YouTube history": YouTube does not serve them to this sign-in type.
- Account name and avatar now fill in after sign-in.

## 0.1.0 (unreleased)

First working version of the desktop client.

- Browse, search (with filters), channels, comments, related videos; paste a YouTube link into search to open it
- Playback up to 4K with resolution, frame rate, codec and bitrate settings; audio-only mode
- Subtitles with their own appearance settings
- Downloads of video and audio (container, codec, MP3/M4A/Opus/FLAC/WAV, bitrate, embedded cover art and metadata) and whole playlists
- Grouped subscriptions page (by day or channel) and a classic subscription box; manage and import subscriptions
- Google sign-in through the device-code page, account and channel switching, notifications, like/dislike, comments, subscribe (written, not yet tested against a real account)
- SponsorBlock, DeArrow, Return YouTube Dislike
- Mini player with size, corner, opacity and stay-on-top settings; tray, media keys, picture-in-picture
- Customizable player buttons, theater mode, Modern and Classic skins, themes, interface scale, layout options
- Tabbed settings panel
- Linux packages: AppImage and .deb built with `npm run dist` (needs yt-dlp and ffmpeg at runtime)
