"use client";

import { useEffect, useRef } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { useResumeModal } from "@/context/ResumeModalContext";
import { ArrowUpRight } from "./BrandIcons";

const { resumeUrl, resumeDriveView, resumeDrivePreview } = PORTFOLIO_DATA.personal;

export function ResumeModal() {
  const { isOpen, closeResume } = useResumeModal();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeResume();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeResume]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-stretch justify-center bg-black/70 p-0 sm:items-center sm:p-6" onClick={closeResume}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Résumé preview"
        className="flex h-full w-full max-w-4xl flex-col bg-[var(--paper)] sm:h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line-strong)] px-4 py-3">
          <p className="font-display text-lg font-extrabold uppercase">Sameer Ali · Résumé</p>
          <div className="flex items-center gap-2">
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-red px-3 py-2 text-xs">Download</a>
            <a href={resumeDriveView} target="_blank" rel="noopener noreferrer" className="btn-ghost px-3 py-2 text-xs">
              Drive <ArrowUpRight />
            </a>
            <button ref={closeRef} type="button" onClick={closeResume} className="icon-btn" aria-label="Close résumé preview">
              ✕
            </button>
          </div>
        </div>
        <iframe src={resumeDrivePreview} title="Sameer Ali résumé" className="min-h-0 w-full flex-1 bg-white" allow="autoplay" />
      </div>
    </div>
  );
}
