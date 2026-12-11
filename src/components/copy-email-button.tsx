"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/icons";

interface CopyEmailButtonProps {
  email: string;
  label?: string;
  className?: string;
}

export function CopyEmailButton({
  email,
  label,
  className = "",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      setCopied(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      // Fall back to mailto if clipboard access is blocked
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email copied to clipboard" : `Copy email address ${email}`}
      className={`group inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] ${
        copied
          ? "border-emerald-500/35 bg-emerald-500/[0.08] text-emerald-300"
          : "border-white/[0.1] bg-[#111113] text-zinc-200 hover:border-white/[0.22] hover:bg-[#16161A] hover:text-zinc-50"
      } ${className}`}
    >
      <span className="relative flex h-3.5 w-3.5 items-center justify-center">
        {copied ? (
          <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
        ) : (
          <CopyIcon className="h-3.5 w-3.5 text-zinc-400 transition-colors group-hover:text-zinc-200" />
        )}
      </span>
      <span aria-live="polite" className="font-mono text-xs tracking-tight">
        {copied ? "Copied email" : (label ?? email)}
      </span>
    </button>
  );
}
