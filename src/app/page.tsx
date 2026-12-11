import { portfolio } from "@/data/portfolio";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CopyEmailButton } from "@/components/copy-email-button";
import { ProjectCard } from "@/components/project-card";
import {
  ArrowUpRightIcon,
  FileTextIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/icons";

function buildPersonJsonLd() {
  const { profile, site, education, skillGroups } = portfolio;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: site.description,
    url: site.url,
    email: `mailto:${profile.email}`,
    sameAs: [profile.socials.github, profile.socials.linkedin],
    alumniOf: education.map((ed) => ({
      "@type": "EducationalOrganization",
      name: ed.institution,
      url: ed.institutionUrl,
    })),
    knowsLanguage: ["English", "Portuguese"],
    knowsAbout: skillGroups.flatMap((group) => group.items),
  };
  return JSON.stringify(jsonLd).replace(/</g, "\\u003c");
}

function formatSectionIndex(index: number): string {
  return String(index).padStart(2, "0");
}

export default function HomePage() {
  const {
    profile,
    projects,
    aiPillars,
    experience,
    education,
    credentials,
    skillGroups,
  } = portfolio;
  const personJsonLd = buildPersonJsonLd();

  const hasExperience = experience.length > 0;
  const interactiveProjects = projects.filter((p) => Boolean(p.interactiveDemo));
  const standardProjects = projects.filter((p) => !p.interactiveDemo);

  let sectionCounter = 1;
  const projectsIndex = formatSectionIndex(sectionCounter++);
  const aiIndex = formatSectionIndex(sectionCounter++);
  const experienceIndex = hasExperience
    ? formatSectionIndex(sectionCounter++)
    : null;
  const educationIndex = formatSectionIndex(sectionCounter++);
  const stackIndex = formatSectionIndex(sectionCounter++);
  const contactIndex = formatSectionIndex(sectionCounter++);

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: personJsonLd }}
      />

      <SiteHeader />

      <main
        id="main-content"
        className="mx-auto w-full max-w-[840px] flex-1 px-6 sm:px-8"
      >
        {/* Hero */}
        <section className="animate-fade-up pt-14 pb-16 sm:pt-22 sm:pb-20">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
            {profile.availability.active ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-[#111113] px-3 py-1 font-mono text-[11px] text-zinc-200">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {profile.availability.label}
              </span>
            ) : null}
            <span className="font-mono text-[11px] text-zinc-500">
              {profile.location}
            </span>
          </div>

          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-[42px] sm:leading-[1.12]">
            {profile.name}
          </h1>

          <p className="mt-2.5 text-lg font-normal tracking-tight text-zinc-300 sm:text-xl">
            {profile.headline}
          </p>

          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-400">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#FAFAFA] px-4 py-2 text-sm font-medium text-[#09090B] transition-colors duration-150 hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
            >
              <FileTextIcon className="h-3.5 w-3.5" />
              <span>View Resume</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5 text-zinc-600 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <CopyEmailButton email={profile.email} />

            <div className="flex items-center gap-2 sm:ml-1">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#111113] px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-white/[0.18] hover:bg-[#16161A] hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#111113] px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-white/[0.18] hover:bg-[#16161A] hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </section>

        {/* Selected Projects */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="animate-fade-up delay-1 scroll-mt-20 border-t border-white/[0.06] py-14"
        >
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2
              id="projects-heading"
              className="font-mono text-xs font-medium tracking-wider text-zinc-400 uppercase"
            >
              {projectsIndex} / Selected Projects
            </h2>
            <p className="text-xs text-zinc-500">
              Try the interactive HUD or inspect architecture &amp; trade-offs
            </p>
          </div>

          <div className="mt-6 space-y-4">
            {interactiveProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} featured />
            ))}

            {standardProjects.length === 1 ? (
              <ProjectCard project={standardProjects[0]} featured />
            ) : standardProjects.length > 1 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {standardProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            ) : null}
          </div>
        </section>

        {/* AI Engineering Focus */}
        <section
          id="ai"
          aria-labelledby="ai-heading"
          className="animate-fade-up delay-2 scroll-mt-20 border-t border-white/[0.06] py-14"
        >
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2
              id="ai-heading"
              className="font-mono text-xs font-medium tracking-wider text-zinc-400 uppercase"
            >
              {aiIndex} / AI Engineering Focus
            </h2>
            <p className="text-xs text-zinc-500">
              Practical LLM architecture, retrieval, and local inference
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-3">
            {aiPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col rounded-xl border border-white/[0.08] bg-[#111113] p-5 transition-colors duration-150 hover:border-white/[0.16]"
              >
                <span className="font-mono text-[11px] text-zinc-500">
                  {pillar.index}
                </span>
                <h3 className="mt-2 text-[15px] font-medium tracking-tight text-zinc-100">
                  {pillar.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-zinc-400">
                  {pillar.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3.5">
                  {pillar.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-white/[0.07] bg-[#09090B]/80 px-2 py-0.5 font-mono text-[10.5px] text-zinc-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Optional Experience Timeline */}
        {hasExperience && experienceIndex ? (
          <section
            id="experience"
            aria-labelledby="experience-heading"
            className="animate-fade-up delay-2 scroll-mt-20 border-t border-white/[0.06] py-14"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="experience-heading"
                className="font-mono text-xs font-medium tracking-wider text-zinc-400 uppercase"
              >
                {experienceIndex} / Experience
              </h2>
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:underline"
              >
                <span>Full resume PDF</span>
                <ArrowUpRightIcon className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <ol className="mt-8 space-y-10">
              {experience.map((item) => (
                <li
                  key={`${item.company}-${item.period}`}
                  className="group grid grid-cols-1 gap-2 sm:grid-cols-[164px_1fr] sm:gap-8"
                >
                  <div className="flex flex-col gap-0.5 pt-0.5">
                    <span className="font-mono text-xs text-zinc-400">
                      {item.period}
                    </span>
                    <span className="text-xs text-zinc-500">{item.location}</span>
                  </div>

                  <div className="relative sm:border-l sm:border-white/[0.08] sm:pl-7">
                    <span
                      aria-hidden="true"
                      className="hidden sm:block absolute -left-[4.5px] top-[7px] h-2 w-2 rounded-full border border-zinc-600 bg-[#09090B] transition-colors group-hover:border-zinc-200 group-hover:bg-zinc-200"
                    />

                    <h3 className="text-[15px] font-medium tracking-tight text-zinc-100">
                      {item.role}{" "}
                      <span className="text-zinc-500">·</span>{" "}
                      {item.companyUrl ? (
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-zinc-200 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400 rounded-sm"
                        >
                          {item.company}
                          <ArrowUpRightIcon className="h-3 w-3 text-zinc-500" />
                        </a>
                      ) : (
                        <span className="text-zinc-200">{item.company}</span>
                      )}
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                      {item.summary}
                    </p>

                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-300/90">
                      {item.highlights.map((bullet) => (
                        <li key={bullet} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <ul
                      aria-label={`${item.company} technologies`}
                      className="mt-4 flex flex-wrap gap-1.5"
                    >
                      {item.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {/* Education & Credentials */}
        <section
          id="education"
          aria-labelledby="education-heading"
          className="animate-fade-up delay-3 scroll-mt-20 border-t border-white/[0.06] py-14"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="education-heading"
              className="font-mono text-xs font-medium tracking-wider text-zinc-400 uppercase"
            >
              {educationIndex} / Education &amp; Credentials
            </h2>
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:underline"
            >
              <span>Full resume PDF</span>
              <ArrowUpRightIcon className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="mt-6 space-y-4">
            {education.map((item) => (
              <div
                key={`${item.institution}-${item.period}`}
                className="rounded-xl border border-white/[0.08] bg-[#111113] p-5 sm:p-6"
              >
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-[175px_1fr] sm:gap-8">
                  <div className="flex flex-col gap-0.5 pt-0.5">
                    <span className="font-mono text-xs text-zinc-300">
                      {item.period}
                    </span>
                    <span className="text-xs text-zinc-500">
                      {item.location}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-medium tracking-tight text-zinc-100">
                      {item.program}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400">
                      {item.institutionUrl ? (
                        <a
                          href={item.institutionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-zinc-200 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400 rounded-sm"
                        >
                          {item.institution}
                          <ArrowUpRightIcon className="h-3 w-3 text-zinc-500" />
                        </a>
                      ) : (
                        <span className="text-zinc-200">{item.institution}</span>
                      )}{" "}
                      <span className="text-zinc-600">·</span>{" "}
                      <span>{item.credential}</span>
                    </p>

                    <div className="mt-4">
                      <p className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                        Relevant Coursework
                      </p>
                      <ul className="mt-2.5 flex flex-wrap gap-1.5">
                        {item.coursework.map((course) => (
                          <li
                            key={course}
                            className="rounded-md border border-white/[0.07] bg-[#09090B]/80 px-2.5 py-1 text-xs text-zinc-300"
                          >
                            {course}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {credentials.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {credentials.map((group) => (
                  <div
                    key={group.label}
                    className="rounded-xl border border-white/[0.08] bg-[#111113] px-5 py-4"
                  >
                    <p className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                      {group.label}
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-zinc-300">
                      {group.items.map((entry) => (
                        <li key={entry}>{entry}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        {/* Technical Stack */}
        <section
          id="stack"
          aria-labelledby="stack-heading"
          className="animate-fade-up delay-3 scroll-mt-20 border-t border-white/[0.06] py-14"
        >
          <h2
            id="stack-heading"
            className="font-mono text-xs font-medium tracking-wider text-zinc-400 uppercase"
          >
            {stackIndex} / Technical Stack
          </h2>

          <div className="mt-6 divide-y divide-white/[0.06] rounded-xl border border-white/[0.08] bg-[#111113]">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="grid grid-cols-1 gap-3 px-5 py-4 sm:grid-cols-[190px_1fr] sm:items-center sm:gap-6"
              >
                <h3 className="font-mono text-xs font-medium text-zinc-400">
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-white/[0.07] bg-[#09090B]/80 px-2.5 py-1 text-xs text-zinc-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="animate-fade-up delay-4 scroll-mt-20 border-t border-white/[0.06] py-14 pb-20"
        >
          <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                id="contact-heading"
                className="font-mono text-xs font-medium tracking-wider text-zinc-400 uppercase"
              >
                {contactIndex} / Contact
              </h2>
              {profile.availability.active ? (
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {profile.availability.detail}
                </span>
              ) : null}
            </div>

            <p className="mt-4 text-lg font-medium tracking-tight text-zinc-100 sm:text-xl">
              Let&apos;s connect.
            </p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">
              I&apos;m actively looking for Software Engineering Co-op,
              Internship, and upcoming New-Grad roles across full-stack,
              systems, and applied AI (Toronto / Remote). Email is the quickest
              way to reach me.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#FAFAFA] px-4 py-2 text-sm font-medium text-[#09090B] transition-colors duration-150 hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111113]"
              >
                <MailIcon className="h-3.5 w-3.5" />
                <span>Send Email</span>
              </a>

              <CopyEmailButton email={profile.email} />

              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#09090B]/70 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-white/[0.18] hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRightIcon className="h-3 w-3 text-zinc-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#09090B]/70 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-white/[0.18] hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRightIcon className="h-3 w-3 text-zinc-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
