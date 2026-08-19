export interface ProjectMetric {
  readonly label: string;
  readonly value: string;
  readonly context: string;
}

export interface Project {
  readonly title: string;
  readonly tool: string;
  readonly category: string;
  readonly domain: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly details: readonly string[];
  readonly keyOutcome: string;
  readonly metrics: readonly ProjectMetric[];
  readonly featured: boolean;
  readonly visualLabel: string;
  readonly externalUrl: string | null;
  readonly liveDemoUrl: string | null;
  readonly caseStudyUrl: string | null;
}

export const projects = [
  {
    title: "Sales & Discount Analysis Dashboard",
    tool: "Power BI",
    category: "Sales & Commercial Analytics",
    domain: "HMI, PLC, and VFD industrial product lines",
    description:
      "Analyzed industrial product data to evaluate sales, discount, profit, model, and regional trends.",
    technologies: ["Power BI", "Power Query", "DAX", "Data modeling"],
    details: [
      "Analyzed more than 5,000 industrial product records.",
      "Created KPIs to examine pricing impact and profitability.",
      "Analyzed product-series and regional performance.",
    ],
    keyOutcome:
      "Identified relationships between discounts, sales, profit margins, product series, and regional performance.",
    metrics: [
      {
        label: "Sales change",
        value: "15%",
        context: "Increase associated with high-discount products",
      },
      {
        label: "Profit margin",
        value: "8%",
        context: "Reduction identified for high-discount products",
      },
      {
        label: "Revenue contribution",
        value: "Approximately 35%",
        context: "TP04P series contribution",
      },
      {
        label: "Regional difference",
        value: "Approximately 60%",
        context: "Higher urban sales compared with rural sales",
      },
      {
        label: "Reporting effort",
        value: "Approximately 70%",
        context: "Reduction in manual reporting work",
      },
    ],
    featured: true,
    visualLabel: "Sales signals",
    externalUrl: null,
    liveDemoUrl: null,
    caseStudyUrl: null,
  },
  {
    title: "Zomato Restaurant Analysis",
    tool: "Power BI",
    category: "Restaurant Performance Analysis",
    domain: "Restaurant performance analysis",
    description:
      "Analyzed restaurant ratings, average cost, and performance across global markets.",
    technologies: ["Power BI", "Power Query", "DAX"],
    details: [
      "Analyzed 9,551 restaurants across more than 15 countries.",
      "Examined ratings and average cost across markets.",
      "Used Power Query and DAX for analysis and comparison.",
    ],
    keyOutcome: "Compared restaurant ratings, average cost, and performance across global markets.",
    metrics: [
      {
        label: "Restaurants analyzed",
        value: "9,551",
        context: "Restaurants across more than 15 countries",
      },
      {
        label: "Average rating",
        value: "2.6/5",
        context: "Average rating in the analyzed data",
      },
      {
        label: "Average cost",
        value: "Approximately 1.2K",
        context: "Average cost in the analyzed data",
      },
    ],
    featured: false,
    visualLabel: "Market comparison",
    externalUrl: null,
    liveDemoUrl: null,
    caseStudyUrl: null,
  },
  {
    title: "E-commerce Sales Analysis",
    tool: "Microsoft Excel",
    category: "E-commerce Sales Analytics",
    domain: "E-commerce sales analysis",
    description:
      "Analyzed sales trends across product categories using interactive Excel analysis.",
    technologies: ["Microsoft Excel", "Pivot tables", "Charts"],
    details: [
      "Analyzed 2015 sales data across four product categories.",
      "Used pivot tables and charts.",
      "Created filter-driven analysis.",
      "Identified the top 10 products.",
    ],
    keyOutcome: "Identified sales trends across four product categories and the top 10 products.",
    metrics: [],
    featured: false,
    visualLabel: "Category trends",
    externalUrl: null,
    liveDemoUrl: null,
    caseStudyUrl: null,
  },
] satisfies readonly Project[];
