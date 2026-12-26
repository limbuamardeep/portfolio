export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Backend and APIs",
    items: ["Python", "Flask", "FastAPI", "REST API integration", "JWT", "AES-GCM", "Scrypt"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL"],
  },
  {
    category: "AI and machine learning",
    items: ["scikit-learn", "Random forest", "Logistic regression", "LLM tool calling"],
  },
];
