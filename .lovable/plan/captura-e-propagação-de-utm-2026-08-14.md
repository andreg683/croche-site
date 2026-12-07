# Captura e propagação de UTM

## O que será feito

1. **Captura de UTM na sessão**: ao carregar qualquer página, os parâmetros `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term` e `fbclid` são lidos da URL e salvos em `sessionStorage` sob a chave `vdo_utm` (JSON). Se a URL atual não tiver nenhum desses parâmetros, o que já estava salvo é preservado (atribuição da primeira entrada da sessão).

2. **Links dos planos**: o `href`/redirecionamento de cada botão de plano passa a receber os UTMs salvos como query string, preservando quaisquer parâmetros que o `button_url` já tenha.

3. **Eventos de tracking**: PageView e InitiateCheckout passam a enviar os UTMs salvos tanto no Pixel (junto de `content_name`, `value`, `currency`) quanto em `custom_data` da chamada server-side do Meta CAPI. A deduplicação por `event_id` fica inalterada.

## Detalhes técnicos

- Novo arquivo `src/lib/utm.ts`:
  - `captureUtm()` — lê `window.location.search`, salva em `sessionStorage["vdo_utm"]` apenas se houver ao menos um parâmetro presente (merge com o existente, sem apagar).
  - `getStoredUtm()` — retorna o objeto salvo ou `{}`.
  - `appendUtmToUrl(url)` — usa `URL`/`URLSearchParams` para anexar os UTMs sem quebrar query existente; retorna a url original em caso de valor inválido como `#`.
- `src/routes/__root.tsx`: chamar `captureUtm()` antes de `trackPageView()` no `useEffect` já existente por `pathname`.
- `src/lib/meta-pixel.ts`: em `trackPageView` e `trackInitiateCheckout`, mesclar `getStoredUtm()` (mapeado para `source`, `medium`, `campaign`, `content`, `term`, `fbclid`) no objeto de parâmetros do `fbq` e no `custom_data` enviado ao CAPI.
- `src/components/site/sections.tsx` (`PlanosSection`): aplicar `appendUtmToUrl(buttonUrl)` no redirecionamento do botão.
- `src/lib/meta-capi.functions.ts`: sem mudança de lógica; apenas passa a receber mais campos em `custom_data` (o tipo já aceita `Record<string, string | number>`).

## Banco de dados

Nenhuma alteração: UTMs ficam apenas no `sessionStorage` do navegador.
