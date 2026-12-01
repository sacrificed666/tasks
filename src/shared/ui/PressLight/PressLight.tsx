"use client";

import { useEffect } from "react";

import styles from "./PressLight.module.scss";

// What a press lights: a button or a link drawn as one
const PRESSABLE = "button, a[href], summary, [role='button']";

// Larger than this, a pressed thing is a tile or a card, which keeps still
const LARGEST = { width: 480, height: 120 };

// Whether a control is drawn as a button: a fill or an edge of its own
const drawn = (style: CSSStyleDeclaration) =>
  !["", "rgba(0, 0, 0, 0)", "transparent"].includes(style.backgroundColor) ||
  !(style.boxShadow === "" || /\bnone$/u.test(style.boxShadow));

// The app's accent as the browser writes a computed colour
const accentColour = () => {
  const probe = document.createElement("span");
  probe.style.color = "var(--color-accent, var(--accent))";
  document.body.append(probe);
  const colour = getComputedStyle(probe).color;
  probe.remove();
  return colour;
};

// The ring: a red button's own red, its words on an accent fill, else the accent
const toneOf = (style: CSSStyleDeclaration) => {
  const [red = 0, green = 0, blue = 0] = (style.color.match(/\d+/g) ?? []).map(Number);
  if (red > green + 60 && red > blue + 40) return style.color;
  const accent = accentColour();
  return style.backgroundColor === accent ? style.color : accent;
};

// A press sends a ring of light from the point of the press
const PressLight = () => {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Lights the pressed control from the point of the press, in a layer above it
    const onDown = (event: PointerEvent) => {
      if (event.button !== 0 || !(event.target instanceof Element)) return;
      if (document.documentElement.dataset.effects === "reduced") return;
      const control = event.target.closest<HTMLElement>(PRESSABLE);
      if (!control || control.matches(":disabled, [aria-disabled='true']")) return;
      const box = control.getBoundingClientRect();
      if (box.width > LARGEST.width || box.height > LARGEST.height) return;
      const style = getComputedStyle(control);
      if (!drawn(style)) return;
      const frame = document.createElement("span");
      frame.className = styles.frame ?? "";
      frame.style.cssText = `left:${String(box.left)}px;top:${String(box.top)}px;width:${String(box.width)}px;height:${String(box.height)}px;border-radius:${style.borderRadius};color:${toneOf(style)}`;
      const ring = document.createElement("span");
      ring.className = styles.ring ?? "";
      ring.style.left = `${String(event.clientX - box.left)}px`;
      ring.style.top = `${String(event.clientY - box.top)}px`;
      frame.append(ring);
      document.body.append(frame);
      ring.addEventListener("animationend", () => frame.remove(), { once: true });
    };
    document.addEventListener("pointerdown", onDown, { passive: true });
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);
  return null;
};

export default PressLight;
