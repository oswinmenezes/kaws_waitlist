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

The form submits to the Firebase callable `joinWaitlist`. Deploy the backend
before publishing the updated website. Follow the [setup and testing guide](functions/README.md).
Cloud Functions deployment requires the Blaze plan.

- Firebase App Check verifies requests. The callable validates the data and stores
  at most one pending record per normalized email, using the existing document IDs.
- The server allows five attempts per rolling minute and twenty per rolling hour
  per source IP. Repeated and invalid attempts count. Duplicate email submissions
  receive the same success response as new registrations.
- The form filters a filled honeypot, shows a retry message for submissions under
  2.5 seconds, and prevents double clicks. The server enforces its own limits.
- Firestore rules deny direct signup creation and client access to rate counters.
  The backend transaction incurs reads and writes. Configure the cleanup policy
  in the setup guide. Keep the policy version in `functions/signup.mjs` in sync
  with `src/content/legal.ts` and the test fixtures when the policy changes.

### Local development

- Without Firebase configuration, development mode uses a localStorage preview.
  Partial configuration reports an error. Production requires the Enterprise key.
- For localhost with a configured staging project, set `VITE_APPCHECK_DEBUG_TOKEN=true`.
  Restart Vite, focus the form and register the browser console token under
  Firebase App Check → Manage debug tokens. Keep it private.
- Requests go to the deployed function unless `VITE_USE_FIRESTORE_EMULATOR=true`
  in development. With that setting, start both Functions and Firestore emulators.
- Run `npm run test:spam` for offline checks and `npm run test:security` for
  the full local suite after installing the Functions dependencies.
- Simulate UI states in development with `?waitlist=error` or `?waitlist=duplicate`.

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

Follow the [release sequence](functions/README.md) for the function, website
and rules. Build the static pages with the target Firebase project's settings.
The routes are `/`, `/privacy/` and `/terms/`.
