# KAWS Academy — design system

## Concept: security print academy

KAWS Academy teaches the craft of following money. The visual world borrows from
the documents that craft produces: bank notes, certificates, registers, seals,
and security printing. Ink on warm paper, gold foil, guilloche engraving, and
mono record-keeping — not dashboards, gradients, or generic SaaS cards.

The page should feel like a prospectus printed by a small, serious institution:
confident type, generous margins, and evidence of the hand.

## Colour

| Token | Value | Role |
| --- | --- | --- |
| `--color-ink` | `#3338A0` | Primary type, indigo panels, rules |
| `--color-ink-deep` | `#23275F` | Dense body copy, strong contrast |
| `--color-ink-soft` | `#5A5D8A` | Secondary copy on paper |
| `--color-gold` | `#C59560` | Decorative rules, seals, foil marks only |
| `--color-gold-deep` | `#8A5F2C` | Gold-toned **text** on light surfaces |
| `--color-gold-soft` | `#E6C9A6` | Gold-toned **text** on indigo |
| `--color-yellow` | `#FCC61D` | Single high-energy accent (CTA, highlight dot) |
| `--color-paper` | `#F7F7F7` | Page ground |
| `--color-paper-warm` | `#FCFAF4` | Document/card surfaces |

`#C59560` fails contrast as small text on paper or indigo, so it never carries
copy. The deep and soft variants exist only for legibility. Yellow is used
sparingly: primary CTA fills, seal highlight, selection. No gradients are used
as surface decoration.

## Typography

Three self-hosted families, each with a job:

- **Bricolage Grotesque** — display and headings. It has a slightly odd,
  humanist skeleton that keeps the page from reading as a default sans.
- **Archivo** — body copy, nav, and form text. Neutral, sturdy, legible at 16px.
- **Azeret Mono** — micro labels, record numbers, statuses, and document
  annotations. The “printed register” voice.

Rules:

- Functional text has an 11px floor; body notes are 12px or larger.
- Headings use tight tracking and `text-wrap: balance`; paragraphs use
  `text-wrap: pretty`.
- The footer wordmark is the one oversized typographic gesture: outline
  “ACADEMY” under solid “KAWS”.
- Uppercase is reserved for short mono labels, never sentence-length body copy.

## Layout

- A single `shell` container with responsive side padding; 12-column grid on
  desktop.
- Hero is two columns on one paper ground: headline, lede and two actions
  (yellow "Join the waitlist" linking to the waitlist section, and "Explore the
  academy") on the left; on the right a decorative 3D book over gold guilloche
  rosettes. Stacked on mobile. The hero has no form, no photograph, no coloured
  panel and no small mono annotations; the only signup form is the waitlist
  section's.
- The header is 72px + 1px rule and sticky. `scroll-padding-top` clears it for
  anchor navigation.
- Section rhythm is driven by content, not identical card bands. Alternating
  paper / indigo / warm-paper grounds separate chapters.
- No horizontal overflow at any width; wide decorative SVGs are clipped by their
  section, never by the document.

## Section treatments

Each section gets a distinct device so the page does not repeat one decoration:

- **Hero** — a decorative open book (`HeroBook.tsx`) lying on a tilted 3D
  desk plane: indigo cover board with thickness, uneven page stack, a stray
  sheet poking out, a gold ribbon, loose ruled sheets underneath and a soft
  shadow, all over two gold guilloche rosettes. Its four spreads come from
  `heroBook` in `site.ts`, only restate facts published elsewhere, and are
  `aria-hidden`, so its type scales with the book rather than keeping the 11px
  floor. Subject index strip along the fold.
- **Academy** — dictionary definition with hanging indents, oversized opening
  line, vertical note in the margin.
- **Learning** — numbered syllabus rows that expand, plus an indigo panel for
  the “where the work leads” note.
- **Why** — inverted indigo field with gold hairlines, no cards or icon grid.
- **Founders** — three equal plates. Siddarth Shenoy's plate carries his real
  photograph (`public/images/siddarth-shenoy.*`, 371×464, cropped from a
  supplied image); the two unpublished co-founders keep monograms and are
  explicitly labelled, not filled with invented faces.
- **Waitlist** — a dark indigo “form sheet” with a yellow CTA, set against a
  paper section with registration marks.
- **Footer** — reversed indigo bar, giant wordmark, guilloche watermark.

## Decoration system

All decoration is drawn, not photographed:

- `Guilloche.tsx` generates rosette paths mathematically; ring and point counts
  vary by placement.
- `Seal.tsx` is a hand-built SVG seal: tick ring, rosette, circular caption in a
  clear band, monogram, and foil accents. Its caption is sized to stay legible
  when scaled down on mobile.
- Paper grain is a low-opacity `feTurbulence` SVG fixed over the page.
- `specimen-rules` (an SVG hairline tile, not a repeating CSS gradient) remains
  for ruled paper.
- Rules, registration marks, and index numbers are CSS borders and mono type.

## Motion

Framer Motion handles:

- hero entrance (staggered line reveal, book settle),
- hero book page turns: a 3D leaf lifting off the right stack and landing on
  the left, every ~4s, paused on hover; no controls (it is decoration),
- scroll reveals for section content,
- section headings rise in word by word, with a gold full stop (`WordsReveal`
  in `Motion.tsx`),
- section top rules draw in left to right; outline letters and guilloche
  rosettes drift (rosettes also turn slightly) as their section scrolls past
  (`SectionRule`, `Parallax`),
- cards (beliefs, why, founders) tilt toward the mouse in 3D and lift on hover
  (`TiltCard`; mouse only),
- expand/collapse of syllabus rows,
- waitlist state transitions.

Motion is short, eased, and never continuous except the seal’s slow rotation.
`prefers-reduced-motion` removes transforms, the seal spin, and smooth scrolling,
and reveals content immediately. The hero book stays open on its first spread. Headings render as plain text, cards do not tilt and nothing drifts.

## Form behaviour

`idle → loading → success | duplicate | error`

- Invalid email: inline `role="alert"` message, `aria-invalid`, focus returned to
  the field.
- Loading: `aria-busy`, button label changes, spinner (static under reduced
  motion).
- Success/duplicate: the form is replaced by a confirmation note with a
  “Use a different email” reset that remounts and focuses the field.
- Error: retry message, form preserved.

## Content integrity

The design deliberately leaves holes rather than inventing proof:

- One confirmed founder; two co-founders marked “Name to be announced”.
- No invented portraits, testimonials, learner counts, prices, or accreditation
  claims. The only photograph is the founder's own, in the Founders section.
- Social accounts render as “Soon” until URLs exist.
- No contact details are published.

See `README.md` for the exact replacement points.
