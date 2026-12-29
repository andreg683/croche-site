import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "node:test";
import { AIRFRYER_CONTENT } from "./airfryer-content";

const list = (key: string, field: string) => (AIRFRYER_CONTENT[key]?.[field] ?? []) as unknown[];

describe("conteúdo da página Tudo na Air Fryer", () => {
  it("tem cinco bônus e preço único", () => {
    assert.equal(list("af_bonus", "items").length, 5);
    assert.equal(AIRFRYER_CONTENT["af_oferta"]?.["price"], "R$ 19,90");
  });
  it("define o valor total separado do preço da oferta", () => {
    assert.equal(AIRFRYER_CONTENT["af_oferta"]?.["total_label"], "Valor total");
    assert.equal(AIRFRYER_CONTENT["af_oferta"]?.["total_price"], "R$ 197");
  });
  it("só leva ao checkout da Zuptos, ou fica em espera", () => {
    assert.match(String(AIRFRYER_CONTENT["af_oferta"]?.["button_url"]), /^(https:\/\/app\.zuptos\.com\.br\/checkout\/\w+)?$/);
  });
  it("não traz depoimentos nem comentários prontos", () => {
    assert.equal(list("af_depoimentos", "slides").length, 0);
    assert.equal(list("af_instagram", "slides").length, 0);
  });
  it("tem prazo de oferta válido", () => {
    assert.ok(Number.isFinite(Date.parse(String(AIRFRYER_CONTENT["af_timer"]?.["deadline"]))));
  });
  it("só usa imagens que existem", () => {
    const urls = JSON.stringify(AIRFRYER_CONTENT).match(/\/images\/af\/[\w-]+\.webp/g) ?? [];
    assert.ok(urls.length > 15);
    for (const url of urls) assert.ok(existsSync(`public${url}`), url);
  });
});
