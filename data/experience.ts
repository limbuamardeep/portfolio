export type ExperienceRole = {
  title: string;
  startDate: string;
  startLabel: string;
  endDate?: string;
  endLabel?: string;
};

export const experience = {
  company: "Global Square IT Pvt. Ltd.",
  location: "Kathmandu, Nepal",
  roles: [
    {
      title: "Frontend Intern",
      startDate: "2025-09",
      startLabel: "Sep 2025",
      endDate: "2025-11",
      endLabel: "Nov 2025",
    },
    {
      title: "Trainee",
      startDate: "2025-12",
      startLabel: "Dec 2025",
      endDate: "2026-05",
      endLabel: "May 2026",
    },
    {
      title: "Junior Developer",
      startDate: "2026-06",
      startLabel: "Jun 2026",
    },
  ] satisfies ExperienceRole[],
};
