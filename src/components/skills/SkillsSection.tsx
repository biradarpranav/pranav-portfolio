"use client";

import { motion } from "framer-motion";
import { Layers3 } from "lucide-react";
import { skillCategories, skills, type SkillCategory } from "@/src/data/skills";
import { SkillBadge } from "./SkillBadge";

const categoryNotes: Readonly<Record<SkillCategory, string>> = {
  "Business Analysis": "Turning business needs into clearer questions and workable context.",
  "Data & Analytics": "Working with data to reveal patterns, performance, and decisions.",
  "Technical / Computer Science": "A technical foundation for systems, data, and troubleshooting.",
  "Tools & Platforms": "Tools used across analysis, visualization, preparation, and delivery workflows.",
  "Product & Agile": "Foundational delivery concepts for working with technical and business teams.",
};

export function SkillsSection() {
  return (
    <section className="skills-section" id="skills" aria-labelledby="skills-title">
      <div className="skills-container">
        <motion.div
          className="skills-heading-row"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <p className="skills-eyebrow">The toolkit</p>
            <h2 className="skills-title" id="skills-title">
              Skills
            </h2>
            <p className="skills-subtitle">A practical mix of business understanding, data fluency, and technical foundations.</p>
          </div>
          <Layers3 className="skills-heading-icon" size={28} strokeWidth={1.6} aria-hidden="true" />
        </motion.div>

        <div className="skills-category-grid">
          {skillCategories.map((category, categoryIndex) => {
            const categorySkills = skills.filter((skill) => skill.category === category);

            return (
              <motion.article
                className={`skills-category-card skills-category-card-${categoryIndex + 1}`}
                key={category}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.55, delay: categoryIndex * 0.07, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="skills-category-heading">
                  <span className="skills-category-number">0{categoryIndex + 1}</span>
                  <div>
                    <h3>{category}</h3>
                    <p>{categoryNotes[category]}</p>
                  </div>
                </div>
                <ul className="skills-badge-list" aria-label={`${category} skills`}>
                  {categorySkills.map((skill) => (
                    <SkillBadge key={skill.name} skill={skill} />
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
