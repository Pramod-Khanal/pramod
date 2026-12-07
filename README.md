# Astrologer website

## 1. Change the details
Open `js/config.js` and replace the WhatsApp number (digits only, with country code, e.g. 9779812345678), phone display, name, location, hours and years.
Edit wording or add fees in `js/i18n.js`. Replace the sample testimonials there with real ones, or ask the client before keeping them. Have a native speaker proofread the Nepali text.

## Add his photo
Save a portrait (vertical, ideally 800x1000 px, under 300 KB) as `images/astrologer.jpg`, or change the file name in `photo` inside `js/config.js`. Until then the site shows a gold sun placeholder.

## 2. Publish free on GitHub Pages
1. Create a GitHub account and a new public repository (e.g. `astrologer-site`).
2. Upload all files from this folder (keep the folder structure).
3. Repository Settings, then Pages. Under "Build and deployment" choose "Deploy from a branch", branch `main`, folder `/ (root)`, Save.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/astrologer-site/`.

## 3. Custom domain (optional)
Buy a domain, then add it in Settings, Pages, Custom domain, and follow GitHub's DNS instructions.
