/* empty css               */import{g as T,a as _,H as C,b as q,t as s,p as v,f as b}from"./index-DQiWCNjC.js";function m(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function w(a){return a.discoveredAnimals.length+(a.goldenAnimals?.length??0)}function D(a,n,g,$){let o=g,p=0;const d=()=>{window.removeEventListener("keydown",y),a.innerHTML="",$()},y=e=>{e.key==="Escape"&&d()};window.addEventListener("keydown",y);const k=T(),i=n.dailyCompleted[k]?.score??0,f=i>0?_(i):null,h=w(n),S=n.discoveredAnimals.length,L=n.goldenAnimals?.length??0,E=e=>e==="daily_ark_score"?`
        <div class="lb-personal-card">
          <div class="lb-personal-meta">
            <span class="lb-personal-label">${s("lb.yourDaily")}</span>
            <span class="lb-personal-sub">${f??s("lb.yourDailyEmpty")}</span>
          </div>
          <span class="lb-personal-val">${i>0?b(i):"—"}</span>
        </div>
      `:`
      <div class="lb-personal-card">
        <div class="lb-personal-meta">
          <span class="lb-personal-label">${s("lb.yourCollection")}</span>
          <span class="lb-personal-sub">${s("lb.collectionHint",{species:S,gold:L})}</span>
        </div>
        <span class="lb-personal-val">${b(h)}</span>
      </div>
    `,H=e=>{if(e.length===0){const t=v.getLeaderboardMode()==="not_available"?"lb.emptyPreview":"lb.emptyPortal";return`<div class="lb-empty">${s(t)}</div>`}return e.map(l=>{const t=l.rank<=3?`is-${l.rank}`:"",r=l.name.trim()||(l.isCurrentPlayer?s("lb.you"):`#${l.rank}`),c=l.photo?`<img class="lb-avatar" src="${m(l.photo)}" alt="" loading="lazy" />`:"";return`
          <div class="lb-row ${l.isCurrentPlayer?"is-me":""}">
            <span class="lb-rank ${t}">${l.rank}</span>
            <span class="lb-player">
              ${c}
              <span class="lb-name">${m(r)}</span>
            </span>
            <span class="lb-score">${b(l.score)}</span>
          </div>
        `}).join("")},u=()=>{const e=++p,l=a.querySelector("#lbBody"),t=a.querySelector("#lbPersonalSlot");t&&(t.innerHTML=E(o)),l&&(l.innerHTML=`<div class="lb-empty">${s("lb.loading")}</div>`),v.getLeaderboardEntries(o).then(r=>{if(e!==p)return;const c=a.querySelector("#lbBody");c&&(c.innerHTML=H(r))})};a.innerHTML=`
    <div class="modal-backdrop" id="lbBackdrop" style="${q()}">
      <article class="modal-card is-papyrus lb-modal" role="dialog" aria-modal="true" aria-label="${s("lb.title")}">
        <header class="lb-header">
          <img class="lb-header-icon" src="${C.btnTrophy}" alt="" draggable="false" />
          <h2 class="lb-title">${s("lb.title")}</h2>
        </header>
        <div class="lb-tabs" role="tablist">
          <button type="button" role="tab" class="lb-tab ${o==="daily_ark_score"?"is-active":""}" data-lb-tab="daily_ark_score" aria-selected="${o==="daily_ark_score"}">${s("lb.tabDaily")}</button>
          <button type="button" role="tab" class="lb-tab ${o==="ark_collection"?"is-active":""}" data-lb-tab="ark_collection" aria-selected="${o==="ark_collection"}">${s("lb.tabCollection")}</button>
        </div>
        <div id="lbPersonalSlot"></div>
        <div class="lb-body" id="lbBody"></div>
        <div class="lb-actions">
          <button type="button" class="btn-secondary" id="lbCloseBtn">${s("common.close")}</button>
        </div>
      </article>
    </div>
  `,a.querySelector("#lbCloseBtn")?.addEventListener("click",d),a.querySelector("#lbBackdrop")?.addEventListener("click",e=>{e.target.id==="lbBackdrop"&&d()}),a.querySelectorAll("[data-lb-tab]").forEach(e=>{e.addEventListener("click",()=>{const l=e.dataset.lbTab;!l||l===o||(o=l,a.querySelectorAll("[data-lb-tab]").forEach(t=>{const r=t.dataset.lbTab===o;t.classList.toggle("is-active",r),t.setAttribute("aria-selected",String(r))}),u())})}),u()}export{w as getCollectionLeaderboardScore,D as renderLeaderboardModal};
