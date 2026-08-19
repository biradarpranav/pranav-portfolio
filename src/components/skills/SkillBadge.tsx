"use client";

import { motion } from "framer-motion";
import type { Skill } from "@/src/data/skills";

interface SkillBadgeProps {
  readonly skill: Skill;
}

export function SkillBadge({ skill }: SkillBadgeProps) {
  return (
    <motion.li
      className={`skill-badge skill-badge-${skill.priority.toLowerCase()}`}
      title={skill.shortDescription}
      whileHover={{ y: -3, scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <span className="skill-badge-name">{skill.name}</span>
      <span className="skill-badge-proficiency">
        <span className="skill-badge-dot" aria-hidden="true" />
        {skill.proficiency}
      </span>
    </motion.li>
  );
}
