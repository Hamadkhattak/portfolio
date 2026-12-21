import Link from "next/link";
import { Download } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#2a2a32] bg-[#0a0a0b]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Terminal logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-mono text-sm font-semibold text-[#f4f4f8] whitespace-nowrap hover:text-[#00e5a0] transition-colors"
        >
          <span className="h-2 w-2 rounded-full bg-[#00e5a0] status-pulse shrink-0" />
          <span>
            hammad<span className="text-[#00e5a0]">@</span>portfolio
            <span className="hidden sm:inline text-[#666678]">:~$</span>
            <span className="text-[#00e5a0] cursor-blink">_</span>
          </span>
        </Link>

        {/* Nav links */}
        <nav aria-label="Primary navigation" className="flex items-center gap-3 sm:gap-5 text-xs">
          <Link
            href="/#projects"
            className="hidden sm:inline text-[#a0a0b4] hover:text-[#00e5a0] transition-colors"
          >
            /projects
          </Link>
          <Link
            href="/#skills"
            className="hidden sm:inline text-[#a0a0b4] hover:text-[#00e5a0] transition-colors"
          >
            /skills
          </Link>
          <Link
            href="/#education"
            className="hidden md:inline text-[#a0a0b4] hover:text-[#00e5a0] transition-colors"
          >
            /education
          </Link>
          <Link
            href="/#contact"
            className="hidden sm:inline text-[#a0a0b4] hover:text-[#00e5a0] transition-colors"
          >
            /contact
          </Link>
          <a
            href={SITE_CONFIG.cvUrl}
            download
            className="inline-flex items-center gap-1.5 rounded border border-[#00e5a0]/70 bg-[#00e5a0]/10 px-2.5 py-1.5 text-xs font-semibold text-[#00e5a0] hover:bg-[#00e5a0] hover:text-[#0a0a0b] transition-all whitespace-nowrap"
          >
            <Download className="h-3 w-3" />
            <span>CV.PDF</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
