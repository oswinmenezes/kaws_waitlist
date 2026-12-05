import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { heroBook, type BookPage } from "../content/site";
import { Seal } from "./Seal";

const TURN_MS = 1200;
const DWELL_MS = 3800;
const TURN_EASE = [0.645, 0.045, 0.355, 1] as const;

/* The open pages dip toward the gutter; the leaf starts and ends at those
   angles so it lifts off one stack and lands on the other. */
const PAGE_TILT = 7;

type Spread = { left: BookPage; right: BookPage };

const SPREADS: Spread[] = [];
for (let i = 0; i + 1 < heroBook.pages.length; i += 2) {
  SPREADS.push({ left: heroBook.pages[i], right: heroBook.pages[i + 1] });
}

/* Uneven sheets under each open page: depth (px), drift (px), twist (deg). */
const LAYERS: Array<[number, number, number, number]> = [
  [2, 0.6, -0.4, -0.25],
  [4, -0.8, 0.9, 0.35],
  [6, 1.4, 0.4, -0.5],
  [8, -0.5, 1.6, 0.2],
  [10, 2.2, 0.8, 0.6],
  [12, 0.4, 2.2, -0.4],
];

/**
 * Decoration: an open book lying on the page, turning its own leaves.
 * Everything it says is published elsewhere on the page, so it is hidden
 * from assistive technology. Hover pauses it; reduced motion stills it.
 */
export function HeroBook() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [turning, setTurning] = useState(false);
  const [hovered, setHovered] = useState(false);

  const count = SPREADS.length;
  const nextIndex = (index + 1) % count;

  useEffect(() => {
    if (reduce || hovered || turning) return;
    const timer = window.setTimeout(() => setTurning(true), DWELL_MS);
    return () => window.clearTimeout(timer);
  }, [reduce, hovered, turning, index]);

  const current = SPREADS[index];
  const next = SPREADS[nextIndex];

  return (
    <div
      className="desk"
      aria-hidden="true"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="desk-scene">
        <span className="desk-shadow" />
        <span className="desk-sheet desk-sheet--a specimen-rules" />
        <span className="desk-sheet desk-sheet--b" />

        <div className="book3d">
          <span className="book3d-cover" />

          <div className="book3d-half book3d-half--left">
            {LAYERS.map(([z, x, y, r]) => (
              <span
                key={z}
                className="book3d-layer"
                style={{
                  transform: `translate3d(${x}px, ${y}px, ${-z}px) rotate(${r}deg)`,
                }}
              />
            ))}
            <Page page={current.left} side="left" />
          </div>

          <div className="book3d-half book3d-half--right">
            {LAYERS.map(([z, x, y, r]) => (
              <span
                key={z}
                className="book3d-layer"
                style={{
                  transform: `translate3d(${-x}px, ${y}px, ${-z}px) rotate(${-r}deg)`,
                }}
              />
            ))}
            <span className="book3d-stray" />
            <Page page={turning ? next.right : current.right} side="right" />
            <span className="book3d-ribbon" />
          </div>

          {turning ? (
            <motion.div
              key={index}
              className="book3d-leaf"
              initial={{ rotateY: -PAGE_TILT, z: 1 }}
              animate={{ rotateY: -180 + PAGE_TILT, z: 1 }}
              transition={{ duration: TURN_MS / 1000, ease: TURN_EASE }}
              onAnimationComplete={() => {
                setIndex(nextIndex);
                setTurning(false);
              }}
            >
              <div className="book3d-face">
                <Page page={current.right} side="right" />
                <motion.span
                  className="book3d-shade"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.2, 0] }}
                  transition={{ duration: TURN_MS / 1000, ease: "easeInOut" }}
                />
              </div>
              <div className="book3d-face book3d-face--back">
                <Page page={next.left} side="left" />
                <motion.span
                  className="book3d-shade"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.2, 0] }}
                  transition={{ duration: TURN_MS / 1000, ease: "easeInOut" }}
                />
              </div>
            </motion.div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function Page({ page, side }: { page: BookPage; side: "left" | "right" }) {
  return (
    <div className={`folio-page folio-page--${side}`}>
      <div className="folio-page-inner">
        <PageBody page={page} />
      </div>
    </div>
  );
}

function PageBody({ page }: { page: BookPage }) {
  switch (page.kind) {
    case "title":
      return (
        <div className="folio-title">
          <div className="folio-title-seal">
            <Seal className="h-auto w-full" />
          </div>
          <p className="folio-title-name">{page.heading}</p>
          <span className="folio-rule" />
          <p className="folio-title-body">{page.body}</p>
        </div>
      );
    case "text":
      return (
        <>
          <p className="folio-heading">{page.heading}</p>
          <span className="folio-rule" />
          {page.body.map((paragraph) => (
            <p className="folio-text" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </>
      );
    case "list":
      return (
        <>
          <p className="folio-heading">{page.heading}</p>
          <span className="folio-rule" />
          <ul className="folio-list">
            {page.items.map((item, i) => (
              <li key={item}>
                <span className="folio-marker">
                  {page.numbered ? String(i + 1).padStart(2, "0") : "◆"}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {page.after ? <p className="folio-after">{page.after}</p> : null}
        </>
      );
    case "person":
      return (
        <>
          <p className="folio-heading">{page.heading}</p>
          <span className="folio-rule" />
          <p className="folio-person-name">{page.name}</p>
          <p className="folio-person-role">{page.role}</p>
          <p className="folio-text">{page.body}</p>
        </>
      );
  }
}
