"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { profile } from "@/src/data/profile";
import { HeroContent } from "./HeroContent";
import { InteractiveLaptop } from "./InteractiveLaptop";

export function HeroSection() {
  const [isActivated, setIsActivated] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <main className="hero-shell" id="hero">
        <div className="hero-ambient hero-ambient-left" aria-hidden="true" />
        <div className="hero-ambient hero-ambient-right" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />

        <div className="hero-content-wrap">
          <div className="hero-kicker" aria-label="Portfolio focus">
            <span className="hero-kicker-dot" aria-hidden="true" />
            Business analytics portfolio
          </div>

          <div className="hero-stage">
            <InteractiveLaptop
              isActivated={isActivated}
              onActivate={() => setIsActivated(true)}
            />
          </div>

          <HeroContent profile={profile} isActivated={isActivated} />
        </div>

        <motion.a
          className="hero-scroll-cue"
          href="#hero-summary"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: isActivated ? 1 : 0.62, y: 0 }}
          transition={{ delay: isActivated ? 1.8 : 0.8, duration: 0.5 }}
        >
          <span>Scroll to explore</span>
          <span className="hero-scroll-line" aria-hidden="true" />
        </motion.a>
      </main>
    </MotionConfig>
  );
}
