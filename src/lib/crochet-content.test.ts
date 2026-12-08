import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';
import { CROCHET_CONTENT } from './crochet-content';

describe('Crochet offer rules', () => {
  it('includes the four requested materials in order', () => {
    assert.deepEqual(CROCHET_CONTENT.bonus.items.map(b => b.title), ['DO CROCHÊ À VENDA', 'CALCULADORA E GUIA DE PRECIFICAÇÃO', '301 RECEITAS DE BOLSAS DE CROCHÊ', 'GUIA DAS COMBINAÇÕES PERFEITAS DE CORES']);
    assert.equal(new Set(CROCHET_CONTENT.bonus.items.map(b => b.image_url)).size, 4);
  });
  it('includes all four bonuses exclusively in the complete plan', () => {
    assert.equal(CROCHET_CONTENT.planos.plans[0]?.bonus_block_key, 'bonus');
    assert.equal(CROCHET_CONTENT.planos.plans[1]?.bonus_block_key, undefined);
    assert.deepEqual(CROCHET_CONTENT.planos.plans[1]?.items, ['Método Crochê do Zero ao Encanto']);
  });
  it('sets the basic price to R$ 13,90', () => assert.equal(CROCHET_CONTENT.planos.plans[1]?.price, 'R$ 13,90'));
  it('keeps the complete price at R$ 37,90', () => assert.equal(CROCHET_CONTENT.planos.plans[0]?.price, 'R$ 37,90'));
  it('preserves the current complete checkout', () => assert.equal(CROCHET_CONTENT.planos.plans[0]?.button_url, 'https://pay.kiwify.com.br/T9HmUgP'));
  it('preserves the current basic checkout', () => assert.equal(CROCHET_CONTENT.planos.plans[1]?.button_url, 'https://pay.kiwify.com.br/vsP8vES'));
});
