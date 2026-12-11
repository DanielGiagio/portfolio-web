import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAdjacentProjects,
  getCaseStudyProjects,
  getProjectBySlug,
  portfolio,
} from "@/data/portfolio";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProjectPreview } from "@/components/project-preview";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  GitHubIcon,
} from "@/components/icons";

export function generateStaticParams() {
  return getCaseStudyProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: `${project.tagline} ${project.summary}`,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      type: "article",
      url: `/projects/${project.slug}`,
      title: `${project.title} — ${portfolio.profile.name}`,
      description: project.tagline,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${portfolio.profile.name}`,
      description: project.tagline,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || !project.caseStudy) {
    notFound();
  }

  const { caseStudy } = project;
  const { previous, next } = getAdjacentProjects(project.slug);
  const hasAdjacentProjects = Boolean(previous || next);

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />

      <main
        id="main-content"
        className="mx-auto w-full max-w-[840px] flex-1 px-6 py-12 sm:px-8 sm:py-16"
      >
        <div className="animate-fade-up">
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:underline"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5" />
            <span>Back to projects</span>
          </Link>

          <header className="mt-8">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-zinc-500">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
              <span aria-hidden="true">·</span>
              <span className="text-zinc-400">{project.role}</span>
            </div>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
              {project.title}
            </h1>

            <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {project.tagline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-lg bg-[#FAFAFA] px-4 py-2 text-sm font-medium text-[#09090B] transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
                >
                  <span>{project.liveLabel ?? "Live Demo"}</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-zinc-600 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : null}

              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#111113] px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-white/[0.22] hover:bg-[#16161A] hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>View Source</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-zinc-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : null}
            </div>
          </header>
        </div>

        {/* Key Metrics */}
        <section
          aria-label="Key project metrics"
          className="animate-fade-up delay-1 mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-white/[0.08] bg-[#111113] px-4 py-3.5"
            >
              <p className="font-mono text-[11px] text-zinc-500">
                {metric.label}
              </p>
              <p className="mt-1 font-mono text-xl font-medium tracking-tight text-zinc-100">
                {metric.value}
              </p>
            </div>
          ))}
        </section>

        {/* Preview Visual */}
        <div className="animate-fade-up delay-2 mt-8">
          <ProjectPreview
            title={project.title}
            previewImage={project.previewImage}
            variant={project.previewVariant}
            size="detail"
          />
        </div>

        {/* Case Study Content */}
        <div className="animate-fade-up delay-3 mt-12 space-y-12">
          {/* Problem */}
          <section className="border-t border-white/[0.06] pt-8">
            <h2 className="font-mono text-xs font-medium tracking-wider text-zinc-400 uppercase">
              01 / The Problem
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-zinc-300">
              {caseStudy.problem}
            </p>
          </section>

          {/* Architecture */}
          <section className="border-t border-white/[0.06] pt-8">
            <h2 className="font-mono text-xs font-medium tracking-wider text-zinc-400 uppercase">
              02 / Architecture &amp; System Design
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-zinc-300">
              {caseStudy.architecture}
            </p>

            <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#111113] p-5">
              <p className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                Core Components
              </p>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-zinc-300">
                {caseStudy.architectureHighlights.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Key Technical Decisions */}
          <section className="border-t border-white/[0.06] pt-8">
            <h2 className="font-mono text-xs font-medium tracking-wider text-zinc-400 uppercase">
              03 / Key Technical Decisions
            </h2>
            <div className="mt-4 space-y-3">
              {caseStudy.decisions.map((decision) => (
                <div
                  key={decision.title}
                  className="rounded-xl border border-white/[0.08] bg-[#111113] p-5"
                >
                  <h3 className="text-sm font-medium text-zinc-100">
                    {decision.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    {decision.rationale}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Outcomes */}
          <section className="border-t border-white/[0.06] pt-8">
            <h2 className="font-mono text-xs font-medium tracking-wider text-zinc-400 uppercase">
              04 / Outcomes &amp; Impact
            </h2>
            <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-zinc-300">
              {caseStudy.outcomes.map((outcome) => (
                <li key={outcome} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/80"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Full Tech Stack */}
          <section className="border-t border-white/[0.06] pt-8">
            <h2 className="font-mono text-xs font-medium tracking-wider text-zinc-400 uppercase">
              05 / Tech Stack
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-white/[0.08] bg-[#111113] px-3 py-1 font-mono text-xs text-zinc-200"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Bottom navigation: auto-scales to Prev/Next cards once 2+ projects exist */}
        {hasAdjacentProjects ? (
          <nav
            aria-label="More projects"
            className="mt-14 grid grid-cols-1 gap-3 border-t border-white/[0.06] pt-8 sm:grid-cols-2"
          >
            {previous ? (
              <Link
                href={`/projects/${previous.slug}`}
                className="group flex flex-col rounded-xl border border-white/[0.08] bg-[#111113] p-4 transition-colors hover:border-white/[0.18] hover:bg-[#141417] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400"
              >
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500">
                  <ArrowLeftIcon className="h-3 w-3 transition-transform duration-150 group-hover:-translate-x-0.5" />
                  <span>Previous project</span>
                </span>
                <span className="mt-1 text-sm font-medium text-zinc-100 group-hover:text-white">
                  {previous.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {next ? (
              <Link
                href={`/projects/${next.slug}`}
                className="group flex flex-col items-start rounded-xl border border-white/[0.08] bg-[#111113] p-4 text-left transition-colors hover:border-white/[0.18] hover:bg-[#141417] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400 sm:items-end sm:text-right"
              >
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500">
                  <span>Next project</span>
                  <ArrowRightIcon className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
                <span className="mt-1 text-sm font-medium text-zinc-100 group-hover:text-white">
                  {next.title}
                </span>
              </Link>
            ) : null}
          </nav>
        ) : (
          <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.06] pt-8 text-xs sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/"
              className="group inline-flex items-center gap-1.5 font-mono text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:underline"
            >
              <ArrowLeftIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5" />
              <span>Back to portfolio</span>
            </Link>

            <a
              href={portfolio.profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:underline"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>More builds in progress on GitHub</span>
              <ArrowUpRightIcon className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
