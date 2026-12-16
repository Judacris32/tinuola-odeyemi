import type { StaticImageData } from "next/image";
import { images } from "./images";

export type ChartDatum = { label: string; value: number; color?: string };
export type ChartSpec = {
  type: "donut" | "bar";
  title: string;
  unit?: string; // shown after values, e.g. "%" or "bn"
  prefix?: string; // shown before values, e.g. "$"
  decimals?: number;
  data: ChartDatum[];
  center?: { value: string; label: string };
};

export type Project = {
  slug: string;
  title: string;
  dashboardTitle: string;
  tools: string[];
  tone: "signal" | "amber" | "emerald";
  summary: string;
  question: string;
  approach: string[];
  findings: string[];
  stats: { value: string; label: string }[];
  charts: ChartSpec[];
  cover: StaticImageData;
  dashboard: StaticImageData;
  dashboardAlt: string;
};

const C = { navy: "#0B1D3A", red: "#C8102E", amber: "#F08A24", emerald: "#0B6E4F", slate: "#8A99B4", sand: "#D9CBB4", sky: "#3E6FB0" };

export const projects: Project[] = [
  {
    slug: "real-estate-analysis",
    title: "Real estate analysis for Nigerian investors",
    dashboardTitle: "Nigeria real estate data analysis for 2025",
    tools: ["Excel", "SQL", "Power BI"],
    tone: "signal",
    summary:
      "Property listing data cleaned and turned into an interactive report that shows where value is concentrated and how locations compare, so investors can shortlist areas with confidence.",
    question:
      "Where is property value concentrated, and how do locations compare once you look past the headline prices?",
    approach: [
      "Cleaned and prepared the listing data using Excel and SQL.",
      "Built a Power BI report with a state filter covering 25 states, so investors can narrow the market in one click.",
      "Ranked towns by total price and by bathrooms, broke total value down by town, and added a detailed town table with bedrooms and prices.",
    ],
    findings: [
      "Five Abuja districts, Maitama, Guzape, Katampe, Asokoro and Gwarinpa, hold about 69% of total listing value in the report.",
      "Maitama alone accounts for 22.39% of total value, ahead of Guzape at 17.45%.",
      "Life Camp has the second-highest number of bedrooms listed (1,222) but only about ₦39bn in value, while Katampe reaches ₦102bn from 1,138 bedrooms. That gap points to more affordable supply worth a closer look.",
    ],
    stats: [
      { value: "₦803bn", label: "total listing value analysed" },
      { value: "25", label: "states in the filter" },
      { value: "15,149", label: "bedrooms across listings" },
      { value: "69%", label: "of value in five districts" },
    ],
    charts: [
      {
        type: "donut",
        title: "Share of total listing value",
        unit: "%",
        decimals: 2,
        center: { value: "₦803bn", label: "total value" },
        data: [
          { label: "Maitama", value: 22.39, color: C.red },
          { label: "Guzape", value: 17.45, color: C.amber },
          { label: "Katampe", value: 12.73, color: C.emerald },
          { label: "Asokoro", value: 10.72, color: C.sky },
          { label: "Gwarinpa", value: 6.12, color: C.navy },
          { label: "All other towns", value: 30.59, color: C.sand },
        ],
      },
      {
        type: "bar",
        title: "Listing value by district",
        prefix: "₦",
        unit: "bn",
        decimals: 0,
        data: [
          { label: "Maitama", value: 180 },
          { label: "Guzape", value: 140 },
          { label: "Katampe", value: 102 },
          { label: "Asokoro", value: 86 },
          { label: "Gwarinpa", value: 49 },
        ],
      },
    ],
    cover: images.projectRealEstate,
    dashboard: images.dashRealEstate,
    dashboardAlt:
      "Power BI dashboard titled Nigeria real Estate Data analysis for 2025, with a state filter, price by town bar chart, bathrooms by town chart, value share donut and town table",
  },
  {
    slug: "historical-global-budget",
    title: "Historical global budget analysis",
    dashboardTitle: "Analysis for historical global budget",
    tools: ["Excel", "SQL", "Power BI"],
    tone: "amber",
    summary:
      "Government budget data from 1936 to 1957 analysed to show where countries spent their money, from infrastructure and health to education and defence.",
    question:
      "How did countries split their budgets across sectors in the mid-twentieth century, and who spent the most where?",
    approach: [
      "Cleaned and analysed the budget data using Excel and SQL.",
      "Built a Power BI report with a year-by-year filter running from 1936 to 1957 and a country-level budget table.",
      "Gave each spending area its own view: infrastructure, agriculture, education, health, administration and defence.",
    ],
    findings: [
      "In 1957, total budgets across the countries in the data came to $387.82bn.",
      "Interest payments alone took $27.80bn that year, about 7% of the total.",
      "The USA led infrastructure spending with 26.79% of the total, and its education budget ($19bn) was more than four times Russia's ($4bn).",
    ],
    stats: [
      { value: "22", label: "years of budgets, 1936 to 1957" },
      { value: "6", label: "spending areas compared" },
      { value: "$387.82bn", label: "total budgets in 1957" },
      { value: "$27.80bn", label: "spent on interest in 1957" },
    ],
    charts: [
      {
        type: "bar",
        title: "Education spending by country, 1957",
        prefix: "$",
        unit: "bn",
        decimals: 0,
        data: [
          { label: "USA", value: 19 },
          { label: "Russia", value: 4 },
          { label: "UK", value: 3 },
          { label: "Germany", value: 2 },
        ],
      },
      {
        type: "donut",
        title: "Infrastructure spending share, 1957",
        unit: "%",
        decimals: 2,
        center: { value: "26.79%", label: "USA share" },
        data: [
          { label: "USA", value: 26.79, color: C.amber },
          { label: "All other countries", value: 73.21, color: C.sand },
        ],
      },
    ],
    cover: images.projectGlobalBudget,
    dashboard: images.dashGlobalBudget,
    dashboardAlt:
      "Power BI dashboard for historical global budget analysis with a 1936 to 1957 year filter, a country budget table and charts for infrastructure, agriculture, education, health, administration and defence spending",
  },
  {
    slug: "bank-credit-analysis",
    title: "Credit update of bank sales",
    dashboardTitle: "Credit update of bank sales",
    tools: ["Excel", "Power BI"],
    tone: "emerald",
    summary:
      "Customer credit and salary data across three European markets, analysed to track performance, spot trends and support credit monitoring.",
    question:
      "How do customer credit and salary profiles compare by gender, country and customer, and where should credit monitoring focus?",
    approach: [
      "Prepared and checked the customer data in Excel.",
      "Built a Power BI report comparing credit scores and estimated salaries by gender, country and customer surname.",
      "Added a combined view that tracks both measures together, so changes in one can be read against the other.",
    ],
    findings: [
      "The report covers 500 customer records across Spain, France and Germany.",
      "Female customers account for 51.1% of total estimated salary (20.84M) and male customers for 48.9% (19.95M), a close split.",
      "Credit totals by country sit close together, with Spain slightly ahead of France and Germany.",
    ],
    stats: [
      { value: "500", label: "customer records" },
      { value: "3", label: "markets: Spain, France, Germany" },
      { value: "40.79M", label: "combined estimated salary" },
      { value: "51.1%", label: "of salary held by female customers" },
    ],
    charts: [
      {
        type: "donut",
        title: "Estimated salary by gender",
        unit: "%",
        decimals: 1,
        center: { value: "40.79M", label: "total salary" },
        data: [
          { label: "Female", value: 51.1, color: C.emerald },
          { label: "Male", value: 48.9, color: C.amber },
        ],
      },
    ],
    cover: images.projectBankCredit,
    dashboard: images.dashBankCredit,
    dashboardAlt:
      "Power BI dashboard on bank sales credit, with donut charts by gender, a credit by geography bar chart and charts by customer surname",
  },
  {
    slug: "hr-attrition-analysis",
    title: "HR attrition analysis",
    dashboardTitle: "HR data analysis dashboard",
    tools: ["Power BI"],
    tone: "signal",
    summary:
      "An HR dashboard that shows who is leaving the organisation, from which departments and backgrounds, so HR can focus retention where it matters most.",
    question: "Where is staff attrition coming from, and which groups should HR look at first?",
    approach: [
      "Set up the headline HR measures: attrition rate, total and active employees, leavers and average age.",
      "Added an education filter so every view can be narrowed by qualification level.",
      "Broke attrition down by department and education field, and headcount by age band and job role.",
    ],
    findings: [
      "31 of 170 employees left, an attrition rate of 18.24%.",
      "Research and Development accounts for 61% of leavers (19 people), followed by Sales at 35% (11).",
      "The workforce is young: 78 of the 170 employees are aged 25 to 34, and the average age is 32.",
      "People from medical and life sciences backgrounds make up 18 of the 31 leavers.",
    ],
    stats: [
      { value: "18.24%", label: "attrition rate" },
      { value: "170", label: "employees in the data" },
      { value: "139", label: "still active" },
      { value: "32.2", label: "average age" },
    ],
    charts: [
      {
        type: "donut",
        title: "Who left, by department",
        center: { value: "31", label: "leavers" },
        data: [
          { label: "Research and Development", value: 19, color: C.red },
          { label: "Sales", value: 11, color: C.amber },
          { label: "Human Resources", value: 1, color: C.emerald },
        ],
      },
      {
        type: "bar",
        title: "Employees by age band",
        data: [
          { label: "Up to 25", value: 36 },
          { label: "25 to 34", value: 78 },
          { label: "35 to 44", value: 36 },
          { label: "45 to 54", value: 14 },
          { label: "55 to 64", value: 6 },
        ],
      },
      {
        type: "bar",
        title: "Leavers by education field",
        data: [
          { label: "Medical", value: 10 },
          { label: "Life sciences", value: 8 },
          { label: "Technical", value: 6 },
          { label: "Marketing", value: 4 },
          { label: "Other", value: 2 },
          { label: "Human resources", value: 1 },
        ],
      },
    ],
    cover: images.projectHrAttrition,
    dashboard: images.dashHrAttrition,
    dashboardAlt:
      "Power BI HR data analysis dashboard showing attrition rate 18.24%, 170 total employees, average age 32.20, 139 active employees and 31 leavers, with charts by department, age band, education field and job role",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
