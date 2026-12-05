import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Fragment, useRef, type PointerEvent, type ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Heading text that rises in word by word when it scrolls into view.
 * A trailing full stop is set in gold, like the hero headline.
 */
export function WordsReveal({
  text,
  delay = 0,
}: {
  text: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  const renderWord = (word: string) =>
    word.endsWith(".") ? (
      <>
        {word.slice(0, -1)}
        <span className="word-stop">.</span>
      </>
    ) : (
      word
    );

  if (reduce) {
    return (
      <>
        {words.map((word, i) => (
          <span key={i}>
            {renderWord(word)}
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </>
    );
  }

  return (
    <motion.span
      className="words-reveal"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.055, delayChildren: delay }}
    >
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="word-mask">
            <motion.span
              className="word"
              variants={{
                hidden: { y: "110%", rotate: 5 },
                visible: { y: "0%", rotate: 0 },
              }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              {renderWord(word)}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </motion.span>
  );
}

/**
 * A card that tilts toward the cursor in 3D and lifts while hovered.
 * Pointer-only; touch and reduced motion get a plain wrapper.
 */
export function TiltCard({
  children,
  className = "",
  max = 7,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const lift = useMotionValue(0);
  const spring = { stiffness: 220, damping: 20, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const y = useSpring(lift, spring);

  if (reduce) {
    return <div className={`h-full ${className}`}>{children}</div>;
  }

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
    lift.set(-8);
  };

  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
    lift.set(0);
  };

  return (
    <motion.div
      className={`h-full ${className}`}
      style={{ rotateX, rotateY, y, transformPerspective: 900 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}

/**
 * A decorative layer that drifts (and optionally turns) as its section
 * scrolls past. Keeps whatever positioning classes it is given.
 */
export function Parallax({
  children,
  className = "",
  distance = 80,
  turn = 0,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
  turn?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-turn, turn]);

  return (
    <motion.span
      ref={ref}
      className={className}
      style={reduce ? undefined : { y, rotate }}
      aria-hidden="true"
    >
      {children}
    </motion.span>
  );
}

/** A section's top rule, drawn left to right as the section arrives. */
export function SectionRule({
  className = "border-line",
}: {
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.span
      className={`absolute inset-x-0 top-0 block border-t ${className}`}
      style={{ transformOrigin: "left" }}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: EASE }}
      aria-hidden="true"
    />
  );
}
