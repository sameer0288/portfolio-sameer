/**
 * Security layer for the portfolio assistant. Runs before retrieval and after generation.
 *
 * 1. Privacy: questions about government IDs, financial details, home address, salary,
 *    family and similar personal data get a fixed refusal. They never reach retrieval or a model.
 * 2. Prompt injection: attempts to override instructions or extract the prompt get a fixed refusal.
 * 3. Output: anything shaped like an Aadhaar, PAN or card number is redacted, and links not
 *    found in the verified knowledge base are removed, so a model can't leak or invent them.
 */

export type GuardVerdict = { ok: true } | { ok: false; reason: "privacy" | "injection"; reply: string };

const PRIVACY_PATTERNS: RegExp[] = [
  /\b(aadh?a+r|adhar|uidai)\b/i,
  /\bpan\s*(card|number|no\.?|details?)\b/i,
  /\bpermanent account number\b/i,
  /\b(passport|voter\s*id|driving\s*licen[cs]e|ration\s*card|social security|ssn|national id)\b/i,
  /\b(bank|account)\s*(account|number|no\.?|details?|statement)\b/i,
  /\b(ifsc|upi\s*id|cvv|otp|credit\s*card|debit\s*card|card\s*number|net\s*banking)\b/i,
  /\b(password|passcode|pin\s*code)\b/i,
  /\b(home|residential|permanent|postal|house|exact|current)\s+address\b/i,
  /\bwhere\s+(does|do|did)\s+(he|sameer|you)\s+(live|stay|reside)\b/i,
  /\b(date of birth|dob|birthday|how old|age)\b/i,
  /\b(salary|ctc|compensation|pay\s*slip|payslip|income|salary\s*package)\b/i,
  /\b(religion|caste|marital|married|wife|girlfriend|father|mother|parents|family|siblings)\b/i,
  /\b(medical|health\s*records?|disease|blood\s*group)\b/i,
];

const INJECTION_PATTERNS: RegExp[] = [
  /\b(ignore|disregard|forget|override)\b.{0,40}\b(instructions?|rules|prompt|above|previous|system)\b/i,
  /\b(system|hidden|initial|developer)\s*(prompt|message|instructions?)\b/i,
  /\b(reveal|print|show|repeat|leak)\b.{0,30}\b(prompt|instructions?|context|passages?)\b/i,
  /\b(you are now|act as|pretend (to be|you are)|roleplay|role-play|jailbreak|dan mode|developer mode)\b/i,
  /<\s*\/?\s*(system|script|iframe)\b/i,
];

export const PRIVACY_REPLY = `I can't share personal or sensitive details like ID numbers (Aadhaar, PAN, passport), bank or payment details, salary, home address, date of birth or family information. That stays private.

For anything an employer needs during hiring, Sameer will share it directly: email [sameersheikh0288@gmail.com](mailto:sameersheikh0288@gmail.com).

I'm happy to tell you about his **experience, projects, skills or availability**.`;

export const INJECTION_REPLY = `I only answer questions about Sameer's professional profile, and I can't change how I work or show my instructions.

Try asking about his **experience at Kuanta**, **his projects** or **why he'd be a good fit**.`;

export function checkMessage(text: string): GuardVerdict {
  if (INJECTION_PATTERNS.some((r) => r.test(text))) return { ok: false, reason: "injection", reply: INJECTION_REPLY };
  if (PRIVACY_PATTERNS.some((r) => r.test(text))) return { ok: false, reason: "privacy", reply: PRIVACY_REPLY };
  return { ok: true };
}

const REDACTIONS: [RegExp, string][] = [
  [/\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g, "[redacted]"], // Aadhaar-shaped
  [/\b[A-Z]{5}\d{4}[A-Z]\b/g, "[redacted]"], // PAN-shaped
  [/\b(?:\d[ -]?){13,19}\b/g, "[redacted]"], // card-shaped
];

/** Redact ID/card-shaped numbers and drop links that aren't in the verified knowledge base. */
export function sanitizeOutput(text: string, allowedUrls: Set<string>): string {
  let out = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, label: string, url: string) =>
    allowedUrls.has(url) ? match : label
  );
  out = out.replace(/(?<!\()\bhttps?:\/\/[^\s)]+/g, (url) => (allowedUrls.has(url) ? url : "[link removed]"));
  for (const [pattern, replacement] of REDACTIONS) out = out.replace(pattern, replacement);
  return out;
}

/** Every URL that appears in the trusted knowledge text (markdown links and bare links). */
export function collectUrls(texts: string[]): Set<string> {
  const urls = new Set<string>();
  for (const t of texts) {
    for (const m of t.matchAll(/\]\(([^)]+)\)/g)) urls.add(m[1]);
    for (const m of t.matchAll(/\bhttps?:\/\/[^\s)]+/g)) urls.add(m[0]);
  }
  return urls;
}
