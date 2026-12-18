
// ARA 1517 Privacy Rights Notebook — deadlines + letters, zero dependencies.
export type Right = "access" | "deletion" | "correction" | "portability" | "information" | "consent";
export interface PrivacyRequest { company: string; right: Right; sent_date: string; status: string; }
export interface NotebookInput { reference_date: string; jurisdiction: string; requests: PrivacyRequest[]; }

export const RIGHTS: Right[] = ["access", "deletion", "correction", "portability", "information", "consent"];
// Simplified planning deadlines: LGPD-style 15 days (BR), GDPR-style 30 days (EU).
export function deadlineDays(jurisdiction: string): number {
  if (jurisdiction === "BR") return 15;
  if (jurisdiction === "EU") return 30;
  throw new Error("jurisdiction must be BR or EU");
}
function parseDate(iso: string): Date {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) throw new Error("date must be YYYY-MM-DD: " + iso);
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (d.toISOString().slice(0, 10) !== iso) throw new Error("invalid calendar date: " + iso);
  return d;
}
export function addDays(iso: string, days: number): string {
  const d = parseDate(iso);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
export function daysBetween(a: string, b: string): number {
  return Math.round((parseDate(b).getTime() - parseDate(a).getTime()) / 86400000);
}
export function followUpLetter(req: PrivacyRequest, dueDate: string, jurisdiction: string): string {
  return [
    "Subject: Follow-up — data subject request (" + req.right + ")",
    "",
    "Dear " + req.company + " privacy team,",
    "",
    "On " + req.sent_date + " I submitted a data-subject request regarding: " + req.right + ".",
    "Under the simplified " + jurisdiction + " planning deadline used in my notebook, a response was expected by " + dueDate + ".",
    "Please confirm receipt, the current status, and the expected response date.",
    "If you need to verify my identity, tell me the minimum information required through a secure channel.",
    "",
    "Thank you.",
  ].join("\n");
}

export function analyze(input: NotebookInput) {
  if (!input || typeof input !== "object") throw new Error("input object required");
  parseDate(input.reference_date);
  const limit = deadlineDays(input.jurisdiction);
  if (!Array.isArray(input.requests) || input.requests.length === 0) throw new Error("requests must be a non-empty array");
  const items = input.requests.map((req) => {
    if (!req.company || !String(req.company).trim()) throw new Error("each request needs company");
    if (!RIGHTS.includes(req.right)) throw new Error("unknown right: " + req.right);
    parseDate(req.sent_date);
    const status = String(req.status || "sent").toLowerCase();
    const due = addDays(req.sent_date, limit);
    const daysLeft = daysBetween(input.reference_date, due);
    let state: string;
    if (status === "answered" || status === "closed") state = "answered";
    else if (daysLeft < 0) state = "overdue";
    else if (daysLeft <= 5) state = "due_soon";
    else state = "open";
    return {
      company: req.company, right: req.right, sent_date: req.sent_date, status,
      due_date: due, days_left: daysLeft, state,
      letter: state === "answered" ? "" : followUpLetter(req, due, input.jurisdiction),
    };
  });
  const urgency: Record<string, number> = { overdue: 0, due_soon: 1, open: 2, answered: 3 };
  items.sort((a, b) => urgency[a.state] - urgency[b.state] || a.days_left - b.days_left);
  const count = (st: string) => items.filter((i) => i.state === st).length;
  const chart = ["overdue", "due_soon", "open", "answered"].map((st) => ({ label: st, value: count(st) }));
  return {
    agent: "ara1517", reference_date: input.reference_date, jurisdiction: input.jurisdiction,
    deadline_days: limit,
    headline: String(count("overdue")),
    stats: [
      { key: "stat1", value: String(items.length) },
      { key: "stat2", value: String(count("overdue")) },
      { key: "stat3", value: String(count("due_soon")) },
      { key: "stat4", value: String(count("answered")) },
    ],
    rows: items.map((i) => ({
      title: i.company + " · " + i.right,
      detail: "sent " + i.sent_date + " · due " + i.due_date + " · " + i.state,
      value: i.state === "answered" ? "✓" : i.days_left + "d",
    })),
    requests: items, chart,
    disclaimer: "Educational notebook only — not legal advice. Verify real deadlines with official sources / the regulator.",
  };
}

export const DEMO_INPUT: NotebookInput = {
  reference_date: "2026-12-18", jurisdiction: "BR",
  requests: [
    { company: "Shop Example", right: "access", sent_date: "2026-12-01", status: "sent" },
    { company: "App Example", right: "deletion", sent_date: "2026-12-08", status: "sent" },
    { company: "Bank Example", right: "correction", sent_date: "2026-11-20", status: "answered" },
  ],
};
export function demo() { return analyze(DEMO_INPUT); }
