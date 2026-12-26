export type Education = {
  program: string;
  institution: string;
  affiliation?: string;
  period: string;
};

export const education: Education[] = [
  {
    program: "BSc CSIT",
    institution: "National College of Computer Studies",
    affiliation: "Tribhuvan University",
    period: "2022 - 2026",
  },
  {
    program: "+2 Science",
    institution: "Kathmandu Model College",
    period: "2019 - 2021",
  },
];
