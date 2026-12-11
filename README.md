# Almeida Marmorista: LP do Mini Curso de Precificação

Página nova (versão 2), base clara com blocos escuros e acento verde-lima, seguindo as referências aprovadas. Substitui a atual em almeidamarmorista.com.br. É HTML estático, pronto para subir via FTP na Hostinger.

## Estrutura

```
index.html          página de vendas
obrigado.html       pós-compra (configurar na Kiwify como página de obrigado)
404.html            página de erro personalizada
.htaccess           index.html como página inicial, 404, HTTPS, cache
robots.txt / sitemap.xml / site.webmanifest
assets/css/style.css
assets/js/tracking.js   [QH4 SLOT 7] checkout, WhatsApp, rótulos de conversão
assets/js/main.js       interações, depoimentos, eventos de dataLayer
assets/video/           recado-pablo.mp4 (vídeo do Pablo)
assets/img/             fotos do Pablo, fotos de obra do Instagram, capa do vídeo, og.jpg, ícones
                        (os ícones de marmoraria estão inline no index.html, como <symbol>)
TRACKING-QH4.md     onde colar GTM, Pixel e conversões
```

## Como publicar na Hostinger (FTP)

1. **Faça backup** da pasta `public_html` atual (o WordPress). Baixe pelo Gerenciador de Arquivos ou pelo FTP.
2. O vídeo do Pablo já vai junto, em `assets/video/recado-pablo.mp4` (19 MB, otimizado para começar a tocar antes de baixar inteiro). A página não depende mais do WordPress.
3. Envie todo o conteúdo desta pasta para a raiz de `public_html` (inclusive o `.htaccess`, que fica oculto em alguns clientes FTP).
4. O `.htaccess` novo substitui o do WordPress e define `index.html` como página inicial. Se preferir manter o WordPress acessível, renomeie o `index.php` dele em vez de apagar.
5. Abra almeidamarmorista.com.br em aba anônima e teste os botões de compra.

## Pendências antes de publicar

- [ ] GTM / Pixel / Google Ads: ver `TRACKING-QH4.md`
- [ ] Número de WhatsApp do botão flutuante em `assets/js/tracking.js` (vazio = botão escondido)
- [ ] Na Kiwify, apontar a página de obrigado para `https://almeidamarmorista.com.br/obrigado`
- [ ] Trocar o banner do checkout pelo `banner-kiwify.png` (1536x1024, mesmo tamanho do atual)
- [ ] Se o Pablo tiver o logo AM em vetor, dá para trocar a foto de perfil na nav e no rodapé (`pablo-avatar.webp`)
- [ ] Confirmar o link do Instagram da QH4 no rodapé
- [ ] Preço: a página não mostra valor porque o checkout está trocando de lote. Se quiser exibir, adicionar na seção Oferta

## Fonte do conteúdo

- Textos e promessas: página atual do cliente (headline, dores, visão, missão, "De ajudante a referência nacional", R$ 20.000 por mês)
- Nome do instrutor: carta para aluno no Drive (Pablo Almeida)
- Frases da seção de dores: pesquisa "Qual sua maior dificuldade..." no Drive, respostas reais
- Depoimentos: transcritos dos prints de WhatsApp da página atual
- Seguidores: perfil @almeidamarmorista (193 mil em 11/12/2026, exibido como +190 mil)
- Fotos do Pablo: banner atual da Kiwify e foto da página atual, recortadas
- Logo: foto de perfil do Instagram do Pablo (a marca é ele)
- Fotos de obra: posts do @almeidamarmorista; legendas dos 3 primeiros cards e do último são as legendas reais dos posts
- Frase do letreiro e do rodapé: bio do Instagram ("Instalações de alto padrão na prática", "Obra real, técnica e resultado")
- 2.200+ publicações: contagem de posts do perfil em 11/12/2026 (2.234)

## Animações

- Hero: título sobe linha a linha, foto entra com leve zoom, discos de corte girando, orçamento e selo flutuando, parallax leve na foto
- Números com contagem ao aparecer na tela
- Letreiro duplo (bio do Instagram e materiais) rolando em sentidos opostos
- Pílulas da pesquisa caem e ficam flutuando no bloco verde-lima
- Cards de obra com zoom no hover, balões de depoimento flutuando, onda animada no tocador do vídeo
- Botões com preenchimento escuro e seta girando no hover; nav some ao descer e volta ao subir
- Tudo respeita "reduzir movimento" do sistema

## Eventos de rastreamento (dataLayer)

| Evento | Quando |
|---|---|
| `checkout_click` (+ `checkout_local`: topo, hero, oferta, final) | clique em qualquer botão de compra |
| `video_play` | play no vídeo |
| `whatsapp_click` (+ `wa_local`) | clique no WhatsApp flutuante |
| `thank_you_view` | abertura da página de obrigado |

Os parâmetros UTM da URL são repassados automaticamente para o link da Kiwify.

## Checklist de SEO

- [x] title e meta description
- [x] canonical, robots, sitemap.xml, robots.txt
- [x] Open Graph e Twitter Card com og.jpg 1200x630
- [x] JSON-LD Course + FAQPage
- [x] width/height em todas as imagens e preload da foto do hero
- [x] site.webmanifest e ícones
- [x] 404 personalizada e obrigado com noindex
- [x] Script do IVO na index e no obrigado

Desenvolvido por QH4 Growth.
