
import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer } from "../src/servidor.ts";

test("health, demo and notebook endpoints", async () => {
  const server = makeServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const base = "http://127.0.0.1:" + (typeof addr === "object" && addr ? addr.port : 0);
  try {
    const health = await (await fetch(base + "/api/health")).json();
    assert.deepEqual(health, { ok: true, agente: "ara1517", porta: 15170 });
    const demo = await (await fetch(base + "/api/demo")).json();
    assert.equal(demo.agent, "ara1517");
    const ok = await fetch(base + "/api/notebook", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference_date: "2026-12-18", jurisdiction: "BR",
        requests: [{ company: "X", right: "access", sent_date: "2026-12-01", status: "sent" }] }) });
    assert.equal(ok.status, 200);
    assert.equal((await ok.json()).requests[0].state, "overdue");
    const bad = await fetch(base + "/api/notebook", { method: "POST", body: "{nope" });
    assert.equal(bad.status, 400);
    const page = await (await fetch(base + "/")).text();
    assert.ok(page.includes('data-lang="pt"'));
  } finally {
    server.close();
  }
});
