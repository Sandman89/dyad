/* empty css               */import{g as w,a as H,p as k,i as A,t as r,b as B,f as y,c as f}from"./index-Dx8NsnYy.js";const q=[{name:"Capt. Mira",avatar:"lion",dailyScore:1680,collectionScore:214},{name:"Navigator Leo",avatar:"toucan",dailyScore:1540,collectionScore:186},{name:"Klara_Sea",avatar:"panda",dailyScore:1465,collectionScore:158},{name:"OldBarnaby",avatar:"polar_bear",dailyScore:1380,collectionScore:134},{name:"TropicFox",avatar:"fox",dailyScore:1295,collectionScore:109},{name:"SunnyCapy",avatar:"capybara",dailyScore:1190,collectionScore:84},{name:"NoraWaves",avatar:"snowy_owl",dailyScore:1085,collectionScore:61},{name:"Breeze77",avatar:"red_panda",dailyScore:970,collectionScore:39},{name:"CoralScout",avatar:"tiger",dailyScore:845,collectionScore:19}];function _(l){return l.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function M(l){return l.discoveredAnimals.length+(l.goldenAnimals?.length??0)}function D(l,c){const i=q.map(o=>({name:o.name,score:l==="daily_ark_score"?o.dailyScore:o.collectionScore,photo:f(o.avatar)}));return i.push({name:r("lb.you"),score:c,photo:f("elephant"),isCurrentPlayer:!0}),i.sort((o,e)=>e.score!==o.score?e.score-o.score:o.isCurrentPlayer?-1:e.isCurrentPlayer?1:0),i.map((o,e)=>({rank:e+1,name:o.name,score:o.score,photo:o.photo,isCurrentPlayer:o.isCurrentPlayer}))}function K(l,c,i,o){let e=i,u=0;const p=()=>{window.removeEventListener("keydown",v),l.innerHTML="",o()},v=t=>{t.key==="Escape"&&p()};window.addEventListener("keydown",v);const h=w(),d=c.dailyCompleted[h]?.score??0,C=d>0?H(d):null,m=M(c),L=c.discoveredAnimals.length,E=c.goldenAnimals?.length??0,S=k.getLeaderboardMode()==="not_available"&&A(),P=t=>t==="daily_ark_score"?`
        <div class="lb-personal-card">
          <div class="lb-personal-meta">
            <span class="lb-personal-label">${r("lb.yourDaily")}</span>
            <span class="lb-personal-sub">${C??r("lb.yourDailyEmpty")}</span>
          </div>
          <span class="lb-personal-val">${d>0?y(d):"—"}</span>
        </div>
      `:`
      <div class="lb-personal-card">
        <div class="lb-personal-meta">
          <span class="lb-personal-label">${r("lb.yourCollection")}</span>
          <span class="lb-personal-sub">${r("lb.collectionHint",{species:L,gold:E})}</span>
        </div>
        <span class="lb-personal-val">${y(m)}</span>
      </div>
    `,g=t=>t.length===0?`<div class="lb-empty">${r("lb.emptyPortal")}</div>`:t.map(a=>{const s=a.rank<=3?`is-${a.rank}`:"",n=a.name.trim()||(a.isCurrentPlayer?r("lb.you"):`#${a.rank}`),b=a.photo?`<img class="lb-avatar" src="${_(a.photo)}" alt="" loading="lazy" />`:"";return`
          <div class="lb-row ${a.isCurrentPlayer?"is-me":""}">
            <span class="lb-rank ${s}">${a.rank}</span>
            <span class="lb-player">
              ${b}
              <span class="lb-name">${_(n)}</span>
            </span>
            <span class="lb-score">${y(a.score)}</span>
          </div>
        `}).join(""),$=()=>{const t=++u,a=l.querySelector("#lbBody"),s=l.querySelector("#lbPersonalSlot");if(s&&(s.innerHTML=P(e)),S){if(a){const n=e==="daily_ark_score"?d:m;a.innerHTML=g(D(e,n))}return}a&&(a.innerHTML=`<div class="lb-empty">${r("lb.loading")}</div>`),k.getLeaderboardEntries(e).then(n=>{if(t!==u)return;const b=l.querySelector("#lbBody");b&&(b.innerHTML=g(n))})},T=S?`<div class="lb-seed-note">${r("lb.seedNote")}</div>`:"";l.innerHTML=`
    <div class="modal-backdrop" id="lbBackdrop" style="${B()}">
      <article class="modal-card is-papyrus lb-modal" role="dialog" aria-modal="true" aria-label="${r("lb.title")}">
        <header class="lb-header">
          <h2 class="lb-title">${r("lb.title")}</h2>
        </header>
        <div class="lb-tabs" role="tablist">
          <button type="button" role="tab" class="lb-tab ${e==="daily_ark_score"?"is-active":""}" data-lb-tab="daily_ark_score" aria-selected="${e==="daily_ark_score"}">${r("lb.tabDaily")}</button>
          <button type="button" role="tab" class="lb-tab ${e==="ark_collection"?"is-active":""}" data-lb-tab="ark_collection" aria-selected="${e==="ark_collection"}">${r("lb.tabCollection")}</button>
        </div>
        <div id="lbPersonalSlot"></div>
        <div class="lb-body" id="lbBody"></div>
        ${T}
        <div class="lb-actions">
          <button type="button" class="btn-secondary" id="lbCloseBtn">${r("common.close")}</button>
        </div>
      </article>
    </div>
  `,l.querySelector("#lbCloseBtn")?.addEventListener("click",p),l.querySelector("#lbBackdrop")?.addEventListener("click",t=>{t.target.id==="lbBackdrop"&&p()}),l.querySelectorAll("[data-lb-tab]").forEach(t=>{t.addEventListener("click",()=>{const a=t.dataset.lbTab;!a||a===e||(e=a,l.querySelectorAll("[data-lb-tab]").forEach(s=>{const n=s.dataset.lbTab===e;s.classList.toggle("is-active",n),s.setAttribute("aria-selected",String(n))}),$())})}),$()}export{M as getCollectionLeaderboardScore,K as renderLeaderboardModal};
