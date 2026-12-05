import {
  siDocker, siDotnet, siExpress, siFastapi, siGit, siGithubactions, siGooglegemini, siGrafana, siJavascript,
  siLangchain, siLinux, siMilvus, siMongodb, siMysql, siNextdotjs, siNodedotjs, siPostgresql, siPython, siReact,
  siRedis, siRedux, siTailwindcss, siTypescript, siClaude,
} from "simple-icons";
import { GlitchText } from "./motion/GlitchText";

type Tech = { name: string; path?: string; hex?: string; letters?: string };
const icon = (name: string, si: { path: string; hex: string }): Tech => ({ name, path: si.path, hex: si.hex });

// Brand logos from simple-icons (CC0). C#, AWS and Azure aren't in that set, so they get lettered tiles.
const ROW_1: Tech[] = [
  icon("React", siReact), icon("Next.js", siNextdotjs), icon("TypeScript", siTypescript), icon("JavaScript", siJavascript),
  icon("Node.js", siNodedotjs), icon("Express", siExpress), icon("Python", siPython), icon("FastAPI", siFastapi),
  icon(".NET", siDotnet), { name: "C#", letters: "C#" }, icon("Tailwind CSS", siTailwindcss), icon("Redux", siRedux),
];
const ROW_2: Tech[] = [
  icon("PostgreSQL", siPostgresql), icon("MySQL", siMysql), icon("MongoDB", siMongodb), icon("Redis", siRedis),
  icon("Milvus", siMilvus), icon("Docker", siDocker), { name: "AWS", letters: "AWS" }, { name: "Azure", letters: "Az" },
  icon("GitHub Actions", siGithubactions), icon("Linux", siLinux), icon("Git", siGit), icon("Grafana", siGrafana),
  icon("LangChain", siLangchain), icon("Claude", siClaude), icon("Gemini", siGooglegemini),
];

function Logo({ t }: { t: Tech }) {
  return (
    <li className="group/logo relative flex w-28 shrink-0 flex-col items-center gap-3 sm:w-36" title={t.name}>
      {t.path ? (
        <svg
          viewBox="0 0 24 24"
          className="h-11 w-11 fill-[var(--ink)] transition-[fill,transform] duration-300 group-hover/logo:-translate-y-1 group-hover/logo:fill-[var(--brand)] sm:h-14 sm:w-14"
          style={{ ["--brand" as string]: `#${t.hex}` }}
          aria-hidden="true"
        >
          <path d={t.path} />
        </svg>
      ) : (
        <span className="flex h-11 w-11 items-center justify-center bg-[var(--ink)] font-display text-base font-extrabold text-[var(--paper)] transition-transform duration-300 group-hover/logo:-translate-y-1 sm:h-14 sm:w-14 sm:text-lg" aria-hidden="true">
          {t.letters}
        </span>
      )}
      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)] opacity-0 transition-opacity duration-300 group-hover/logo:opacity-100">
        {t.name}
      </span>
    </li>
  );
}

function Row({ items, reverse = false }: { items: Tech[]; reverse?: boolean }) {
  return (
    <div className="marquee overflow-hidden py-3">
      <div className={`marquee-track flex w-max ${reverse ? "reverse" : ""}`}>
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0" aria-hidden={copy === 1 ? true : undefined}>
            {items.map((t) => <Logo key={t.name} t={t} />)}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** "My stack": two rows of logos drifting in opposite directions; pauses on hover. */
export function StackSection() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="border-b border-[var(--line-strong)] py-20 sm:py-24">
      <div className="wrap text-center" data-reveal="">
        <h2 id="stack-title" className="display text-5xl sm:text-7xl">
          <GlitchText text="My stack" />
        </h2>
        <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-[var(--ink-2)]">
          The languages, frameworks and tools I use to build and ship products, from front end to model.
        </p>
      </div>
      <div className="mt-12 space-y-4" data-reveal="" style={{ ["--d" as string]: "150ms" }}>
        <Row items={ROW_1} />
        <Row items={ROW_2} reverse />
      </div>
    </section>
  );
}
