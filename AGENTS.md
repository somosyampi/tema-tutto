# tema-tutto

O Tutto é o tema de magazine da vitrine nova da Yampi, para lojas com muitos departamentos. A plataforma da
Yampi monta o modelo de cada página com o núcleo (`@useyampi/storefront-core`), e o tema só devolve o HTML. O
[README](README.md) explica o uso; este arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets.
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o código do navegador e as ilhas
  (`client.tsx`, `countdown.tsx`, `copy.tsx`), o card de produto (`card.tsx`), a listagem de categoria e de
  busca (`listing.tsx`), os ícones (`icons.ts`), o que mais de uma seção usa (`shared.tsx`) e os substitutos de
  `next/*` (`shims/`).
- `styles/`: um CSS só, com os tokens em `:root`, e as fontes.
- `public/`: fontes, as miniaturas dos ícones que o editor mostra e as imagens do catálogo, servidas em
  `/_yampi/tema/`. A licença das fontes fica em `fonts/`, fora do pacote.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **Nada de dado inventado.** Preço no Pix, parcelas, nota, frete grátis e o fim de uma oferta saem do modelo
   ou de um campo que o lojista preencheu. O texto que pede uma condição que a loja não tem (`{pix}`,
   `{parcelas}`) some, em vez de sair pela metade.
3. **O HTML de cada seção mora na pasta dela.** Do `@useyampi/store-components`, use só as peças de comportamento
   (preço, nota, compra rápida, carrinho, variação, busca, `https`), não seções inteiras.
4. **Só quatro pacotes:** `react`, `react-dom`, `@useyampi/store-components` e `@useyampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
5. **JavaScript no navegador só onde HTML e CSS não chegam.** Menu de departamentos, filtros e sacola são
   popover e `<dialog>`; abas, rádios com `:has()`; carrosséis, scroll-snap, com setas e marcadores de CSS onde
   o navegador os tem; ordenação e perguntas, `<details>`. O tema pede a Popover API (Safari 17, Chrome 114,
   Firefox 125): sem ela, o menu e os filtros ficam escondidos, e os departamentos seguem no rodapé. Sem o
   posicionamento por âncora, o menu grande abre no centro da tela. Uma ilha é um componente `'use client'`,
   exportado pelo nome, com duas pontas que usam o mesmo nome:
   - no servidor, o build do núcleo o desenha dentro do `island()` do `src/island.tsx`, que põe o marcador
     `yampi-island` com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento.
6. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
7. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
   confere o formato.
8. **Um CSS só,** sem framework: cada regra pesa em todas as páginas. Cores, fontes e medidas vêm dos tokens de
   `:root`, que as configurações globais com `css` trocam ao vivo no editor; prefira um token a uma configuração
   que mude o HTML.
9. **Os estilos de cabeçalho, sacola, rodapé, card, página de produto e filtros** são `select` das
   configurações globais, sem `css`, que chegam ao HTML como `data-*`; os presets os combinam.
10. **Ícone novo** entra em `src/icons.ts` e, se o lojista o escolhe no editor, também em `public/icons/`, com o
    mesmo desenho. O nome do departamento escolhe o ícone quando o lojista não escolhe um: palavra nova vai para
    `GUESSES`.

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa (contagem regressiva, compra,
  garantias, imagem e texto, avaliações e perguntas frequentes), sem seção fixa.
- `sections/kit-*/`: as 8 seções do kit de conversão (`kit-offer`, `kit-countdown`, `kit-visitors`,
  `kit-combos`, `kit-reviews`, `kit-guarantees`, `kit-faq` e `kit-story`). Cada uma desenha só com
  `model.page === 'landing'` e leva só o `index.tsx`: o schema vem do núcleo, e o build recusa o tema se faltar
  alguma.
- A compra (`LandingOffer`), a contagem regressiva (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`)
  são ilhas registradas no `src/client.tsx`. A compra recebe só os campos do produto que usa e aproveita o
  invólucro e o tamanho das fotos da página de produto (`sections/product-main/`). O botão do kit diz "Adicionar
  o kit à sacola" (`addKit`, o mesmo texto da página de produto, com os `LABELS` dela), com a palavra "sacola"
  do tema.
- O CSS das classes `landing-*` fica no fim do `styles/theme.css`, com os tokens do tema. As seções do kit saem
  em painéis, como as do tema, e a contagem regressiva é uma faixa no amarelo de destaque.
- Têm `landing` em `pages` as seções de conteúdo que só leem os próprios campos: `banners`, `carousel`,
  `coupons`, `faq`, `image-text`, `mosaic`, `perks`, `testimonials`, `text` e `video`. As outras (`brands`,
  `deals`, `departments`, `featured`, `price-ranges`, `ranking`, `shelf` e `tabs`) ficaram de fora: listam
  outros produtos, levam para outras páginas da loja ou servem só à página inicial.

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela: grade, filtros, contagem,
  ordenação e paginação. Quando um link ou um formulário `GET` de dentro dela aponta para o mesmo caminho com
  outra busca, o script da plataforma troca só essa área, sem recarregar a página.
- O painel de filtros é o `aside#filtros` do store-components; pelo `id`, ele volta aberto depois da troca.
  Painel novo precisa de `id` fixo.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading` e `aria-busy`: os cards viram o esqueleto,
  só em CSS, com a animação sob `prefers-reduced-motion: no-preference`.
- Depois da troca, o `src/client.tsx` monta as ilhas da área nova (evento `yampi:listing`) e solta as que saíram
  da página.

## Largura e página de produto

- A configuração global "Largura da página" (`page_layout`) escolhe entre a página contida e a tela cheia. Na
  tela cheia, o `<main>` leva `data-width="full"`, a `--wide` vira a tela menos o gutter e o bloco do fim do
  `styles/theme.css` dá à vitrine de 4 a 6 colunas e aumenta a galeria do produto; o texto longo (`.prose`) fica
  em 72ch.
- A descrição e os detalhes do produto têm dois layouts, no campo "Descrição e detalhes" (`info_layout`) da
  seção do produto: lado a lado, o padrão, com a descrição e a ficha técnica em duas colunas no computador e uma
  abaixo da outra no celular (`.pdp-about`), e abas ou sanfona, que seguem "Descrição e ficha técnica" das
  configurações gerais.
- Os detalhes passam pelo `Specs` do store-components: as linhas "nome: valor" e as tabelas de duas colunas
  viram uma tabela de duas colunas, com as linhas alternadas, no lugar do leitor próprio que o tema tinha
  (`dl.specs`), e o resto fica como texto. O tema não inventa campos de produto: medidas e cuidados só aparecem
  quando o lojista os escreve nas especificações.

## Estilo do tema

- **Segmento:** magazine: a loja de muitos departamentos (eletro, casa, beleza, moda, mercado), puxada por oferta.
- **Tom:** varejo denso e organizado: muita coisa na tela, mas com hierarquia clara e o preço sempre em
  evidência. Os textos são diretos e prestativos ("O que você procura hoje?", "Os produtos que todo mundo está
  levando", "Ache o presente certo para o seu bolso") e falam de departamento, oferta, cupom, Pix e parcelas.
- **Tipografia:** Bricolage Grotesque nos títulos, grotesca de personalidade, no peso 700; Figtree no texto, em
  15px, limpa e compacta. O preço tem peso próprio (800) e pode usar outra fonte (`--font-price`); a Sofia Sans
  Condensed é a dos títulos e preços do Liquida.
- **Cores:** `--c-canvas` lilás-acinzentado por trás de painéis `--c-surface` brancos, `--c-accent` roxo no botão,
  `--c-header` roxo forte com a barra de departamentos branca (`--c-nav`) e o amarelo de `--c-sale` e
  `--c-highlight` só em selo, oferta e aviso. `--c-pix` verde marca o preço no Pix; o rodapé é roxo-noite.
- **Formas e ritmo:** painéis brancos com cantos de 12px sobre o fundo (ou a página contínua, em `panels`), botão
  de 10px e sombra leve. Tudo é compacto: margem lateral de 12px e espaços de 12 a 14px vezes `density`. Foto
  quadrada, inteira, sobre branco (`--c-media`); o card junta selo, nota, Pix, parcelas e frete grátis.
- **Variações:** cabeçalho magazine (busca no centro e departamentos embaixo), com o logo no centro ou compacto;
  sacola em gaveta, janela ou sob o ícone; rodapé em colunas com atendimento, compacto ou marca grande; card em
  painel, limpo ou etiqueta de preço; galeria ao lado, embaixo ou em grade; detalhes em abas ou sanfona; filtros
  na lateral, no topo ou na gaveta; banner principal em carrossel com destaques ao lado, de ponta a ponta ou na
  largura do conteúdo; departamentos em círculos, blocos ou cartões.
- **Presets:** Tutto (o padrão), Liquida (preto, amarelo e laranja, Sofia Sans Condensed em maiúsculas, cantos
  retos, mais compacto, card de etiqueta de preço) e Essencial (branco e verde-petróleo, Figtree nos títulos,
  página contínua, mais ar, botão em pílula, logo no centro e card limpo).
- **Fotos:** produto recortado em fundo branco, de frente, para a vitrine; nos banners, campanha com o produto
  grande e espaço para o preço, ou a casa e a família em cena, sem rosto identificável nem logo de marca.
- **Evite:** ar demais e tipografia delicada, foto de ambiente no card, amarelo fora de oferta e promoção e card
  que muda a ordem das informações: preço, Pix e parcelas ficam sempre no mesmo lugar.

## Antes de dar por pronto

- `npm run build`: valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, na prévia de uma loja de teste: o
  `yampi theme push` devolve o link. Confira também os três presets e as larguras de celular, tablet e
  computador.
- Numa migração de seção, o HTML tem de sair igual ao de antes, página por página.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.
- Depois do merge, a Yampi marca o commit da `main` com a tag `vX.Y.Z`, cria a release
  (`gh release create vX.Y.Z`) com as notas do `catalog.changes`, em **Mudanças incompatíveis** (com a
  migração), **Novidades** e **Correções**, e publica essa versão no catálogo a partir da tag.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
