import { DecryptText } from "@/components/DecryptText";
import { ProjectList } from "@/components/ProjectList";
import { projects } from "@/data/projects";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Projects",
  description:
    "Explore full-stack, security, applied AI, and machine learning projects by Amardeep Limbu.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="page-width rise-in py-14 md:py-20">
      <header className="max-w-2xl pb-10">
        <h1 className="page-title">
          <DecryptText text="Projects" />
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted">
          A small collection of personal and team projects across frontend
          development, APIs, and machine learning.
        </p>
      </header>
      <ProjectList projects={projects} preloadFirst />
    </div>
  );
}
