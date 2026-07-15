import"./modulepreload-polyfill-B5Qt9EMX.js";import{s as C}from"./sheet-client-B_xUdcK6.js";const u=[{id:"vanilla-latte",name:"바닐라 크림 라떼",desc:"에스프레소, 바닐라, 부드러운 크림",price:5800,category:"coffee",color:"#f4e2c6",accent:"#9b5b2e"},{id:"americano",name:"아메리카노",desc:"고소하고 깔끔한 데일리 커피",price:4200,category:"coffee",color:"#e7d8c5",accent:"#533526"},{id:"coldbrew",name:"콜드브루",desc:"12시간 저온 추출한 깊은 풍미",price:5200,category:"coffee",color:"#d8ece8",accent:"#2f514c"},{id:"matcha",name:"말차 라떼",desc:"진한 제주 말차와 우유의 균형",price:5600,category:"noncoffee",color:"#e4eed1",accent:"#59763c"},{id:"choco",name:"리얼 초코",desc:"진한 카카오와 달콤한 밀크폼",price:5400,category:"noncoffee",color:"#eadbd0",accent:"#6a3f32"},{id:"grapefruit",name:"자몽 에이드",desc:"상큼한 자몽청과 톡 쏘는 탄산",price:5700,category:"ade",color:"#ffe0d9",accent:"#d45745"},{id:"lemon",name:"레몬 허브 에이드",desc:"레몬, 허브, 시원한 스파클링",price:5600,category:"ade",color:"#fff1bd",accent:"#b58a10"}],o=new Map,M=new Intl.NumberFormat("ko-KR"),g="mobileCafeOrders";let p="";const h=document.querySelector("#menuGrid"),E=document.querySelector("#cartCount"),s=document.querySelector("#cartDrawer"),v=document.querySelector("#cartList"),O=document.querySelector("#cartEmpty"),A=document.querySelector("#cartTotal"),m=document.querySelector("#orderButton"),i=document.querySelector("#completeModal"),D=document.querySelector("#completeDetails"),T=document.querySelector("#orderSummary"),H=document.querySelector("#receiptNumber"),R=document.querySelector("#checkForm"),$=document.querySelector("#checkNumber"),q=document.querySelector("#orderResult"),I=document.querySelector("#checkLatestButton");function c(t){return`${M.format(t)}원`}function N(){const t=f();let e="";do e=`A-${Math.floor(1e3+Math.random()*9e3)}`;while(t.some(n=>n.receipt===e));return e}function f(){try{return JSON.parse(localStorage.getItem(g)||"[]")}catch{return[]}}function B(t){localStorage.setItem(g,JSON.stringify(t.slice(-50)))}function j(t){return new Intl.DateTimeFormat("ko-KR",{month:"long",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(t))}function x(t){const e=t.trim().toUpperCase().replace(/\s/g,"");return/^[A-Z]-\d{4}$/.test(e)?e:/^[A-Z]\d{4}$/.test(e)?`${e[0]}-${e.slice(1)}`:/^\d{4}$/.test(e)?`A-${e}`:e}function Z(t,e){return{receipt:N(),status:"접수 완료",orderedAt:new Date().toISOString(),total:e,items:t.map(n=>({id:n.id,name:n.name,quantity:n.quantity,price:n.price}))}}function F(t){const e=f();e.push(t),B(e),p=t.receipt}function G(t){return t.items.map(e=>`
    <li>
      <span>${e.name} ${e.quantity}잔</span>
      <strong>${c(e.price*e.quantity)}</strong>
    </li>
  `).join("")}function K(t){return`
    <div class="result-head">
      <span>${t.status}</span>
      <strong>${t.receipt}</strong>
    </div>
    <p>${j(t.orderedAt)} 주문</p>
    <div class="detail-label">주문내역</div>
    <ul>${G(t)}</ul>
    <div class="result-total">
      <span>합계</span>
      <strong>${c(t.total)}</strong>
    </div>
  `}function z(t){q.innerHTML=K(t)}function J(t){const e=t.items.map(n=>`
    <li>
      <span>${n.name} ${n.quantity}잔</span>
      <strong>${c(n.price*n.quantity)}</strong>
    </li>
  `).join("");D.innerHTML=`
    <div class="complete-detail-title">주문내역</div>
    <ul>${e}</ul>
    <div class="result-total">
      <span>합계</span>
      <strong>${c(t.total)}</strong>
    </div>
  `}function S(t){const e=x(t),n=f().find(r=>r.receipt===e);if(!n){q.innerHTML=`
      <div class="empty-result">
        <strong>주문을 찾을 수 없습니다.</strong>
        <span>접수번호를 다시 확인해 주세요.</span>
      </div>
    `;return}$.value=n.receipt,z(n)}function Q(t){return`
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M18 19h28l-4 34H22L18 19Z" fill="#fff" stroke="${t.accent}" stroke-width="3" />
      <path d="M21 26h22l-1.2 10H22.2L21 26Z" fill="${t.accent}" opacity="0.86" />
      <path d="M24 12h16l3 7H21l3-7Z" fill="#fff" stroke="${t.accent}" stroke-width="3" />
      <path d="M28 7h8" stroke="${t.accent}" stroke-width="3" stroke-linecap="round" />
    </svg>
  `}function k(t="all"){const e=t==="all"?u:u.filter(n=>n.category===t);h.innerHTML=e.map(n=>`
    <article class="menu-card">
      <div class="drink-art" style="--drink-bg: ${n.color}">${Q(n)}</div>
      <div class="menu-info">
        <h3>${n.name}</h3>
        <p>${n.desc}</p>
        <span class="price">${c(n.price)}</span>
      </div>
      <button class="add-btn" type="button" data-id="${n.id}" aria-label="${n.name} 추가">+</button>
    </article>
  `).join("")}function U(t){o.set(t,(o.get(t)||0)+1),l()}function V(t,e){e<=0?o.delete(t):o.set(t,e),l()}function L(){return[...o.entries()].map(([t,e])=>({...u.find(n=>n.id===t),quantity:e}))}function l(){const t=L(),e=t.reduce((r,a)=>r+a.quantity,0),n=t.reduce((r,a)=>r+a.price*a.quantity,0);E.textContent=e,A.textContent=c(n),m.disabled=e===0,O.classList.toggle("hidden",e>0),v.innerHTML=t.map(r=>`
    <div class="cart-item">
      <div>
        <h3>${r.name}</h3>
        <span>${c(r.price)} · ${c(r.price*r.quantity)}</span>
      </div>
      <div class="qty-control" aria-label="${r.name} 수량">
        <button class="qty-btn" type="button" data-id="${r.id}" data-action="decrease" aria-label="수량 줄이기">−</button>
        <strong>${r.quantity}</strong>
        <button class="qty-btn" type="button" data-id="${r.id}" data-action="increase" aria-label="수량 늘리기">+</button>
      </div>
    </div>
  `).join("")}function w(){s.classList.add("open"),s.setAttribute("aria-hidden","false")}function y(){s.classList.remove("open"),s.setAttribute("aria-hidden","true")}document.querySelector(".category-tabs").addEventListener("click",t=>{const e=t.target.closest("button[data-category]");e&&(document.querySelectorAll(".category-tabs button").forEach(n=>n.classList.remove("active")),e.classList.add("active"),k(e.dataset.category))});h.addEventListener("click",t=>{const e=t.target.closest(".add-btn");e&&(U(e.dataset.id),w())});v.addEventListener("click",t=>{const e=t.target.closest(".qty-btn");if(!e)return;const n=o.get(e.dataset.id)||0;V(e.dataset.id,e.dataset.action==="increase"?n+1:n-1)});document.querySelector("#cartOpen").addEventListener("click",w);document.querySelector("#cartClose").addEventListener("click",y);s.addEventListener("click",t=>{t.target===s&&y()});m.addEventListener("click",async()=>{const t=L(),e=t.reduce((d,b)=>d+b.price*b.quantity,0),n=Z(t,e),r=n.items.map(d=>`${d.name} ${d.quantity}잔`).join(", ");m.disabled=!0,F(n);const a=await C(n).catch(()=>({ok:!1}));try{n.status=(a.skipped,"접수 완료")}catch{}H.textContent=`접수번호 ${n.receipt}`,T.textContent=a.skipped?`${r} 주문이 접수되었습니다. 합계 ${c(e)}입니다. Google Sheets 연결 전이라 이 기기에서만 확인됩니다.`:`${r} 주문이 접수되었습니다. 합계 ${c(e)}입니다.`,J(n),o.clear(),l(),y(),i.classList.add("open"),i.setAttribute("aria-hidden","false")});document.querySelector("#newOrderButton").addEventListener("click",()=>{i.classList.remove("open"),i.setAttribute("aria-hidden","true")});I.addEventListener("click",()=>{p&&(S(p),i.classList.remove("open"),i.setAttribute("aria-hidden","true"),document.querySelector("#orderCheckTitle").scrollIntoView({behavior:"smooth",block:"start"}))});R.addEventListener("submit",t=>{t.preventDefault(),S($.value)});k();l();
