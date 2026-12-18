export const PROJECTS = [
  {
    id: "circolife",
    note: "Cool job. Literally. Gotta read.",
    title: "Circolife — From device monitor to operational command center",
    tags: ["Enterprise", "B2B", "Mobile"],
    body: "Redesigned the IA for enterprise AC fleets. Now used by 4,600+ operators, with 1 in 4 sessions running a bulk device action.",
    image: "/images/projects/circolife.png?v=3",
  },
  {
    id: "airexpert",
    note: "‘I love filling forms!’ said no one ever",
    title: "AirExpert — The Form Was the Flaw",
    tags: ["Field Ops", "Internal Tool", "Mobile"],
    body: "Manual follow-up on field submissions dropped from ~60% to 15–20%.",
    image: "/images/projects/airexpert.png?v=3",
  },
  {
    id: "justgofix",
    note: "Tap. Book. Relax.",
    title: "Just Go Fix — Designing Trust From Zero",
    tags: ["Home Services", "B2C", "Mobile"],
    body: "Designed a home services booking app, building first-time user trust in a market still finding its shape.",
    image: "/images/projects/justgofix.png?v=3",
  },
];

/** Project ids that open a full case study page */
export const CASE_STUDY_IDS = new Set(["circolife", "airexpert", "justgofix"]);

export function hasCaseStudy(id) {
  return CASE_STUDY_IDS.has(id);
}

export function otherCaseStudies(currentId) {
  return PROJECTS.filter((project) => project.id !== currentId);
}