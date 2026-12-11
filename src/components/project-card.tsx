import Link from "next/link";
import type { Project } from "@/data/portfolio";
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from "@/components/icons";
import { ProjectPreview } from "@/components/project-preview";
import { RlOverlayHudSandbox } from "@/components/rl-overlay-hud-sandbox";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const hasInteractiveDemo = project.interactiveDemo === "rl-overlay";
  const hasCaseStudy = Boolean(project.caseStudy);
  const isInProgress = project.status === "in-progress";
  const showFullDetails = featured || hasInteractiveDemo;
  const maxVisibleStack = showFullDetails ? 7 : 4;
  const visibleStack = project.stack.slice(0, maxVisibleStack);
  const overflowCount = project.stack.length - visibleStack.length;

  return (
    <article
      className={`group rounded-xl border border-white/[0.08] bg-[#111113] transition-all duration-200 hover:border-white/[0.16] ${
        hasInteractiveDemo
          ? "flex flex-col p-4 sm:p-5"
          : featured
            ? "grid grid-cols-1 gap-5 p-4 hover:bg-[#141417] md:grid-cols-[1.1fr_1fr] md:items-center md:gap-6 md:p-5"
            : "flex flex-col p-4 hover:bg-[#141417]"
      }`}
    >
      {hasInteractiveDemo ? (
        <RlOverlayHudSandbox />
      ) : hasCaseStudy ? (
        <Link
          href={`/projects/${project.slug}`}
          className="block rounded-lg focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111113]"
        >
          <ProjectPreview
            title={project.title}
            previewImage={project.previewImage}
            variant={project.previewVariant}
          />
        </Link>
      ) : (
        <ProjectPreview
          title={project.title}
          previewImage={project.previewImage}
          variant={project.previewVariant}
        />
      )}

      <div
        className={`flex flex-1 flex-col ${
          hasInteractiveDemo
            ? "mt-5 border-t border-white/[0.06] pt-5"
            : featured
              ? ""
              : "mt-4"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-zinc-500">
          <span className="truncate">{project.category}</span>
          <div className="flex shrink-0 items-center gap-2">
            {isInProgress ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-300">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                In Progress
              </span>
            ) : null}
            <span>{project.year}</span>
          </div>
        </div>

        <h3
          className={`mt-1.5 font-medium tracking-tight text-zinc-100 ${
            showFullDetails ? "text-lg sm:text-xl" : "text-base"
          }`}
        >
          {hasCaseStudy ? (
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
            >
              {project.title}
            </Link>
          ) : (
            <span>{project.title}</span>
          )}
        </h3>

        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-zinc-400">
          {project.summary}
        </p>

        {showFullDetails && project.metrics.length > 0 ? (
          <dl className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border border-white/[0.06] bg-[#09090B]/70 px-3 py-2"
              >
                <dt className="truncate font-mono text-[10.5px] text-zinc-500">
                  {metric.label}
                </dt>
                <dd className="mt-0.5 font-mono text-sm font-medium text-zinc-100">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        <ul
          aria-label={`${project.title} technologies`}
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {visibleStack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
            >
              {tech}
            </li>
          ))}
          {overflowCount > 0 ? (
            <li className="rounded-md border border-white/[0.05] px-1.5 py-0.5 font-mono text-[11px] text-zinc-500">
              +{overflowCount}
            </li>
          ) : null}
        </ul>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-3.5 text-xs">
          {hasCaseStudy ? (
            <Link
              href={`/projects/${project.slug}`}
              className="group/link inline-flex items-center gap-1 font-medium text-zinc-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
            >
              <span>Architecture &amp; case study</span>
              <ArrowRightIcon className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:text-zinc-200" />
            </Link>
          ) : (
            <span className="font-mono text-[11px] text-zinc-500">
              Active collaborative build · Private repository
            </span>
          )}

          {project.liveUrl || project.repoUrl ? (
            <div className="flex items-center gap-4 text-zinc-400">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/ext inline-flex items-center gap-1 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:underline"
                >
                  <span>{project.liveLabel ?? "Live"}</span>
                  <ArrowUpRightIcon className="h-3 w-3 transition-transform duration-150 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5" />
                </a>
              ) : null}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:underline"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>Code</span>
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
