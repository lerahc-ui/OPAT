# One Process @ A Time — Interactive Poster

This is the interactive HTML version of the OP@AT Process Repair Poster.

## Features

- **Interactive QR Slot** — Drag and drop your QR code image, or browse to select one
- **Persistent Storage** — Your QR image is saved in the browser (localStorage)
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Optimized for SEO** — Proper meta tags and semantic HTML

## Files

- `index.html` — The main poster page
- `image-slot.js` — Custom web component for drag-and-drop QR slot
- `qr.png` — Default QR code (links to opat.leraholdings.com)
- `README.md` — This file

## Setup

### Local Development

1. Clone this repo:
   ```bash
   git clone https://github.com/yourusername/opat-poster.git
   cd opat-poster
   ```

2. Open `index.html` in your browser (no server needed)

### Deploy to Netlify

1. Push this repo to GitHub
2. Go to [netlify.com](https://netlify.com) and sign in
3. Click "New site from Git"
4. Select your GitHub repo
5. Deploy (settings should auto-detect everything)

## Customizing

### Change the QR Code Link

If you want to change where the QR code points, edit the `image-slot.js` generation or replace `qr.png` with your own QR image.

### Edit Content

All text in the poster is in `index.html`. Search for the section you want to change and update it.

### Update Styling

All CSS is in the `<style>` block at the top of `index.html`.

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge).

Local storage (for QR persistence) requires cookies enabled.

## Questions?

This was generated as part of the OP@AT service rebuild on Netlify.
