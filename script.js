"use strict";

/*
  Exemplo demonstrativo de controle de estoque.
  Todos os produtos são fictícios e os dados ficam apenas no localStorage
  do navegador de quem abre a página.
*/

const STORAGE_KEY = "exemplo-controle-estoque-produtos-v1";

const produtosExemplo = [
  {
    id: "exemplo-1",
    nome: "Café torrado 500 g",
    categoria: "Alimentos",
    codigo: "ALI-001",
    quantidade: 24,
    estoqueMinimo: 8,
    preco: 18.9
  },
  {
    id: "exemplo-2",
    nome: "Arroz branco 5 kg",
    categoria: "Alimentos",
    codigo: "ALI-002",
    quantidade: 6,
    estoqueMinimo: 10,
    preco: 27.5
  },
  {
    id: "exemplo-3",
    nome: "Suco de laranja 1 L",
    categoria: "Bebidas",
    codigo: "BEB-001",
    quantidade: 32,
    estoqueMinimo: 12,
    preco: 8.99
  },
  {
    id: "exemplo-4",
    nome: "Detergente neutro 500 ml",
    categoria: "Limpeza",
    codigo: "LIM-001",
    quantidade: 4,
    estoqueMinimo: 10,
    preco: 3.49
  },
  {
    id: "exemplo-5",
    nome: "Sabonete em barra",
    categoria: "Higiene",
    codigo: "HIG-001",
    quantidade: 48,
    estoqueMinimo: 15,
    preco: 2.99
  },
  {
    id: "exemplo-6",
    nome: "Caderno pautado 96 folhas",
    categoria: "Papelaria",
    codigo: "PAP-001",
    quantidade: 0,
    estoqueMinimo: 6,
    preco: 14.9
  }
];

const elementos = {
  formulario: document.querySelector("#form-produto"),
  nome: document.querySelector("#nome"),
  categoria: document.querySelector("#categoria"),
  codigo: document.querySelector("#codigo"),
  quantidade: document.querySelector("#quantidade"),
  estoqueMinimo: document.querySelector("#estoque-minimo"),
  preco: document.querySelector("#preco"),
  busca: document.querySelector("#busca"),
  filtroCategoria: document.querySelector("#filtro-categoria"),
  filtroStatus: document.querySelector("#filtro-status"),
  listaProdutos: document.querySelector("#lista-produtos"),
  estadoVazio: document.querySelector("#estado-vazio"),
  contadorResultados: document.querySelector("#contador-resultados"),
  totalProdutos: document.querySelector("#total-produtos"),
  totalUnidades: document.querySelector("#total-unidades"),
  valorTotal: document.querySelector("#valor-total"),
  totalBaixo: document.querySelector("#total-baixo"),
  alertaEstoque: document.querySelector("#alerta-estoque"),
  listaAlerta: document.querySelector("#lista-alerta"),
  feedback: document.querySelector("#feedback"),
  exportarCsv: document.querySelector("#exportar-csv"),
  restaurarExemplos: document.querySelector("#restaurar-exemplos")
};

const formatadorMoeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL"
});

let produtos = carregarProdutos();

function clonarExemplos() {
  return produtosExemplo.map((produto) => ({ ...produto }));
}

function produtoValido(produto) {
  return (
    produto !== null &&
    typeof produto === "object" &&
    typeof produto.id === "string" &&
    typeof produto.nome === "string" &&
    produto.nome.trim() !== "" &&
    typeof produto.categoria === "string" &&
    typeof produto.codigo === "string" &&
    Number.isFinite(Number(produto.quantidade)) &&
    Number.isFinite(Number(produto.estoqueMinimo)) &&
    Number.isFinite(Number(produto.preco))
  );
}

function normalizarProduto(produto) {
  return {
    id: String(produto.id),
    nome: String(produto.nome).trim(),
    categoria: String(produto.categoria).trim() || "Outros",
    codigo: String(produto.codigo).trim().toUpperCase(),
    quantidade: Math.max(0, Math.trunc(Number(produto.quantidade))),
    estoqueMinimo: Math.max(0, Math.trunc(Number(produto.estoqueMinimo))),
    preco: Math.max(0, Number(produto.preco))
  };
}

function carregarProdutos() {
  try {
    const dadosSalvos = localStorage.getItem(STORAGE_KEY);

    if (!dadosSalvos) {
      return clonarExemplos();
    }

    const dados = JSON.parse(dadosSalvos);

    if (!Array.isArray(dados)) {
      return clonarExemplos();
    }

    return dados.filter(produtoValido).map(normalizarProduto);
  } catch (erro) {
    console.warn("Não foi possível carregar os dados salvos. Os exemplos serão usados.", erro);
    return clonarExemplos();
  }
}

function salvarProdutos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(produtos));
  } catch (erro) {
    console.warn("Não foi possível salvar no localStorage.", erro);
    mostrarFeedback(
      "As alterações foram aplicadas nesta tela, mas o navegador não permitiu salvá-las.",
      "error"
    );
  }
}

function escaparHtml(valor) {
  return String(valor)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function normalizarTexto(valor) {
  return String(valor)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

function obterStatus(produto) {
  if (produto.quantidade === 0) {
    return { chave: "zerado", rotulo: "Sem estoque" };
  }

  if (produto.quantidade <= produto.estoqueMinimo) {
    return { chave: "baixo", rotulo: "Estoque baixo" };
  }

  return { chave: "ok", rotulo: "Estoque normal" };
}

function mostrarFeedback(mensagem, tipo = "success") {
  elementos.feedback.textContent = mensagem;
  elementos.feedback.className = `feedback feedback--${tipo}`;
}

function produtosFiltrados() {
  const termo = normalizarTexto(elementos.busca.value);
  const categoria = elementos.filtroCategoria.value;
  const status = elementos.filtroStatus.value;

  return produtos
    .filter((produto) => {
      const correspondeBusca =
        termo === "" ||
        normalizarTexto(produto.nome).includes(termo) ||
        normalizarTexto(produto.codigo).includes(termo);
      const correspondeCategoria = categoria === "" || produto.categoria === categoria;
      const correspondeStatus = status === "" || obterStatus(produto).chave === status;

      return correspondeBusca && correspondeCategoria && correspondeStatus;
    })
    .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
}

function atualizarResumo() {
  const totalUnidades = produtos.reduce((total, produto) => total + produto.quantidade, 0);
  const valorTotal = produtos.reduce(
    (total, produto) => total + produto.quantidade * produto.preco,
    0
  );
  const produtosBaixos = produtos.filter((produto) => obterStatus(produto).chave !== "ok");

  elementos.totalProdutos.textContent = String(produtos.length);
  elementos.totalUnidades.textContent = totalUnidades.toLocaleString("pt-BR");
  elementos.valorTotal.textContent = formatadorMoeda.format(valorTotal);
  elementos.totalBaixo.textContent = String(produtosBaixos.length);

  elementos.alertaEstoque.hidden = produtosBaixos.length === 0;
  elementos.listaAlerta.innerHTML = produtosBaixos
    .slice()
    .sort((a, b) => a.quantidade - b.quantidade || a.nome.localeCompare(b.nome, "pt-BR"))
    .map((produto) => {
      const status = obterStatus(produto).rotulo.toLowerCase();
      return `<li><strong>${escaparHtml(produto.nome)}</strong> — ${produto.quantidade} un. (${status}; mínimo: ${produto.estoqueMinimo})</li>`;
    })
    .join("");
}

function renderizarProdutos() {
  const filtrados = produtosFiltrados();

  elementos.contadorResultados.textContent =
    filtrados.length === 1
      ? "1 produto exibido."
      : `${filtrados.length} produtos exibidos.`;

  elementos.estadoVazio.hidden = filtrados.length !== 0;

  elementos.listaProdutos.innerHTML = filtrados
    .map((produto) => {
      const status = obterStatus(produto);
      const valorEstoque = produto.quantidade * produto.preco;
      const nomeSeguro = escaparHtml(produto.nome);

      return `
        <tr data-id="${escaparHtml(produto.id)}">
          <td>
            <span class="product-name">${nomeSeguro}</span>
            <span class="product-code">Código: ${escaparHtml(produto.codigo || "—")}</span>
          </td>
          <td>${escaparHtml(produto.categoria)}</td>
          <td><span class="quantity">${produto.quantidade}</span> un.</td>
          <td>${produto.estoqueMinimo} un.</td>
          <td>${formatadorMoeda.format(produto.preco)}</td>
          <td>${formatadorMoeda.format(valorEstoque)}</td>
          <td><span class="status status--${status.chave}">${status.rotulo}</span></td>
          <td>
            <div class="movement">
              <label class="visually-hidden" for="movimento-${escaparHtml(produto.id)}">
                Quantidade para movimentar ${nomeSeguro}
              </label>
              <input
                id="movimento-${escaparHtml(produto.id)}"
                class="movement-quantity"
                type="number"
                min="1"
                step="1"
                value="1"
                inputmode="numeric"
              >
              <button
                class="small-button"
                type="button"
                data-action="entrada"
                aria-label="Registrar entrada de ${nomeSeguro}"
              >+ Entrada</button>
              <button
                class="small-button small-button--out"
                type="button"
                data-action="saida"
                aria-label="Registrar saída de ${nomeSeguro}"
              >− Saída</button>
            </div>
          </td>
          <td>
            <button
              class="remove-button"
              type="button"
              data-action="remover"
              aria-label="Remover ${nomeSeguro} do estoque"
              title="Remover produto"
            >×</button>
          </td>
        </tr>
      `;
    })
    .join("");
}

function atualizarTela() {
  atualizarResumo();
  renderizarProdutos();
}

function gerarId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }

  return `produto-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function gerarCodigo(categoria) {
  const prefixos = {
    Alimentos: "ALI",
    Bebidas: "BEB",
    Limpeza: "LIM",
    Higiene: "HIG",
    Papelaria: "PAP",
    Outros: "OUT"
  };
  const prefixo = prefixos[categoria] || "OUT";
  const numero = String(produtos.length + 1).padStart(3, "0");
  return `${prefixo}-${numero}`;
}

function adicionarProduto(evento) {
  evento.preventDefault();

  const nome = elementos.nome.value.trim();
  const categoria = elementos.categoria.value;
  const codigoInformado = elementos.codigo.value.trim().toUpperCase();
  const quantidade = Number(elementos.quantidade.value);
  const estoqueMinimo = Number(elementos.estoqueMinimo.value);
  const preco = Number(elementos.preco.value);

  if (!nome) {
    mostrarFeedback("Informe o nome do produto.", "error");
    elementos.nome.focus();
    return;
  }

  if (!categoria) {
    mostrarFeedback("Selecione uma categoria.", "error");
    elementos.categoria.focus();
    return;
  }

  if (!Number.isInteger(quantidade) || quantidade < 0) {
    mostrarFeedback("A quantidade inicial deve ser um número inteiro igual ou maior que zero.", "error");
    elementos.quantidade.focus();
    return;
  }

  if (!Number.isInteger(estoqueMinimo) || estoqueMinimo < 0) {
    mostrarFeedback("O estoque mínimo deve ser um número inteiro igual ou maior que zero.", "error");
    elementos.estoqueMinimo.focus();
    return;
  }

  if (!Number.isFinite(preco) || preco < 0 || elementos.preco.value === "") {
    mostrarFeedback("Informe um preço unitário válido, igual ou maior que zero.", "error");
    elementos.preco.focus();
    return;
  }

  const codigo = codigoInformado || gerarCodigo(categoria);
  const codigoDuplicado = produtos.some(
    (produto) => normalizarTexto(produto.codigo) === normalizarTexto(codigo)
  );

  if (codigoDuplicado) {
    mostrarFeedback(`Já existe um produto com o código ${codigo}. Use outro código.`, "error");
    elementos.codigo.focus();
    elementos.codigo.select();
    return;
  }

  produtos.push({
    id: gerarId(),
    nome,
    categoria,
    codigo,
    quantidade,
    estoqueMinimo,
    preco
  });

  salvarProdutos();
  atualizarTela();
  elementos.formulario.reset();
  elementos.quantidade.value = "0";
  elementos.estoqueMinimo.value = "5";
  mostrarFeedback(`Produto fictício “${nome}” adicionado ao estoque.`);
  elementos.nome.focus();
}

function movimentarProduto(produto, tipo, quantidadeMovimento) {
  if (!Number.isInteger(quantidadeMovimento) || quantidadeMovimento <= 0) {
    mostrarFeedback("Informe uma quantidade inteira maior que zero para a movimentação.", "error");
    return false;
  }

  if (tipo === "saida" && quantidadeMovimento > produto.quantidade) {
    mostrarFeedback(
      `Não é possível retirar ${quantidadeMovimento} un. de “${produto.nome}”: há apenas ${produto.quantidade} un. em estoque.`,
      "error"
    );
    return false;
  }

  produto.quantidade += tipo === "entrada" ? quantidadeMovimento : -quantidadeMovimento;
  salvarProdutos();
  atualizarTela();

  const acao = tipo === "entrada" ? "Entrada registrada" : "Saída registrada";
  mostrarFeedback(
    `${acao}: ${quantidadeMovimento} un. de “${produto.nome}”. Saldo atual: ${produto.quantidade} un.`
  );
  return true;
}

function tratarAcaoProduto(evento) {
  const botao = evento.target.closest("button[data-action]");

  if (!botao) {
    return;
  }

  const linha = botao.closest("tr[data-id]");
  const produto = produtos.find((item) => item.id === linha?.dataset.id);

  if (!produto) {
    return;
  }

  const acao = botao.dataset.action;

  if (acao === "remover") {
    const confirmado = window.confirm(
      `Remover “${produto.nome}” desta demonstração? Você poderá restaurar os exemplos depois.`
    );

    if (!confirmado) {
      return;
    }

    produtos = produtos.filter((item) => item.id !== produto.id);
    salvarProdutos();
    atualizarTela();
    mostrarFeedback(`Produto “${produto.nome}” removido.`);
    return;
  }

  const campoQuantidade = linha.querySelector(".movement-quantity");
  const quantidadeMovimento = Number(campoQuantidade.value);
  const sucesso = movimentarProduto(produto, acao, quantidadeMovimento);

  if (!sucesso) {
    campoQuantidade.focus();
    campoQuantidade.select();
  }
}

function restaurarExemplos() {
  const confirmado = window.confirm(
    "Restaurar os produtos fictícios de exemplo? As alterações atuais desta demonstração serão substituídas."
  );

  if (!confirmado) {
    return;
  }

  produtos = clonarExemplos();
  elementos.busca.value = "";
  elementos.filtroCategoria.value = "";
  elementos.filtroStatus.value = "";
  salvarProdutos();
  atualizarTela();
  mostrarFeedback("Produtos fictícios de exemplo restaurados.");
}

function escaparCampoCsv(valor) {
  const texto = String(valor).replaceAll('"', '""');
  return `"${texto}"`;
}

function exportarCsv() {
  if (produtos.length === 0) {
    mostrarFeedback("Não há produtos para exportar.", "error");
    return;
  }

  const cabecalho = [
    "Nome",
    "Categoria",
    "Código",
    "Quantidade",
    "Estoque mínimo",
    "Preço unitário (R$)",
    "Valor em estoque (R$)",
    "Situação"
  ];

  const linhas = produtos
    .slice()
    .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"))
    .map((produto) => [
      produto.nome,
      produto.categoria,
      produto.codigo,
      produto.quantidade,
      produto.estoqueMinimo,
      produto.preco.toFixed(2).replace(".", ","),
      (produto.quantidade * produto.preco).toFixed(2).replace(".", ","),
      obterStatus(produto).rotulo
    ]);

  const conteudo = [cabecalho, ...linhas]
    .map((linha) => linha.map(escaparCampoCsv).join(";"))
    .join("\r\n");

  // O BOM ajuda o Excel a reconhecer acentos em arquivos CSV UTF-8.
  const arquivo = new Blob(["\uFEFF", conteudo], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(arquivo);
  const link = document.createElement("a");

  link.href = url;
  link.download = "estoque-demonstrativo.csv";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);

  mostrarFeedback("Arquivo CSV demonstrativo exportado com sucesso.");
}

elementos.formulario.addEventListener("submit", adicionarProduto);
elementos.listaProdutos.addEventListener("click", tratarAcaoProduto);
elementos.busca.addEventListener("input", renderizarProdutos);
elementos.filtroCategoria.addEventListener("change", renderizarProdutos);
elementos.filtroStatus.addEventListener("change", renderizarProdutos);
elementos.restaurarExemplos.addEventListener("click", restaurarExemplos);
elementos.exportarCsv.addEventListener("click", exportarCsv);

document.querySelector("#form-filtros").addEventListener("submit", (evento) => {
  evento.preventDefault();
});

salvarProdutos();
atualizarTela();
