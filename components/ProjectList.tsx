import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { DecryptText } from "@/components/DecryptText";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { cn } from "@/lib/utils";

type HeadingLevel = "h2" | "h3";

function ProjectItem({
  project,
  featured,
  preload,
  headingLevel: Heading,
}: {
  project: Project;
  featured: boolean;
  preload: boolean;
  headingLevel: HeadingLevel;
}) {
  const artwork = <ProjectArtwork kind={project.preview} preload={preload} />;

  return (
    <article className={cn("group min-w-0", featured && "items-center gap-10 md:col-span-2 md:grid md:grid-cols-[1.3fr_1fr]")}>
      {project.caseStudy ? (
        // The text link below is the accessible route to the same page.
        <Link href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true" className="block">
          {artwork}
        </Link>
      ) : (
        artwork
      )}
      <div className={cn("mt-5", featured && "md:mt-0")}>
        <Heading
          className={cn(
            "font-semibold tracking-tight",
            featured ? "text-3xl" : "text-xl",
          )}
        >
          <DecryptText text={project.name} />
        </Heading>
        <div className="mt-3">
          <p className="max-w-xl leading-7 text-muted">{project.description}</p>
          {project.contribution && (
            <p className="mt-3 max-w-xl leading-7">{project.contribution}</p>
          )}
          <p className="mt-4 text-sm leading-6">
            <span className="sr-only">Technology stack: </span>
            {project.stack.join("\u00a0· ")}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1">
            {project.caseStudy && (
              <Link href={`/projects/${project.slug}`} className="text-link">
                Case study <ArrowRight aria-hidden="true" />
              </Link>
            )}
            <a
              href={project.liveUrl ?? project.repository}
              target="_blank"
              rel="noreferrer"
              className="text-link"
              aria-label={
                project.liveUrl
                  ? `Live site for ${project.name}`
                  : `Repository for ${project.name} on GitHub`
              }
            >
              {project.liveUrl ? "Live site" : "Repository"}
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectList({
  projects,
  headingLevel = "h2",
  preloadFirst = false,
}: {
  projects: Project[];
  headingLevel?: HeadingLevel;
  preloadFirst?: boolean;
}) {
  return (
    <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 md:gap-y-16">
      {projects.map((project, index) => (
        <ProjectItem
          key={project.slug}
          project={project}
          featured={index === 0}
          preload={preloadFirst && index === 0}
          headingLevel={headingLevel}
        />
      ))}
    </div>
  );
}
