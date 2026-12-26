export type Project = {
  slug: string;
  name: string;
  description: string;
  stack: string[];
  repository: string;
  liveUrl?: string;
  preview: "vault" | "insights" | "agent";
  contribution?: string;
  caseStudy?: boolean;
};

export const projects: Project[] = [
  {
    slug: "secure-vault",
    name: "secure-vault",
    description:
      "A password manager that encrypts vault passwords with AES-GCM and uses a random forest model to flag phishing URLs before they are saved. Built with a Next.js frontend and a Flask API.",
    stack: ["Next.js", "Flask", "JWT", "Scrypt", "AES-GCM", "scikit-learn", "PostgreSQL"],
    repository: "https://github.com/limbuamardeep/secure-vault",
    liveUrl: "https://securevault.amardeeplimbu.com.np",
    preview: "vault",
    caseStudy: true,
  },
  {
    slug: "social-insight-engine",
    name: "social_insight_engine",
    description:
      "A team-built dashboard that classifies Facebook comments with BERTweet and generates takeaways with Gemini.",
    stack: ["React", "FastAPI", "BERTweet", "Gemini"],
    repository: "https://github.com/limbuamardeep/social_insight_engine",
    preview: "insights",
    contribution: "My contribution: frontend implementation, review, and API integration.",
  },
  {
    slug: "code-editor-ai",
    name: "code-editor-ai",
    description:
      "An AI coding agent in Python that uses OpenAI-compatible tool calls to inspect, run, and write files in a constrained calculator workspace.",
    stack: ["Python", "OpenAI-compatible tool calls"],
    repository: "https://github.com/limbuamardeep/code-editor-ai",
    preview: "agent",
  },
];
