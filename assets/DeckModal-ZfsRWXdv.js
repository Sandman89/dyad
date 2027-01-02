/* empty css               */import{A as W,aP as be,t as s,Y as K,H as se,E as T,b as te,al as le,s as x,Q as M,aQ as J,G as ve,a5 as D,aR as F,ai as _,ag as oe,af as ie,ak as $e,aS as ke,aT as ee,aU as R,aV as fe,aW as he,aX as ye,T as Se,aY as Pe}from"./index-BpmeVn98.js";import{a as we,g as re,E as Ae}from"./expeditionSprites-BI1-T3kU.js";import{r as ne}from"./CcgCard-ChEXElqT.js";function I(a){return`<img class="col-arrow-art ${a?"is-prev-art":""}" src="${ve.menuArrowRight}" alt="" draggable="false" />`}function Be(a){const t=Se[a];if(!t)return null;const p=Pe(t.animalId),g=M(D[t.animalId].biome);return{animalId:t.animalId,name:p?.name??t.name,title:p?.title??t.title,origin:s("deck.guardianOrigin",{island:t.island,biome:g}),lore:_(t.animalId),habit:F(t.animalId),badgeText:s("deck.badgePassenger")}}function Me(a){const p=D[a].legendaryGroup==="mythical"?s("deck.groupMythical"):s("deck.groupAncient");return{animalId:a,name:ie(a),title:oe(a),origin:`${M("edge")} · ${p}`,lore:_(a),habit:F(a),badgeText:s("deck.badgeLegendary")}}function Ee(a,t,p){const g=D[a],f=M(g.biome);return{animalId:a,name:ie(a),title:oe(a),origin:p>0?s("deck.originCount",{biome:f,count:p}):f,lore:_(a),habit:F(a),badgeText:t?s("deck.badgeGolden"):g.legendary?s("deck.badgeLegendary"):s("deck.badgeBestiary"),golden:t,count:p}}function Le(a,t,p,g){const f=D[t.animalId],G=M(f.biome),$=_(t.animalId)||t.lore;a.innerHTML=`
    <div class="modal-backdrop col-zoom-backdrop" id="papyrusBackdrop" style="${te()}${re()}">
      ${se}
      <div class="col-zoom-shell" role="dialog" aria-modal="true" aria-label="${t.name}">
        <button type="button" class="ccg-full-close-btn" id="papyrusCloseBtn" aria-label="${s("common.close")}">${T.close}</button>

        <div class="col-zoom-stage">
          ${g?`<button type="button" class="col-zoom-nav is-prev" id="zoomPrevBtn" ${g.hasPrev?"":"disabled"} aria-label="${s("deck.prevCardAria")}">${I(!0)}</button>`:""}
          <div class="col-zoom-card-wrap">
            ${ne(t.animalId,{golden:t.golden,variant:"full",count:t.count,tag:"div"})}
          </div>
          ${g?`<button type="button" class="col-zoom-nav is-next" id="zoomNextBtn" ${g.hasNext?"":"disabled"} aria-label="${s("deck.nextCardAria")}">${I(!1)}</button>`:""}
        </div>

        <aside class="col-zoom-note">
          <div class="col-zoom-pills">
            <span class="ccg-meta-pill">${G}</span>
            ${t.count&&t.count>0?`<span class="ccg-meta-pill">${s("deck.rescuedPill",{count:t.count})}</span>`:""}
            ${t.golden?`<span class="ccg-meta-pill is-gold-pill">${s("deck.goldenPill")}</span>`:""}
          </div>
          <blockquote class="col-zoom-speech">${$e($)}</blockquote>
          ${t.habit?`<div class="col-zoom-habit"><strong>${s("deck.onDeckLabel")}</strong> ${t.habit}</div>`:""}
        </aside>
      </div>
    </div>
  `,le(a),a.querySelector("#papyrusCloseBtn")?.addEventListener("click",p),a.querySelector("#zoomPrevBtn")?.addEventListener("click",()=>{x.playTap(),g?.onPrev()}),a.querySelector("#zoomNextBtn")?.addEventListener("click",()=>{x.playTap(),g?.onNext()}),a.querySelector("#papyrusBackdrop")?.addEventListener("click",L=>{L.target===L.currentTarget&&p()})}function Te(a){return s(`deck.tab.${a}`)}function ae(){if(typeof window>"u")return{isSpread:!0,cols:2,rows:1,cardsPerPage:2};const a=window.innerWidth,t=window.innerHeight;return a>=1760&&t>=920?{isSpread:!0,cols:3,rows:2,cardsPerPage:6}:a>=1120?{isSpread:!0,cols:2,rows:1,cardsPerPage:2}:a>=640?{isSpread:!1,cols:2,rows:1,cardsPerPage:2}:{isSpread:!1,cols:1,rows:1,cardsPerPage:1}}function ze(a,t,p,g="all",f){const G=new Set(t.discoveredAnimals),$=new Set(t.goldenAnimals??[]),L=new Set(t.captainSeals??[]),ce=t.animalCounts??{},z=W.filter(e=>G.has(e.id));let v=g,h=!1,u=0,y=null,r=ae(),S=null;v==="seals"&&f?.();const H=()=>z.filter(e=>!(v==="seals"||h&&!$.has(e.id)||v!=="all"&&e.biome!==v)),X=()=>r.isSpread?r.cardsPerPage*2:r.cardsPerPage,de=()=>`
    <div class="col-empty-slot" aria-hidden="true">
      <span class="col-empty-mark">${T.paw}</span>
    </div>
  `,U=e=>{const o=L.has(e.id),n=fe(e.id),l=he(e.id);return`
      <div class="col-seal-item ${o?"is-earned":"is-locked"} is-kind-${e.kind}">
        <div class="col-seal-medallion" aria-hidden="true">
          <img class="col-seal-art" src="${ye[e.id]}" alt="" draggable="false" />
        </div>
        <div class="col-seal-meta">
          <strong class="col-seal-name">${n}</strong>
          <span class="col-seal-desc">${l}</span>
        </div>
      </div>
    `},pe=()=>{const e=ke(Array.from(L)),o=ee(e.current),n=e.next?s("seals.nextRank",{rank:ee(e.next)}):s("seals.maxRank"),l=Math.round(e.sealCount/R.length*100),c=R.filter(E=>E.kind==="biome"),d=R.filter(E=>E.kind==="mastery"),w=`
      <div class="col-rank-banner">
        <div class="col-rank-crest" aria-hidden="true">
          <img class="col-rank-art" src="${J}" alt="" draggable="false" />
        </div>
        <div class="col-rank-info">
          <span class="col-rank-kicker">${s("seals.rankLabel")}</span>
          <strong class="col-rank-title">${o}</strong>
          <div class="col-rank-bar"><span class="col-rank-fill" style="width:${l}%"></span></div>
          <span class="col-rank-sub">${s("seals.progress",{earned:e.sealCount,total:R.length})} · ${n}</span>
        </div>
      </div>
    `,A=`
      <div class="col-seals-section">
        <h2 class="col-seals-heading">${s("seals.sectionBiomes")}</h2>
        <div class="col-seals-grid">${c.map(U).join("")}</div>
      </div>
    `,q=`
      <div class="col-seals-section">
        <h2 class="col-seals-heading">${s("seals.sectionMastery")}</h2>
        <div class="col-seals-grid">${d.map(U).join("")}</div>
      </div>
    `;return r.isSpread?{totalPages:1,html:`
          <div class="col-spread col-seals-spread">
            <div class="col-page is-left col-seals-page">
              ${w}
              ${A}
            </div>
            <div class="col-spine" aria-hidden="true"></div>
            <div class="col-page is-right col-seals-page">
              ${q}
            </div>
          </div>
        `}:{totalPages:1,html:`
        <div class="col-spread is-single col-seals-spread">
          <div class="col-page is-single-page col-seals-page">
            ${w}
            ${A}
            ${q}
          </div>
        </div>
      `}},O=(e,o)=>{const n=e.map(d=>`
          <div class="col-card-slot">
            ${ne(d.id,{golden:$.has(d.id),variant:"book",tag:"button",dataAttr:`data-open-card="${d.id}"`})}
          </div>
        `).join(""),l=Math.max(0,o-e.length),c=Array.from({length:l},()=>de()).join("");return`<div class="col-card-grid is-cols-${r.cols} is-rows-${r.rows}">${n}${c}</div>`},ge=()=>{if(v==="seals")return u=0,pe();const e=X(),o=y?`is-flip-${y}`:"",n=H(),l=Math.max(1,Math.ceil(n.length/e));u=Math.max(0,Math.min(u,l-1));const c=n.slice(u*e,(u+1)*e);if(n.length===0){const d=h?s("deck.emptyGold"):v==="all"?s("deck.emptyAll"):s("deck.emptyBiome",{biome:M(v)});return{totalPages:1,html:`
          <div class="col-spread ${r.isSpread?"":"is-single"} ${o}">
            <div class="col-empty-state">
              <span class="col-empty-emblem">${T.paw}</span>
              <p>${d}</p>
            </div>
          </div>
        `}}if(r.isSpread){const d=r.cardsPerPage,w=c.slice(0,d),A=c.slice(d,d*2);return{totalPages:l,html:`
          <div class="col-spread ${o}">
            <div class="col-page is-left">
              ${O(w,d)}
            </div>
            <div class="col-spine" aria-hidden="true"></div>
            <div class="col-page is-right">
              ${O(A,d)}
            </div>
          </div>
        `}}return{totalPages:l,html:`
        <div class="col-spread is-single ${o}">
          <div class="col-page is-single-page">
            ${O(c,r.cardsPerPage)}
          </div>
        </div>
      `}},ue=()=>{window.removeEventListener("keydown",V),window.removeEventListener("resize",Q)},j=()=>{ue(),p()},Z=()=>{S=null;const e=a.querySelector("#colZoomLayer");e&&(e.innerHTML="")},C=e=>{const o=H();if(e<0||e>=o.length)return;const n=a.querySelector("#colZoomLayer");if(!n)return;S=e;const l=o[e],c=Ee(l.id,$.has(l.id),ce[l.id]??0);Le(n,c,()=>Z(),{hasPrev:e>0,hasNext:e<o.length-1,onPrev:()=>C(e-1),onNext:()=>C(e+1)})},P=e=>{const o=X(),n=H().length,l=Math.max(1,Math.ceil(n/o)),c=u+e;c<0||c>=l||(x.playTap(),u=c,y=e>0?"next":"prev",N())},V=e=>{if(e.key==="Escape"){const o=a.querySelector("#colZoomLayer");S!==null||o&&o.innerHTML.length>0?Z():j();return}if(S!==null){e.key==="ArrowLeft"&&C(S-1),e.key==="ArrowRight"&&C(S+1);return}e.key==="ArrowLeft"&&P(-1),e.key==="ArrowRight"&&P(1)},Q=()=>{const e=ae();(e.isSpread!==r.isSpread||e.cols!==r.cols||e.rows!==r.rows||e.cardsPerPage!==r.cardsPerPage)&&(r=e,u=0,y=null,S===null&&N())},me=e=>e==="all"?`<span class="col-tab-svg">${T.paw}</span>`:e==="seals"?`<img class="col-tab-img" src="${J}" alt="" draggable="false" />`:`<img class="col-tab-img" src="${Ae[e]}" alt="" draggable="false" />`,N=()=>{const e=["all",...be.map(i=>i.id),"seals"],{html:o,totalPages:n}=ge();y=null;const l=v==="seals",c=e.map(i=>{const m=v===i,b=(i==="all"?z.length:i==="seals"?L.size:z.filter(Y=>Y.biome===i).length)===0&&i!=="all"&&i!=="seals",k=Te(i);return`
          <button
            type="button"
            class="col-tab ${m?"is-active":""} ${b?"is-muted":""}"
            data-col-tab="${i}"
            aria-selected="${m?"true":"false"}"
            title="${k}"
          >
            <span class="col-tab-icon">${me(i)}</span>
            <span class="col-tab-label">${k}</span>
          </button>
        `}).join(""),d=l?"":`
      <button
        type="button"
        class="col-gold-toggle ${h?"is-active":""}"
        id="colGoldToggle"
        aria-pressed="${h?"true":"false"}"
        title="${s("deck.goldOnlyTitle",{count:$.size})}"
      >
        ${K(h,"col-gold-star-img")}
      </button>
    `,w=!l&&u>0,A=!l&&u<n-1,q=r.rows===1?"is-single-row":"is-two-row";a.innerHTML=`
      <div class="col-screen ${l?"is-seals-mode":""}" id="deckBackdrop" style="${te()}${re()}" role="dialog" aria-modal="true" aria-label="${s("common.bestiaryAria")}">
        ${se}
        <div class="col-table-backdrop" aria-hidden="true"></div>

        <header class="exp-topbar col-topbar">
          <button type="button" class="exp-back-btn" id="deckCloseBtn" aria-label="${s("common.back")}">
            ${T.arrowLeft}<span>${s("common.back")}</span>
          </button>

          <div class="exp-title-ribbon-wrap">
            <img class="exp-title-ribbon-img" src="${we.titleRibbon}" alt="" draggable="false" />
            <h1 class="exp-top-title">${l?s("seals.heading"):s("deck.title")}</h1>
          </div>

          <div class="exp-topbar-right col-topbar-stats">
            <div class="map-deck-plaque is-static-plaque" title="${s("deck.discoveredTitle")}">
              ${T.paw}
              <span>${z.length}/${W.length}</span>
            </div>
            ${$.size>0?`<div class="map-deck-plaque is-static-plaque is-gold-stat" title="${s("deck.goldenTitle")}">${K(!0,"col-top-star-img")}<span>${$.size}</span></div>`:""}
          </div>
        </header>

        <main class="col-book-stage">
          <div class="col-book-wrap ${q} ${r.isSpread?"is-spread-wrap":"is-single-wrap"}">
            <div class="col-tabs-row" role="tablist" aria-label="${s("deck.tabsAria")}">
              <div class="col-tabs-rail">${c}</div>
              ${d}
            </div>

            <div class="col-book-body-row">
              <button
                type="button"
                class="col-side-arrow is-prev"
                id="colSidePrev"
                ${w?"":"disabled"}
                aria-label="${s("deck.prevPageAria")}"
              >${I(!0)}</button>

              <div class="col-book-cover" id="colBookTouch">
                <div class="col-book-frame-overlay" aria-hidden="true"></div>
                <div class="col-book-paper">
                  ${o}
                  ${l?"":`<div class="col-book-footer">
                    <button type="button" class="col-foot-arrow is-prev" id="colFootPrev" ${w?"":"disabled"} aria-label="${s("common.back")}">${I(!0)}</button>
                    <span class="col-page-pill">${s("deck.pageCounter",{page:u+1,total:n})}</span>
                    <button type="button" class="col-foot-arrow is-next" id="colFootNext" ${A?"":"disabled"} aria-label="${s("common.next")}">${I(!1)}</button>
                  </div>`}
                </div>
              </div>

              <button
                type="button"
                class="col-side-arrow is-next"
                id="colSideNext"
                ${A?"":"disabled"}
                aria-label="${s("deck.nextPageAria")}"
              >${I(!1)}</button>
            </div>
          </div>
        </main>
        <div id="colZoomLayer"></div>
      </div>
    `,le(a),a.querySelector(".col-tab.is-active")?.scrollIntoView({inline:"nearest",block:"nearest"}),a.querySelector("#deckCloseBtn")?.addEventListener("click",j),a.querySelector("#colSidePrev")?.addEventListener("click",()=>P(-1)),a.querySelector("#colSideNext")?.addEventListener("click",()=>P(1)),a.querySelector("#colFootPrev")?.addEventListener("click",()=>P(-1)),a.querySelector("#colFootNext")?.addEventListener("click",()=>P(1)),a.querySelector("#colGoldToggle")?.addEventListener("click",()=>{x.playTap(),h=!h,u=0,y=null,N()}),a.querySelectorAll("[data-col-tab]").forEach(i=>{i.addEventListener("click",()=>{const m=i.dataset.colTab;!m||m===v||(x.playTap(),v=m,m==="seals"&&f?.(),u=0,y=null,N())})}),a.querySelectorAll("[data-open-card]").forEach(i=>{i.addEventListener("click",()=>{const m=i.dataset.openCard,b=H().findIndex(k=>k.id===m);b>=0&&(x.playTap(),C(b))})});const E=a.querySelector("#colBookTouch");if(E){let i=0,m=0;E.addEventListener("touchstart",B=>{const b=B.touches[0];b&&(i=b.clientX,m=b.clientY)},{passive:!0}),E.addEventListener("touchend",B=>{const b=B.changedTouches[0];if(!b)return;const k=b.clientX-i,Y=b.clientY-m;Math.abs(k)>48&&Math.abs(k)>Math.abs(Y)*1.4&&P(k<0?1:-1)},{passive:!0})}};window.addEventListener("keydown",V),window.addEventListener("resize",Q),N()}export{Ee as buildAnimalCardEntry,Be as buildGuardianPapyrusEntry,Me as buildLegendaryPapyrusEntry,ze as renderDeckModal,Le as renderPapyrusSheetModal};
