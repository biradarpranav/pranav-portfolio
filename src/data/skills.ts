export type SkillCategory =
  | "Business Analysis"
  | "Data & Analytics"
  | "Technical / Computer Science"
  | "Tools & Platforms"
  | "Product & Agile";

export type SkillProficiency = "Familiar" | "Working Knowledge";

export type SkillPriority = "Primary" | "Secondary";

export interface Skill {
  readonly name: string;
  readonly category: SkillCategory;
  readonly proficiency: SkillProficiency;
  readonly shortDescription: string;
  readonly priority: SkillPriority;
}

export const skills = [
  {
    name: "Requirements Gathering",
    category: "Business Analysis",
    proficiency: "Working Knowledge",
    shortDescription: "Gathering requirements from cross-functional teams.",
    priority: "Primary",
  },
  {
    name: "Requirement Analysis",
    category: "Business Analysis",
    proficiency: "Familiar",
    shortDescription: "Interpreting gathered requirements in a business-analysis context.",
    priority: "Secondary",
  },
  {
    name: "Stakeholder Collaboration",
    category: "Business Analysis",
    proficiency: "Working Knowledge",
    shortDescription: "Supporting stakeholder-ready reporting and cross-functional work.",
    priority: "Primary",
  },
  {
    name: "Business-Process Analysis",
    category: "Business Analysis",
    proficiency: "Working Knowledge",
    shortDescription: "Analyzing business processes and operational requirements.",
    priority: "Primary",
  },
  {
    name: "Business-Process Documentation",
    category: "Business Analysis",
    proficiency: "Working Knowledge",
    shortDescription: "Documenting business processes during Business Analyst work.",
    priority: "Primary",
  },
  {
    name: "Market Research",
    category: "Business Analysis",
    proficiency: "Working Knowledge",
    shortDescription: "Researching markets to support business analysis and planning.",
    priority: "Secondary",
  },
  {
    name: "Competitor Research",
    category: "Business Analysis",
    proficiency: "Working Knowledge",
    shortDescription: "Analyzing competitors and their position in the market.",
    priority: "Secondary",
  },
  {
    name: "Data Analysis",
    category: "Data & Analytics",
    proficiency: "Working Knowledge",
    shortDescription: "Analyzing operational, commercial, and project data.",
    priority: "Primary",
  },
  {
    name: "SQL",
    category: "Data & Analytics",
    proficiency: "Working Knowledge",
    shortDescription: "Using SQL for cross-departmental and analytical data work.",
    priority: "Primary",
  },
  {
    name: "Microsoft Excel",
    category: "Data & Analytics",
    proficiency: "Working Knowledge",
    shortDescription: "Analyzing data and building reporting outputs in Excel.",
    priority: "Primary",
  },
  {
    name: "Power BI",
    category: "Data & Analytics",
    proficiency: "Working Knowledge",
    shortDescription: "Building dashboards and analytical reports in Power BI.",
    priority: "Primary",
  },
  {
    name: "Power Query",
    category: "Data & Analytics",
    proficiency: "Working Knowledge",
    shortDescription: "Preparing and transforming data for analysis.",
    priority: "Primary",
  },
  {
    name: "DAX",
    category: "Data & Analytics",
    proficiency: "Working Knowledge",
    shortDescription: "Creating analytical calculations for Power BI projects.",
    priority: "Primary",
  },
  {
    name: "Dashboard Development",
    category: "Data & Analytics",
    proficiency: "Working Knowledge",
    shortDescription: "Creating stakeholder-ready Power BI and Excel dashboards.",
    priority: "Primary",
  },
  {
    name: "Data Visualization",
    category: "Data & Analytics",
    proficiency: "Working Knowledge",
    shortDescription: "Presenting trends and business findings through visual analysis.",
    priority: "Primary",
  },
  {
    name: "KPI Analysis",
    category: "Data & Analytics",
    proficiency: "Working Knowledge",
    shortDescription: "Using KPIs to examine sales, pricing, and profitability.",
    priority: "Primary",
  },
  {
    name: "Data Cleaning",
    category: "Data & Analytics",
    proficiency: "Working Knowledge",
    shortDescription: "Preparing data for dashboarding and analytical comparison.",
    priority: "Secondary",
  },
  {
    name: "Data Modeling",
    category: "Data & Analytics",
    proficiency: "Familiar",
    shortDescription: "Applying data-modeling concepts in analytics work.",
    priority: "Secondary",
  },
  {
    name: "Exploratory Data Analysis",
    category: "Data & Analytics",
    proficiency: "Working Knowledge",
    shortDescription: "Exploring trends, ratings, costs, regions, and product behavior.",
    priority: "Secondary",
  },
  {
    name: "Basic Statistics",
    category: "Data & Analytics",
    proficiency: "Familiar",
    shortDescription: "Using averages and comparisons to interpret analytical data.",
    priority: "Secondary",
  },
  {
    name: "Python",
    category: "Technical / Computer Science",
    proficiency: "Familiar",
    shortDescription: "Programming foundation supported by Computer Science education.",
    priority: "Secondary",
  },
  {
    name: "Database Fundamentals",
    category: "Technical / Computer Science",
    proficiency: "Familiar",
    shortDescription: "Foundational database knowledge supported by Computer Science study.",
    priority: "Secondary",
  },
  {
    name: "MySQL",
    category: "Technical / Computer Science",
    proficiency: "Familiar",
    shortDescription: "Database technology listed in the technical skill set.",
    priority: "Secondary",
  },
  {
    name: "SQL Server",
    category: "Technical / Computer Science",
    proficiency: "Familiar",
    shortDescription: "Relational database technology listed in the technical skill set.",
    priority: "Secondary",
  },
  {
    name: "Linux Administration",
    category: "Technical / Computer Science",
    proficiency: "Working Knowledge",
    shortDescription: "Administering and troubleshooting Linux production systems.",
    priority: "Secondary",
  },
  {
    name: "Technical Troubleshooting",
    category: "Technical / Computer Science",
    proficiency: "Working Knowledge",
    shortDescription: "Troubleshooting users, systems, and infrastructure issues.",
    priority: "Secondary",
  },
  {
    name: "Jira",
    category: "Tools & Platforms",
    proficiency: "Familiar",
    shortDescription: "Tracking initiatives and deliverables in an internship workflow.",
    priority: "Secondary",
  },
  {
    name: "Tableau",
    category: "Tools & Platforms",
    proficiency: "Familiar",
    shortDescription: "Data-visualization tool listed in the technical skill set.",
    priority: "Secondary",
  },
  {
    name: "Alteryx",
    category: "Tools & Platforms",
    proficiency: "Familiar",
    shortDescription: "Data-preparation tool listed in the technical skill set.",
    priority: "Secondary",
  },
  {
    name: "AI Productivity Tools",
    category: "Tools & Platforms",
    proficiency: "Familiar",
    shortDescription: "Using Microsoft Copilot, ChatGPT, and Claude.ai in analysis workflows.",
    priority: "Secondary",
  },
  {
    name: "Agile/Scrum Basics",
    category: "Product & Agile",
    proficiency: "Familiar",
    shortDescription: "Foundational Agile and Scrum knowledge listed in the resume.",
    priority: "Secondary",
  },
  {
    name: "SDLC Fundamentals",
    category: "Product & Agile",
    proficiency: "Familiar",
    shortDescription: "Foundational software delivery knowledge relevant to technical analysis.",
    priority: "Secondary",
  },
] satisfies readonly Skill[];

export const skillCategories: readonly SkillCategory[] = [
  "Business Analysis",
  "Data & Analytics",
  "Technical / Computer Science",
  "Tools & Platforms",
  "Product & Agile",
];
