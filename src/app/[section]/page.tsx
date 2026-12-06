import type { Metadata } from "next";
import HomePage from "../page";
import { SECTIONS } from "@/lib/sections";

// /work, /about, /chapters… are the same one-page site, opened at that section.
export const dynamicParams = false; // anything else is a 404

export function generateStaticParams() {
  return SECTIONS.map((s) => ({ section: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params;
  const s = SECTIONS.find((x) => x.id === section);
  // Same content as the home page, so the canonical URL stays "/" (no duplicate pages in Google).
  return { title: s?.title ?? "Sameer Ali", alternates: { canonical: "/" } };
}

export default HomePage;
