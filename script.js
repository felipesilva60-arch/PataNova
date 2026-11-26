
// =====================================
// CONFIGURAÇÃO DO PIX DE TESTE
// =====================================

// Coloque sua chave PIX neste campo, apenas no seu arquivo local.
const PIX_KEY = "042.458.170-11";

// Dados que aparecerão na identificação do PIX.
const PIX_MERCHANT = "PATANOVA";
const PIX_CITY = "NOVA BASSANO";

// =====================================
// PRODUTOS
// =====================================

const products = [
  {
    id: 1,
    name: "Mordedor Abacaxi Flicks",
    price: 18.60,
    category: "cachorros",
    description: "Diversão para seu cachorro.",
    image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=600"
  },
  {
    id: 2,
    name: "KONG Classic Mordedor",
    price: 119.99,
    category: "cachorros",
    description: "Brinquedo resistente e divertido.",
    image: "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=600"
  },
  {
    id: 3,
    name: "Comedouro de Inox",
    price: 39.90,
    category: "cachorros",
    description: "Praticidade na hora da alimentação.",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=600"
  },
  {
    id: 4,
    name: "Guia para Passeios",
    price: 119.00,
    category: "cachorros",
    description: "Ideal para passeios com segurança.",
    image: "https://images.unsplash.com/photo-1551717743-49959800b1f6?w=600"
  },
  {
    id: 5,
    name: "Comedouro Lento",
    price: 26.90,
    category: "cachorros",
    description: "Ajuda a tornar a alimentação mais tranquila.",
    image: "https://images.unsplash.com/photo-1582798358481-d199fb7347bb?w=600"
  },
  {
    id: 6,
    name: "Cama Confort",
    price: 209.90,
    category: "cachorros",
    description: "Um espaço confortável para descansar.",
    image: "https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?w=600"
  },
  {
    id: 7,
    name: "Arranhador para Gatos",
    price: 57.99,
    category: "gatos",
    description: "Diversão e entretenimento para gatos.",
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600"
  },
  {
    id: 8,
    name: "Cama Confort para Gatos",
    price: 85.90,
    category: "gatos",
    description: "Um cantinho especial para seu gato.",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600"
  },
  {
    id: 9,
    name: "Brinquedo Interativo",
    price: 13.40,
    category: "gatos",
    description: "Estimula a curiosidade do seu pet.",
    image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=600"
  },
  {
    id: 10,
    name: "Fonte de Água Inox",
    price: 199.99,
    category: "gatos",
    description: "Água sempre disponível para seu pet.",
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600"
  },
  {
    id: 11,
    name: "Brinquedo com Catnip",
    price: 16.50,
    category: "gatos",
    description: "Um brinquedo para momentos de diversão.",
    image: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=600"
  },
  {
    id: 12,
    name: "Bola com Plumas",
    price: 13.40,
    category: "gatos",
    description: "Diversão para seu gato brincar.",
    image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=600"
  }
];

// =====================================
// ELEMENTOS E ESTADO
// =====================================

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");

const pixModal = document.getElementById("pixModal");
const pixQr = document.getElementById("pixQr");
const pixCode = document.getElementById("pixCode");

let cart = [];
let activeCategory = "todos";

const money = value =>
  value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

// =====================================
// MOSTRAR PRODUTOS
// =====================================

function renderProducts() {
  const search = document
    .getElementById("searchInput")
    .value
    .toLowerCase()
    .trim();

  const filtered = products.filter(product => {
    const matchesCategory =
      activeCategory === "todos" ||
      product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML =
      '<p class="no-products">Nenhum produto encontrado.</p>';
    return;
  }

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <img
        src="${product.image}"
        alt="${product.name}"
        loading="lazy"
        onerror="this.onerror=null;this.src='https://placehold.co/600x400?text=PataNova';"
      >

      <div class="product-info">
        <span class="product-category">
          ${product.category === "gatos" ? "Gatos" : "Cachorros"}
        </span>

        <h3>${product.name}</h3>
        <p>${product.description}</p>

        <div class="product-bottom">
          <span class="product-price">${money(product.price)}</span>

          <button
            class="add-cart"
            onclick="addToCart(${product.id})"
          >
            + Adicionar
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

// =====================================
// FILTROS E PESQUISA
// =====================================

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    activeCategory = button.dataset.category;

    renderProducts();
  });
});

document
  .getElementById("searchInput")
  .addEventListener("input", renderProducts);

// =====================================
// CARRINHO
// =====================================

function addToCart(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  renderCart();
  openCart();
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(product => product.id !== id);
  renderCart();
}

function renderCart() {
  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = money(total);

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Seu carrinho está vazio.</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img
        src="${item.image}"
        alt="${item.name}"
        onerror="this.onerror=null;this.src='https://placehold.co/100x100?text=Pet';"
      >

      <div>
        <h4>${item.name}</h4>
        <p>${money(item.price * item.quantity)}</p>

        <div class="quantity-controls">
          <button onclick="changeQuantity(${item.id}, -1)">−</button>
          <span>${item.quantity}</span>
          <button onclick="changeQuantity(${item.id}, 1)">+</button>
        </div>
      </div>

      <button
        class="remove-item"
        onclick="removeFromCart(${item.id})"
      >
        Remover
      </button>
    </div>
  `).join("");
}

// =====================================
// ABRIR E FECHAR CARRINHO
// =====================================

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
}

document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

// =====================================
// PIX: FUNÇÕES DE FORMATAÇÃO
// =====================================

function emvField(id, value) {
  const text = String(value);
  return id + String(text.length).padStart(2, "0") + text;
}

function crc16(payload) {
  let crc = 0xFFFF;

  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;

    for (let j = 0; j < 8; j++) {
      if (crc & 0x8000) {
        crc = (crc << 1) ^ 0x1021;
      } else {
        crc <<= 1;
      }

      crc &= 0xFFFF;
    }
  }

  return crc.toString(16).toUpperCase().padStart(4, "0");
}

function normalizePixText(value, maxLength) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .toUpperCase()
    .trim()
    .slice(0, maxLength);
}

function generatePixPayload(amount) {
  const key = PIX_KEY.trim();

  if (
    !key ||
    key === "COLOQUE_SUA_CHAVE_PIX_AQUI"
  ) {
    throw new Error("Configure sua chave PIX no início do script.js.");
  }

  const merchant = normalizePixText(PIX_MERCHANT, 25);
  const city = normalizePixText(PIX_CITY, 15);

  const gui = emvField("00", "BR.GOV.BCB.PIX");
  const pixKey = emvField("01", key);
  const merchantAccount = emvField("26", gui + pixKey);

  const additionalData = emvField(
    "62",
    emvField("05", "***")
  );

  let payload =
    emvField("00", "01") +
    emvField("01", "12") +
    merchantAccount +
    emvField("52", "0000") +
    emvField("53", "986") +
    emvField("54", amount.toFixed(2)) +
    emvField("58", "BR") +
    emvField("59", merchant) +
    emvField("60", city) +
    additionalData +
    "6304";

  payload += crc16(payload);

  return payload;
}

// =====================================
// FINALIZAR PEDIDO E GERAR QR CODE
// =====================================

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Adicione algum produto ao carrinho primeiro.");
    return;
  }

  if (typeof QRCode === "undefined") {
    alert("Não foi possível carregar o gerador de QR Code. Verifique sua conexão.");
    return;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  try {
    const payload = generatePixPayload(total);

    pixCode.value = payload;
    pixQr.innerHTML = "";

    new QRCode(pixQr, {
      text: payload,
      width: 210,
      height: 210,
      correctLevel: QRCode.CorrectLevel.M
    });

    closeCart();
    pixModal.classList.add("show");

  } catch (error) {
    alert(error.message);
  }
});

// =====================================
// COPIAR PIX
// =====================================

document.getElementById("copyPix").addEventListener("click", async () => {
  if (!pixCode.value) return;

  try {
    await navigator.clipboard.writeText(pixCode.value);
    document.getElementById("copyPix").textContent = "PIX copiado!";

    setTimeout(() => {
      document.getElementById("copyPix").textContent = "Copiar código PIX";
    }, 2000);

  } catch (error) {
    pixCode.select();
    document.execCommand("copy");
    alert("Código PIX copiado.");
  }
});

// =====================================
// FECHAR MODAL PIX
// =====================================

document.getElementById("closePix").addEventListener("click", () => {
  pixModal.classList.remove("show");
});

// Inicialização
renderProducts();
renderCart();

async function pagarComPix() {
    const botao = document.querySelector("#pagar-pix");

    botao.disabled = true;
    botao.textContent = "Gerando PIX...";

    try {
        const resposta = await fetch("/api/pix/criar", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                valor: Number(
                    document.querySelector("#total").dataset.valor
                ),
                pedido: "PATANOVA-" + Date.now()
            })
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.erro || "Erro ao gerar PIX");
        }

        document.querySelector("#pix-copia-cola").value =
            dados.copiaECola;

        document.querySelector("#pix-qrcode").src =
            dados.qrcode;

        document.querySelector("#area-pix").hidden = false;

    } catch (erro) {
        alert(erro.message);
    } finally {
        botao.disabled = false;
        botao.textContent = "Pagar com PIX";
    }
}

async function copiarPix() {
    const campo = document.querySelector("#pix-copia-cola");

    await navigator.clipboard.writeText(campo.value);

    alert("Código PIX copiado!");
}
