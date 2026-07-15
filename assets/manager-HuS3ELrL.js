import"./modulepreload-polyfill-B5Qt9EMX.js";import{G as l,h as u,f as m}from"./sheet-client-B7ghEgfx.js";const f=new Intl.NumberFormat("ko-KR"),p=document.querySelector("#totalOrders"),h=document.querySelector("#totalSales"),y=document.querySelector("#latestReceipt"),o=document.querySelector("#ordersList"),s=document.querySelector("#statusText"),v=document.querySelector("#setupPanel"),S=document.querySelector("#sheetLink"),a=document.querySelector("#refreshButton");function d(t){return`${f.format(Number(t||0))}원`}function L(t){return t?new Intl.DateTimeFormat("ko-KR",{month:"long",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(t)):"-"}function g(t){const r=[...t].sort((e,n)=>new Date(n.orderedAt)-new Date(e.orderedAt)),i=r.reduce((e,n)=>e+Number(n.total||0),0);if(p.textContent=r.length,h.textContent=d(i),y.textContent=r[0]?.receipt||"-",r.length===0){o.innerHTML='<div class="empty-state">아직 접수된 주문이 없습니다.</div>';return}o.innerHTML=r.map(e=>`
    <article class="order-card">
      <div class="order-head">
        <div>
          <strong>${e.receipt}</strong>
          <div class="order-time">${L(e.orderedAt)}</div>
        </div>
        <span class="order-status">${e.status||"접수 완료"}</span>
      </div>
      <div class="order-items">${e.itemsText||"-"}</div>
      <div class="order-total">
        <span>합계</span>
        <strong>${d(e.total)}</strong>
      </div>
    </article>
  `).join("")}async function c(){S.href=l,v.hidden=u(),a.disabled=!0,s.textContent="불러오는 중";try{const t=await m();g(t.orders),s.textContent=t.skipped?"연결 대기":"최신 상태"}catch{s.textContent="불러오기 실패",o.innerHTML='<div class="empty-state">주문내역을 불러오지 못했습니다.</div>'}finally{a.disabled=!1}}a.addEventListener("click",c);c();
