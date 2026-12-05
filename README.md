# KAWS Academy — waitlist landing page

A production-ready, single-page waitlist site for **KAWS Academy**, a pre-launch
school for financial-crime compliance (KYC, AML, financial investigation).

The design direction is a **security print academy**: indigo ink, gold foil,
engraved seals, guilloche rosettes, and ruled document paper. It is intentionally
light-themed and editorial rather than a generic SaaS landing page.

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4 (tokens live in `src/index.css`)
- Framer Motion (entrance, scroll reveals, form transitions)
- Lucide React (icons)
- Self-hosted fonts: Bricolage Grotesque, Archivo, Azeret Mono

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # typecheck + production build to dist/
npm run preview   # serve the production build on :4173
```

`npm run build` runs `tsc -b` first, so a type error fails the build.

## Where the content lives

Everything a non-developer is likely to rewrite is centralised:

| File | Owns |
| --- | --- |
| `src/content/site.ts` | Nav, hero, academy intro, syllabus, “why”, waitlist copy, footer columns, socials |
| `src/content/founders.ts` | Founder and co-founder records, roles, bios, tags |

`src/components/` holds the presentation. Copy should be changed in the content
files, not in components.

## Placeholders to replace before launch

These are deliberate blanks. Nothing has been invented to fill them.

1. **Founder profiles** — `src/content/founders.ts`
   - Siddarth Shenoy’s record is confirmed.
   - Both co-founders have `name: null` and a “Profile forthcoming” note. Add
     their real names, bios, and portraits only when supplied.
   - Do not add generated portraits or invented credentials.

2. **Logo** — `site.logoImage` in `src/content/site.ts` is `null`, so the
   typographic `BrandMark` is used. Put the supplied file in `public/` and set
   the path (e.g. `"/kaws-logo.svg"`).

3. **Social links** — `footer.socials` URLs are `null`. They render as
   non-interactive “Soon” labels rather than broken links. Set a URL to turn one
   into a real external link.

4. **Contact** — no email or address is published because none was supplied.
   Add a contact block in `Footer.tsx` only when the address is confirmed.

5. **Claims** — the reported “20,000+ learners / 10,000+ FCC careers” figures
   are not published. Keep unverified numbers, testimonials, prices, cohort
   dates, and accreditation claims out until they are confirmed.

## Waitlist form

`src/lib/waitlist.ts` is a **front-end stub**, not a backend:

- It normalises the email, stores entries in `localStorage` under
  `kaws-academy-waitlist`, and returns `success` or `duplicate`.
- It waits ~900 ms so loading states can be reviewed.
- Replace the marked `TODO` with the Firebase callable/REST call. The form only
  consumes the two result states above; thrown errors become the error state.

The UI handles idle, invalid email, loading, success, duplicate, and network
error. In development only, you can force states:

- `?waitlist=error`
- `?waitlist=duplicate`

There is no authentication and no server in this build.

## Accessibility and motion

- Skip link, landmarks, labelled sections, focus-visible styles, and a focus
  trap with `Escape`/body-lock in the mobile menu.
- Form errors use `role="alert"`, focus moves to the field, and the submit
  button reports `aria-busy` while loading.
- Anchor scrolling accounts for the sticky header via `scroll-padding-top`.
- `prefers-reduced-motion` removes reveals, the seal spin, and the loading
  spinner, and disables smooth scrolling.
- Gold text uses `--color-gold-deep` on paper and `--color-gold-soft` on indigo
  so small copy meets contrast. `#C59560` is reserved for decorative rules and
  marks.

## Verification

- TypeScript clean, production build clean.
- Lighthouse (mobile, production preview): **Accessibility 100, Best Practices
  100, SEO 100**; performance varies around 85–90 on simulated mobile.
- Impeccable detector: **0 findings** at 1280×800 and 390×844.
- Checked at 1440, 1280, 1024, 768, and 390 px for horizontal overflow, text
  clipping, and form-state behaviour.

## Deployment

Deploy the contents of `dist/` to any static host. It is a single page with no
client-side router, so no SPA rewrite is required for navigation. `public/`
already contains `robots.txt`, the favicon, and the self-hosted fonts. A built
`dist/` is included, so the folder can be deployed without rebuilding.
