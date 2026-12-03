# 💍 Elegant Wedding Invitation Website

A beautiful, fully responsive single-page wedding invitation website.  
Designed to look premium on both mobile and desktop. Perfect for GitHub Pages.

Inspired by modern digital invitations with Malayalam wedding traditions (Thalikettu, Reception etc.).

---

## ✨ Features

- Attractive **welcome / cover screen**
- Smooth open animation + background music
- Groom & Bride photo cards
- Responsive photo gallery with lightbox
- YouTube pre-wedding video embed
- Family details section
- Multiple event cards (Thalikettu, Lunch, Reception) with Google Maps links
- **RSVP form** (responses come to your email)
- Live **countdown timer**
- Contact phone numbers (tap to call)
- Thank you note
- Fully responsive (mobile-first)
- **Easy customization** – edit only one file (`js/config.js`)

---

## 📩 RSVP Form Setup (Important)

In `js/config.js` look for the `rsvp` section:

### Option 1 – Formsubmit.co (Easiest – Recommended)
```js
method: "formsubmit",
formsubmitEmail: "your-real-email@gmail.com",   // ← change this
```
No signup needed. Guests submit → you receive a nice email.

### Option 2 – Formspree
1. Go to https://formspree.io and create a free account
2. Create a new form → copy the endpoint
3. In config:
```js
method: "formspree",
formspreeEndpoint: "https://formspree.io/f/xxxxxx",
```

### Option 3 – Google Form
```js
method: "google",
googleFormUrl: "https://docs.google.com/forms/d/e/xxxxx/viewform",
```
The custom form is hidden and a button opens your Google Form.

---

## 🛠 How to Customize (Very Easy)

1. Open the file **`js/config.js`**
2. Change any value you want:

```js
couple: {
  groomName: "Your Groom Name",
  brideName: "Your Bride Name",
  ...
},
weddingDateTime: "2026-12-12T08:30:00",   // for countdown
images: {
  groom: "assets/images/groom.jpg",
  bride: "assets/images/bride.jpg",
  gallery: [ "img1.jpg", "img2.jpg", ... ]
},
video: {
  youtubeId: "YOUR_YOUTUBE_VIDEO_ID"
},
// families, events, contact numbers, etc.
```

3. Replace images in the `assets/images/` folder (or keep Unsplash links for testing).
4. Add your song as `assets/audio/wedding-song.mp3` (or change the path in config).

---

## 📁 Folder Structure

```
wedding-invitation/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── config.js      ← EDIT THIS FILE ONLY
│   └── main.js
├── assets/
│   ├── images/        ← put your photos here
│   ├── audio/         ← put wedding song.mp3 here
│   └── video/         ← optional local videos
└── README.md
```

---

## 🚀 Publish on GitHub Pages (Free)

1. Create a new repository on GitHub (e.g. `wedding` or `my-wedding-invitation`)
2. Upload all files from this folder to the repository
3. Go to **Settings → Pages**
4. Under **Source**, select **Deploy from a branch**
5. Choose branch `main` and folder `/ (root)`
6. Click Save

Your site will be live at:
`https://YOUR-USERNAME.github.io/REPO-NAME/`

Example: `https://arjun246-collab.github.io/wedding`

---

## 🎵 Music Note

Browsers block autoplay with sound.  
When the user clicks **“Open Invitation”**, the music tries to play.  
If blocked, the floating music button (bottom-right) lets the guest turn it on.

Recommended: soft instrumental / romantic song (keep file size under 5 MB).

---

## 📱 Tips for Best Look

- Use high-quality portrait photos for groom & bride (recommended ratio ~ 3:4)
- Gallery images work best in landscape or square
- Test on real mobile phone – the design is mobile-first
- Change the color theme in `css/style.css` under `:root` if you want different colors

---

## ❤️ Made with love

Just edit `config.js`, add your photos & song, push to GitHub, and share the link with your guests.

Wishing you a beautiful wedding celebration!
