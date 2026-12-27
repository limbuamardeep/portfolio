import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CipherDemo } from "@/components/CipherDemo";
import { ContactSection } from "@/components/ContactSection";
import { ProjectList } from "@/components/ProjectList";
import { SkillList } from "@/components/SkillList";
import { Timeline } from "@/components/Timeline";
import { WriteupList } from "@/components/WriteupList";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { getWriteups } from "@/lib/writeups";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Amardeep Limbu",
  description:
    "Amardeep Limbu is a junior full-stack developer in Kathmandu building web applications, APIs, security tools, and applied AI projects.",
  path: "/",
});

export default async function HomePage() {
  const writeups = (await getWriteups()).slice(0, 3);

  return (
    <>
      <section
        className="page-width rise-in grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.15fr_1fr]"
        aria-labelledby="intro-heading"
      >
        <div>
          <h1 id="intro-heading" className="hero-title">
            Hi, I&apos;m <br />
            Amardeep Limbu.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-pretty text-muted">
            A junior developer in Kathmandu, building web apps from the
            interface to the API.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="#work" className="button-primary max-sm:w-full max-sm:justify-center">
              View my work <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/contact" className="text-link">
              Get in touch
            </Link>
            <a
              href="/amardeep-limbu-cv.pdf"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              View CV <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <CipherDemo />
      </section>

      <section
        id="about"
        className="page-width grid scroll-mt-16 gap-6 py-14 md:py-20 lg:grid-cols-[1fr_3fr]"
        aria-labelledby="about-heading"
      >
        <h2 id="about-heading" className="section-title">
          About me
        </h2>
        <div className="max-w-2xl">
          <p className="text-xl leading-9 font-medium tracking-tight md:text-2xl md:leading-10">
            I started in <span className="redacted">frontend development</span>{" "}
            and now build <span className="redacted">across the stack</span>,
            from interfaces to APIs and{" "}
            <span className="redacted">small AI tools</span>. I like making
            software that is genuinely useful.
          </p>
          <p className="mt-6 leading-7 text-muted">
            I work at {experience.company} in Kathmandu, where I went from
            frontend intern to junior developer. My BSc CSIT final-year project
            became{" "}
            <Link
              href="/projects/secure-vault"
              className="text-foreground underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
            >
              secure-vault
            </Link>
            , a full-stack app with its own machine learning model. I&apos;ve also built a small AI coding agent to learn how
            LLM tool calling works.
          </p>
        </div>
      </section>

      <section
        id="work"
        className="page-width scroll-mt-16 py-14 md:py-20"
        aria-labelledby="work-heading"
      >
        <h2 id="work-heading" className="section-title reveal mb-8">
          Projects
        </h2>
        <ProjectList projects={projects} headingLevel="h3" />
      </section>

      <section
        id="skills"
        className="scroll-mt-16 py-14 md:py-20"
        aria-labelledby="skills-heading"
      >
        <div className="page-width">
          <h2 id="skills-heading" className="section-title reveal mb-8 md:mb-10">
            Skills
          </h2>
          <SkillList />
        </div>
      </section>

      <section
        id="experience"
        className="page-width grid scroll-mt-16 gap-6 pt-14 pb-8 md:pt-20 md:pb-10 lg:grid-cols-[1fr_3fr]"
        aria-labelledby="experience-heading"
      >
        <div className="reveal">
          <h2 id="experience-heading" className="section-title">
            Experience
          </h2>
          <p className="mt-3 text-muted">{experience.company}</p>
          <p className="text-sm leading-6 text-muted">{experience.location}</p>
        </div>
        <Timeline
          items={experience.roles.toReversed().map((role) => ({
            title: role.title,
            period: `${role.startLabel} – ${role.endLabel ?? "Present"}`,
            current: !role.endLabel,
          }))}
        />
      </section>

      <section
        id="education"
        className="page-width grid scroll-mt-16 gap-6 pt-8 pb-14 md:pt-10 md:pb-20 lg:grid-cols-[1fr_3fr]"
        aria-labelledby="education-heading"
      >
        <h2 id="education-heading" className="section-title reveal">
          Education
        </h2>
        <Timeline
          items={education.map((item) => ({
            title: item.program,
            detail: [item.institution, item.affiliation].filter(Boolean).join(", "),
            period: item.period.replace(" - ", " – "),
          }))}
        />
      </section>

      {writeups.length > 0 && (
        <section className="page-width py-14 md:py-20" aria-labelledby="writing-heading">
          <div className="reveal mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
            <h2 id="writing-heading" className="section-title">
              Latest writing
            </h2>
            <Link href="/writeups" className="text-link">
              All writeups <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <WriteupList writeups={writeups} headingLevel="h3" />
        </section>
      )}

      <ContactSection />
    </>
  );
}
