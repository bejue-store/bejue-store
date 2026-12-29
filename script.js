// ============================================================
// BEJUE STORE — edite os produtos aqui.
// Troque nome, categoria, beneficio, preco, parcelamento e
// link pelos dados reais de cada produto. O preco exibido e
// apenas vitrine: o valor final deve ser conferido na pagina
// de finalizacao. Nunca publique exemplo como se fosse real.
// ============================================================
const produtos = [
  {
    nome: "Produto exemplo 1 — substituir",
    categoria: "Casa e utilidades",
    beneficio: "Organiza a rotina e economiza espaço em casa.",
    preco: "R$ 00,00",
    parcelamento: "ou em até 12x no cartão*",
    selo: "Mais procurado",
    link: "#",
    imagemTexto: "Foto do produto"
  },
  {
    nome: "Produto exemplo 2 — substituir",
    categoria: "Tecnologia",
    beneficio: "Deixa celular, mesa e dia a dia mais práticos.",
    preco: "R$ 00,00",
    parcelamento: "ou em até 12x no cartão*",
    selo: "Novidade",
    link: "#",
    imagemTexto: "Foto do produto"
  },
  {
    nome: "Produto exemplo 3 — substituir",
    categoria: "Beleza e cuidados",
    beneficio: "Cuidado pessoal simples, sem rotina complicada.",
    preco: "R$ 00,00",
    parcelamento: "ou em até 12x no cartão*",
    selo: "",
    link: "#",
    imagemTexto: "Foto do produto"
  },
  {
    nome: "Produto exemplo 4 — substituir",
    categoria: "Esporte e lazer",
    beneficio: "Para se movimentar mais e recuperar energia.",
    preco: "R$ 00,00",
    parcelamento: "ou em até 12x no cartão*",
    selo: "",
    link: "#",
    imagemTexto: "Foto do produto"
  },
  {
    nome: "Produto exemplo 5 — substituir",
    categoria: "Casa e utilidades",
    beneficio: "Corta tarefa repetida e facilita a limpeza.",
    preco: "R$ 00,00",
    parcelamento: "ou em até 12x no cartão*",
    selo: "Custo-benefício",
    link: "#",
    imagemTexto: "Foto do produto"
  },
  {
    nome: "Produto exemplo 6 — substituir",
    categoria: "Tecnologia",
    beneficio: "Acessório pequeno, ganho grande no dia a dia.",
    preco: "R$ 00,00",
    parcelamento: "ou em até 12x no cartão*",
    selo: "",
    link: "#",
    imagemTexto: "Foto do produto"
  }
];

const categorias = [
  { nome: "Casa e utilidades", descricao: "Organizar, limpar e facilitar a rotina." },
  { nome: "Tecnologia", descricao: "Acessórios e gadgets para o dia a dia." },
  { nome: "Beleza e cuidados", descricao: "Cuidado pessoal e bem-estar." },
  { nome: "Esporte e lazer", descricao: "Movimento, energia e tempo livre." }
];

let categoriaAtiva = "Todas";
let termoBusca = "";

const grid = document.getElementById("product-grid");
const emptyState = document.getElementById("empty-state");
const resultCount = document.getElementById("result-count");
const chipsBox = document.getElementById("filter-chips");
const categoryGrid = document.getElementById("category-grid");

function renderCategorias() {
  categoryGrid.innerHTML = "";
  categorias.forEach((c) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card category";
    card.innerHTML = `<h3>${c.nome}</h3><p>${c.descricao}</p><span class="category-cta">Ver produtos &rsaquo;</span>`;
    card.addEventListener("click", () => {
      categoriaAtiva = c.nome;
      renderChips();
      renderProdutos();
      document.getElementById("vitrine").scrollIntoView({ behavior: "smooth" });
    });
    categoryGrid.appendChild(card);
  });
}

function renderChips() {
  chipsBox.innerHTML = "";
  ["Todas", ...categorias.map((c) => c.nome)].forEach((nome) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip" + (nome === categoriaAtiva ? " chip-active" : "");
    chip.textContent = nome;
    chip.setAttribute("aria-pressed", nome === categoriaAtiva ? "true" : "false");
    chip.addEventListener("click", () => {
      categoriaAtiva = nome;
      renderChips();
      renderProdutos();
    });
    chipsBox.appendChild(chip);
  });
}

function renderProdutos() {
  const termo = termoBusca.trim().toLowerCase();
  const visiveis = produtos.filter((p) => {
    const naCategoria = categoriaAtiva === "Todas" || p.categoria === categoriaAtiva;
    const naBusca = !termo || `${p.nome} ${p.categoria} ${p.beneficio}`.toLowerCase().includes(termo);
    return naCategoria && naBusca;
  });

  grid.innerHTML = "";
  visiveis.forEach((p) => {
    const card = document.createElement("article");
    card.className = "card product";
    card.innerHTML = `
      <div class="thumb">${p.selo ? `<span class="badge">${p.selo}</span>` : ""}<span>${p.imagemTexto}</span></div>
      <p class="product-category">${p.categoria}</p>
      <h3>${p.nome}</h3>
      <p class="benefit">${p.beneficio}</p>
      <p class="price">${p.preco}</p>
      <p class="installments">${p.parcelamento}</p>
      <a class="btn btn-buy" href="${p.link}" target="_blank" rel="noopener">Comprar agora</a>
      <p class="microtrust">Compra protegida* · Envio rápido* · Troca fácil*</p>`;
    grid.appendChild(card);
  });

  emptyState.hidden = visiveis.length > 0;
  resultCount.textContent = visiveis.length === 1
    ? "1 produto na vitrine"
    : `${visiveis.length} produtos na vitrine`;
}

document.getElementById("search").addEventListener("input", (event) => {
  termoBusca = event.target.value;
  renderProdutos();
});

renderCategorias();
renderChips();
renderProdutos();
document.getElementById("year").textContent = new Date().getFullYear();
