/** Sections reachable by a clean URL (/work, /about…). "top" is the home page, "/". */
export const SECTIONS = [
  { id: "stack", title: "My stack" },
  { id: "freelance", title: "Freelance work" },
  { id: "work", title: "Selected work" },
  { id: "chapters", title: "Experience" },
  { id: "skills", title: "Skills" },
  { id: "about", title: "About" },
  { id: "resume", title: "Résumé" },
  { id: "connect", title: "Let's connect" },
  { id: "contact", title: "Contact" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"] | "top";

export const pathFor = (id: SectionId) => (id === "top" ? "/" : `/${id}`);

export function idForPath(pathname: string): SectionId | null {
  const seg = pathname.replace(/\/+$/, "").slice(1);
  if (seg === "") return "top";
  return SECTIONS.some((s) => s.id === seg) ? (seg as SectionId) : null;
}
