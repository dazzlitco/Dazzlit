# Dazzlit

Dazzlit is a global digital marketing agency website inspired by the global
concept and presence of npdigital.com, with original branding, copy, media,
and design.

## Current direction

- Website name: **Dazzlit**
- Positioning: **Dazzlit / Global**
- Approved design base: best-of-three homepage preview
- Build rule: generate/make everything needed; Alif will not supply assets,
  copy, proof, or results for the initial build.
- Generated clients, statistics, case studies, testimonials, reviews,
  awards, team content, and other proof are sample content until real results
  are received and swapped in.
- No page or section may be retired or ignored without Alif's explicit word.
- Update `STATUS.md` and `RECORD_REGISTER.md` along the development path.
- Push all finalized files and recent updates to
  `https://github.com/dazzlitco/Dazzlit` after each build/update session is
  finalized.

## Records

- [`STATUS.md`](STATUS.md) — current build status, decisions, workflow, and
  session history.
- [`RECORD_REGISTER.md`](RECORD_REGISTER.md) — page/section register with
  build, media/content, verification, and push status.
- [`BRIEF.md`](BRIEF.md) — current project brief and standing instructions.

## First release

Routes in this release:

- `/` — Home
- `/home` — Home
- `/about` — About
- `/contact` — Contact

Remaining pages are deferred until keyword data is provided; they are not
retired or ignored.

## Local development

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

## Cloudflare Pages publish settings

- Framework preset: **Next.js (Static HTML Export)** or **None**
- Build command: `npm run build`
- Build output directory: `out`
- Root directory: repository root
- Node.js version: `20` or newer

The app uses Next.js static export (`output: "export"`), so Cloudflare Pages
serves the generated `out/` directory without a Node server.

Set `NEXT_PUBLIC_SITE_URL` in Cloudflare Pages to the final published URL
(for example `https://dazzlit.pages.dev`, or the custom domain once attached)
so canonical URLs, Open Graph images, `sitemap.xml`, and `robots.txt` point
at the right origin. It defaults to `https://dazzlit.pages.dev`.

## Contact form endpoint

The contact form is front-end ready. To connect a live endpoint later, set
this Cloudflare Pages environment variable before building:

```bash
NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=https://your-form-endpoint.example/submit
```

Until that variable is set, the form validates and prepares the brief in the
browser without claiming that a submission was delivered.
