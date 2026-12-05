import { PORTFOLIO_DATA } from "@/data/portfolio-data";

/** Production URL. Set NEXT_PUBLIC_SITE_URL when the site moves to a custom domain. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://sameerxdev.netlify.app").replace(/\/$/, "");

const P = PORTFOLIO_DATA.personal;

export const SEO = {
  title: "Sameer Ali | Full Stack Developer, AI Developer & SDE",
  shortTitle: "Sameer Ali — Full Stack & AI Developer",
  description:
    "Sameer Ali is a Full Stack Developer and AI Developer (SDE) with 3.5+ years in React, Next.js, Node.js, Python, .NET and RAG. Ex-TCS. Open to relocate.",
  keywords: [
    "Sameer Ali", "Sameer Ali developer", "Sameer Ali full stack developer", "Sameer Ali AI developer",
    "Full Stack Developer", "AI Developer", "GenAI Developer", "Software Development Engineer", "SDE",
    "React developer", "Next.js developer", "Node.js developer", "Python FastAPI developer", ".NET developer",
    "RAG", "LLM", "vector search", "Milvus", "PostgreSQL", "Full Stack Developer India",
  ],
};

/** schema.org Person + ProfilePage + WebSite: what Google reads to build a profile / knowledge panel. */
export function personJsonLd() {
  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: P.name,
    url: SITE_URL,
    image: `${SITE_URL}${P.avatarUrl}`,
    jobTitle: "Full Stack Developer",
    description: SEO.description,
    email: `mailto:${P.email}`,
    address: { "@type": "PostalAddress", addressCountry: "IN" },
    hasOccupation: [
      { "@type": "Occupation", name: "Full Stack Developer" },
      { "@type": "Occupation", name: "AI Developer" },
      { "@type": "Occupation", name: "Software Development Engineer" },
    ],
    worksFor: { "@type": "Organization", name: "Techdome" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Anand International College of Engineering (RTU), Jaipur" },
    knowsAbout: [
      "Full stack development", "React", "Next.js", "TypeScript", "Node.js", "Python", "FastAPI", "C#", ".NET",
      "PostgreSQL", "Redis", "Retrieval-augmented generation", "Large language models", "Vector search", "Milvus",
    ],
    sameAs: [P.github, P.linkedin, P.x],
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: SEO.title,
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: P.name,
        publisher: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };
}
