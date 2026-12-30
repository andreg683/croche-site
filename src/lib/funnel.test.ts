import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { brasiliaDay, brasiliaDayStart } from "./funnel";

describe("dia do painel", () => {
  it("vira à meia-noite de Brasília", () => {
    assert.equal(brasiliaDay(new Date("2026-12-31T02:59:59Z")), "2026-12-30");
    assert.equal(brasiliaDay(new Date("2026-12-31T03:00:00Z")), "2026-12-31");
    assert.equal(brasiliaDayStart("2026-12-31").toISOString(), "2026-12-31T03:00:00.000Z");
  });
});
