# Razi Hosseini — Academic Website

A responsive, English-language academic portfolio website designed for GitHub Pages.

## Project structure

```text
razi-academic-site/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── earth-from-space.jpg
    └── photo_Razi.jpg
```

## Add your images

Place the two image files in the `assets` folder using these exact filenames:

- `earth-from-space.jpg` — hero background image
- `photo_Razi.jpg` — profile portrait (the page checks `assets/photo_Razi.jpg` first, then `photo_Razi.jpg` beside `index.html`)

The hero background uses `assets/earth-from-space.jpg`. The profile image is loaded from `assets/photo_Razi.jpg`; if it is not found there, the script also checks the project root for `photo_Razi.jpg`. Keep the filename capitalization exactly as shown.

## Publish with GitHub Pages

1. Open the repository `razihosseini.github.io` on GitHub.
2. Upload the contents of this project to the repository root (not an extra nested project folder).
3. Make sure the `assets` folder and both image files are uploaded.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
6. After GitHub Pages finishes deploying, visit `https://razihosseini.github.io`.

## Customize the software section

The Software & Projects section currently contains clearly marked placeholder copy because the software name, purpose, features, screenshots, and release details have not yet been provided. Replace that content in `index.html` when those details are ready.

All visitor-facing website content is in English (`<html lang="en">`).
