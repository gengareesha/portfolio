# Teesha Khandale portfolio

A static, single-page Next.js portfolio. The projects, experience, contact destinations, and biography are placeholders.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. For a production check, run `npm run build` followed by `npm run start`. Deploy to Vercel by importing the repository; no environment variables are required.

## Customize

Edit `data/portfolio.ts` to replace the copy, projects, experience, skills, and contact links. Empty project and contact URLs are shown as unavailable until real destinations are supplied. Replace the project illustrations in `public/assets/projects` and update their paths in the data file. The profile currently uses a styled placeholder; replace the avatar markup in `app/page.tsx` with an image when a portrait is available. The four supplied corner PNGs live in `public/assets/corners`; adjust their sizes and responsive visibility in `app/globals.css` under `.corner` and its media queries.
