import { portfolio } from "@/data/portfolio";
import { ArrowUpIcon } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-[840px] flex-col gap-3 px-6 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-mono">
          © {portfolio.site.copyrightYear} {portfolio.profile.name}
        </p>
        <div className="flex items-center gap-5">
          <span>Next.js · TypeScript · Tailwind CSS</span>
          <a
            href="#top"
            className="group inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400 rounded-sm"
          >
            <span>Top</span>
            <ArrowUpIcon className="h-3 w-3 transition-transform duration-150 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
