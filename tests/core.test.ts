
import { test } from "node:test";
import assert from "node:assert/strict";
import { addDays, analyze, daysBetween, deadlineDays, demo } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("deadline rules BR 15 / EU 30 and date math", () => {
  assert.equal(deadlineDays("BR"), 15);
  assert.equal(deadlineDays("EU"), 30);
  assert.throws(() => deadlineDays("US"));
  assert.equal(addDays("2026-12-01", 15), "2026-12-16");
  assert.equal(addDays("2026-12-25", 15), "2027-01-09");
  assert.equal(daysBetween("2026-12-18", "2026-12-16"), -2);
});
test("demo states: overdue, due soon, answered", () => {
  const d = demo();
  assert.equal(d.deadline_days, 15);
  const byCompany = Object.fromEntries(d.requests.map((r) => [r.company, r]));
  assert.equal(byCompany["Shop Example"].state, "overdue");
  assert.equal(byCompany["Shop Example"].due_date, "2026-12-16");
  assert.equal(byCompany["Shop Example"].days_left, -2);
  assert.equal(byCompany["App Example"].state, "due_soon");
  assert.equal(byCompany["Bank Example"].state, "answered");
  assert.equal(d.requests[0].state, "overdue", "sorted by urgency");
});
test("follow-up letter mentions company, right and due date; answered has none", () => {
  const d = demo();
  const shop = d.requests.find((r) => r.company === "Shop Example");
  assert.ok(shop && shop.letter.includes("Shop Example") && shop.letter.includes("access") && shop.letter.includes("2026-12-16"));
  const bank = d.requests.find((r) => r.company === "Bank Example");
  assert.equal(bank?.letter, "");
});
test("EU jurisdiction stretches the deadline", () => {
  const d = analyze({ reference_date: "2026-12-18", jurisdiction: "EU",
    requests: [{ company: "X", right: "access", sent_date: "2026-12-01", status: "sent" }] });
  assert.equal(d.requests[0].due_date, "2026-12-31");
  assert.equal(d.requests[0].state, "open");
});
test("validation errors", () => {
  assert.throws(() => analyze({ reference_date: "18/12/2026", jurisdiction: "BR", requests: [{ company: "X", right: "access", sent_date: "2026-12-01", status: "sent" }] }));
  assert.throws(() => analyze({ reference_date: "2026-12-18", jurisdiction: "BR", requests: [] }));
  assert.throws(() => analyze({ reference_date: "2026-12-18", jurisdiction: "BR",
    requests: [{ company: "X", right: "erase" as never, sent_date: "2026-12-01", status: "sent" }] }));
  assert.throws(() => addDays("2026-02-30", 1));
});
test("demo deterministic and chart matches", () => {
  assert.equal(JSON.stringify(demo()), JSON.stringify(demo()));
  const svg = graficoSvg();
  assert.ok(svg.includes("overdue") && svg.includes("#22d3ee"));
  assert.equal(svg, graficoSvg());
});
