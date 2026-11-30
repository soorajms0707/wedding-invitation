# Wedding Invitation Website (GitHub Pages)

## 1) Customize content
Edit **config.js**. Change the names, date/time, quote, family contacts, functions/venues, Maps links, photo filenames, video and song paths.

## 2) Add your media
Place files inside `assets/`:
- `cover.jpg` (hero / cover image)
- `photo1.jpg` through `photo4.jpg` (gallery photos; adjust the list in config.js for more/less)
- `wedding-video.mp4` (video)
- `song.mp3` (background song)

The browser may block automatic music playback; the visitor can tap the music button after opening the invitation. Use music you have permission to share.

## 3) Publish on GitHub Pages
1. Create a GitHub repository (e.g. `wedding-invitation`).
2. Upload all project files and the `assets` folder, keeping the folder structure.
3. In the repository, go to **Settings → Pages**.
4. Under Build and deployment, select **Deploy from a branch**, choose `main` and `/ (root)`, and save.
5. Wait for the Pages URL to appear; it will be `https://YOUR-USERNAME.github.io/REPOSITORY/`.

This is a static website—no server or backend needed. Avoid very large video/audio files; GitHub repository limits apply. Consider hosting the video externally and embedding it if the video file is large.
