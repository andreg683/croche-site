import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';
import { PERFUME_CONTENT } from './perfume-content';

describe('Preserved perfume offer terms', () => {
  it('includes exactly four confirmed perfume bonuses', () => {
    assert.equal(PERFUME_CONTENT.bonus.items.length, 4);
    assert.equal(new Set(PERFUME_CONTENT.bonus.items.map(item => item.image_url)).size, 4);
  });
  it('includes the four shared bonuses only in the complete plan', () => {
    assert.equal(PERFUME_CONTENT.planos.plans[0]?.bonus_block_key, 'bonus');
    assert.equal(PERFUME_CONTENT.bonus.items.length, 4);
  });
  it('does not include bonuses in the basic plan', () => {
    assert.equal(PERFUME_CONTENT.planos.plans[1]?.bonus_block_key, undefined);
  });
  it('preserves the complete plan price', () => {
    assert.equal(PERFUME_CONTENT.planos.plans[0]?.price, 'R$ 37,90');
  });
  it('preserves the basic plan price', () => {
    assert.equal(PERFUME_CONTENT.planos.plans[1]?.price, 'R$ 12,90');
  });
  it('preserves the complete checkout', () => {
    assert.equal(PERFUME_CONTENT.planos.plans[0]?.button_url, 'https://pay.kiwify.com.br/bTyfOE0');
  });
  it('preserves the basic checkout', () => {
    assert.equal(PERFUME_CONTENT.planos.plans[1]?.button_url, 'https://pay.kiwify.com.br/I7vlagr');
  });
  it('keeps seven-day protection for both plans', () => {
    for (const plan of PERFUME_CONTENT.planos.plans) assert.ok(plan.items.includes('Garantia de 7 dias'));
  });
});