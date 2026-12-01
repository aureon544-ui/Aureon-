import type { ReactNode } from "react";

export type TextEffect =
  | "typewriter" | "mask-rise" | "scramble-decode" | "gradient-flow" | "word-stagger"
  | "blur-in" | "rotating-word" | "tracking-expand" | "wave" | "letter-flip"
  | "squiggle-underline" | "extrude" | "zoom-punch" | "strike-replace" | "split-halves";

const effectClass: Record<TextEffect, string> = {
  "typewriter": "fx-typewriter", "mask-rise": "fx-mask-rise", "scramble-decode": "fx-scramble",
  "gradient-flow": "fx-gradient", "word-stagger": "fx-word-stagger", "blur-in": "fx-blur-in",
  "rotating-word": "fx-rotating", "tracking-expand": "fx-tracking", "wave": "fx-wave",
  "letter-flip": "fx-flip", "squiggle-underline": "fx-squiggle", "extrude": "fx-extrude",
  "zoom-punch": "fx-zoom", "strike-replace": "fx-strike", "split-halves": "fx-split",
};

/** CSS-first text effect primitive. Essential copy remains readable without animation. */
export function AnimatedText({ effect, children, className = "", as: Tag = "span" }: { effect: TextEffect; children: ReactNode; className?: string; as?: "span" | "p" | "div" }) {
  if (effect === "mask-rise") {
    return <Tag className={`fx-mask-rise ${className}`.trim()}><span className="fx-mask-rise__inner">{children}</span></Tag>;
  }
  return <Tag className={`${effectClass[effect]} ${className}`.trim()}>{children}</Tag>;
}
