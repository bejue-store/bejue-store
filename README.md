# Bejue Store

Site-vitrine da Bejue Store, loja de produtos variados. O site mostra os produtos de forma persuasiva e dinâmica; o botão **Comprar agora** leva para a página de finalização de cada produto.

## Arquivos

- `index.html` — estrutura e textos da página.
- `style.css` — visual clean estilo Apple, mobile primeiro, paleta verde-petróleo `#083e48` e creme `#f9e6cc`.
- `script.js` — lista de produtos, categorias, busca e filtro da vitrine.
- `logo-bejue-clara.png` — logo petróleo transparente para áreas claras/cabeçalho.
- `logo-bejue-creme.png` — logo creme transparente para hero e rodapé petróleo.
- `favicon.png` — ícone do site.

## Como editar produtos, preços e links

1. Abra `script.js`.
2. Na lista `produtos`, troque `nome`, `categoria`, `beneficio`, `preco`, `parcelamento`, `selo` e `link` de cada item pelos dados reais do produto.
3. O campo `link` é o endereço de finalização da compra daquele produto. Cada produto pode ter um link diferente.
4. Para adicionar produto, copie um bloco `{ ... }` e cole antes do `];`, separando com vírgula.
5. Salve e faça commit. O GitHub Pages atualiza em alguns minutos.

Os 6 produtos atuais são exemplos de vitrine. Não publique nome, preço ou link de exemplo como se fosse real.

## Selos e condições

Os selos "Compra protegida*", "Envio rápido*" e "Troca fácil*" e o parcelamento genérico são textos editáveis. Antes de publicar um produto real, confirme as condições vigentes dele e ajuste o texto para não prometer o que não vale para aquele item.

## WhatsApp e e-mail

Em `index.html`, troque `5500000000000` pelo número oficial com DDI e DDD, só números. O e-mail da loja no rodapé é bejuestore@gmail.com.

## Publicação no GitHub Pages

Em **Settings > Pages**, em **Build and deployment**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)` e salve. A URL do site é https://bejue-store.github.io/bejue-store/

## Auditoria e humanização (2026-12-29)
- Logos oficiais transparentes e leves: `logo-bejue-clara.png` (~8 KB) no cabeçalho claro e `logo-bejue-creme.png` (~7 KB) no hero e rodapé, ambas com ®. Favicon otimizado (~2 KB).
- Textos reescritos com voz humana e próxima, sem notas internas visíveis ao cliente.
- WhatsApp só aparece quando `WHATSAPP_LOJA` em `script.js` tiver número real; com placeholder, os botões de WhatsApp ficam ocultos e o e-mail assume.
- Produto sem link real de compra não abre página vazia: avisa que entra já já e leva para a captura de interesse.
