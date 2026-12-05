import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

test("Personal info matches the résumé", () => {
  const p = PORTFOLIO_DATA.personal;
  assert.equal(p.name, "Sameer Ali");
  assert.equal(p.email, "sameersheikh0288@gmail.com");
  assert.equal(p.phone, "+91 8306690288");
  assert.equal(p.github, "https://github.com/sameer0288");
  assert.equal(p.linkedin, "https://www.linkedin.com/in/sameer0288/");
  assert.equal(p.years, "3.5+");
  assert.ok(p.resumeDrivePreview.endsWith("/preview"));
});

test("Featured projects carry the verified links and numbers", () => {
  const byId = Object.fromEntries(PORTFOLIO_DATA.projects.map((p) => [p.id, p]));
  assert.equal(byId["kuanta-ai"].liveUrl, "https://kuanta.ai/");
  assert.ok(byId["kuanta-ai"].built.some((b) => b.includes("10M+") && b.includes("Milvus")));
  assert.equal(byId["mprar-crm"].liveUrl, "https://mprar.com/");
  assert.ok(byId["mprar-crm"].impact.includes("28 companies"));
  assert.equal(byId["growza"].liveUrl, "https://www.growza.me/");
  assert.equal(byId["slotsync"].githubUrl, "https://github.com/sameer0288/SlotSync");
  assert.ok(byId["slotsync"].stack.includes("C#"));
});

test("Every project index is unique and every link is https", () => {
  const indexes = PORTFOLIO_DATA.projects.map((p) => p.index);
  assert.equal(new Set(indexes).size, indexes.length);
  const urls = [...PORTFOLIO_DATA.projects, ...PORTFOLIO_DATA.moreProjects].flatMap((p) => [p.liveUrl, p.githubUrl]).filter(Boolean) as string[];
  for (const u of urls) assert.ok(u.startsWith("https://"), u);
});

test("Experience reflects the verified roles, latest first, with MPRAR as current freelance", () => {
  assert.deepEqual(PORTFOLIO_DATA.experience.map((e) => e.id), ["techdome", "mprar", "kuanta", "tcs", "markoknow"]);
  const mprar = PORTFOLIO_DATA.experience.find((e) => e.id === "mprar");
  assert.equal(mprar?.period, "Feb 2026 — Present");
  assert.equal(mprar?.freelance, true);
  assert.equal(mprar?.current, true);
  assert.equal(PORTFOLIO_DATA.projects[0].id, "mprar-crm", "MPRAR leads the project list");
  assert.equal(PORTFOLIO_DATA.projects[0].current, true);
});

test("Résumé PDFs exist on disk", () => {
  for (const rel of ["public/Sameer_Ali_Resume.pdf", "public/assets/Sameer-Ali-Resume.pdf"]) {
    const file = path.join(process.cwd(), rel);
    assert.ok(fs.existsSync(file), rel);
    assert.ok(fs.statSync(file).size > 100000, `${rel} must be a real PDF`);
  }
});

test("Markoknow certificate matches the Drive document", () => {
  const markoknow = PORTFOLIO_DATA.experience.find((e) => e.id === "markoknow");
  assert.ok(markoknow);
  assert.equal(markoknow.certificateId, "110080");
  assert.equal(markoknow.certificateBadge, "Silver Belt Badge");
  assert.equal(markoknow.certificateUrl, "https://drive.google.com/file/d/1XbJS6dSRiW62hg5Lz29BGc-0ojNn38PR/view?usp=sharing");
  assert.ok(PORTFOLIO_DATA.certifications.some((c) => c.certificateId === "110080"));
});

test("Structured data describes Sameer as Full Stack / AI Developer / SDE with profile links", async () => {
  const { personJsonLd, SEO } = await import("@/lib/site");
  const graph = personJsonLd()["@graph"] as Record<string, unknown>[];
  const person = graph.find((n) => n["@type"] === "Person") as Record<string, unknown>;
  assert.equal(person.name, "Sameer Ali");
  const occupations = (person.hasOccupation as { name: string }[]).map((o) => o.name);
  assert.deepEqual(occupations, ["Full Stack Developer", "AI Developer", "Software Development Engineer"]);
  assert.ok((person.sameAs as string[]).includes("https://github.com/sameer0288"));
  assert.ok(SEO.title.includes("Full Stack Developer") && SEO.title.includes("AI Developer"));
  assert.ok(SEO.description.length <= 160, `description is ${SEO.description.length} chars`);
});
