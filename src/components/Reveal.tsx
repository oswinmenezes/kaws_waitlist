import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?:
    | "rise"
    | "mask"
    | "rule"
    | "fade-left"
    | "fade-right"
    | "scale"
    | "blur"
    | "cascade"
    | "fall"
    | "spin";
  once?: boolean;
  amount?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  variant = "rise",
  once = true,
  amount = 0.22,
}: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  const variants: Variants =
    variant === "mask"
      ? {
          hidden: { clipPath: "inset(0 0 102% 0)", y: 28 },
          visible: { clipPath: "inset(0 0 -2% 0)", y: 0 },
        }
      : variant === "rule"
        ? {
            hidden: { scaleX: 0, opacity: 0.4 },
            visible: { scaleX: 1, opacity: 1 },
          }
        : variant === "fade-left"
          ? {
              hidden: { opacity: 0, x: -36 },
              visible: { opacity: 1, x: 0 },
            }
          : variant === "fade-right"
            ? {
                hidden: { opacity: 0, x: 36 },
                visible: { opacity: 1, x: 0 },
              }
            : variant === "scale"
              ? {
                  hidden: { opacity: 0, scale: 0.92, y: 18 },
                  visible: { opacity: 1, scale: 1, y: 0 },
                }
              : variant === "blur"
                ? {
                    hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
                    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
                  }
                : variant === "fall"
                  ? {
                      hidden: { opacity: 0, y: -120, rotate: -7 },
                      visible: { opacity: 1, y: 0, rotate: 0 },
                    }
                  : variant === "spin"
                    ? {
                        hidden: { opacity: 0, rotateY: -100, scale: 0.9 },
                        visible: { opacity: 1, rotateY: 0, scale: 1 },
                      }
                    : variant === "cascade"
                  ? {
                      hidden: { opacity: 0, y: 40, rotateX: -18, filter: "blur(4px)" },
                      visible: { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" },
                    }
                  : {
                      hidden: { opacity: 0, y: 32 },
                      visible: { opacity: 1, y: 0 },
                    };

  const transition = { duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] as const };
  // Cards that drop or flip in settle on a spring, with a little bounce.
  const cardTransition =
    variant === "fall"
      ? { type: "spring" as const, stiffness: 140, damping: 13, mass: 0.9, delay }
      : variant === "spin"
        ? { type: "spring" as const, stiffness: 90, damping: 15, delay }
        : null;

  // A fully clipped element never registers as in view, so the mask is
  // animated on an inner element while the unclipped wrapper is observed.
  if (variant === "mask") {
    return (
      <motion.div
        className={className}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount }}
      >
        <motion.div variants={variants} transition={transition}>
          {children}
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variants}
      transition={cardTransition ?? transition}
      style={
        variant === "rule"
          ? { transformOrigin: "left" }
          : variant === "spin"
            ? { transformPerspective: 1100 }
            : undefined
      }
    >
      {children}
    </motion.div>
  );
}
