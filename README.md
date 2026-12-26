# YouTube Desktop

A desktop YouTube client (Electron) with its own UI, built on `youtubei.js` for browsing and `yt-dlp` for streams and downloads.

> Unofficial. Not affiliated with, endorsed by or sponsored by YouTube or Google. YouTube is a trademark of Google LLC.

![Search results in YouTube Desktop](docs/search.png)

## Download

Builds are on the Releases page, with SHA-256 checksums in `SHA256SUMS`:

- Windows: `YouTube-Desktop-<version>-Setup.exe` (installer) or `-Portable.exe`. `yt-dlp.exe` is bundled; merged downloads and MP3 conversion need `ffmpeg` on PATH. The files are unsigned, so SmartScreen will warn on first run.
- Linux: `.deb` (`sudo apt install ./youtube-desktop_<version>_amd64.deb`) or the AppImage.

## Run from source

    npm install
    npm start

Requires `yt-dlp` and `ffmpeg`. Keep yt-dlp current: YouTube breaks old builds. The app prefers `~/.local/bin/yt-dlp` over the system one. On Linux, Settings, Help and updates, Update the video engine installs the official build there if the system's copy is the one in use.

## Features

- Home with topic chips, search with chips, filters and suggestions, channel pages with their Posts, comments (read and post), related videos; paste any YouTube link into the search box
- A Shorts feed, and live chat (read only) beside live streams
- A floating player that keeps the video going in a corner while you browse, a notification bell, a buffer of up to 30 minutes kept on disk, videos looked up before you open them, touch screen gestures (press and hold for menus; on the video double-tap to skip or go full screen, hold for 2×, slide to seek, volume or brightness, pinch to fill; pull down to refresh; flick the corner player away) with a touch mode for bigger buttons that can follow your laptop into tablet mode, data saver and power saving modes, full-title tooltips, playback up to 4K at the highest bitrate YouTube offers, with stable audio (loudness levelling) and a hover preview on the seek bar, plus settings for resolution, frame rate, codec (H.264, VP9, AV1) and video/audio bitrate; audio-only mode; speed 0.25x to 3x
- Subtitles from yt-dlp with their own appearance settings (size, font, colors, edge, background)
- Downloads (video or audio) through yt-dlp: container, resolution, codec, MP3/M4A/Opus/FLAC/WAV, bitrate, embedded cover art, metadata and subtitles, sponsor-segment removal, file-name template, speed limit; whole playlists with progress and cancel
- Subscriptions in two layouts: grouped by day or channel (2016-2018 style) or a box with a channel list (2012 style); manage and import subscriptions
- Playlists (make, rename, delete, remove videos), history, watch later, resume playback
- SponsorBlock (per category), DeArrow, Return YouTube Dislike
- Sign in with Google's device-code page, switch accounts and channels, notifications, like/dislike, subscribe
- Mini player with size, screen corner, opacity, always-on-top and open-on-minimize settings; picture-in-picture; tray; media keys; global hotkey (Ctrl+Alt+Y)
- Player settings menu on the video (quality, speed, subtitles, sleep timer, buffer), sleep timer, buffer-ahead cache
- Own player control bar with the chapter name and six player themes, an "In this video" panel with chapters (thumbnails, loop, share) and a clickable transcript, filter chips on the suggested videos, open several videos as tabs (middle-click or a 3-finger tap), desktop notifications for new uploads from channels you pick, customizable player buttons, theater mode, comments in the side column or below the video, trackpad swipe for back and forward, page animations, a YouTube theme for each of its big redesigns (Modern with its side panel, 2022 to 2025, Material 2017, Classic 2012), color themes (including custom colors), interface scale, spacing, thumbnail size, sidebar and related-video layout, custom CSS

- Music mode: one click on the note in the top bar turns the window into a YouTube Music style app (Home, Explore, Library with your liked music, playlists, albums and artists, search, album, playlist and artist pages, charts and moods, a player bar, and a player page with Up next, which you can reorder, with mood buttons and an autoplay switch, lyrics that follow the song, and related songs; search suggestions, listening history, downloads that play without a connection, a sleep timer and playback speed; the queue and your place in it are kept between visits; save to your library and edit playlists) until you switch back
- Check and repair (Settings, Help and updates): tests the connection, whether YouTube asks this connection to prove it is not a bot (common on VPNs), the sign-in, yt-dlp and the app version, with a fix for each problem; the app also restarts its connections and session by itself after repeated network failures
- Updates: the AppImage, Windows installer and .deb update themselves (the .deb through the system password prompt, after checking the download's SHA-256)

All of it is configurable under Settings (gear icon), which has a search box.

On Linux with Wayland, apps cannot choose where their windows appear. Set Settings, Mini player, Window system to X11 and restart for the mini player's corner and stay-on-top options to work.

## Licence

MIT (`LICENSE`). Components shipped with the app, including the GPL-licensed `yt-dlp.exe` in the Windows builds, are listed in `THIRD-PARTY-NOTICES.md`.
