/* empty css               */import{A as W,aP as me,t as s,Y as K,H as ae,E as h,b as se,al as te,s as T,Q as N,G as ve,a5 as R,aQ as X,ai as _,ag as le,af as oe,ak as be,aR as $e,aS as J,aT as D,aU as ke,aV as he,aW as fe,T as ye,aX as Se}from"./index-C1rQcxf4.js";import{a as we,g as ie,E as Pe}from"./expeditionSprites-BI1-T3kU.js";import{r as ne}from"./CcgCard-CeGlfKAB.js";function I(a){return`<img class="col-arrow-art ${a?"is-prev-art":""}" src="${ve.menuArrowRight}" alt="" draggable="false" />`}function Be(a){const t=ye[a];if(!t)return null;const p=Se(t.animalId),u=N(R[t.animalId].biome);return{animalId:t.animalId,name:p?.name??t.name,title:p?.title??t.title,origin:s("deck.guardianOrigin",{island:t.island,biome:u}),lore:_(t.animalId),habit:X(t.animalId),badgeText:s("deck.badgePassenger")}}function Me(a){const p=R[a].legendaryGroup==="mythical"?s("deck.groupMythical"):s("deck.groupAncient");return{animalId:a,name:oe(a),title:le(a),origin:`${N("edge")} · ${p}`,lore:_(a),habit:X(a),badgeText:s("deck.badgeLegendary")}}function Ae(a,t,p){const u=R[a],f=N(u.biome);return{animalId:a,name:oe(a),title:le(a),origin:p>0?s("deck.originCount",{biome:f,count:p}):f,lore:_(a),habit:X(a),badgeText:t?s("deck.badgeGolden"):u.legendary?s("deck.badgeLegendary"):s("deck.badgeBestiary"),golden:t,count:p}}function Le(a,t,p,u){const f=R[t.animalId],G=N(f.biome),$=_(t.animalId)||t.lore;a.innerHTML=`
    <div class="modal-backdrop col-zoom-backdrop" id="papyrusBackdrop" style="${se()}${ie()}">
      ${ae}
      <div class="col-zoom-shell" role="dialog" aria-modal="true" aria-label="${t.name}">
        <button type="button" class="ccg-full-close-btn" id="papyrusCloseBtn" aria-label="${s("common.close")}">${h.close}</button>

        <div class="col-zoom-stage">
          ${u?`<button type="button" class="col-zoom-nav is-prev" id="zoomPrevBtn" ${u.hasPrev?"":"disabled"} aria-label="${s("deck.prevCardAria")}">${I(!0)}</button>`:""}
          <div class="col-zoom-card-wrap">
            ${ne(t.animalId,{golden:t.golden,variant:"full",count:t.count,tag:"div"})}
          </div>
          ${u?`<button type="button" class="col-zoom-nav is-next" id="zoomNextBtn" ${u.hasNext?"":"disabled"} aria-label="${s("deck.nextCardAria")}">${I(!1)}</button>`:""}
        </div>

        <aside class="col-zoom-note">
          <div class="col-zoom-pills">
            <span class="ccg-meta-pill">${G}</span>
            ${t.count&&t.count>0?`<span class="ccg-meta-pill">${s("deck.rescuedPill",{count:t.count})}</span>`:""}
            ${t.golden?`<span class="ccg-meta-pill is-gold-pill">${s("deck.goldenPill")}</span>`:""}
          </div>
          <blockquote class="col-zoom-speech">${be($)}</blockquote>
          ${t.habit?`<div class="col-zoom-habit"><strong>${s("deck.onDeckLabel")}</strong> ${t.habit}</div>`:""}
        </aside>
      </div>
    </div>
  `,te(a),a.querySelector("#papyrusCloseBtn")?.addEventListener("click",p),a.querySelector("#zoomPrevBtn")?.addEventListener("click",()=>{T.playTap(),u?.onPrev()}),a.querySelector("#zoomNextBtn")?.addEventListener("click",()=>{T.playTap(),u?.onNext()}),a.querySelector("#papyrusBackdrop")?.addEventListener("click",x=>{x.target===x.currentTarget&&p()})}function Ee(a){return s(`deck.tab.${a}`)}function ee(){if(typeof window>"u")return{isSpread:!0,cols:2,rows:1,cardsPerPage:2};const a=window.innerWidth,t=window.innerHeight;return a>=1760&&t>=920?{isSpread:!0,cols:3,rows:2,cardsPerPage:6}:a>=1120?{isSpread:!0,cols:2,rows:1,cardsPerPage:2}:a>=640?{isSpread:!1,cols:2,rows:1,cardsPerPage:2}:{isSpread:!1,cols:1,rows:1,cardsPerPage:1}}function Ne(a,t,p,u="all",f){const G=new Set(t.discoveredAnimals),$=new Set(t.goldenAnimals??[]),x=new Set(t.captainSeals??[]),re=t.animalCounts??{},z=W.filter(e=>G.has(e.id));let b=u,y=!1,g=0,S=null,n=ee(),w=null;b==="seals"&&f?.();const q=()=>z.filter(e=>!(b==="seals"||y&&!$.has(e.id)||b!=="all"&&e.biome!==b)),U=()=>n.isSpread?n.cardsPerPage*2:n.cardsPerPage,ce=()=>`
    <div class="col-empty-slot" aria-hidden="true">
      <span class="col-empty-mark">${h.paw}</span>
    </div>
  `,Y=e=>{const o=x.has(e.id),r=ke(e.id),l=he(e.id);return`
      <div class="col-seal-item ${o?"is-earned":"is-locked"} is-kind-${e.kind}">
        <div class="col-seal-medallion" aria-hidden="true">
          <span class="col-seal-inner">${fe(e.icon)}</span>
        </div>
        <div class="col-seal-meta">
          <strong class="col-seal-name">${r}</strong>
          <span class="col-seal-desc">${l}</span>
        </div>
      </div>
    `},de=()=>{const e=$e(Array.from(x)),o=J(e.current),r=e.next?s("seals.nextRank",{rank:J(e.next)}):s("seals.maxRank"),l=Math.round(e.sealCount/D.length*100),c=D.filter(E=>E.kind==="biome"),d=D.filter(E=>E.kind==="mastery"),A=`
      <div class="col-rank-banner">
        <div class="col-rank-crest" aria-hidden="true">${h.seal}</div>
        <div class="col-rank-info">
          <span class="col-rank-kicker">${s("seals.rankLabel")}</span>
          <strong class="col-rank-title">${o}</strong>
          <div class="col-rank-bar"><span class="col-rank-fill" style="width:${l}%"></span></div>
          <span class="col-rank-sub">${s("seals.progress",{earned:e.sealCount,total:D.length})} · ${r}</span>
        </div>
      </div>
    `,L=`
      <div class="col-seals-section">
        <h2 class="col-seals-heading">${s("seals.sectionBiomes")}</h2>
        <div class="col-seals-grid">${c.map(Y).join("")}</div>
      </div>
    `,H=`
      <div class="col-seals-section">
        <h2 class="col-seals-heading">${s("seals.sectionMastery")}</h2>
        <div class="col-seals-grid">${d.map(Y).join("")}</div>
      </div>
    `;return n.isSpread?{totalPages:1,html:`
          <div class="col-spread col-seals-spread">
            <div class="col-page is-left col-seals-page">
              ${A}
              ${L}
            </div>
            <div class="col-spine" aria-hidden="true"></div>
            <div class="col-page is-right col-seals-page">
              ${H}
            </div>
          </div>
        `}:{totalPages:1,html:`
        <div class="col-spread is-single col-seals-spread">
          <div class="col-page is-single-page col-seals-page">
            ${A}
            ${L}
            ${H}
          </div>
        </div>
      `}},O=(e,o)=>{const r=e.map(d=>`
          <div class="col-card-slot">
            ${ne(d.id,{golden:$.has(d.id),variant:"book",tag:"button",dataAttr:`data-open-card="${d.id}"`})}
          </div>
        `).join(""),l=Math.max(0,o-e.length),c=Array.from({length:l},()=>ce()).join("");return`<div class="col-card-grid is-cols-${n.cols} is-rows-${n.rows}">${r}${c}</div>`},pe=()=>{if(b==="seals")return g=0,de();const e=U(),o=S?`is-flip-${S}`:"",r=q(),l=Math.max(1,Math.ceil(r.length/e));g=Math.max(0,Math.min(g,l-1));const c=r.slice(g*e,(g+1)*e);if(r.length===0){const d=y?s("deck.emptyGold"):b==="all"?s("deck.emptyAll"):s("deck.emptyBiome",{biome:N(b)});return{totalPages:1,html:`
          <div class="col-spread ${n.isSpread?"":"is-single"} ${o}">
            <div class="col-empty-state">
              <span class="col-empty-emblem">${h.paw}</span>
              <p>${d}</p>
            </div>
          </div>
        `}}if(n.isSpread){const d=n.cardsPerPage,A=c.slice(0,d),L=c.slice(d,d*2);return{totalPages:l,html:`
          <div class="col-spread ${o}">
            <div class="col-page is-left">
              ${O(A,d)}
            </div>
            <div class="col-spine" aria-hidden="true"></div>
            <div class="col-page is-right">
              ${O(L,d)}
            </div>
          </div>
        `}}return{totalPages:l,html:`
        <div class="col-spread is-single ${o}">
          <div class="col-page is-single-page">
            ${O(c,n.cardsPerPage)}
          </div>
        </div>
      `}},ue=()=>{window.removeEventListener("keydown",V),window.removeEventListener("resize",Q)},j=()=>{ue(),p()},Z=()=>{w=null;const e=a.querySelector("#colZoomLayer");e&&(e.innerHTML="")},C=e=>{const o=q();if(e<0||e>=o.length)return;const r=a.querySelector("#colZoomLayer");if(!r)return;w=e;const l=o[e],c=Ae(l.id,$.has(l.id),re[l.id]??0);Le(r,c,()=>Z(),{hasPrev:e>0,hasNext:e<o.length-1,onPrev:()=>C(e-1),onNext:()=>C(e+1)})},P=e=>{const o=U(),r=q().length,l=Math.max(1,Math.ceil(r/o)),c=g+e;c<0||c>=l||(T.playTap(),g=c,S=e>0?"next":"prev",B())},V=e=>{if(e.key==="Escape"){const o=a.querySelector("#colZoomLayer");w!==null||o&&o.innerHTML.length>0?Z():j();return}if(w!==null){e.key==="ArrowLeft"&&C(w-1),e.key==="ArrowRight"&&C(w+1);return}e.key==="ArrowLeft"&&P(-1),e.key==="ArrowRight"&&P(1)},Q=()=>{const e=ee();(e.isSpread!==n.isSpread||e.cols!==n.cols||e.rows!==n.rows||e.cardsPerPage!==n.cardsPerPage)&&(n=e,g=0,S=null,w===null&&B())},ge=e=>e==="all"?`<span class="col-tab-svg">${h.paw}</span>`:e==="seals"?`<span class="col-tab-svg">${h.seal}</span>`:`<img class="col-tab-img" src="${Pe[e]}" alt="" draggable="false" />`,B=()=>{const e=["all",...me.map(i=>i.id),"seals"],{html:o,totalPages:r}=pe();S=null;const l=b==="seals",c=e.map(i=>{const m=b===i,v=(i==="all"?z.length:i==="seals"?x.size:z.filter(F=>F.biome===i).length)===0&&i!=="all"&&i!=="seals",k=Ee(i);return`
          <button
            type="button"
            class="col-tab ${m?"is-active":""} ${v?"is-muted":""}"
            data-col-tab="${i}"
            aria-selected="${m?"true":"false"}"
            title="${k}"
          >
            <span class="col-tab-icon">${ge(i)}</span>
            <span class="col-tab-label">${k}</span>
          </button>
        `}).join(""),d=l?"":`
      <button
        type="button"
        class="col-gold-toggle ${y?"is-active":""}"
        id="colGoldToggle"
        aria-pressed="${y?"true":"false"}"
        title="${s("deck.goldOnlyTitle",{count:$.size})}"
      >
        ${K(y,"col-gold-star-img")}
      </button>
    `,A=!l&&g>0,L=!l&&g<r-1,H=n.rows===1?"is-single-row":"is-two-row";a.innerHTML=`
      <div class="col-screen ${l?"is-seals-mode":""}" id="deckBackdrop" style="${se()}${ie()}" role="dialog" aria-modal="true" aria-label="${s("common.bestiaryAria")}">
        ${ae}
        <div class="col-table-backdrop" aria-hidden="true"></div>

        <header class="exp-topbar col-topbar">
          <button type="button" class="exp-back-btn" id="deckCloseBtn" aria-label="${s("common.back")}">
            ${h.arrowLeft}<span>${s("common.back")}</span>
          </button>

          <div class="exp-title-ribbon-wrap">
            <img class="exp-title-ribbon-img" src="${we.titleRibbon}" alt="" draggable="false" />
            <h1 class="exp-top-title">${l?s("seals.heading"):s("deck.title")}</h1>
          </div>

          <div class="exp-topbar-right col-topbar-stats">
            <div class="map-deck-plaque is-static-plaque" title="${s("deck.discoveredTitle")}">
              ${h.paw}
              <span>${z.length}/${W.length}</span>
            </div>
            ${$.size>0?`<div class="map-deck-plaque is-static-plaque is-gold-stat" title="${s("deck.goldenTitle")}">${K(!0,"col-top-star-img")}<span>${$.size}</span></div>`:""}
          </div>
        </header>

        <main class="col-book-stage">
          <div class="col-book-wrap ${H} ${n.isSpread?"is-spread-wrap":"is-single-wrap"}">
            <div class="col-tabs-row" role="tablist" aria-label="${s("deck.tabsAria")}">
              <div class="col-tabs-rail">${c}</div>
              ${d}
            </div>

            <div class="col-book-body-row">
              <button
                type="button"
                class="col-side-arrow is-prev"
                id="colSidePrev"
                ${A?"":"disabled"}
                aria-label="${s("deck.prevPageAria")}"
              >${I(!0)}</button>

              <div class="col-book-cover" id="colBookTouch">
                <div class="col-book-frame-overlay" aria-hidden="true"></div>
                <div class="col-book-paper">
                  ${o}
                  ${l?"":`<div class="col-book-footer">
                    <button type="button" class="col-foot-arrow is-prev" id="colFootPrev" ${A?"":"disabled"} aria-label="${s("common.back")}">${I(!0)}</button>
                    <span class="col-page-pill">${s("deck.pageCounter",{page:g+1,total:r})}</span>
                    <button type="button" class="col-foot-arrow is-next" id="colFootNext" ${L?"":"disabled"} aria-label="${s("common.next")}">${I(!1)}</button>
                  </div>`}
                </div>
              </div>

              <button
                type="button"
                class="col-side-arrow is-next"
                id="colSideNext"
                ${L?"":"disabled"}
                aria-label="${s("deck.nextPageAria")}"
              >${I(!1)}</button>
            </div>
          </div>
        </main>
        <div id="colZoomLayer"></div>
      </div>
    `,te(a),a.querySelector(".col-tab.is-active")?.scrollIntoView({inline:"nearest",block:"nearest"}),a.querySelector("#deckCloseBtn")?.addEventListener("click",j),a.querySelector("#colSidePrev")?.addEventListener("click",()=>P(-1)),a.querySelector("#colSideNext")?.addEventListener("click",()=>P(1)),a.querySelector("#colFootPrev")?.addEventListener("click",()=>P(-1)),a.querySelector("#colFootNext")?.addEventListener("click",()=>P(1)),a.querySelector("#colGoldToggle")?.addEventListener("click",()=>{T.playTap(),y=!y,g=0,S=null,B()}),a.querySelectorAll("[data-col-tab]").forEach(i=>{i.addEventListener("click",()=>{const m=i.dataset.colTab;!m||m===b||(T.playTap(),b=m,m==="seals"&&f?.(),g=0,S=null,B())})}),a.querySelectorAll("[data-open-card]").forEach(i=>{i.addEventListener("click",()=>{const m=i.dataset.openCard,v=q().findIndex(k=>k.id===m);v>=0&&(T.playTap(),C(v))})});const E=a.querySelector("#colBookTouch");if(E){let i=0,m=0;E.addEventListener("touchstart",M=>{const v=M.touches[0];v&&(i=v.clientX,m=v.clientY)},{passive:!0}),E.addEventListener("touchend",M=>{const v=M.changedTouches[0];if(!v)return;const k=v.clientX-i,F=v.clientY-m;Math.abs(k)>48&&Math.abs(k)>Math.abs(F)*1.4&&P(k<0?1:-1)},{passive:!0})}};window.addEventListener("keydown",V),window.addEventListener("resize",Q),B()}export{Ae as buildAnimalCardEntry,Be as buildGuardianPapyrusEntry,Me as buildLegendaryPapyrusEntry,Ne as renderDeckModal,Le as renderPapyrusSheetModal};
