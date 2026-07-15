import"./modulepreload-polyfill-B5Qt9EMX.js";import{G as u,h as m,f}from"./sheet-client-B7ghEgfx.js";const p=new Intl.NumberFormat("ko-KR"),h=document.querySelector("#totalOrders"),v=document.querySelector("#totalSales"),y=document.querySelector("#latestReceipt"),a=document.querySelector("#ordersList"),s=document.querySelector("#statusText"),S=document.querySelector("#setupPanel"),L=document.querySelector("#sheetLink"),d=document.querySelector("#refreshButton");let o=!1;function c(t){return`${p.format(Number(t||0))}원`}function g(t){return t?new Intl.DateTimeFormat("ko-KR",{month:"long",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(t)):"-"}function x(t){const r=[...t].sort((e,n)=>new Date(n.orderedAt)-new Date(e.orderedAt)),l=r.reduce((e,n)=>e+Number(n.total||0),0);if(h.textContent=r.length,v.textContent=c(l),y.textContent=r[0]?.receipt||"-",r.length===0){a.innerHTML='<div class="empty-state">아직 접수된 주문이 없습니다.</div>';return}a.innerHTML=r.map(e=>`
    <article class="order-card">
      <div class="order-head">
        <div>
          <strong>${e.receipt}</strong>
          <div class="order-time">${g(e.orderedAt)}</div>
        </div>
        <span class="order-status">${e.status||"접수 완료"}</span>
      </div>
      <div class="order-items">${e.itemsText||"-"}</div>
      <div class="order-total">
        <span>합계</span>
        <strong>${c(e.total)}</strong>
      </div>
    </article>
  `).join("")}async function i(){if(!o){o=!0,L.href=u,S.hidden=m(),d.disabled=!0,s.textContent="불러오는 중";try{const t=await f();x(t.orders),s.textContent=t.skipped?"연결 대기":"최신 상태"}catch{s.textContent="불러오기 실패",a.innerHTML='<div class="empty-state">주문내역을 불러오지 못했습니다.</div>'}finally{d.disabled=!1,o=!1}}}d.addEventListener("click",i);i();setInterval(i,5e3);
