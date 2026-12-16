export type Milestone = {
  date: string;
  year: number; // used to place the point on the chart
  title: string;
  org: string;
  text: string;
  kind: "role" | "award" | "milestone";
};

export const career: Milestone[] = [
  {
    date: "2008",
    year: 2008,
    title: "B.Sc. Business Administration",
    org: "University of Ilorin",
    text: "Where I first learned how businesses are organised, measured and run.",
    kind: "milestone",
  },
  {
    date: "Mar 2013",
    year: 2013.2,
    title: "Administration and operations",
    org: "Deycom Limited",
    text: "Records, reports, procurement support and Excel summaries for management.",
    kind: "role",
  },
  {
    date: "Jul 2024",
    year: 2024.5,
    title: "Data Analyst",
    org: "Waterfield Exploration",
    text: "Power BI dashboards, SQL queries and KPI reports built from several business sources.",
    kind: "role",
  },
  {
    date: "Nov 2024",
    year: 2024.85,
    title: "Published in Blueprint",
    org: "Blueprint Newspapers",
    text: "My ten-point data validation checklist for analysts.",
    kind: "milestone",
  },
  {
    date: "Dec 2024",
    year: 2024.95,
    title: "Most Promising Data Analytics Professional",
    org: "Nigeria Technology Awards",
    text: "Recognised at the 10th Nigeria Technology Awards in Lagos.",
    kind: "award",
  },
  {
    date: "Mar 2025",
    year: 2025.2,
    title: "Instructor and mentor",
    org: "GMT Software",
    text: "Teaching SQL, Power BI, Excel and data cleaning to new analysts.",
    kind: "role",
  },
  {
    date: "Jul 2025",
    year: 2025.55,
    title: "Emerging Data Analyst of the Year",
    org: "Titans of Tech Africa Awards",
    text: "Chosen from 202 nominations in the category.",
    kind: "award",
  },
  {
    date: "Jan 2026",
    year: 2026.07,
    title: "Team Lead, Data Analytics",
    org: "Waterfield Exploration",
    text: "Leading the analytics team and reviewing reports before they go out.",
    kind: "role",
  },
];
