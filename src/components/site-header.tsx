import Link from "next/link";
import { portfolio } from "@/data/portfolio";
import { ArrowUpRightIcon } from "@/components/icons";

const NAV_ITEMS = [
  { label: "Projects", href: "/#projects" },
  { label: "AI", href: "/#ai" },
  ...(portfolio.experience.length > 0
    ? [{ label: "Experience", href: "/#experience" }]
    : []),
  { label: "Education", href: "/#education" },
  { label: "Stack", href: "/#stack" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#09090B]/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[840px] items-center justify-between px-6 sm:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-sm font-medium tracking-tight text-zinc-100 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] rounded-sm"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-white/[0.12] bg-[#111113] font-mono text-[11px] font-medium text-zinc-200 transition-colors group-hover:border-white/[0.24]">
            {portfolio.profile.monogram}
          </span>
          <span>{portfolio.profile.name}</span>
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-1 sm:gap-2">
          <div className="hidden items-center gap-1 sm:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-2.5 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <a
            href={portfolio.profile.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="group ml-1 inline-flex items-center gap-1 rounded-md border border-white/[0.12] bg-[#111113] px-2.5 py-1.5 font-mono text-xs text-zinc-200 transition-all duration-150 hover:border-white/[0.24] hover:bg-[#16161A] hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400"
          >
            <span>Resume</span>
            <ArrowUpRightIcon className="h-3 w-3 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200" />
          </a>
        </nav>
      </div>
    </header>
  );
}
