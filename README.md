# MBC website v2 – automatic photo gallery

Extract this update into your existing site root, allowing it to overwrite matching files. Keep index.html, career.html, research-writing.html, about.html, assets/style.css, and both portraits from the original package. Keep your original pics/ folder at the root.

## Photography
Drop JPEG, PNG, WebP, AVIF or GIF photos in pics/. Filenames can contain spaces or Unicode; no renaming required. The build scans direct files (not subfolders) and regenerates assets/gallery-data.js. Photos are shuffled each time photography.html is opened. No captions or categories are inferred from filenames. HEIC and RAW are not supported; convert to a browser-friendly format. Photos are not compressed or stripped of metadata by this update; do that before publishing if needed.

## Deployment
Vercel Framework Preset: Other. Build command: node scripts/generate-gallery.mjs. Output directory: . (root). The included vercel.json configures these, but check existing dashboard overrides. No dependencies or backend. Every deployment regenerates the gallery and updates the photography indexing setting and sitemap depending on whether photos exist.

For local preview with your actual photos, run `node scripts/generate-gallery.mjs` in the website folder, then open index.html or photography.html. Node.js is needed only for this generation step, not for viewing the website.

## Before launch
Verify public links and employer project disclosures, and confirm canonical domain configuration. All deployed photos are public. This package does not change domain settings.

## Windows local preview
Double-click preview-local.bat to regenerate the photo list using built-in Windows PowerShell, then open the homepage. No Node installation needed for this route. Alternatively run node scripts/generate-gallery.mjs. The homepage includes an automatically rolling strip. Supported image files must be directly in pics/.
