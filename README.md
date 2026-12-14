# Tutto

O magazine de tudo: tema da vitrine nova da Yampi para lojas com muitos departamentos, como eletro, casa,
beleza, moda, brinquedos e mercado. Traz as seções, os modelos de página e os componentes que desenham as
páginas da loja, com a densidade de um grande magazine e a vitrine organizada em painéis.

## Usar numa loja

Instale o Tutto pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de código do
painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título do banner"
```

## O que o tema traz

- Cabeçalho de magazine: faixa de aviso, busca grande no centro, conta e sacola, e uma barra de departamentos
  em que "Todos os departamentos" abre um menu grande com os níveis do menu da loja e os atalhos em destaque.
- Seções de magazine: departamentos em ícones, ofertas do dia com contagem regressiva, vitrine com abas por
  departamento, mosaico de campanhas, compre por faixa de preço, mais vendidos em ranking, marcas em destaque,
  cupons com botão de copiar e faixa de benefícios.
- Banner principal (com destaques ao lado, de ponta a ponta ou na largura do conteúdo), banners, carrossel de
  imagens, vitrine de coleção com banner ao lado, produtos em destaque, imagem com texto, texto, depoimentos,
  perguntas frequentes e vídeo.
- Card de produto com selo de desconto, nota em estrelas, preço antigo, preço no Pix, parcelas e selo de frete
  grátis. A página de produto põe o preço numa caixa com o Pix e a tabela de parcelas, e mostra a ficha técnica
  em tabela.
- Estilos para escolher nas configurações globais:
  - cabeçalho com a busca no centro, com o logo no centro ou compacto, fixo ou não ao rolar, transparente sobre
    o banner, e o menu do celular em gaveta ou em tela cheia;
  - sacola em gaveta, janela central ou compacta sob o ícone;
  - rodapé em colunas, compacto ou com a marca grande;
  - card em painel, limpo ou com etiqueta de preço;
  - fotos do produto com miniaturas ao lado, embaixo ou em grade, e a descrição em abas ou em sanfona;
  - filtros na lateral, numa barra no topo ou numa gaveta.
- Cores, tipografia, densidade, cantos e botões, e três presets que combinam esses estilos: Tutto, Liquida e
  Essencial.

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o catálogo.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
  As do kit da landing page (`kit-*`) levam só o `index.tsx`, porque o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS e os arquivos estáticos.

O build é o do núcleo, [`@useyampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Fontes

As três famílias vêm do [Google Fonts](https://fonts.google.com), em woff2 com os subconjuntos latin e latin-ext, e
saem do próprio tema, de `public/fonts/`. Todas têm a licença [SIL Open Font License 1.1](fonts/OFL.txt).

- [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque): títulos.
- [Figtree](https://fonts.google.com/specimen/Figtree): texto e preços, com algarismos de largura igual.
- [Sofia Sans Condensed](https://fonts.google.com/specimen/Sofia+Sans+Condensed): títulos e preços do preset
  Liquida.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença é a MIT
([`LICENSE`](LICENSE)).
