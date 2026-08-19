"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch, Link2, Mail, ScrollText } from "lucide-react";
import { socials, type SocialKind, type SocialLink } from "@/src/data/socials";

const actionConfig: Readonly<Record<SocialKind, { readonly label: string; readonly icon: typeof Mail; readonly external: boolean }>> = {
  email: { label: "Email Me", icon: Mail, external: false },
  linkedin: { label: "Connect on LinkedIn", icon: Link2, external: true },
  github: { label: "View GitHub", icon: GitBranch, external: true },
  portfolio: { label: "View Portfolio", icon: ArrowUpRight, external: true },
  resume: { label: "View Resume", icon: ScrollText, external: true },
};

function ContactAction({ social }: { readonly social: SocialLink }) {
  if (!social.available || !social.href) {
    return null;
  }

  const config = actionConfig[social.kind];
  const Icon = config.icon;

  return (
    <motion.a
      className={`contact-action contact-action-${social.kind}`}
      href={social.href}
      target={config.external ? "_blank" : undefined}
      rel={config.external ? "noopener noreferrer" : undefined}
      aria-label={config.label}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      <span className="contact-action-icon">
        <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
      </span>
      <span>{config.label}</span>
      <ArrowUpRight className="contact-action-arrow" size={16} strokeWidth={2} aria-hidden="true" />
    </motion.a>
  );
}

export function ContactCTA() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-container">
        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="contact-card-decoration contact-card-decoration-one" aria-hidden="true" />
          <div className="contact-card-decoration contact-card-decoration-two" aria-hidden="true" />

          <div className="contact-copy">
            <p className="contact-eyebrow">Let&apos;s connect</p>
            <h2 id="contact-title">Let&apos;s build something useful.</h2>
            <p className="contact-description">
              Business problems, data, and technology — I enjoy bringing them together to turn ideas into practical solutions.
            </p>
          </div>

          <div className="contact-actions" aria-label="Contact actions">
            {socials.map((social) => (
              <ContactAction key={social.kind} social={social} />
            ))}
          </div>

          <p className="contact-closing-line">Open to meaningful opportunities, collaborations, and conversations.</p>
        </motion.div>
      </div>
    </section>
  );
}
