import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { extendDeadline, formatCountdown, parseDeadline, startFromNow } from "./deadline";

const now = Date.parse("2026-12-29T12:00:00Z");

describe("prazo da oferta", () => {
  it("começa a contar de agora", () => {
    assert.equal(startFromNow(15, 49, 30, now), "2026-12-30T03:49:30.000Z");
  });
  it("estende um prazo que ainda corre", () => {
    assert.equal(extendDeadline("2026-12-30T02:00:00-03:00", 6, now), "2026-12-30T11:00:00.000Z");
  });
  it("estende a partir de agora quando já acabou", () => {
    assert.equal(extendDeadline("2026-12-01T00:00:00Z", 1, now), "2026-12-29T13:00:00.000Z");
    assert.equal(extendDeadline("", 1, now), "2026-12-29T13:00:00.000Z");
  });
  it("mostra horas, minutos e segundos", () => {
    assert.equal(formatCountdown(15 * 3600 + 49 * 60 + 30), "15 : 49 : 30");
    assert.equal(formatCountdown(-5), "00 : 00 : 00");
    assert.equal(parseDeadline("x"), null);
  });
});
