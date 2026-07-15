import { SHEET_WEB_APP_URL } from "./config.js";

export function hasSheetEndpoint() {
  return SHEET_WEB_APP_URL.trim().length > 0;
}

export async function submitOrderToSheet(order) {
  if (!hasSheetEndpoint()) return { ok: false, skipped: true };

  await fetch(SHEET_WEB_APP_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "content-type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(order)
  });

  return { ok: true };
}

export function fetchOrdersFromSheet() {
  return new Promise((resolve, reject) => {
    if (!hasSheetEndpoint()) {
      resolve({ ok: false, skipped: true, orders: [] });
      return;
    }

    const callbackName = `mobileCafeOrders_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    const script = document.createElement("script");
    const separator = SHEET_WEB_APP_URL.includes("?") ? "&" : "?";

    window[callbackName] = (payload) => {
      cleanup();
      resolve({ ok: true, orders: payload.orders || [] });
    };

    function cleanup() {
      delete window[callbackName];
      script.remove();
    }

    script.onerror = () => {
      cleanup();
      reject(new Error("주문내역을 불러오지 못했습니다."));
    };

    script.src = `${SHEET_WEB_APP_URL}${separator}callback=${callbackName}&ts=${Date.now()}`;
    document.body.appendChild(script);
  });
}
