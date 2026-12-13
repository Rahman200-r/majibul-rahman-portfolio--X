# Majibul Rahman — Portfolio-X

A responsive personal portfolio built with React, TypeScript, Vite, Tailwind CSS and Framer Motion.

## Run locally

Use Node.js 22 (22.12 or newer) and npm.

```bash
npm ci
npm run dev
```

Open the URL printed in the terminal (usually http://localhost:3000).

```bash
npm run build
npm run preview
```

The generated `dist/` directory can be deployed to a static host. The Vite base is relative so assets also work under a repository subpath.

## Contact and privacy

The contact section offers a direct email link and GitHub link. There is no contact form, backend, automatic delivery or message storage. The original portfolio contact email is retained in `constants.tsx`; confirm that you want it public before deploying. Personal age, birth date, phone number and detailed grades have been removed from this version. Old Git commits are not changed. LinkedIn and Twitter buttons were removed because URLs were not provided.

## Styling

`index.css` contains locally generated Tailwind CSS (v4), so the website does not depend on the Tailwind browser CDN. If you change utility classes, regenerate CSS with Tailwind CLI: `npx @tailwindcss/cli@4 -i ./tailwind.input.css -o ./index.css --minify`. The original React/Framer Motion dependencies remain in package.json.

## Verification

See TEST-REPORT.md for the verification performed in the editing environment. The offline HTML preview uses compatibility libraries and is not the original production build.

## Resume navigation
The View Resume links open an on-page resume summary, including on mobile. No PDF has been supplied; the site does not offer a PDF download. The summary is derived from the existing portfolio content.
