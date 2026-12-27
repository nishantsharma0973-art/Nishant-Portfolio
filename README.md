# Nishant — The Series

An interactive personal portfolio using React, TypeScript, Tailwind, Vite, Framer Motion and Lenis.

Use Node.js 22 and run `npm ci`, then `npm run dev`. Run `npm run build` to type-check and build the static site in `dist/`. Host the generated directory at the domain root.

Edit the personal profile, projects, seasons, skills and viewing orders in `src/data/portfolio.ts`. Each project uses its ID as the file name of a WebP cover in `public/assets`. The downloadable résumé is `public/assets/Nishant_Sharma_Resume.pdf`. Update the PDF separately when editing the profile. Replace the portrait at `public/assets/nishant-cutout.webp` to change it across the site.

The selected viewing profile is remembered for this browser tab. Use the top-right menu to change profiles or Replay Opening in the closing section to return to the opening titles.
