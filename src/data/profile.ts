export interface Profile {
  readonly name: string;
  readonly location: string;
  readonly identity: string;
  readonly headline: string;
  readonly shortIntroduction: string;
  readonly about: string;
  readonly resumePath: string | null;
}

export const profile = {
  name: "Pranav Biradar",
  location: "Nashik, India",
  identity: "Business Analyst Intern and MBA Business Analytics candidate",
  headline: "Business Analyst Intern | MBA Business Analytics Candidate | Power BI, SQL & Data Visualization",
  shortIntroduction:
    "MBA Business Analytics candidate with a Computer Science background and practical experience in business analysis, dashboard development, SQL, Excel, market research, and requirements gathering.",
  about:
    "I am developing my career in business analytics and business analysis by combining technical knowledge with business understanding. My experience includes analyzing sales and operational data, building Power BI and Excel dashboards, conducting market and competitor research, documenting business processes, and collaborating with cross-functional teams. My background in Computer Science and Linux administration has strengthened my understanding of technology and systems.",
  resumePath: null,
} satisfies Profile;
