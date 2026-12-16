import { images } from "./images";

export const awards = [
  {
    id: "titans-2025",
    year: "2025",
    title: "Emerging Data Analyst of the Year",
    body: "Titans of Tech Africa Awards",
    date: "25 July 2025",
    venue: "Oriental Hotel, Lekki, Lagos",
    text:
      "Selected through a judged, merit-based process. The category drew 202 nominations, 88 were shortlisted, and I received the highest overall score from the judging panel.",
    image: images.trophyTitans,
    imageAlt: "Titans of Tech Award trophy engraved for Tinuola A. Odeyemi, Emerging Data Analyst of the Year 2025",
  },
  {
    id: "nita-2024",
    year: "2024",
    title: "Most Promising Data Analytics Professional of the Year",
    body: "10th Nigeria Technology Awards (NiTA)",
    date: "8 December 2024",
    venue: "Admiralty Conference Centre, Victoria Island, Lagos",
    text:
      "Nominated and selected in the Tech Individuals and Professionals category, which recognises people helping to move Nigeria's technology sector forward.",
    image: images.trophyNita,
    imageAlt: "Nigeria Technology Awards trophy engraved for Tinuola Adetutu Odeyemi, Most Promising Data Analytics Professional of the Year",
  },
];

export const funnel = [
  { label: "Nominations", value: 202 },
  { label: "Shortlisted", value: 88 },
  { label: "Winner", value: 1 },
];

export const press = [
  {
    outlet: "The Independent",
    date: "26 July 2025",
    title: "Tinuola Adetutu Odeyemi Wins Emerging Data Analyst of the Year at the 2025 Titans of Tech Africa Awards",
    byline: "Abisola Shojobi",
    href: "https://independent.ng/tinuola-adetutu-odeyemi-wins-emerging-data-analyst-of-the-year-at-the-2025-titans-of-tech-africa-awards/",
    kind: "News",
  },
  {
    outlet: "New Telegraph",
    date: "9 December 2025",
    title: "Tinuola Odeyemi Wins Most Promising Data Analytics Professional of the Year 2024",
    byline: "New Telegraph",
    href: "https://newtelegraphng.com/tinuola-odeyemi-wins-most-promising-data-analytics-professional-of-the-year-2024/",
    kind: "News",
  },
  {
    outlet: "Blueprint Newspapers",
    date: "12 November 2024",
    title: "Building a data validation checklist: 10 checks every analyst should perform before publishing a report",
    byline: "Written by Tinuola Odeyemi",
    href: "https://blueprint.ng/building-a-data-validation-checklist-10-checks-every-analyst-should-perform-before-publishing-a-report/",
    kind: "My article",
  },
];
