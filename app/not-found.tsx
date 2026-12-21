import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center space-y-5">
      <div className="rounded-lg border border-[#2a2a32] bg-[#111114] p-8 w-full space-y-4">
        <div className="text-xs text-[#ff5f56] tracking-wider">
          ERROR 404 // ROUTE_NOT_FOUND
        </div>
        <h1 className="font-display text-3xl font-extrabold text-[#f4f4f8]">
          &gt; ENOENT<span className="text-[#00e5a0] cursor-blink">_</span>
        </h1>
        <p className="text-xs sm:text-sm text-[#8f8fa3]">
          The requested path does not exist on this server.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded bg-[#00e5a0] px-4 py-2 text-xs font-bold text-[#0a0a0b] hover:shadow-[0_0_16px_rgba(0,229,160,0.4)] transition-all"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            cd ~ (back home)
          </Link>
        </div>
      </div>
    </div>
  );
}
