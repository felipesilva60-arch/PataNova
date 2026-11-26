
const produtos = [
  { id: 1, nome: "Mordedor Abacaxi Flicks", preco: 18.60, emoji: "🍍" },
  { id: 2, nome: "KONG Classic Mordedor", preco: 119.99, emoji: "🦴" },
  { id: 3, nome: "Comedouro de Inox", preco: 39.90, emoji: "🥣" },
  { id: 4, nome: "Guia para Passeios", preco: 119.00, emoji: "🐕" },
  { id: 5, nome: "Comedouro Lento", preco: 26.90, emoji: "🍽️" },
  { id: 6, nome: "Cama Confort", preco: 209.90, emoji: "🛏️" },
  { id: 7, nome: "Arranhador para Gatos", preco: 57.99, emoji: "🐈" },
  { id: 8, nome: "Cama Confort para Gatos", preco: 85.90, emoji: "🐱" },
  { id: 9, nome: "Brinquedo Interativo", preco: 13.40, emoji: "🎾" },
  { id: 10, nome: "Fonte de Água Inox", preco: 199.99, emoji: "💧" },
  { id: 11, nome: "Brinquedo com Catnip", preco: 16.50, emoji: "🐾" },
  { id: 12, nome: "Bola com Plumas", preco: 13.40, emoji: "🪶" }
];

const cart = [];

const productsArea = document.getElementById("products");
const cartArea = document.querySelector(".cart");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const pixPayment = document.getElementById("pixPayment");

const dinheiro = valor => valor.toLocaleString("pt-BR", {
  style: "currency",
  currency: "BRL"
});

produtos.forEach(produto => {
  const card = document.createElement("article");
  card.className = "product";

  const foto = document.createElement("div");
  foto.className = "photo";
  foto.textContent = produto.emoji;

  const nome = document.createElement("h3");
  nome.textContent = produto.nome;

  const preco = document.createElement("p");
  preco.className = "price";
  preco.textContent = dinheiro(produto.preco);

  const botao = document.createElement("button");
  botao.textContent = "Adicionar ao carrinho";
  botao.addEventListener("click", () => adicionar(produto.id));

  card.append(foto, nome, preco, botao);
  productsArea.appendChild(card);
});

function adicionar(id) {
  const produto = produtos.find(p => p.id === id);
  const existente = cart.find(p => p.id === id);

  if (existente) {
    existente.quantidade++;
  } else {
    cart.push({ ...produto, quantidade: 1 });
  }

  atualizarCarrinho();
  abrirCarrinho();
}

function atualizarCarrinho() {
  cartItems.innerHTML = "";

  cart.forEach(item => {
    const linha = document.createElement("div");
    linha.className = "cart-item";

    const info = document.createElement("div");
    info.textContent = `${item.nome} — ${dinheiro(item.preco)} × ${item.quantidade}`;

    const controles = document.createElement("div");

    const menos = document.createElement("button");
    menos.textContent = "−";
    menos.addEventListener("click", () => alterar(item.id, -1));

    const mais = document.createElement("button");
    mais.textContent = "+";
    mais.addEventListener("click", () => alterar(item.id, 1));

    controles.append(menos, mais);
    linha.append(info, controles);
    cartItems.appendChild(linha);
  });

  const quantidade = cart.reduce((soma, item) => soma + item.quantidade, 0);
  const total = calcularTotal();

  cartCount.textContent = quantidade;
  cartTotal.textContent = dinheiro(total);
  pixPayment.hidden = true;
}

function calcularTotal() {
  return cart.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
}

function alterar(id, quantidade) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantidade += quantidade;

  if (item.quantidade <= 0) {
    cart.splice(cart.indexOf(item), 1);
  }

  atualizarCarrinho();
}

function abrirCarrinho() {
  cartArea.classList.add("active");
  overlay.classList.add("active");
}

function fecharCarrinho() {
  cartArea.classList.remove("active");
  overlay.classList.remove("active");
}

document.getElementById("openCart").addEventListener("click", abrirCarrinho);
document.getElementById("closeCart").addEventListener("click", fecharCarrinho);
overlay.addEventListener("click", fecharCarrinho);

// ======================================
// CONFIGURAÇÃO PIX
// ======================================

// Preencha a chave no seu próprio computador,
// com autorização do responsável pela conta.
const PIX_KEY = "PREENCHA_SUA_CHAVE_PIX";
const PIX_NOME = "PATANOVA";
const PIX_CIDADE = "SUA CIDADE";

function campoPix(id, valor) {
  return id + String(valor.length).padStart(2, "0") + valor;
}

function crc16(texto) {
  let crc = 0xFFFF;

  for (let i = 0; i < texto.length; i++) {
    crc ^= texto.charCodeAt(i) << 8;

    for (let j = 0; j < 8; j++) {
      crc = crc & 0x8000
        ? (crc << 1) ^ 0x1021
        : crc << 1;
      crc &= 0xFFFF;
    }
  }

  return crc.toString(16).toUpperCase().padStart(4, "0");
}

function gerarPix(valor) {
  if (!PIX_KEY || PIX_KEY === "PREENCHA_SUA_CHAVE_PIX") {
    throw new Error("A chave PIX ainda não foi configurada.");
  }

  const nome = PIX_NOME.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").substring(0, 25);

  const cidade = PIX_CIDADE.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").substring(0, 15);

  const conta = campoPix("26",
    campoPix("00", "BR.GOV.BCB.PIX") +
    campoPix("01", PIX_KEY.trim())
  );

  let payload =
    campoPix("00", "01") +
    campoPix("01", "11") +
    conta +
    campoPix("52", "0000") +
    campoPix("53", "986") +
    campoPix("54", valor.toFixed(2)) +
    campoPix("58", "BR") +
    campoPix("59", nome) +
    campoPix("60", cidade) +
    campoPix("62", campoPix("05", "***")) +
    "6304";

  return payload + crc16(payload);
}

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }

  try {
    const codigo = gerarPix(calcularTotal());

    document.getElementById("pixAmount").textContent =
      dinheiro(calcularTotal());

    document.getElementById("pixCopyCode").value = codigo;

    const qr = document.getElementById("pixQrCode");
    qr.innerHTML = "";

    new QRCode(qr, {
      text: codigo,
      width: 220,
      height: 220
    });

    pixPayment.hidden = false;
  } catch (erro) {
    alert(erro.message);
  }
});

document.getElementById("copyPixBtn").addEventListener("click", async () => {
  const campo = document.getElementById("pixCopyCode");

  try {
    await navigator.clipboard.writeText(campo.value);
    alert("Código PIX copiado!");
  } catch {
    campo.select();
    alert("Selecione e copie o código PIX manualmente.");
  }
});
