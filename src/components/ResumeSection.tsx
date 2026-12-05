"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { useResumeModal } from "@/context/ResumeModalContext";
import { ArrowUpRight } from "./BrandIcons";

const { resumeUrl, resumeDriveView, resumeDrivePreview } = PORTFOLIO_DATA.personal;

export function ResumeSection() {
  const { openResume } = useResumeModal();
  return (
    <section id="resume" aria-labelledby="resume-title" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div data-reveal="">
          <p className="kicker">Résumé</p>
          <h2 id="resume-title" className="display mt-5 text-5xl sm:text-7xl">One page. Every number checks out.</h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-[var(--ink-2)]">
            The same record as this site, on one page. Preview it here, open it in Google Drive, or download the PDF.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <button type="button" onClick={() => openResume()} className="btn-red">Preview full screen</button>
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">Download PDF</a>
          </div>
          <a href={resumeDriveView} target="_blank" rel="noopener noreferrer" className="ulink mt-6 inline-flex items-center gap-1.5 font-mono text-xs uppercase">
            Open in Google Drive <ArrowUpRight />
          </a>
        </div>

        <div className="border border-[var(--line-strong)] bg-white">
          <iframe
            src={resumeDrivePreview}
            title="Sameer Ali résumé preview"
            loading="lazy"
            className="block h-[560px] w-full sm:h-[720px]"
            allow="autoplay"
          />
        </div>
      </div>
    </section>
  );
}
