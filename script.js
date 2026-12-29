// ============================================================
// BEJUE STORE — edite os produtos aqui.
// Troque nome, categoria, preco e link pelos produtos reais
// do Mercado Livre. O preco exibido e apenas vitrine: o valor
// final deve ser conferido no anuncio.
// ============================================================
const produtos = [
  {
    nome: "Produto exemplo 1 — substituir",
    categoria: "Casa e utilidades",
    preco: "R$ 00,00",
    link: "https://www.mercadolivre.com.br/",
    imagemTexto: "Foto do produto"
  },
  {
    nome: "Produto exemplo 2 — substituir",
    categoria: "Tecnologia",
    preco: "R$ 00,00",
    link: "https://www.mercadolivre.com.br/",
    imagemTexto: "Foto do produto"
  },
  {
    nome: "Produto exemplo 3 — substituir",
    categoria: "Beleza e cuidados",
    preco: "R$ 00,00",
    link: "https://www.mercadolivre.com.br/",
    imagemTexto: "Foto do produto"
  },
  {
    nome: "Produto exemplo 4 — substituir",
    categoria: "Esporte e lazer",
    preco: "R$ 00,00",
    link: "https://www.mercadolivre.com.br/",
    imagemTexto: "Foto do produto"
  },
  {
    nome: "Produto exemplo 5 — substituir",
    categoria: "Casa e utilidades",
    preco: "R$ 00,00",
    link: "https://www.mercadolivre.com.br/",
    imagemTexto: "Foto do produto"
  },
  {
    nome: "Produto exemplo 6 — substituir",
    categoria: "Tecnologia",
    preco: "R$ 00,00",
    link: "https://www.mercadolivre.com.br/",
    imagemTexto: "Foto do produto"
  }
];

const grid = document.getElementById("product-grid");
produtos.forEach((p) => {
  const card = document.createElement("article");
  card.className = "card product";
  card.innerHTML = `
    <div class="thumb">${p.imagemTexto}</div>
    <p>${p.categoria}</p>
    <h3>${p.nome}</h3>
    <p class="price">${p.preco}</p>
    <a class="btn" href="${p.link}" target="_blank" rel="noopener">Comprar no Mercado Livre</a>`;
  grid.appendChild(card);
});

document.getElementById("year").textContent = new Date().getFullYear();
