# Dentistry by Divya

React website for Dentistry by Divya (C-Scheme, Jaipur), built with Vite, React Router and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Structure

- `src/pages/` — Home, About, Services, Service (one page per treatment), Contact, 404
- `src/components/` — Header, Footer, shared UI
- `src/data.js` — clinic details, photos, service cards and testimonials (edit copy here)
- `src/services.js` — treatment pages: copy, page titles and descriptions
- `src/seo.js` — page titles, social tags, structured data and sitemap
- `public/images/` — photos as `<name>.webp` (900px) and `<name>-480.webp`
- `scripts/prerender.js` — writes a full HTML file per page after the build

## SEO settings

- **Custom domain:** set `VITE_SITE_URL` in Vercel (for example `https://www.example.com`) and redeploy. Canonical URLs, sitemap and social tags all follow it.
- **Opening hours and profiles:** fill in `openingHours` and `profiles` in `src/data.js` to include them in Google's structured data.
