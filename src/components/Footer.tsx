import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export function Footer() {
  const { name, github, linkedin, email, x } = PORTFOLIO_DATA.personal;
  return (
    <footer className="border-t border-white/15 bg-[var(--ink)] text-white/60">
      <div className="wrap flex flex-col gap-3 pb-24 pt-8 font-mono sm:pb-8 text-xs uppercase tracking-[0.14em] sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {name} · Built with Next.js</p>
        <p className="flex gap-5">
          <a href={github} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
          <a href={x} target="_blank" rel="noopener noreferrer" className="hover:text-white">X</a>
          <a href={`mailto:${email}`} className="hover:text-white">Email</a>
          <a href="#top" className="hover:text-white">Top ↑</a>
        </p>
      </div>
    </footer>
  );
}
