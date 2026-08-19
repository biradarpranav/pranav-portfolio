export type ExperienceType = "internship" | "academic-project" | "professional";

export interface Experience {
  readonly type: ExperienceType;
  readonly role: string;
  readonly company: string;
  readonly location: string;
  readonly startDate: string;
  readonly endDate: string;
  readonly responsibilities: readonly string[];
  readonly results: readonly string[];
  readonly tools: readonly string[];
}

export const experience = [
  {
    type: "internship",
    role: "Business Analyst Intern",
    company: "GenicoTech Solutions",
    location: "Pune",
    startDate: "June 2026",
    endDate: "Present",
    responsibilities: [
      "Analyzing cross-departmental data using Excel and SQL.",
      "Building Power BI and Excel dashboards for stakeholder-ready reporting.",
      "Conducting market and competitor research.",
      "Gathering requirements from cross-functional teams.",
      "Documenting business processes.",
      "Tracking initiatives and deliverables using Jira.",
      "Using AI productivity tools to improve portions of the analysis workflow.",
    ],
    results: [
      "Produced stakeholder-ready reporting through Power BI and Excel dashboards.",
      "Supported cross-functional analysis, research, and initiative tracking.",
    ],
    tools: ["Excel", "SQL", "Power BI", "Jira", "Microsoft Copilot", "ChatGPT", "Claude.ai"],
  },
  {
    type: "internship",
    role: "Linux Administrator Intern",
    company: "Cloudblitz",
    location: "Nashik",
    startDate: "June 2024",
    endDate: "August 2025",
    responsibilities: [
      "Administering and monitoring Linux-based production servers.",
      "Performing user administration and troubleshooting.",
      "Supporting software installation and configuration.",
      "Supporting system updates and performance optimization.",
      "Assisting with incident resolution.",
      "Supporting infrastructure and systems operations.",
    ],
    results: [
      "Supported reliable Linux system administration, troubleshooting, and infrastructure operations.",
    ],
    tools: ["Linux"],
  },
] satisfies readonly Experience[];
