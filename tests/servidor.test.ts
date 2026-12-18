import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer } from "../src/servidor.ts";

test("health, demo and post", async () => {
  const srv = makeServer();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const base = "http://127.0.0.1:" + srv.address().port;
  try {
    const h = await (await fetch(base + "/api/health")).json();
    assert.deepEqual(h, { ok: true, agente: "ara2021", porta: 20210 });
    const d = await (await fetch(base + "/api/demo")).json();
    assert.equal(d.agent, "ara2021");
    const p = await fetch(base + "/api/plan", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: [{ name: "x", "wall_length_m": 1, "wall_height_m": 1, "layer_height_mm": 1, "print_speed_m_min": 1 }] }) });
    assert.equal(p.status, 200);
    const home = await (await fetch(base + "/")).text();
    assert.ok(home.includes("ARA 2021"));
  } finally { srv.close(); }
});
