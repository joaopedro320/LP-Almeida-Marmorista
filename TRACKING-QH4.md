# Rastreamento: onde colar cada código

Os mesmos slots aparecem em `index.html`, `obrigado.html` e `404.html`, marcados com blocos de comentário `[QH4 SLOT n]`.

| Slot | Onde | O que colar |
|---|---|---|
| 1 | `<head>` | Script do Google Tag Manager |
| 2 | `<head>` | Verificação de domínio (Meta, Google) |
| 3 | `<head>` | Meta Pixel direto, só se NÃO usar GTM |
| 4 | `<head>` | gtag Google Ads / GA4, só se NÃO usar GTM |
| 5 | logo após `<body>` | `<noscript>` do GTM |
| 6 | antes de `</body>` | Scripts de terceiros (Clarity, chat etc.) |
| 7 | `assets/js/tracking.js` | Link do checkout, WhatsApp, rótulo de conversão do Ads |
| 8 | `obrigado.html` | Conversão de compra (Pixel `Purchase`, conversão do Ads) |

## Com GTM

Crie acionadores de Evento personalizado para `checkout_click`, `video_play`, `whatsapp_click` e `thank_you_view`. Use `checkout_click` como InitiateCheckout no Meta e `thank_you_view` como Purchase (se a Kiwify redirecionar para `/obrigado`).

## Sem GTM

`main.js` já dispara `fbq('track','InitiateCheckout')` no clique de compra quando o Pixel existe, e a conversão do Google Ads quando `adsCheckoutLabel` estiver preenchido em `tracking.js`.

## Script do IVO

Já instalado antes do `</body>` da index e do obrigado, com `data-lp="lp-almeidamarmorista"`.
