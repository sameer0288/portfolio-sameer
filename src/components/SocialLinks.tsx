"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { useResumeModal } from "@/context/ResumeModalContext";
import { GithubIcon, LinkedinIcon, MailIcon, ResumeIcon, XIcon } from "./BrandIcons";

const { github, linkedin, email, x } = PORTFOLIO_DATA.personal;

/** GitHub, LinkedIn, Gmail and résumé: one click each, everywhere they appear. */
export function SocialLinks({ className = "" }: { className?: string }) {
  const { openResume } = useResumeModal();
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <a href={github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub profile" title="GitHub">
        <GithubIcon />
      </a>
      <a href={linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn profile" title="LinkedIn">
        <LinkedinIcon />
      </a>
      <a href={x} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="X (Twitter) profile" title="X / Twitter">
        <XIcon />
      </a>
      <a href={`mailto:${email}`} className="icon-btn" aria-label={`Email ${email}`} title={email}>
        <MailIcon />
      </a>
      <button type="button" onClick={() => openResume()} className="icon-btn" aria-label="Preview résumé" title="Résumé">
        <ResumeIcon />
      </button>
    </div>
  );
}
