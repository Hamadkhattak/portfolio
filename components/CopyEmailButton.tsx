"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
  variant?: "primary" | "outline" | "inline";
  className?: string;
}

export function CopyEmailButton({
  email,
  variant = "outline",
  className = "",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  }

  const base =
    "inline-flex items-center gap-2 rounded px-3.5 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer";
  const styles =
    variant === "primary"
      ? "bg-[#00e5a0] text-[#0a0a0b] hover:shadow-[0_0_18px_rgba(0,229,160,0.4)]"
      : variant === "inline"
      ? "border border-[#2a2a32] bg-[#18181d] text-[#e8e8f0] hover:border-[#00e5a0] hover:text-[#00e5a0] px-2.5 py-1.5"
      : "border border-[#2a2a32] bg-[#111114] text-[#e8e8f0] hover:border-[#00e5a0] hover:text-[#00e5a0]";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy email address ${email}`}
      className={`${base} ${styles} ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#00e5a0]" />
          <span className={variant === "primary" ? "text-[#0a0a0b]" : "text-[#00e5a0]"}>
            [COPIED ✓]
          </span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          <span>[COPY_EMAIL]</span>
        </>
      )}
    </button>
  );
}
