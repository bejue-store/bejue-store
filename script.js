// ============================================================
// BEJUE STORE — edite os produtos e contatos aqui.
// Troque nome, categoria, beneficio, uso, preco, parcelamento
// e link pelos dados reais de cada produto. O preco exibido e
// apenas vitrine: o valor final deve ser conferido na pagina
// de finalizacao. Nunca publique exemplo como se fosse real.
// Sem biblioteca externa: JS puro, leve para celular.
// ============================================================
const WHATSAPP_LOJA = "5500000000000"; // EDITAVEL: DDI+DDD+numero, so digitos
const EMAIL_LOJA = "bejuestore@gmail.com";

const produtos = [
  {
    id: "produto-exemplo-1",
    nome: "Achado para organizar a casa",
    categoria: "Casa e utilidades",
    beneficio: "Organiza a rotina e economiza espaço em casa.",
    uso: "No uso real: entra naquele canto que vive bagunçado e devolve a bancada livre para o resto do dia.",
    preco: "Ver preço atual",
    parcelamento: "Preço, frete e prazo na página de finalização",
    selo: "Mais procurado",
    link: "#",
    imagemTexto: "Foto em breve"
  },
  {
    id: "produto-exemplo-2",
    nome: "Achado para o dia a dia no celular",
    categoria: "Tecnologia",
    beneficio: "Deixa celular, mesa e dia a dia mais práticos.",
    uso: "No uso real: fica na mesa ou na bolsa e corta aquela interrupção boba que se repete todo dia.",
    preco: "Ver preço atual",
    parcelamento: "Preço, frete e prazo na página de finalização",
    selo: "Novidade",
    link: "#",
    imagemTexto: "Foto em breve"
  },
  {
    id: "produto-exemplo-3",
    nome: "Achado de cuidado pessoal",
    categoria: "Beleza e cuidados",
    beneficio: "Cuidado pessoal simples, sem rotina complicada.",
    uso: "No uso real: encaixa em poucos minutos de manhã ou à noite, sem virar mais uma obrigação.",
    preco: "Ver preço atual",
    parcelamento: "Preço, frete e prazo na página de finalização",
    selo: "",
    link: "#",
    imagemTexto: "Foto em breve"
  },
  {
    id: "produto-exemplo-4",
    nome: "Achado para se movimentar",
    categoria: "Esporte e lazer",
    beneficio: "Para se movimentar mais e recuperar energia.",
    uso: "No uso real: acompanha o treino, a caminhada ou o fim de semana sem pesar na mochila.",
    preco: "Ver preço atual",
    parcelamento: "Preço, frete e prazo na página de finalização",
    selo: "",
    link: "#",
    imagemTexto: "Foto em breve"
  },
  {
    id: "produto-exemplo-5",
    nome: "Achado para facilitar a limpeza",
    categoria: "Casa e utilidades",
    beneficio: "Corta tarefa repetida e facilita a limpeza.",
    uso: "No uso real: resolve em minutos a tarefa que hoje toma o dobro do tempo na faxina da semana.",
    preco: "Ver preço atual",
    parcelamento: "Preço, frete e prazo na página de finalização",
    selo: "Custo-benefício",
    link: "#",
    imagemTexto: "Foto em breve"
  },
  {
    id: "produto-exemplo-6",
    nome: "Acessório pequeno, ajuda grande",
    categoria: "Tecnologia",
    beneficio: "Acessório pequeno, ganho grande no dia a dia.",
    uso: "No uso real: pequeno o bastante para estar sempre à mão quando o problema aparece.",
    preco: "Ver preço atual",
    parcelamento: "Preço, frete e prazo na página de finalização",
    selo: "",
    link: "#",
    imagemTexto: "Foto em breve"
  }
];

const categorias = [
  { nome: "Casa e utilidades", descricao: "Para a casa funcionar sem você se matar." },
  { nome: "Tecnologia", descricao: "Pequenas ajudas para celular, mesa e bolsa." },
  { nome: "Beleza e cuidados", descricao: "Cuidar de você em poucos minutos." },
  { nome: "Esporte e lazer", descricao: "Para se mexer, respirar e recarregar." }
];

// ---------- Estado ----------
let categoriaAtiva = "Todas";
let termoBusca = "";
let ordenacao = "relevancia";
let soFavoritos = false;
let ultimoProdutoVisto = null;
const comparacao = []; // ids, maximo 3

const CHAVE_FAVORITOS = "bejue-favoritos";
function lerFavoritos() {
  try {
    const bruto = localStorage.getItem(CHAVE_FAVORITOS);
    const lista = bruto ? JSON.parse(bruto) : [];
    return new Set(Array.isArray(lista) ? lista.filter((id) => produtos.some((p) => p.id === id)) : []);
  } catch (e) { return new Set(); }
}
const favoritos = lerFavoritos();
function salvarFavoritos() {
  try { localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify([...favoritos])); } catch (e) { /* sem armazenamento: favoritos valem so na sessao */ }
}

// ---------- Utilidades ----------
const $ = (id) => document.getElementById(id);
const grid = $("product-grid");
const emptyState = $("empty-state");
const resultCount = $("result-count");
const chipsBox = $("filter-chips");
const categoryGrid = $("category-grid");

function esc(texto) {
  return String(texto == null ? "" : texto)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function produtoPorId(id) { return produtos.find((p) => p.id === id); }
function urlProduto(p) { return location.href.split("#")[0] + "#produto=" + encodeURIComponent(p.id); }
function urlLoja() { return location.href.split("#")[0]; }

let toastTimer = null;
function mostrarToast(mensagem) {
  const toast = $("toast");
  toast.textContent = mensagem;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3200);
}

// Compartilhamento: Web Share quando disponivel; senao copia o link.
async function compartilhar(titulo, texto, url) {
  if (navigator.share) {
    try { await navigator.share({ title: titulo, text: texto, url }); return; }
    catch (e) { if (e && e.name === "AbortError") return; }
  }
  try {
    await navigator.clipboard.writeText(url);
    mostrarToast("Link copiado. É só colar e indicar.");
  } catch (e) {
    const area = document.createElement("textarea");
    area.value = url;
    area.setAttribute("readonly", "");
    area.style.position = "fixed"; area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); mostrarToast("Link copiado. É só colar e indicar."); }
    catch (err) { mostrarToast("Copie o link: " + url); }
    area.remove();
  }
}
function compartilharProduto(p) {
  compartilhar("Bejue Store", p.nome + " — " + p.beneficio, urlProduto(p));
}
function compartilharLoja() {
  compartilhar("Bejue Store", "Achados que facilitam seu dia: casa, tecnologia, beleza e lazer.", urlLoja());
}

// ---------- Categorias e filtros ----------
function renderCategorias() {
  categoryGrid.innerHTML = "";
  categorias.forEach((c) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card category";
    card.setAttribute("aria-label", "Ver produtos de " + c.nome);
    card.innerHTML = "<h3>" + esc(c.nome) + "</h3><p>" + esc(c.descricao) + "</p><span class=\"category-cta\">Ver produtos &rsaquo;</span>";
    card.addEventListener("click", () => {
      categoriaAtiva = c.nome;
      renderChips(); renderProdutos();
      $("vitrine").scrollIntoView({ behavior: "smooth" });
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
    chip.addEventListener("click", () => { categoriaAtiva = nome; renderChips(); renderProdutos(); });
    chipsBox.appendChild(chip);
  });
}

function produtosVisiveis() {
  const termo = termoBusca.trim().toLowerCase();
  const visiveis = produtos.filter((p) => {
    const naCategoria = categoriaAtiva === "Todas" || p.categoria === categoriaAtiva;
    const naBusca = !termo || (p.nome + " " + p.categoria + " " + p.beneficio).toLowerCase().includes(termo);
    const noFavorito = !soFavoritos || favoritos.has(p.id);
    return naCategoria && naBusca && noFavorito;
  });
  if (ordenacao === "nome-az") visiveis.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
  else if (ordenacao === "nome-za") visiveis.sort((a, b) => b.nome.localeCompare(a.nome, "pt-BR"));
  // relevancia: ordem editorial da vitrine (posicao no array produtos)
  return visiveis;
}

// ---------- Cards ----------
function botoesProduto(p) {
  const fav = favoritos.has(p.id);
  const comp = comparacao.includes(p.id);
  return "<div class=\"card-actions\">" +
    "<button type=\"button\" class=\"icon-btn\" data-acao=\"favoritar\" data-id=\"" + esc(p.id) + "\" aria-pressed=\"" + fav + "\" aria-label=\"" + (fav ? "Remover dos favoritos: " : "Favoritar: ") + esc(p.nome) + "\" title=\"Favoritar\">" + (fav ? "♥" : "♡") + "</button>" +
    "<button type=\"button\" class=\"icon-btn\" data-acao=\"comparar\" data-id=\"" + esc(p.id) + "\" aria-pressed=\"" + comp + "\" aria-label=\"" + (comp ? "Remover da comparação: " : "Adicionar à comparação: ") + esc(p.nome) + "\" title=\"Comparar (até 3)\">⇄</button>" +
    "<button type=\"button\" class=\"icon-btn\" data-acao=\"compartilhar\" data-id=\"" + esc(p.id) + "\" aria-label=\"Indicar este produto: " + esc(p.nome) + "\" title=\"Indicar\">↗</button>" +
    "<button type=\"button\" class=\"icon-btn icon-btn-text\" data-acao=\"vista-rapida\" data-id=\"" + esc(p.id) + "\" aria-haspopup=\"dialog\" aria-label=\"Vista rápida: " + esc(p.nome) + "\">Vista rápida</button>" +
    "</div>";
}

function renderProdutos() {
  const visiveis = produtosVisiveis();
  grid.innerHTML = "";
  visiveis.forEach((p) => {
    const card = document.createElement("article");
    card.className = "card product";
    card.id = "card-" + p.id;
    card.innerHTML =
      "<div class=\"thumb\">" + (p.selo ? "<span class=\"badge\">" + esc(p.selo) + "</span>" : "") + "<span>" + esc(p.imagemTexto) + "</span></div>" +
      "<p class=\"product-category\">" + esc(p.categoria) + "</p>" +
      "<h3>" + esc(p.nome) + "</h3>" +
      "<p class=\"benefit\">" + esc(p.beneficio) + "</p>" +
      "<p class=\"use-proof\">" + esc(p.uso) + "</p>" +
      "<p class=\"price\">" + esc(p.preco) + "</p>" +
      "<p class=\"installments\">" + esc(p.parcelamento) + "</p>" +
      "<a class=\"btn btn-buy\" href=\"" + esc(p.link) + "\" target=\"_blank\" rel=\"noopener\" aria-label=\"Comprar agora: " + esc(p.nome) + "\">Comprar agora</a>" +
      botoesProduto(p) +
      "<p class=\"microtrust\">Compra protegida* · Envio rápido* · Troca fácil*</p>";
    grid.appendChild(card);
  });
  emptyState.hidden = visiveis.length > 0;
  resultCount.textContent = visiveis.length === 1 ? "1 achado para você olhar" : visiveis.length + " achados para você olhar";
  $("fav-count").textContent = "(" + favoritos.size + ")";
  renderExplore();
}

// Recomendacao simples: mesma categoria do ultimo visto / filtro ativo,
// senao favoritos, senao o restante da vitrine. Sem inventar popularidade.
function renderExplore() {
  const box = $("explore-grid");
  const sub = $("explore-sub");
  let base = [];
  let rotulo = "Sugestões para continuar explorando a vitrine.";
  const referencia = ultimoProdutoVisto ? produtoPorId(ultimoProdutoVisto) : null;
  if (referencia) {
    base = produtos.filter((p) => p.categoria === referencia.categoria && p.id !== referencia.id);
    rotulo = "Mais de " + referencia.categoria + ", na mesma linha do que você abriu.";
  }
  if (!base.length && categoriaAtiva !== "Todas") {
    base = produtos.filter((p) => p.categoria === categoriaAtiva);
    rotulo = "Continue em " + categoriaAtiva + ".";
  }
  if (!base.length && favoritos.size) {
    base = produtos.filter((p) => favoritos.has(p.id));
    rotulo = "Seus favoritos, para retomar de onde parou.";
  }
  if (!base.length) base = produtos.slice();
  sub.textContent = rotulo;
  box.innerHTML = "";
  base.slice(0, 3).forEach((p) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "explore-item";
    item.setAttribute("aria-haspopup", "dialog");
    item.setAttribute("aria-label", "Vista rápida: " + p.nome);
    item.innerHTML = "<span class=\"explore-cat\">" + esc(p.categoria) + "</span><strong>" + esc(p.nome) + "</strong><span>" + esc(p.beneficio) + "</span>";
    item.addEventListener("click", () => abrirModal(p.id, item));
    box.appendChild(item);
  });
}

// ---------- Favoritos / comparar / compartilhar (delegacao) ----------
function alternarFavorito(id) {
  if (favoritos.has(id)) { favoritos.delete(id); mostrarToast("Removido dos favoritos."); }
  else { favoritos.add(id); mostrarToast("Salvo nos favoritos ♥"); }
  salvarFavoritos();
  renderProdutos();
  atualizarModalSeAberto(id);
}
function alternarComparacao(id) {
  const indice = comparacao.indexOf(id);
  if (indice >= 0) comparacao.splice(indice, 1);
  else if (comparacao.length >= 3) { mostrarToast("Comparação cheia: remova um produto para adicionar outro (máx. 3)."); return; }
  else comparacao.push(id);
  renderComparacao();
  renderProdutos();
  atualizarModalSeAberto(id);
}
document.addEventListener("click", (event) => {
  const botao = event.target.closest("[data-acao]");
  if (!botao) return;
  const p = produtoPorId(botao.dataset.id);
  if (!p) return;
  if (botao.dataset.acao === "favoritar") alternarFavorito(p.id);
  else if (botao.dataset.acao === "comparar") alternarComparacao(p.id);
  else if (botao.dataset.acao === "compartilhar") compartilharProduto(p);
  else if (botao.dataset.acao === "vista-rapida") abrirModal(p.id, botao);
});

// ---------- Painel de comparacao ----------
function renderComparacao() {
  const bar = $("compare-bar");
  const panel = $("compare-panel");
  bar.hidden = comparacao.length === 0;
  $("compare-title").textContent = "Comparar (" + comparacao.length + "/3)";
  const chips = $("compare-chips");
  chips.innerHTML = "";
  comparacao.forEach((id) => {
    const p = produtoPorId(id);
    const chip = document.createElement("span");
    chip.className = "compare-chip";
    chip.innerHTML = esc(p.nome) + " <button type=\"button\" aria-label=\"Remover da comparação: " + esc(p.nome) + "\">×</button>";
    chip.querySelector("button").addEventListener("click", () => alternarComparacao(id));
    chips.appendChild(chip);
  });
  if (!comparacao.length) { panel.hidden = true; $("compare-open").setAttribute("aria-expanded", "false"); }
  if (!panel.hidden) preencherPainelComparacao();
}
function preencherPainelComparacao() {
  const panel = $("compare-panel");
  const itens = comparacao.map(produtoPorId).filter(Boolean);
  const linhas = [
    ["Categoria", (p) => p.categoria],
    ["Benefício", (p) => p.beneficio],
    ["No uso real", (p) => p.uso],
    ["Preço de vitrine", (p) => p.preco + " · " + p.parcelamento]
  ];
  let html = "<div class=\"compare-scroll\"><table class=\"compare-table\"><caption class=\"sr-only\">Comparação dos produtos selecionados</caption><thead><tr><th scope=\"col\"><span class=\"sr-only\">Critério</span></th>";
  itens.forEach((p) => { html += "<th scope=\"col\">" + esc(p.nome) + "</th>"; });
  html += "</tr></thead><tbody>";
  linhas.forEach(([rotulo, valor]) => {
    html += "<tr><th scope=\"row\">" + esc(rotulo) + "</th>";
    itens.forEach((p) => { html += "<td>" + esc(valor(p)) + "</td>"; });
    html += "</tr>";
  });
  html += "<tr><th scope=\"row\"><span class=\"sr-only\">Comprar</span></th>";
  itens.forEach((p) => {
    html += "<td><a class=\"btn btn-small\" href=\"" + esc(p.link) + "\" target=\"_blank\" rel=\"noopener\">Comprar agora</a></td>";
  });
  html += "</tr></tbody></table></div><p class=\"fine-note\">Preço de vitrine: confira valor, frete e prazo ao finalizar.</p>";
  panel.innerHTML = html;
}
$("compare-open").addEventListener("click", () => {
  const panel = $("compare-panel");
  const abrir = panel.hidden;
  if (abrir) preencherPainelComparacao();
  panel.hidden = !abrir;
  $("compare-open").setAttribute("aria-expanded", abrir ? "true" : "false");
  $("compare-open").textContent = abrir ? "Ocultar comparação" : "Ver comparação";
});
$("compare-clear").addEventListener("click", () => {
  comparacao.length = 0;
  renderComparacao(); renderProdutos();
  mostrarToast("Comparação limpa.");
});

// ---------- Vista rapida (modal acessivel) ----------
const backdrop = $("modal-backdrop");
const modal = $("product-modal");
let focoAnterior = null;
let modalProdutoId = null;

function conteudoModal(p) {
  const relacionados = produtos.filter((o) => o.categoria === p.categoria && o.id !== p.id).slice(0, 2);
  let html =
    "<div class=\"thumb modal-thumb\">" + (p.selo ? "<span class=\"badge\">" + esc(p.selo) + "</span>" : "") + "<span>" + esc(p.imagemTexto) + "</span></div>" +
    "<p class=\"product-category\">" + esc(p.categoria) + "</p>" +
    "<h3 id=\"modal-title\">" + esc(p.nome) + "</h3>" +
    "<p class=\"modal-benefit\" id=\"modal-benefit\">" + esc(p.beneficio) + "</p>" +
    "<p class=\"use-proof\">" + esc(p.uso) + "</p>" +
    "<p class=\"price\">" + esc(p.preco) + "</p>" +
    "<p class=\"installments\">" + esc(p.parcelamento) + "</p>" +
    "<a class=\"btn btn-buy\" href=\"" + esc(p.link) + "\" target=\"_blank\" rel=\"noopener\">Comprar agora</a>" +
    botoesProduto(p) +
    "<p class=\"microtrust\">Compra protegida* · Envio rápido* · Troca fácil* — confira as condições ao finalizar.</p>";
  if (relacionados.length) {
    html += "<div class=\"modal-related\"><h4>Continue explorando em " + esc(p.categoria) + "</h4>";
    relacionados.forEach((o) => {
      html += "<button type=\"button\" class=\"explore-item\" data-relacionado=\"" + esc(o.id) + "\" aria-label=\"Vista rápida: " + esc(o.nome) + "\"><strong>" + esc(o.nome) + "</strong><span>" + esc(o.beneficio) + "</span></button>";
    });
    html += "</div>";
  }
  return html;
}
function abrirModal(id, origem) {
  const p = produtoPorId(id);
  if (!p) return;
  focoAnterior = origem || document.activeElement;
  modalProdutoId = id;
  ultimoProdutoVisto = id;
  $("modal-content").innerHTML = conteudoModal(p);
  backdrop.hidden = false;
  document.body.classList.add("modal-open");
  $("modal-close").focus();
  renderExplore();
}
function fecharModal() {
  backdrop.hidden = true;
  modalProdutoId = null;
  document.body.classList.remove("modal-open");
  if (location.hash.startsWith("#produto=")) {
    history.replaceState(null, "", location.pathname + location.search);
  }
  if (focoAnterior && document.contains(focoAnterior)) focoAnterior.focus();
}
function atualizarModalSeAberto(id) {
  if (!backdrop.hidden && modalProdutoId === id) {
    const ativo = document.activeElement;
    const acao = ativo && ativo.dataset ? ativo.dataset.acao : null;
    $("modal-content").innerHTML = conteudoModal(produtoPorId(id));
    const alvo = acao ? modal.querySelector("[data-acao=\"" + acao + "\"]") : $("modal-close");
    if (alvo) alvo.focus();
  }
}
$("modal-close").addEventListener("click", fecharModal);
backdrop.addEventListener("click", (event) => { if (event.target === backdrop) fecharModal(); });
$("modal-content").addEventListener("click", (event) => {
  const rel = event.target.closest("[data-relacionado]");
  if (rel) abrirModal(rel.dataset.relacionado, $("modal-close"));
});
document.addEventListener("keydown", (event) => {
  if (backdrop.hidden) return;
  if (event.key === "Escape") { fecharModal(); return; }
  if (event.key !== "Tab") return;
  // Trava de foco dentro do modal
  const focaveis = [...modal.querySelectorAll("a[href], button:not([disabled]), input, select, [tabindex]:not([tabindex=\"-1\"])")]
    .filter((el) => el.offsetParent !== null);
  if (!focaveis.length) return;
  const primeiro = focaveis[0];
  const ultimo = focaveis[focaveis.length - 1];
  if (event.shiftKey && document.activeElement === primeiro) { event.preventDefault(); ultimo.focus(); }
  else if (!event.shiftKey && document.activeElement === ultimo) { event.preventDefault(); primeiro.focus(); }
});

// ---------- Busca, ordenacao, favoritos, limpar ----------
$("search").addEventListener("input", (event) => { termoBusca = event.target.value; renderProdutos(); });
$("sort").addEventListener("change", (event) => { ordenacao = event.target.value; renderProdutos(); });
$("fav-filter").addEventListener("click", () => {
  soFavoritos = !soFavoritos;
  $("fav-filter").setAttribute("aria-pressed", soFavoritos ? "true" : "false");
  $("fav-filter").classList.toggle("chip-active", soFavoritos);
  renderProdutos();
});
$("clear-filters").addEventListener("click", () => {
  categoriaAtiva = "Todas"; termoBusca = ""; ordenacao = "relevancia"; soFavoritos = false;
  $("search").value = ""; $("sort").value = "relevancia";
  $("fav-filter").setAttribute("aria-pressed", "false");
  $("fav-filter").classList.remove("chip-active");
  renderChips(); renderProdutos();
});

// ---------- Compartilhar a loja ----------
$("share-store").addEventListener("click", compartilharLoja);
$("share-store-2").addEventListener("click", compartilharLoja);

// ---------- Captura de interesse ----------
let canalInteresse = "whatsapp";
document.querySelectorAll("#interest-form [data-channel]").forEach((botao) => {
  botao.addEventListener("click", () => { canalInteresse = botao.dataset.channel; });
});
$("interest-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const nome = $("interest-name").value.trim();
  const interesse = $("interest-what").value.trim();
  const erro = $("interest-error");
  if (!nome || !interesse) {
    erro.hidden = false;
    (!nome ? $("interest-name") : $("interest-what")).focus();
    return;
  }
  erro.hidden = true;
  const mensagem = "Olá, Bejue Store! Sou " + nome + " e procuro: " + interesse + ". Podem me ajudar a escolher?";
  if (canalInteresse === "email") {
    location.href = "mailto:" + EMAIL_LOJA +
      "?subject=" + encodeURIComponent("Procuro um produto — Bejue Store") +
      "&body=" + encodeURIComponent(mensagem);
  } else {
    window.open("https://wa.me/" + WHATSAPP_LOJA + "?text=" + encodeURIComponent(mensagem), "_blank", "noopener");
  }
  mostrarToast("Obrigado, " + nome + "! Abrimos o canal escolhido com sua mensagem pronta.");
});
const whatsappConfigurado = /^\d{12,13}$/.test(WHATSAPP_LOJA) && !/^55(0+)$/.test(WHATSAPP_LOJA);
if (whatsappConfigurado) { $("whatsapp-cta").href = "https://wa.me/" + WHATSAPP_LOJA; }
else { $("whatsapp-cta").hidden = true; document.querySelectorAll('[data-channel="whatsapp"]').forEach((b) => { b.hidden = true; }); }
document.addEventListener("click", (event) => {
  const compra = event.target.closest("a.btn-buy, .compare-table a.btn");
  if (compra && (compra.getAttribute("href") === "#" || !compra.getAttribute("href"))) {
    event.preventDefault();
    mostrarToast("Esse achado entra na loja já já. Deixa seu nome aqui embaixo que a gente te avisa.");
    document.getElementById("interesse").scrollIntoView({ behavior: "smooth" });
  }
});

// Categorias do hero: filtram a vitrine e levam direto para ela.
document.querySelectorAll("[data-hero-category]").forEach((botao) => {
  botao.addEventListener("click", () => {
    categoriaAtiva = botao.dataset.heroCategory;
    renderChips(); renderProdutos();
    $("vitrine").scrollIntoView({ behavior: "smooth" });
  });
});

// ---------- Inicio ----------
renderCategorias();
renderChips();
renderProdutos();
renderComparacao();
$("year").textContent = new Date().getFullYear();

// Link direto de produto compartilhado (#produto=id) abre a vista rapida
// somente se o id existir. Parametro invalido nao abre modal vazio.
if (location.hash.startsWith("#produto=")) {
  let id = "";
  try { id = decodeURIComponent(location.hash.slice("#produto=".length)); } catch (e) { id = ""; }
  if (id && produtoPorId(id)) abrirModal(id, null);
  else backdrop.hidden = true;
}
