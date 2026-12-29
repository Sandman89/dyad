/* empty css               */import{A as Z,aP as re,t as l,Y as j,H as V,E as L,b as K,aj as W,s as A,Q as z,G as ce,a3 as q,aQ as O,ag as B,ae as J,ad as ee,ai as ne,T as de,aR as pe}from"./index-rKsCmCw8.js";import{a as ue,g as ae,E as ge}from"./expeditionSprites-BI1-T3kU.js";import{r as te}from"./CcgCard-CykEMaeM.js";function E(e){return`<img class="col-arrow-art ${e?"is-prev-art":""}" src="${ce.menuArrowRight}" alt="" draggable="false" />`}function ke(e){const t=de[e];if(!t)return null;const c=pe(t.animalId),u=z(q[t.animalId].biome);return{animalId:t.animalId,name:c?.name??t.name,title:c?.title??t.title,origin:l("deck.guardianOrigin",{island:t.island,biome:u}),lore:B(t.animalId),habit:O(t.animalId),badgeText:l("deck.badgePassenger")}}function we(e){const c=q[e].legendaryGroup==="mythical"?l("deck.groupMythical"):l("deck.groupAncient");return{animalId:e,name:ee(e),title:J(e),origin:`${z("edge")} · ${c}`,lore:B(e),habit:O(e),badgeText:l("deck.badgeLegendary")}}function me(e,t,c){const u=q[e],S=z(u.biome);return{animalId:e,name:ee(e),title:J(e),origin:c>0?l("deck.originCount",{biome:S,count:c}):S,lore:B(e),habit:O(e),badgeText:t?l("deck.badgeGolden"):u.legendary?l("deck.badgeLegendary"):l("deck.badgeBestiary"),golden:t,count:c}}function be(e,t,c,u){const S=q[t.animalId],v=z(S.biome),C=B(t.animalId)||t.lore;e.innerHTML=`
    <div class="modal-backdrop col-zoom-backdrop" id="papyrusBackdrop" style="${K()}${ae()}">
      ${V}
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
      </div>
    </div>
  `,W(e),e.querySelector("#papyrusCloseBtn")?.addEventListener("click",c),e.querySelector("#zoomPrevBtn")?.addEventListener("click",()=>{A.playTap(),u?.onPrev()}),e.querySelector("#zoomNextBtn")?.addEventListener("click",()=>{A.playTap(),u?.onNext()}),e.querySelector("#papyrusBackdrop")?.addEventListener("click",y=>{y.target===y.currentTarget&&c()})}function ve(e){return l(`deck.tab.${e}`)}function Q(){if(typeof window>"u")return{isSpread:!0,cols:2,rows:1,cardsPerPage:2};const e=window.innerWidth,t=window.innerHeight;return e>=1760&&t>=920?{isSpread:!0,cols:3,rows:2,cardsPerPage:6}:e>=1120?{isSpread:!0,cols:2,rows:1,cardsPerPage:2}:e>=640?{isSpread:!1,cols:2,rows:1,cardsPerPage:2}:{isSpread:!1,cols:1,rows:1,cardsPerPage:1}}function Pe(e,t,c,u){const S=new Set(t.discoveredAnimals),v=new Set(t.goldenAnimals??[]),C=t.animalCounts??{},y=Z.filter(a=>S.has(a.id));let f="all",h=!1,g=0,k=null,s=Q(),w=null;const M=()=>y.filter(a=>!(h&&!v.has(a.id)||f!=="all"&&a.biome!==f)),R=()=>s.isSpread?s.cardsPerPage*2:s.cardsPerPage,le=()=>`
    <div class="col-empty-slot" aria-hidden="true">
      <span class="col-empty-mark">${L.paw}</span>
    </div>
  `,H=(a,i)=>{const n=a.map(r=>`
          <div class="col-card-slot">
            ${te(r.id,{golden:v.has(r.id),variant:"book",tag:"button",dataAttr:`data-open-card="${r.id}"`})}
          </div>
        `).join(""),d=Math.max(0,i-a.length),p=Array.from({length:d},()=>le()).join("");return`<div class="col-card-grid is-cols-${s.cols} is-rows-${s.rows}">${n}${p}</div>`},oe=()=>{const a=R(),i=k?`is-flip-${k}`:"",n=M(),d=Math.max(1,Math.ceil(n.length/a));g=Math.max(0,Math.min(g,d-1));const p=n.slice(g*a,(g+1)*a);if(n.length===0){const r=h?l("deck.emptyGold"):f==="all"?l("deck.emptyAll"):l("deck.emptyBiome",{biome:z(f)});return{totalPages:1,html:`
          <div class="col-spread ${s.isSpread?"":"is-single"} ${i}">
            <div class="col-empty-state">
              <span class="col-empty-emblem">${L.paw}</span>
              <p>${r}</p>
            </div>
          </div>
        `}}if(s.isSpread){const r=s.cardsPerPage,N=p.slice(0,r),D=p.slice(r,r*2);return{totalPages:d,html:`
          <div class="col-spread ${i}">
            <div class="col-page is-left">
              ${H(N,r)}
            </div>
            <div class="col-spine" aria-hidden="true"></div>
            <div class="col-page is-right">
              ${H(D,r)}
            </div>
          </div>
        `}}return{totalPages:d,html:`
        <div class="col-spread is-single ${i}">
          <div class="col-page is-single-page">
            ${H(p,s.cardsPerPage)}
          </div>
        </div>
      `}},se=()=>{window.removeEventListener("keydown",Y),window.removeEventListener("resize",U)},F=()=>{se(),c()},X=()=>{w=null;const a=e.querySelector("#colZoomLayer");a&&(a.innerHTML="")},x=a=>{const i=M();if(a<0||a>=i.length)return;const n=e.querySelector("#colZoomLayer");if(!n)return;w=a;const d=i[a],p=me(d.id,v.has(d.id),C[d.id]??0);be(n,p,()=>X(),{hasPrev:a>0,hasNext:a<i.length-1,onPrev:()=>x(a-1),onNext:()=>x(a+1)})},P=a=>{const i=R(),n=M().length,d=Math.max(1,Math.ceil(n/i)),p=g+a;p<0||p>=d||(A.playTap(),g=p,k=a>0?"next":"prev",I())},Y=a=>{if(a.key==="Escape"){const i=e.querySelector("#colZoomLayer");w!==null||i&&i.innerHTML.length>0?X():F();return}if(w!==null){a.key==="ArrowLeft"&&x(w-1),a.key==="ArrowRight"&&x(w+1);return}a.key==="ArrowLeft"&&P(-1),a.key==="ArrowRight"&&P(1)},U=()=>{const a=Q();(a.isSpread!==s.isSpread||a.cols!==s.cols||a.rows!==s.rows||a.cardsPerPage!==s.cardsPerPage)&&(s=a,g=0,k=null,w===null&&I())},ie=a=>a==="all"?`<span class="col-tab-svg">${L.paw}</span>`:`<img class="col-tab-img" src="${ge[a]}" alt="" draggable="false" />`,I=()=>{const a=["all",...re.map(o=>o.id)],{html:i,totalPages:n}=oe();k=null;const d=a.map(o=>{const b=f===o,m=(o==="all"?y.length:y.filter(G=>G.biome===o).length)===0&&o!=="all",$=ve(o);return`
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
        class="col-gold-toggle ${h?"is-active":""}"
        id="colGoldToggle"
        aria-pressed="${h?"true":"false"}"
        title="${l("deck.goldOnlyTitle",{count:v.size})}"
      >
        ${j(h,"col-gold-star-img")}
      </button>
    `,r=g>0,N=g<n-1,D=s.rows===1?"is-single-row":"is-two-row";e.innerHTML=`
      <div class="col-screen" id="deckBackdrop" style="${K()}${ae()}" role="dialog" aria-modal="true" aria-label="${l("common.bestiaryAria")}">
        ${V}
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
              <span>${y.length}/${Z.length}</span>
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
                ${r?"":"disabled"}
                aria-label="${l("deck.prevPageAria")}"
              >${E(!0)}</button>

              <div class="col-book-cover" id="colBookTouch">
                <div class="col-book-frame-overlay" aria-hidden="true"></div>
                <div class="col-book-paper">
                  ${i}
                  <div class="col-book-footer">
                    <button type="button" class="col-foot-arrow is-prev" id="colFootPrev" ${r?"":"disabled"} aria-label="${l("common.back")}">${E(!0)}</button>
                    <span class="col-page-pill">${l("deck.pageCounter",{page:g+1,total:n})}</span>
                    <button type="button" class="col-foot-arrow is-next" id="colFootNext" ${N?"":"disabled"} aria-label="${l("common.next")}">${E(!1)}</button>
                  </div>
                </div>
              </div>

              <button
                type="button"
                class="col-side-arrow is-next"
                id="colSideNext"
                ${N?"":"disabled"}
                aria-label="${l("deck.nextPageAria")}"
              >${E(!1)}</button>
            </div>
          </div>
        </main>
        <div id="colZoomLayer"></div>
      </div>
    `,W(e),e.querySelector("#deckCloseBtn")?.addEventListener("click",F),e.querySelector("#colSidePrev")?.addEventListener("click",()=>P(-1)),e.querySelector("#colSideNext")?.addEventListener("click",()=>P(1)),e.querySelector("#colFootPrev")?.addEventListener("click",()=>P(-1)),e.querySelector("#colFootNext")?.addEventListener("click",()=>P(1)),e.querySelector("#colGoldToggle")?.addEventListener("click",()=>{A.playTap(),h=!h,g=0,k=null,I()}),e.querySelectorAll("[data-col-tab]").forEach(o=>{o.addEventListener("click",()=>{const b=o.dataset.colTab;!b||b===f||(A.playTap(),f=b,g=0,k=null,I())})}),e.querySelectorAll("[data-open-card]").forEach(o=>{o.addEventListener("click",()=>{const b=o.dataset.openCard,m=M().findIndex($=>$.id===b);m>=0&&(A.playTap(),x(m))})});const _=e.querySelector("#colBookTouch");if(_){let o=0,b=0;_.addEventListener("touchstart",T=>{const m=T.touches[0];m&&(o=m.clientX,b=m.clientY)},{passive:!0}),_.addEventListener("touchend",T=>{const m=T.changedTouches[0];if(!m)return;const $=m.clientX-o,G=m.clientY-b;Math.abs($)>48&&Math.abs($)>Math.abs(G)*1.4&&P($<0?1:-1)},{passive:!0})}};window.addEventListener("keydown",Y),window.addEventListener("resize",U),I()}export{me as buildAnimalCardEntry,ke as buildGuardianPapyrusEntry,we as buildLegendaryPapyrusEntry,Pe as renderDeckModal,be as renderPapyrusSheetModal};
