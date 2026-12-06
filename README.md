# Enterprise Intelligence Hub

Static React site for enterpriseintelligencehub.com. GitHub Pages hosts the built files. An Express API can be attached later for video metadata and enquiry submission. The browser does not connect to Neo4j.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

The build writes static files to `dist/`. `public/404.html` preserves direct links such as `/insights/videos` on GitHub Pages when the site is served at the domain root.

## Video catalogue

Until `VITE_VIDEO_API_BASE_URL` is set, the video library uses the illustrative catalogue in `src/data/videos.js`. Those playback URLs are placeholders. When the Express API is ready, set the variable to its origin. The frontend calls:

- `GET /api/videos`
- `GET /api/videos/featured`
- `GET /api/videos/{slug}`
- `GET /api/videos/{slug}/related`

Do not put secrets in `VITE_` variables. Vite exposes them in the browser bundle.

## Enquiry form

The Start a Conversation form validates in the browser and then states that nothing was sent. Wire `handleEnquirySubmit` in `src/services/enquiryForm.js` to an Express endpoint when one exists.

## Approved screens

The Stitch HTML used as the visual source is in `reference/stitch_enterprise_intelligence_hub_website/`. Regenerate the static page components with:

```bash
python3 scripts/convert_stitch_pages.py
```
