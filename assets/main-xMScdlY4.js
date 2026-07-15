import"./modulepreload-polyfill-B5Qt9EMX.js";const l=[{id:"vanilla-latte",name:"바닐라 크림 라떼",desc:"에스프레소, 바닐라, 부드러운 크림",price:5800,category:"coffee",color:"#f4e2c6",accent:"#9b5b2e"},{id:"americano",name:"아메리카노",desc:"고소하고 깔끔한 데일리 커피",price:4200,category:"coffee",color:"#e7d8c5",accent:"#533526"},{id:"coldbrew",name:"콜드브루",desc:"12시간 저온 추출한 깊은 풍미",price:5200,category:"coffee",color:"#d8ece8",accent:"#2f514c"},{id:"matcha",name:"말차 라떼",desc:"진한 제주 말차와 우유의 균형",price:5600,category:"noncoffee",color:"#e4eed1",accent:"#59763c"},{id:"choco",name:"리얼 초코",desc:"진한 카카오와 달콤한 밀크폼",price:5400,category:"noncoffee",color:"#eadbd0",accent:"#6a3f32"},{id:"grapefruit",name:"자몽 에이드",desc:"상큼한 자몽청과 톡 쏘는 탄산",price:5700,category:"ade",color:"#ffe0d9",accent:"#d45745"},{id:"lemon",name:"레몬 허브 에이드",desc:"레몬, 허브, 시원한 스파클링",price:5600,category:"ade",color:"#fff1bd",accent:"#b58a10"}],o=new Map,w=new Intl.NumberFormat("ko-KR"),y="mobileCafeOrders";let u="";const b=document.querySelector("#menuGrid"),C=document.querySelector("#cartCount"),s=document.querySelector("#cartDrawer"),g=document.querySelector("#cartList"),M=document.querySelector("#cartEmpty"),E=document.querySelector("#cartTotal"),v=document.querySelector("#orderButton"),i=document.querySelector("#completeModal"),A=document.querySelector("#completeDetails"),O=document.querySelector("#orderSummary"),D=document.querySelector("#receiptNumber"),H=document.querySelector("#checkForm"),$=document.querySelector("#checkNumber"),h=document.querySelector("#orderResult"),T=document.querySelector("#checkLatestButton");function a(t){return`${w.format(t)}원`}function R(){const t=p();let e="";do e=`A-${Math.floor(1e3+Math.random()*9e3)}`;while(t.some(n=>n.receipt===e));return e}function p(){try{return JSON.parse(localStorage.getItem(y)||"[]")}catch{return[]}}function I(t){localStorage.setItem(y,JSON.stringify(t.slice(-50)))}function N(t){return new Intl.DateTimeFormat("ko-KR",{month:"long",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(t))}function B(t){const e=t.trim().toUpperCase().replace(/\s/g,"");return/^[A-Z]-\d{4}$/.test(e)?e:/^[A-Z]\d{4}$/.test(e)?`${e[0]}-${e.slice(1)}`:/^\d{4}$/.test(e)?`A-${e}`:e}function j(t,e){return{receipt:R(),status:"접수 완료",orderedAt:new Date().toISOString(),total:e,items:t.map(n=>({id:n.id,name:n.name,quantity:n.quantity,price:n.price}))}}function x(t){const e=p();e.push(t),I(e),u=t.receipt}function Z(t){return t.items.map(e=>`
    <li>
      <span>${e.name} ${e.quantity}잔</span>
      <strong>${a(e.price*e.quantity)}</strong>
    </li>
  `).join("")}function F(t){return`
    <div class="result-head">
      <span>${t.status}</span>
      <strong>${t.receipt}</strong>
    </div>
    <p>${N(t.orderedAt)} 주문</p>
    <div class="detail-label">주문내역</div>
    <ul>${Z(t)}</ul>
    <div class="result-total">
      <span>합계</span>
      <strong>${a(t.total)}</strong>
    </div>
  `}function K(t){h.innerHTML=F(t)}function z(t){const e=t.items.map(n=>`
    <li>
      <span>${n.name} ${n.quantity}잔</span>
      <strong>${a(n.price*n.quantity)}</strong>
    </li>
  `).join("");A.innerHTML=`
    <div class="complete-detail-title">주문내역</div>
    <ul>${e}</ul>
    <div class="result-total">
      <span>합계</span>
      <strong>${a(t.total)}</strong>
    </div>
  `}function q(t){const e=B(t),n=p().find(r=>r.receipt===e);if(!n){h.innerHTML=`
      <div class="empty-result">
        <strong>주문을 찾을 수 없습니다.</strong>
        <span>접수번호를 다시 확인해 주세요.</span>
      </div>
    `;return}$.value=n.receipt,K(n)}function G(t){return`
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M18 19h28l-4 34H22L18 19Z" fill="#fff" stroke="${t.accent}" stroke-width="3" />
      <path d="M21 26h22l-1.2 10H22.2L21 26Z" fill="${t.accent}" opacity="0.86" />
      <path d="M24 12h16l3 7H21l3-7Z" fill="#fff" stroke="${t.accent}" stroke-width="3" />
      <path d="M28 7h8" stroke="${t.accent}" stroke-width="3" stroke-linecap="round" />
    </svg>
  `}function S(t="all"){const e=t==="all"?l:l.filter(n=>n.category===t);b.innerHTML=e.map(n=>`
    <article class="menu-card">
      <div class="drink-art" style="--drink-bg: ${n.color}">${G(n)}</div>
      <div class="menu-info">
        <h3>${n.name}</h3>
        <p>${n.desc}</p>
        <span class="price">${a(n.price)}</span>
      </div>
      <button class="add-btn" type="button" data-id="${n.id}" aria-label="${n.name} 추가">+</button>
    </article>
  `).join("")}function J(t){o.set(t,(o.get(t)||0)+1),d()}function Q(t,e){e<=0?o.delete(t):o.set(t,e),d()}function k(){return[...o.entries()].map(([t,e])=>({...l.find(n=>n.id===t),quantity:e}))}function d(){const t=k(),e=t.reduce((r,c)=>r+c.quantity,0),n=t.reduce((r,c)=>r+c.price*c.quantity,0);C.textContent=e,E.textContent=a(n),v.disabled=e===0,M.classList.toggle("hidden",e>0),g.innerHTML=t.map(r=>`
    <div class="cart-item">
      <div>
        <h3>${r.name}</h3>
        <span>${a(r.price)} · ${a(r.price*r.quantity)}</span>
      </div>
      <div class="qty-control" aria-label="${r.name} 수량">
        <button class="qty-btn" type="button" data-id="${r.id}" data-action="decrease" aria-label="수량 줄이기">−</button>
        <strong>${r.quantity}</strong>
        <button class="qty-btn" type="button" data-id="${r.id}" data-action="increase" aria-label="수량 늘리기">+</button>
      </div>
    </div>
  `).join("")}function L(){s.classList.add("open"),s.setAttribute("aria-hidden","false")}function m(){s.classList.remove("open"),s.setAttribute("aria-hidden","true")}document.querySelector(".category-tabs").addEventListener("click",t=>{const e=t.target.closest("button[data-category]");e&&(document.querySelectorAll(".category-tabs button").forEach(n=>n.classList.remove("active")),e.classList.add("active"),S(e.dataset.category))});b.addEventListener("click",t=>{const e=t.target.closest(".add-btn");e&&(J(e.dataset.id),L())});g.addEventListener("click",t=>{const e=t.target.closest(".qty-btn");if(!e)return;const n=o.get(e.dataset.id)||0;Q(e.dataset.id,e.dataset.action==="increase"?n+1:n-1)});document.querySelector("#cartOpen").addEventListener("click",L);document.querySelector("#cartClose").addEventListener("click",m);s.addEventListener("click",t=>{t.target===s&&m()});v.addEventListener("click",()=>{const t=k(),e=t.reduce((c,f)=>c+f.price*f.quantity,0),n=j(t,e),r=n.items.map(c=>`${c.name} ${c.quantity}잔`).join(", ");x(n),D.textContent=`접수번호 ${n.receipt}`,O.textContent=`${r} 주문이 접수되었습니다. 합계 ${a(e)}입니다.`,z(n),o.clear(),d(),m(),i.classList.add("open"),i.setAttribute("aria-hidden","false")});document.querySelector("#newOrderButton").addEventListener("click",()=>{i.classList.remove("open"),i.setAttribute("aria-hidden","true")});T.addEventListener("click",()=>{u&&(q(u),i.classList.remove("open"),i.setAttribute("aria-hidden","true"),document.querySelector("#orderCheckTitle").scrollIntoView({behavior:"smooth",block:"start"}))});H.addEventListener("submit",t=>{t.preventDefault(),q($.value)});S();d();
