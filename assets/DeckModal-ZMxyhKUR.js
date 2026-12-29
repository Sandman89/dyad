/* empty css               */import{a4 as N,R as z,t as l,aQ as O,ag as q,ae as Q,ad as K,U as re,aR as ce,A as Y,H as W,G as L,b as J,ai as ne,aj as ee,s as A,aS as de,Z as j,I as pe}from"./index-Ctt5d9ab.js";import{g as ae,a as ue,E as ge}from"./expeditionSprites-BI1-T3kU.js";import{r as te}from"./CcgCard-COw8UOvy.js";function E(e){return`<img class="col-arrow-art ${e?"is-prev-art":""}" src="${pe.menuArrowRight}" alt="" draggable="false" />`}function he(e){const t=re[e];if(!t)return null;const r=ce(t.animalId),u=z(N[t.animalId].biome);return{animalId:t.animalId,name:r?.name??t.name,title:r?.title??t.title,origin:l("deck.guardianOrigin",{island:t.island,biome:u}),lore:q(t.animalId),habit:O(t.animalId),badgeText:l("deck.badgePassenger")}}function we(e){const r=N[e].legendaryGroup==="mythical"?l("deck.groupMythical"):l("deck.groupAncient");return{animalId:e,name:K(e),title:Q(e),origin:`${z("edge")} · ${r}`,lore:q(e),habit:O(e),badgeText:l("deck.badgeLegendary")}}function me(e,t,r){const u=N[e],P=z(u.biome);return{animalId:e,name:K(e),title:Q(e),origin:r>0?l("deck.originCount",{biome:P,count:r}):P,lore:q(e),habit:O(e),badgeText:t?l("deck.badgeGolden"):u.legendary?l("deck.badgeLegendary"):l("deck.badgeBestiary"),golden:t,count:r}}function be(e,t,r,u){const P=N[t.animalId],v=z(P.biome),C=q(t.animalId)||t.lore;e.innerHTML=`
    <div class="modal-backdrop col-zoom-backdrop" id="papyrusBackdrop" style="${J()}${ae()}">
      ${W}
      <div class="col-zoom-shell" role="dialog" aria-modal="true" aria-label="${t.name}">
        <button type="button" class="ccg-full-close-btn" id="papyrusCloseBtn" aria-label="${l("common.close")}">${L.close}</button>

        <div class="col-zoom-stage">
          ${u?`<button type="button" class="col-zoom-nav is-prev" id="zoomPrevBtn" ${u.hasPrev?"":"disabled"} aria-label="${l("deck.prevCardAria")}">${E(!0)}</button>`:""}
          <div class="col-zoom-card-wrap">
            ${te(t.animalId,{golden:t.golden,variant:"full",count:t.count,tag:"div"})}
          </div>
          ${u?`<button type="button" class="col-zoom-nav is-next" id="zoomNextBtn" ${u.hasNext?"":"disabled"} aria-label="${l("deck.nextCardAria")}">${E(!1)}</button>`:""}
        </div>

        <aside class="col-zoom-note">
          <div class="col-zoom-pills">
            <span class="ccg-meta-pill">${v}</span>
            ${t.count&&t.count>0?`<span class="ccg-meta-pill">${l("deck.rescuedPill",{count:t.count})}</span>`:""}
            ${t.golden?`<span class="ccg-meta-pill is-gold-pill">${l("deck.goldenPill")}</span>`:""}
          </div>
          <blockquote class="col-zoom-speech">${ne(C)}</blockquote>
          ${t.habit?`<div class="col-zoom-habit"><strong>${l("deck.onDeckLabel")}</strong> ${t.habit}</div>`:""}
        </aside>

        <button type="button" class="exp-folio-launch-btn ccg-full-back-btn" id="papyrusOkBtn">${l("deck.backToCatalog")}</button>
      </div>
    </div>
  `,ee(e),e.querySelector("#papyrusCloseBtn")?.addEventListener("click",r),e.querySelector("#papyrusOkBtn")?.addEventListener("click",r),e.querySelector("#zoomPrevBtn")?.addEventListener("click",()=>{A.playTap(),u?.onPrev()}),e.querySelector("#zoomNextBtn")?.addEventListener("click",()=>{A.playTap(),u?.onNext()}),e.querySelector("#papyrusBackdrop")?.addEventListener("click",y=>{y.target===y.currentTarget&&r()})}function ve(e){return l(`deck.tab.${e}`)}function V(){if(typeof window>"u")return{isSpread:!0,cols:2,rows:1,cardsPerPage:2};const e=window.innerWidth,t=window.innerHeight;return e>=1760&&t>=920?{isSpread:!0,cols:3,rows:2,cardsPerPage:6}:e>=1120?{isSpread:!0,cols:2,rows:1,cardsPerPage:2}:e>=640?{isSpread:!1,cols:2,rows:1,cardsPerPage:2}:{isSpread:!1,cols:1,rows:1,cardsPerPage:1}}function Se(e,t,r,u){const P=new Set(t.discoveredAnimals),v=new Set(t.goldenAnimals??[]),C=t.animalCounts??{},y=Y.filter(a=>P.has(a.id));let k="all",f=!1,g=0,h=null,s=V(),w=null;const B=()=>y.filter(a=>!(f&&!v.has(a.id)||k!=="all"&&a.biome!==k)),R=()=>s.isSpread?s.cardsPerPage*2:s.cardsPerPage,le=()=>`
    <div class="col-empty-slot" aria-hidden="true">
      <span class="col-empty-mark">${L.paw}</span>
    </div>
  `,H=(a,i)=>{const n=a.map(c=>`
          <div class="col-card-slot">
            ${te(c.id,{golden:v.has(c.id),variant:"book",tag:"button",dataAttr:`data-open-card="${c.id}"`})}
          </div>
        `).join(""),d=Math.max(0,i-a.length),p=Array.from({length:d},()=>le()).join("");return`<div class="col-card-grid is-cols-${s.cols} is-rows-${s.rows}">${n}${p}</div>`},oe=()=>{const a=R(),i=h?`is-flip-${h}`:"",n=B(),d=Math.max(1,Math.ceil(n.length/a));g=Math.max(0,Math.min(g,d-1));const p=n.slice(g*a,(g+1)*a);if(n.length===0){const c=f?l("deck.emptyGold"):k==="all"?l("deck.emptyAll"):l("deck.emptyBiome",{biome:z(k)});return{totalPages:1,html:`
          <div class="col-spread ${s.isSpread?"":"is-single"} ${i}">
            <div class="col-empty-state">
              <span class="col-empty-emblem">${L.paw}</span>
              <p>${c}</p>
            </div>
          </div>
        `}}if(s.isSpread){const c=s.cardsPerPage,M=p.slice(0,c),D=p.slice(c,c*2);return{totalPages:d,html:`
          <div class="col-spread ${i}">
            <div class="col-page is-left">
              ${H(M,c)}
            </div>
            <div class="col-spine" aria-hidden="true"></div>
            <div class="col-page is-right">
              ${H(D,c)}
            </div>
          </div>
        `}}return{totalPages:d,html:`
        <div class="col-spread is-single ${i}">
          <div class="col-page is-single-page">
            ${H(p,s.cardsPerPage)}
          </div>
        </div>
      `}},se=()=>{window.removeEventListener("keydown",X),window.removeEventListener("resize",Z)},F=()=>{se(),r()},U=()=>{w=null;const a=e.querySelector("#colZoomLayer");a&&(a.innerHTML="")},x=a=>{const i=B();if(a<0||a>=i.length)return;const n=e.querySelector("#colZoomLayer");if(!n)return;w=a;const d=i[a],p=me(d.id,v.has(d.id),C[d.id]??0);be(n,p,()=>U(),{hasPrev:a>0,hasNext:a<i.length-1,onPrev:()=>x(a-1),onNext:()=>x(a+1)})},S=a=>{const i=R(),n=B().length,d=Math.max(1,Math.ceil(n/i)),p=g+a;p<0||p>=d||(A.playTap(),g=p,h=a>0?"next":"prev",I())},X=a=>{if(a.key==="Escape"){const i=e.querySelector("#colZoomLayer");w!==null||i&&i.innerHTML.length>0?U():F();return}if(w!==null){a.key==="ArrowLeft"&&x(w-1),a.key==="ArrowRight"&&x(w+1);return}a.key==="ArrowLeft"&&S(-1),a.key==="ArrowRight"&&S(1)},Z=()=>{const a=V();(a.isSpread!==s.isSpread||a.cols!==s.cols||a.rows!==s.rows||a.cardsPerPage!==s.cardsPerPage)&&(s=a,g=0,h=null,w===null&&I())},ie=a=>a==="all"?`<span class="col-tab-svg">${L.paw}</span>`:`<img class="col-tab-img" src="${ge[a]}" alt="" draggable="false" />`,I=()=>{const a=["all",...de.map(o=>o.id)],{html:i,totalPages:n}=oe();h=null;const d=a.map(o=>{const b=k===o,m=(o==="all"?y.length:y.filter(G=>G.biome===o).length)===0&&o!=="all",$=ve(o);return`
          <button
            type="button"
            class="col-tab ${b?"is-active":""} ${m?"is-muted":""}"
            data-col-tab="${o}"
            aria-selected="${b?"true":"false"}"
            title="${$}"
          >
            <span class="col-tab-icon">${ie(o)}</span>
            <span class="col-tab-label">${$}</span>
          </button>
        `}).join(""),p=`
      <button
        type="button"
        class="col-gold-toggle ${f?"is-active":""}"
        id="colGoldToggle"
        aria-pressed="${f?"true":"false"}"
        title="${l("deck.goldOnlyTitle",{count:v.size})}"
      >
        ${j(f,"col-gold-star-img")}
      </button>
    `,c=g>0,M=g<n-1,D=s.rows===1?"is-single-row":"is-two-row";e.innerHTML=`
      <div class="col-screen" id="deckBackdrop" style="${J()}${ae()}" role="dialog" aria-modal="true" aria-label="${l("common.bestiaryAria")}">
        ${W}
        <div class="col-table-backdrop" aria-hidden="true"></div>

        <header class="exp-topbar col-topbar">
          <button type="button" class="exp-back-btn" id="deckCloseBtn" aria-label="${l("common.back")}">
            ${L.arrowLeft}<span>${l("common.back")}</span>
          </button>

          <div class="exp-title-ribbon-wrap">
            <img class="exp-title-ribbon-img" src="${ue.titleRibbon}" alt="" draggable="false" />
            <h1 class="exp-top-title">${l("deck.title")}</h1>
          </div>

          <div class="exp-topbar-right col-topbar-stats">
            <div class="map-deck-plaque is-static-plaque" title="${l("deck.discoveredTitle")}">
              ${L.paw}
              <span>${y.length}/${Y.length}</span>
            </div>
            ${v.size>0?`<div class="map-deck-plaque is-static-plaque is-gold-stat" title="${l("deck.goldenTitle")}">${j(!0,"col-top-star-img")}<span>${v.size}</span></div>`:""}
          </div>
        </header>

        <main class="col-book-stage">
          <div class="col-book-wrap ${D} ${s.isSpread?"is-spread-wrap":"is-single-wrap"}">
            <div class="col-tabs-row" role="tablist" aria-label="${l("deck.tabsAria")}">
              <div class="col-tabs-rail">${d}</div>
              ${p}
            </div>

            <div class="col-book-body-row">
              <button
                type="button"
                class="col-side-arrow is-prev"
                id="colSidePrev"
                ${c?"":"disabled"}
                aria-label="${l("deck.prevPageAria")}"
              >${E(!0)}</button>

              <div class="col-book-cover" id="colBookTouch">
                <div class="col-book-frame-overlay" aria-hidden="true"></div>
                <div class="col-book-paper">
                  ${i}
                  <div class="col-book-footer">
                    <button type="button" class="col-foot-arrow is-prev" id="colFootPrev" ${c?"":"disabled"} aria-label="${l("common.back")}">${E(!0)}</button>
                    <span class="col-page-pill">${l("deck.pageCounter",{page:g+1,total:n})}</span>
                    <button type="button" class="col-foot-arrow is-next" id="colFootNext" ${M?"":"disabled"} aria-label="${l("common.next")}">${E(!1)}</button>
                  </div>
                </div>
              </div>

              <button
                type="button"
                class="col-side-arrow is-next"
                id="colSideNext"
                ${M?"":"disabled"}
                aria-label="${l("deck.nextPageAria")}"
              >${E(!1)}</button>
            </div>
          </div>
        </main>
        <div id="colZoomLayer"></div>
      </div>
    `,ee(e),e.querySelector("#deckCloseBtn")?.addEventListener("click",F),e.querySelector("#colSidePrev")?.addEventListener("click",()=>S(-1)),e.querySelector("#colSideNext")?.addEventListener("click",()=>S(1)),e.querySelector("#colFootPrev")?.addEventListener("click",()=>S(-1)),e.querySelector("#colFootNext")?.addEventListener("click",()=>S(1)),e.querySelector("#colGoldToggle")?.addEventListener("click",()=>{A.playTap(),f=!f,g=0,h=null,I()}),e.querySelectorAll("[data-col-tab]").forEach(o=>{o.addEventListener("click",()=>{const b=o.dataset.colTab;!b||b===k||(A.playTap(),k=b,g=0,h=null,I())})}),e.querySelectorAll("[data-open-card]").forEach(o=>{o.addEventListener("click",()=>{const b=o.dataset.openCard,m=B().findIndex($=>$.id===b);m>=0&&(A.playTap(),x(m))})});const _=e.querySelector("#colBookTouch");if(_){let o=0,b=0;_.addEventListener("touchstart",T=>{const m=T.touches[0];m&&(o=m.clientX,b=m.clientY)},{passive:!0}),_.addEventListener("touchend",T=>{const m=T.changedTouches[0];if(!m)return;const $=m.clientX-o,G=m.clientY-b;Math.abs($)>48&&Math.abs($)>Math.abs(G)*1.4&&S($<0?1:-1)},{passive:!0})}};window.addEventListener("keydown",X),window.addEventListener("resize",Z),I()}export{me as buildAnimalCardEntry,he as buildGuardianPapyrusEntry,we as buildLegendaryPapyrusEntry,Se as renderDeckModal,be as renderPapyrusSheetModal};
