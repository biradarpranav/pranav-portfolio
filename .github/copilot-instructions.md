# Portfolio Development Instructions

These instructions apply to all development work in this portfolio repository.

## Product Positioning

- The portfolio communicates **Business + Technology + Analytics**.
- Present Pranav Biradar as an emerging Business Analytics professional who understands business problems, technical systems, data, and stakeholder needs.
- Keep the experience professional enough for recruiters, hiring managers, and clients while making it personal, interactive, and memorable.
- The interactive laptop is the portfolio's primary visual identity and must remain central to the hero experience.

## Design Language

- Use a calm, modern, friendly analytical visual language.
- Prefer soft backgrounds, warm white rounded cards, deep navy typography, subtle borders, restrained shadows, and carefully selected green, blue, amber, and coral accents.
- Use rounded corners consistently, but avoid making every element excessively pill-shaped.
- Favor generous whitespace, clear grouping, and editorial card-based storytelling.
- Do not create a generic corporate dashboard or traditional resume-page appearance.
- Keep visual elements original and avoid imitating any reference site's exact identity, illustrations, layout, or assets.

## Interactive Laptop Hero

- Use the laptop as the main hero visual, not as a decorative afterthought.
- Prefer semantic HTML/CSS 3D for the laptop where practical, using perspective, transforms, layered surfaces, a screen, keyboard, trackpad, hinges, and shadows.
- Use Framer Motion for state transitions and interaction feedback; do not use Three.js unless a genuine technical requirement is demonstrated.
- The laptop screen may show an original, abstract analytics workspace with charts, KPIs, tables, or SQL-inspired visual elements.
- Do not reproduce the exact interface or branding of Power BI, Microsoft, Apple, Windows, or another commercial product.
- Laptop interaction must enhance discovery without blocking normal scrolling, keyboard navigation, or direct section links.
- Essential content must never be available only through the laptop interaction.

## Responsive and Mobile-First Design

- Design mobile-first and progressively enhance for tablet and desktop.
- Test all layouts at narrow mobile widths, tablet widths, and large desktop widths.
- Prevent horizontal scrolling and layout overflow.
- On mobile, stack content into a clear single-column flow, keep the laptop visually prominent, use comfortable card padding, and make primary actions easy to tap.
- Use touch-friendly controls with clear pressed, hover, focus, and disabled states where applicable.
- Do not rely on hover for essential information or functionality.
- Keep navigation simple and accessible on small screens.
- Ensure responsive typography remains readable without excessive shrinking.

## Accessibility

- Use semantic HTML and a logical heading hierarchy.
- Provide visible keyboard focus styles for every interactive element.
- Ensure the laptop and all custom interactions have keyboard-accessible alternatives.
- Use buttons for actions and links for navigation.
- Add meaningful labels to icon-only controls.
- Provide appropriate alternative text for meaningful images and mark decorative visuals appropriately.
- Maintain sufficient color contrast for text, controls, and data visualizations.
- Respect `prefers-reduced-motion` and provide reduced or disabled animation when requested.
- Never communicate information through color alone.
- Keep touch targets large enough for comfortable mobile use.

## Animation and Interaction

- Use Framer Motion for purposeful entrance, reveal, hover, focus, and state animations.
- Keep animations subtle, short, and related to the portfolio story.
- Prefer laptop screen activation, chart drawing, card reveal, section transition, and project-preview interactions.
- Do not use continuous distracting motion, excessive parallax, or animations that delay access to content.
- Keep animation logic reusable and centralized where practical.
- Ensure every animated interaction has a usable static state and does not cause layout shift.
- Respect reduced-motion preferences in both CSS and Framer Motion behavior.

## Performance

- Prefer server components by default and use client components only where interactivity or browser APIs require them.
- Keep the interactive laptop lightweight and avoid unnecessary rendering complexity.
- Optimize images and use appropriate dimensions, formats, and lazy loading where applicable.
- Do not add Three.js, GSAP, a UI framework, or another large dependency without a documented technical need.
- Avoid unnecessary client-side state, effects, event listeners, and re-renders.
- Avoid layout shifts caused by late-loading fonts, images, or animations.
- Keep project visuals lightweight and use CSS or SVG when they are sufficient.
- Validate with linting, TypeScript checks, production builds, and performance-oriented review before completion.

## Component Architecture

- Use small, focused, reusable components with clear responsibilities.
- Organize components by feature or section, with shared primitives in a dedicated UI area.
- Keep layout, hero, profile, skills, experience, projects, education, and contact concerns separate.
- Keep the CSS 3D laptop split into focused components such as the laptop shell, screen, screen content, and laptop navigation.
- Avoid large page components containing all markup, content, animation, and styling logic.
- Prefer composition over duplicated markup.
- Do not create one-off components when an existing reusable component can support the requirement cleanly.
- Keep components free of hard-coded resume content whenever the content belongs in structured data.

## TypeScript

- Use strict TypeScript and preserve the repository's compiler settings.
- Define explicit shared types for profile, experience, skills, tools, projects, education, navigation, and social links.
- Avoid `any`; use precise types, unions, optional properties, or `unknown` with narrowing when appropriate.
- Type component props explicitly.
- Keep data structures predictable and consistent across sections.
- Use discriminated unions when component behavior differs by content type.
- Prefer readable type names and avoid unnecessary type assertions.
- Keep event and ref types accurate for interactive components.
- Resolve TypeScript errors rather than suppressing them.

## Structured Portfolio Data

- Store resume-based content in dedicated data modules rather than scattering strings through JSX.
- Keep profile, experience, skills, projects, education, social links, and navigation data separate when practical.
- Components should render structured data and focus on presentation.
- Order content according to professional relevance: Business Analyst experience, strongest analytics project, core skills, and education.
- Clearly distinguish internship experience from full-time experience.
- Do not render a full-time experience section with fabricated or inferred employment.
- Keep missing information omitted or explicitly represented as unavailable; never fill gaps with assumptions.

## Content Accuracy

- Use only information verified in Pranav Biradar's resume or explicitly supplied by the user.
- Do not invent employers, job titles, responsibilities, dates, metrics, certifications, awards, links, project outcomes, or technologies.
- Do not exaggerate skill level, seniority, impact, leadership, or professional experience.
- Present project findings as project outcomes, not as formal achievements unless achievements are separately verified.
- Preserve the distinction between current and previous internships.
- Do not claim full-time professional experience unless the user provides verified information.
- Treat contact details, social URLs, resume URLs, product-series names, and project metrics as requiring verification if their exact values are unavailable.
- Never add certifications or achievements when the source information is missing.
- If content is uncertain, pause and request verification instead of guessing.

## Pokémon and Reference-Asset Restrictions

- Do not use Pokémon branding, logos, characters, creatures, names, text, sounds, assets, or recognizable game identity anywhere in the portfolio.
- The provided visual references are inspiration only; do not copy their exact illustrations, wording, branding, visual identity, or page composition.
- Replace the reference hero object with the original interactive laptop concept.
- Use original CSS, SVG, or project-specific visual assets that support the Business + Technology + Analytics positioning.

## SEO and Metadata

- Use descriptive page titles and meta descriptions aligned with the verified professional positioning.
- Include relevant terms naturally, such as Business Analyst, Business Analytics, Power BI, SQL, data visualization, and MBA Business Analytics.
- Use one clear primary page heading and a logical heading hierarchy.
- Add meaningful Open Graph metadata and a suitable social preview image when assets are available.
- Use descriptive link text instead of vague labels such as "click here".
- Add appropriate image alt text and avoid keyword stuffing.
- Ensure the page remains useful and understandable without relying on search-engine-specific markup.
- Do not add structured data containing unverified job titles, employers, certifications, or achievements.

## Clean Code

- Follow the existing project conventions and Next.js guidance in `AGENTS.md`.
- Keep files focused, readable, and reasonably sized.
- Avoid unnecessary abstraction, premature generalization, and duplicated styles.
- Use consistent naming, formatting, import ordering, and accessible HTML.
- Keep presentation logic separate from content data and utility logic.
- Remove unused imports, dead code, temporary debugging output, and stale comments.
- Do not edit generated files or build output unless explicitly required.
- After changes, inspect diagnostics and run the appropriate lint, type-check, build, and test commands available in the project.
- Do not modify unrelated files while implementing a focused feature.
