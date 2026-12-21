import Link from "next/link";
import { SITE_CONFIG } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[#2a2a32] bg-[#0c0c0f]">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-[#8f8fa3] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="font-mono">
          <span className="text-[#00e5a0]">$</span> exit code{" "}
          <span className="text-[#f5c518]">0</span> · built with Next.js App Router,
          TypeScript &amp; Technical SEO
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/sitemap.xml" className="hover:text-[#00e5a0] transition-colors">
            sitemap.xml
          </Link>
          <Link href="/robots.txt" className="hover:text-[#00e5a0] transition-colors">
            robots.txt
          </Link>
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00e5a0] transition-colors"
          >
            GitHub ↗
          </a>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="hover:text-[#00e5a0] transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
