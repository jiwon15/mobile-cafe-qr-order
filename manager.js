import { GOOGLE_SHEET_URL } from "./config.js";
import { fetchOrdersFromSheet, hasSheetEndpoint } from "./sheet-client.js";

const formatter = new Intl.NumberFormat("ko-KR");
const totalOrders = document.querySelector("#totalOrders");
const totalSales = document.querySelector("#totalSales");
const latestReceipt = document.querySelector("#latestReceipt");
const ordersList = document.querySelector("#ordersList");
const statusText = document.querySelector("#statusText");
const setupPanel = document.querySelector("#setupPanel");
const sheetLink = document.querySelector("#sheetLink");
const refreshButton = document.querySelector("#refreshButton");
let isLoading = false;

function money(value) {
  return `${formatter.format(Number(value || 0))}원`;
}

function formatDate(value) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("ko-KR", {
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function renderOrders(orders) {
  const sortedOrders = [...orders].sort((a, b) => new Date(b.orderedAt) - new Date(a.orderedAt));
  const sales = sortedOrders.reduce((sum, order) => sum + Number(order.total || 0), 0);

  totalOrders.textContent = sortedOrders.length;
  totalSales.textContent = money(sales);
  latestReceipt.textContent = sortedOrders[0]?.receipt || "-";

  if (sortedOrders.length === 0) {
    ordersList.innerHTML = `<div class="empty-state">아직 접수된 주문이 없습니다.</div>`;
    return;
  }

  ordersList.innerHTML = sortedOrders.map((order) => `
    <article class="order-card">
      <div class="order-head">
        <div>
          <strong>${order.receipt}</strong>
          <div class="order-time">${formatDate(order.orderedAt)}</div>
        </div>
        <span class="order-status">${order.status || "접수 완료"}</span>
      </div>
      <div class="order-items">${order.itemsText || "-"}</div>
      <div class="order-total">
        <span>합계</span>
        <strong>${money(order.total)}</strong>
      </div>
    </article>
  `).join("");
}

async function loadOrders() {
  if (isLoading) return;
  isLoading = true;
  sheetLink.href = GOOGLE_SHEET_URL;
  setupPanel.hidden = hasSheetEndpoint();
  refreshButton.disabled = true;
  statusText.textContent = "불러오는 중";

  try {
    const result = await fetchOrdersFromSheet();
    renderOrders(result.orders);
    statusText.textContent = result.skipped ? "연결 대기" : "최신 상태";
  } catch {
    statusText.textContent = "불러오기 실패";
    ordersList.innerHTML = `<div class="empty-state">주문내역을 불러오지 못했습니다.</div>`;
  } finally {
    refreshButton.disabled = false;
    isLoading = false;
  }
}

refreshButton.addEventListener("click", loadOrders);
loadOrders();
setInterval(loadOrders, 5000);
