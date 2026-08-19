"use client";

import { motion } from "framer-motion";
import { BarChart3, BriefcaseBusiness, Code2, Database } from "lucide-react";
import { profile } from "@/src/data/profile";

const focusAreas = [
  {
    title: "Business",
    description: "Understanding requirements, processes, markets, and stakeholder needs.",
    icon: BriefcaseBusiness,
    accent: "about-focus-business",
  },
  {
    title: "Technology",
    description: "Building on a Computer Science foundation and systems experience.",
    icon: Code2,
    accent: "about-focus-technology",
  },
  {
    title: "Analytics",
    description: "Turning operational and commercial data into clear visual insights.",
    icon: BarChart3,
    accent: "about-focus-analytics",
  },
] as const;

const workInterests = ["Dashboards", "Business data", "Market research", "Decision support"] as const;

export function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-section-glow about-section-glow-left" aria-hidden="true" />
      <div className="about-section-glow about-section-glow-right" aria-hidden="true" />

      <div className="about-container">
        <motion.div
          className="about-heading-row"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <p className="about-eyebrow">A closer look</p>
            <h2 className="about-title" id="about-title">
              About
            </h2>
          </div>
          <span className="about-heading-index" aria-hidden="true">
            01 / profile
          </span>
        </motion.div>

        <motion.div
          className="about-card"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="about-card-copy">
            <p className="about-card-label">Business + Technology + Analytics</p>
            <p className="about-introduction">{profile.about}</p>
            <p className="about-interest-lead">I’m especially interested in working on:</p>
            <div className="about-interest-list" aria-label="Areas of interest">
              {workInterests.map((interest, index) => (
                <motion.span
                  className="about-interest"
                  key={interest}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.4, delay: 0.28 + index * 0.07 }}
                >
                  <span className="about-interest-number">0{index + 1}</span>
                  {interest}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="about-connection" aria-label="How business, technology, and analytics connect">
            <div className="about-connection-orbit about-connection-orbit-one" aria-hidden="true" />
            <div className="about-connection-orbit about-connection-orbit-two" aria-hidden="true" />
            <div className="about-connection-center">
              <Database size={20} strokeWidth={1.8} aria-hidden="true" />
              <span>Insight</span>
            </div>
            <span className="about-connection-caption">Connecting context to evidence</span>
          </div>
        </motion.div>

        <div className="about-focus-grid">
          {focusAreas.map(({ title, description, icon: Icon, accent }, index) => (
            <motion.article
              className={`about-focus-card ${accent}`}
              key={title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.12 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="about-focus-icon">
                <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
