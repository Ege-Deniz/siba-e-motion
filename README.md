# SIBA E-Motion

Studio site for SIBA E-Motion, the official Girne distributor of Geely, Dongfeng, Riddara, MG, Forthing and MAXUS.

The previous Framer export remains in `site/` as an archive. This app replaces it.

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS, Motion, and a Three.js stage via React Three Fiber. Per-model pages are static, with their own titles and Open Graph images.

Photography and the Geely EX5 24-frame spins are served from SIBA’s own host through a same-origin rewrite (`/cdn` → `sibaemotion.com`), so the WebGL studio and the browser can share the files.

## Run

```bash
npm install
npm run dev
npm run build
```

English lives at `/en`, Turkish at `/tr`. Russian, German and Greek are reserved on the locale type and fall back to English until copy is written.

## What the floor does

- Drag the EX5. Twenty-four real frames, inertia, and a paint wipe between Snowy White, Moonlight Silver, Frost Grey, Turquoise Green and Carbon Black.
- Other colours change only when a real exterior photograph exists (BOX, 007, VIGO, RD6, RD6 Econ). Models without those renders do not grow fake swatches.
- The studio behind the car is a WebGL stage: paint-tinted spot, a sweeping volume, and a polished floor. Cutouts throw a reflection. Plate photographs fade into the dark at the edges.
- A compare drawer holds two or three cars. A range instrument compares a year of current with a fuel figure you type yourself.
- Test-drive notes go to WhatsApp `+90 548 861 15 91` and `mahmut@sibaltd.com` with the model, trim, paint and cabin attached.

## Open

There is no licensed GLB in the set. The spin is photographic. A mesh can replace the EX5 frames later without changing the page.
