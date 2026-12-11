import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArrowLeftIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />

      <main
        id="main-content"
        className="mx-auto flex w-full max-w-[840px] flex-1 flex-col justify-center px-6 py-24 sm:px-8"
      >
        <p className="font-mono text-xs text-zinc-500">404 / NOT FOUND</p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
          The link may be outdated or the project route could have moved. Head
          back to the portfolio overview.
        </p>

        <div className="mt-6">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-lg bg-[#FAFAFA] px-4 py-2 text-sm font-medium text-[#09090B] transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-300"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5" />
            <span>Back to portfolio</span>
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
