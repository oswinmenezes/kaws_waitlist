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
| `src/content/founders.ts` | Leadership team: names, roles, bios, photos |

`src/components/` holds the presentation. Copy should be changed in the content
files, not in components.

## Placeholders to replace before launch

These are deliberate blanks. Nothing has been invented to fill them.

1. **Founder profiles** — `src/content/founders.ts`
   - Siddarth Shenoy’s record is confirmed.
   - Leadership is Siddarth Shenoy (Founder & CEO) and Saranya E (AML
     Specialist & Mentor). Saranya has no photo yet, so her plate shows a blank
     frame. Add `photo` to her record in `founders.ts` when a real one exists.
   - Do not add generated portraits or invented credentials.

2. **Logo** — done. The supplied lockup is `public/logo/logo.png`. The
   header, footer and About section use the K-shield mark cropped from it
   (`logo-mark.png`, and `logo-mark-light.png` with a white K for navy), and the
   favicons (`public/favicon.ico`, `public/logo/favicon-*.png`,
   `apple-touch-icon.png`) are generated from the same crop. Paths live in
   `site.logo` in `src/content/site.ts`. If the logo changes, regenerate these.

3. **Social links** — `footer.socials` URLs are `null`. They render as
   non-interactive “Soon” labels rather than broken links. Set a URL to turn one
   into a real external link.

4. **Contact and legal**: email and phone are in `site.contact`. The Privacy
   Policy (`/privacy/`) and Terms of Use (`/terms/`) live in
   `src/content/legal.ts`. Fill in its `null` fields (legal name, registered
   address, Grievance Officer, court city); until then they show a highlighted
   "to be confirmed" tag. Have a lawyer review the text before launch. When the
   policy changes materially, bump `legal.version`.

5. **Claims** — the reported “20,000+ learners / 10,000+ FCC careers” figures
   are not published. Keep unverified numbers, testimonials, prices, cohort
   dates, and accreditation claims out until they are confirmed.

## Waitlist form

The form writes straight to Cloud Firestore from the browser (no Cloud
Functions, so the free Spark plan works). It collects only a name and an email,
plus a required consent tick (DPDP Act). Protection is the bot checks, App
Check and `firestore.rules`.

| Protection | Where | Behaviour |
| --- | --- | --- |
| Single submit | `WaitlistForm.tsx` | A ref blocks re-entry the instant a submit starts; the button disables and reads "Adding you…". |
| Honeypot | form + `src/lib/waitlist.ts` | Off-screen `website` field. If filled, the form shows success and writes nothing. |
| Fill time | `src/lib/waitlist.ts` | A submit under 2.5 s after first touching the form is treated as a bot: fake success, nothing written. |
| App Check | `src/lib/firebase.ts` + console | reCAPTCHA Enterprise token on every Firestore request; enforcement rejects requests that don't come from the site. This is what stops scripts that skip the page and call Firestore directly. |
| No duplicates | `firestore.rules` | Doc id must equal SHA-256 of the lower-cased email (checked in the rules) and docs are create-only, so one email can only ever have one record, even under concurrent submits. Repeats get the "already on the register" state. |
| Data validation | `firestore.rules` | Only `name`, `email`, `consent`, `policyVersion`, `status` (must be `"pending"`), `createdAt`, all required. Name 2–80 chars with no links or `<>{}@/\\`, email normalised and well-formed, `consent == true`, server timestamp. |
| Consent | form + rules | Required checkbox (18+, Privacy Policy, Terms). The doc stores `consent: true` and the `policyVersion` agreed to, as proof of consent. |

**No reads from the browser.** Nothing in the `waitlist` collection can be
read, listed, updated or deleted from the site, and the rules make no
`get()`/`exists()` lookups. A signup costs **one write and zero reads**. The
form first confirms App Check has a valid token; after that, a refused create
can only mean the email is already registered. Read signups in the Firebase
console or with the Admin SDK.

### Set up Firebase

1. Create a Firebase project and a Firestore database. Register a web app.
2. App Check → register the web app with **reCAPTCHA Enterprise** and add your
   site's domain to the key.
3. Copy `.env.example` to `.env.local` and fill in the web app config and the
   reCAPTCHA Enterprise site key.
4. Deploy the rules:
   ```bash
   npx firebase login
   npx firebase use <project-id>
   npx firebase deploy --only firestore:rules
   ```
5. App Check → APIs → **Cloud Firestore → Enforce** (after checking the
   metrics show your site's requests as verified).

### Local development

- Without Firebase config, `npm run dev` uses a `localStorage` stand-in so the
  UI can be reviewed. A production build without config shows an error rather
  than dropping signups silently.
- With config, set `VITE_APPCHECK_DEBUG_TOKEN=true`, copy the debug token the
  browser console prints into App Check → Manage debug tokens, and paste it into
  `.env.local`. Set `VITE_USE_FIRESTORE_EMULATOR=true` to use the local emulator.
- Rules tests (Firestore emulator, needs Java): `npm run test:rules`.
- Force UI states in development with `?waitlist=error` or
  `?waitlist=duplicate`.
- If port 8080 is taken, run the emulator from a copy of `firebase.json` with
  another port (`firebase emulators:exec --config <copy> ...`).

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

Deploy the contents of `dist/` to any static host. It has three pages (`/`, `/privacy/`, `/terms/`) and no
client-side router, so no SPA rewrite is required. `public/`
already contains `robots.txt`, the favicon, and the self-hosted fonts. A built
`dist/` is included, so the folder can be deployed without rebuilding.
