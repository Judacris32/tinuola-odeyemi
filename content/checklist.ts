// The ten checks come from Tinuola's Blueprint article (12 November 2024).
// Short descriptions are written for the site.
export const checklist = [
  { title: "Missing values", text: "Find the blanks and decide how to treat them before they skew a total." },
  { title: "Duplicate records", text: "Catch rows entered twice so nothing gets counted double." },
  { title: "Data types and formatting", text: "Dates read as dates, numbers as numbers and text as text." },
  { title: "Consistency across sources", text: "When figures come from different systems, they have to agree." },
  { title: "Ranges and outliers", text: "Question values that are impossible or too unusual to accept on sight." },
  { title: "Calculations and business logic", text: "Make sure every measure does what the business thinks it does." },
  { title: "Totals reconciled to source", text: "The report has to add up to the original data, every time." },
  { title: "Filters and groupings", text: "Confirm the right slices are in and the wrong ones are out." },
  { title: "Visualisations", text: "Charts should show the data honestly, with clear labels and fair scales." },
  { title: "Documentation and audit trail", text: "Write down what was checked so anyone can follow the work." },
];

export const article = {
  title: "Building a data validation checklist: 10 checks every analyst should perform before publishing a report",
  outlet: "Blueprint Newspapers",
  section: "World Stage",
  date: "12 November 2024",
  href: "https://blueprint.ng/building-a-data-validation-checklist-10-checks-every-analyst-should-perform-before-publishing-a-report/",
  summary:
    "A report is only as good as the data underneath it. In this piece I argue that validation should be a repeatable step in every analysis, not a quick glance at the end, and I share the ten checks I run, many of which can be partly automated in SQL, Excel and Power BI.",
};
