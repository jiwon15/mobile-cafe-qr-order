import { submitOrderToSheet } from "./sheet-client.js";

const menu = [
  {
    id: "vanilla-latte",
    name: "바닐라 크림 라떼",
    desc: "에스프레소, 바닐라, 부드러운 크림",
    price: 5800,
    category: "coffee",
    color: "#f4e2c6",
    accent: "#9b5b2e"
  },
  {
    id: "americano",
    name: "아메리카노",
    desc: "고소하고 깔끔한 데일리 커피",
    price: 4200,
    category: "coffee",
    color: "#e7d8c5",
    accent: "#533526"
  },
  {
    id: "coldbrew",
    name: "콜드브루",
    desc: "12시간 저온 추출한 깊은 풍미",
    price: 5200,
    category: "coffee",
    color: "#d8ece8",
    accent: "#2f514c"
  },
  {
    id: "matcha",
    name: "말차 라떼",
    desc: "진한 제주 말차와 우유의 균형",
    price: 5600,
    category: "noncoffee",
    color: "#e4eed1",
    accent: "#59763c"
  },
  {
    id: "choco",
    name: "리얼 초코",
    desc: "진한 카카오와 달콤한 밀크폼",
    price: 5400,
    category: "noncoffee",
    color: "#eadbd0",
    accent: "#6a3f32"
  },
  {
    id: "grapefruit",
    name: "자몽 에이드",
    desc: "상큼한 자몽청과 톡 쏘는 탄산",
    price: 5700,
    category: "ade",
    color: "#ffe0d9",
    accent: "#d45745"
  },
  {
    id: "lemon",
    name: "레몬 허브 에이드",
    desc: "레몬, 허브, 시원한 스파클링",
    price: 5600,
    category: "ade",
    color: "#fff1bd",
    accent: "#b58a10"
  }
];

const cart = new Map();
const formatter = new Intl.NumberFormat("ko-KR");
const orderStorageKey = "mobileCafeOrders";
let latestReceipt = "";

const menuGrid = document.querySelector("#menuGrid");
const cartCount = document.querySelector("#cartCount");
const cartDrawer = document.querySelector("#cartDrawer");
const cartList = document.querySelector("#cartList");
const cartEmpty = document.querySelector("#cartEmpty");
const cartTotal = document.querySelector("#cartTotal");
const orderButton = document.querySelector("#orderButton");
const completeModal = document.querySelector("#completeModal");
const completeDetails = document.querySelector("#completeDetails");
const orderSummary = document.querySelector("#orderSummary");
const receiptNumber = document.querySelector("#receiptNumber");
const checkForm = document.querySelector("#checkForm");
const checkNumber = document.querySelector("#checkNumber");
const orderResult = document.querySelector("#orderResult");
const checkLatestButton = document.querySelector("#checkLatestButton");

function money(value) {
  return `${formatter.format(value)}원`;
}

function createReceiptNumber() {
  const orders = loadOrders();
  let receipt = "";
  do {
    const sequence = Math.floor(1000 + Math.random() * 9000);
    receipt = `A-${sequence}`;
  } while (orders.some((order) => order.receipt === receipt));
  return receipt;
}

function loadOrders() {
  try {
    return JSON.parse(localStorage.getItem(orderStorageKey) || "[]");
  } catch {
    return [];
  }
}

function saveOrders(orders) {
  localStorage.setItem(orderStorageKey, JSON.stringify(orders.slice(-50)));
}

function formatDate(value) {
  return new Intl.DateTimeFormat("ko-KR", {
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function normalizeReceipt(value) {
  const compact = value.trim().toUpperCase().replace(/\s/g, "");
  if (/^[A-Z]-\d{4}$/.test(compact)) return compact;
  if (/^[A-Z]\d{4}$/.test(compact)) return `${compact[0]}-${compact.slice(1)}`;
  if (/^\d{4}$/.test(compact)) return `A-${compact}`;
  return compact;
}

function buildOrder(items, total) {
  return {
    receipt: createReceiptNumber(),
    status: "접수 완료",
    orderedAt: new Date().toISOString(),
    total,
    items: items.map((item) => ({
      id: item.id,
      name: item.name,
      quantity: item.quantity,
      price: item.price
    }))
  };
}

function storeOrder(order) {
  const orders = loadOrders();
  orders.push(order);
  saveOrders(orders);
  latestReceipt = order.receipt;
}

function orderItemsHtml(order) {
  return order.items.map((item) => `
    <li>
      <span>${item.name} ${item.quantity}잔</span>
      <strong>${money(item.price * item.quantity)}</strong>
    </li>
  `).join("");
}

function orderDetailsHtml(order) {
  return `
    <div class="result-head">
      <span>${order.status}</span>
      <strong>${order.receipt}</strong>
    </div>
    <p>${formatDate(order.orderedAt)} 주문</p>
    <div class="detail-label">주문내역</div>
    <ul>${orderItemsHtml(order)}</ul>
    <div class="result-total">
      <span>합계</span>
      <strong>${money(order.total)}</strong>
    </div>
  `;
}

function renderOrderResult(order) {
  orderResult.innerHTML = orderDetailsHtml(order);
}

function renderCompleteDetails(order) {
  const itemRows = order.items.map((item) => `
    <li>
      <span>${item.name} ${item.quantity}잔</span>
      <strong>${money(item.price * item.quantity)}</strong>
    </li>
  `).join("");

  completeDetails.innerHTML = `
    <div class="complete-detail-title">주문내역</div>
    <ul>${itemRows}</ul>
    <div class="result-total">
      <span>합계</span>
      <strong>${money(order.total)}</strong>
    </div>
  `;
}

function checkOrder(receipt) {
  const normalized = normalizeReceipt(receipt);
  const order = loadOrders().find((item) => item.receipt === normalized);

  if (!order) {
    orderResult.innerHTML = `
      <div class="empty-result">
        <strong>주문을 찾을 수 없습니다.</strong>
        <span>접수번호를 다시 확인해 주세요.</span>
      </div>
    `;
    return;
  }

  checkNumber.value = order.receipt;
  renderOrderResult(order);
}

function cupSvg(item) {
  return `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M18 19h28l-4 34H22L18 19Z" fill="#fff" stroke="${item.accent}" stroke-width="3" />
      <path d="M21 26h22l-1.2 10H22.2L21 26Z" fill="${item.accent}" opacity="0.86" />
      <path d="M24 12h16l3 7H21l3-7Z" fill="#fff" stroke="${item.accent}" stroke-width="3" />
      <path d="M28 7h8" stroke="${item.accent}" stroke-width="3" stroke-linecap="round" />
    </svg>
  `;
}

function renderMenu(category = "all") {
  const items = category === "all" ? menu : menu.filter((item) => item.category === category);
  menuGrid.innerHTML = items.map((item) => `
    <article class="menu-card">
      <div class="drink-art" style="--drink-bg: ${item.color}">${cupSvg(item)}</div>
      <div class="menu-info">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <span class="price">${money(item.price)}</span>
      </div>
      <button class="add-btn" type="button" data-id="${item.id}" aria-label="${item.name} 추가">+</button>
    </article>
  `).join("");
}

function addToCart(id) {
  cart.set(id, (cart.get(id) || 0) + 1);
  renderCart();
}

function setQuantity(id, quantity) {
  if (quantity <= 0) {
    cart.delete(id);
  } else {
    cart.set(id, quantity);
  }
  renderCart();
}

function getCartItems() {
  return [...cart.entries()].map(([id, quantity]) => ({
    ...menu.find((item) => item.id === id),
    quantity
  }));
}

function renderCart() {
  const items = getCartItems();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartCount.textContent = count;
  cartTotal.textContent = money(total);
  orderButton.disabled = count === 0;
  cartEmpty.classList.toggle("hidden", count > 0);

  cartList.innerHTML = items.map((item) => `
    <div class="cart-item">
      <div>
        <h3>${item.name}</h3>
        <span>${money(item.price)} · ${money(item.price * item.quantity)}</span>
      </div>
      <div class="qty-control" aria-label="${item.name} 수량">
        <button class="qty-btn" type="button" data-id="${item.id}" data-action="decrease" aria-label="수량 줄이기">−</button>
        <strong>${item.quantity}</strong>
        <button class="qty-btn" type="button" data-id="${item.id}" data-action="increase" aria-label="수량 늘리기">+</button>
      </div>
    </div>
  `).join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

document.querySelector(".category-tabs").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  document.querySelectorAll(".category-tabs button").forEach((tab) => tab.classList.remove("active"));
  button.classList.add("active");
  renderMenu(button.dataset.category);
});

menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-btn");
  if (!button) return;
  addToCart(button.dataset.id);
  openCart();
});

cartList.addEventListener("click", (event) => {
  const button = event.target.closest(".qty-btn");
  if (!button) return;
  const quantity = cart.get(button.dataset.id) || 0;
  setQuantity(button.dataset.id, button.dataset.action === "increase" ? quantity + 1 : quantity - 1);
});

document.querySelector("#cartOpen").addEventListener("click", openCart);
document.querySelector("#cartClose").addEventListener("click", closeCart);

cartDrawer.addEventListener("click", (event) => {
  if (event.target === cartDrawer) closeCart();
});

orderButton.addEventListener("click", async () => {
  const items = getCartItems();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = buildOrder(items, total);
  const names = order.items.map((item) => `${item.name} ${item.quantity}잔`).join(", ");
  orderButton.disabled = true;
  storeOrder(order);
  const sheetResult = await submitOrderToSheet(order).catch(() => ({ ok: false }));
  try {
    order.status = sheetResult.skipped ? "접수 완료" : "접수 완료";
  } catch {}
  receiptNumber.textContent = `접수번호 ${order.receipt}`;
  orderSummary.textContent = sheetResult.skipped
    ? `${names} 주문이 접수되었습니다. 합계 ${money(total)}입니다. Google Sheets 연결 전이라 이 기기에서만 확인됩니다.`
    : `${names} 주문이 접수되었습니다. 합계 ${money(total)}입니다.`;
  renderCompleteDetails(order);
  cart.clear();
  renderCart();
  closeCart();
  completeModal.classList.add("open");
  completeModal.setAttribute("aria-hidden", "false");
});

document.querySelector("#newOrderButton").addEventListener("click", () => {
  completeModal.classList.remove("open");
  completeModal.setAttribute("aria-hidden", "true");
});

checkLatestButton.addEventListener("click", () => {
  if (latestReceipt) {
    checkOrder(latestReceipt);
    completeModal.classList.remove("open");
    completeModal.setAttribute("aria-hidden", "true");
    document.querySelector("#orderCheckTitle").scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

checkForm.addEventListener("submit", (event) => {
  event.preventDefault();
  checkOrder(checkNumber.value);
});

renderMenu();
renderCart();
