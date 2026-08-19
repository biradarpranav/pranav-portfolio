"use client";

import { motion, useReducedMotion } from "framer-motion";
import { LaptopScreen } from "./LaptopScreen";

interface InteractiveLaptopProps {
  readonly isActivated: boolean;
  readonly onActivate: () => void;
}

export function InteractiveLaptop({ isActivated, onActivate }: InteractiveLaptopProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      className={`laptop-trigger ${isActivated ? "is-activated" : ""}`}
      aria-label={isActivated ? "Laptop workspace activated" : "Open laptop workspace"}
      aria-pressed={isActivated}
      onClick={onActivate}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onActivate();
        }
      }}
      initial={{ y: 18, opacity: 0 }}
      animate={{
        y: isActivated ? -12 : 0,
        opacity: 1,
        rotateZ: isActivated ? 0 : -1,
      }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { y: { duration: 1, ease: [0.16, 1, 0.3, 1] }, opacity: { duration: 0.7 }, rotateZ: { duration: 0.8 } }
      }
      whileHover={isActivated || prefersReducedMotion ? undefined : { y: -8, rotateZ: 0 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
    >
      <span className="laptop-aura" aria-hidden="true" />
      <span className="laptop-object">
        <span className="laptop-lid">
          <span className="laptop-lid-frame">
            <LaptopScreen isActivated={isActivated} />
          </span>
        </span>
        <span className="laptop-base">
          <span className="laptop-keyboard" aria-hidden="true">
            <span className="keyboard-row keyboard-row-long" />
            <span className="keyboard-row" />
            <span className="keyboard-row" />
            <span className="keyboard-row keyboard-row-short" />
          </span>
          <span className="laptop-trackpad" aria-hidden="true" />
          <span className="laptop-notch" aria-hidden="true" />
        </span>
      </span>
      <span className="laptop-ground-shadow" aria-hidden="true" />
      <span className="laptop-hint" aria-hidden="true">
        {isActivated ? "Workspace active" : "Tap to open workspace"}
      </span>
    </motion.button>
  );
}
