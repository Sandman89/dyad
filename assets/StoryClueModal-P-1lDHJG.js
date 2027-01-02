import{C as H,S as x}from"./storyArt-CRCJ1Fg_.js";/* empty css               */import{a as o,g as I}from"./expeditionSprites-BI1-T3kU.js";import{t as e,aQ as f,aZ as w,aV as _,aX as C,H as L,b as h,s as c,E as P,Y as A,d as N}from"./index-BpmeVn98.js";function B(t,s,y,i){const d=x[s.mood],m=H[s.clueArt],l=N()==="en"?"Macaw · Lookout":"Ара · Вперёдсмотрящий",g=s.ctaLabel??e("story.landBtn"),n=s.mode==="narrative",u=[0,1,2].map(a=>{const r=a<s.stage,p=a===s.stage,T=r?o.pinDone:p?o.pinActive:o.pinIdle,k=r?"is-done":p?"is-active":"is-idle",E=r?`<span class="story-pin-check">${P.check}</span>`:`<span class="story-pin-num">${a+1}</span>`;return`<span class="story-step-pin ${k}"><img class="story-step-pin-img" src="${T}" alt="" draggable="false" />${E}</span>`}).join('<span class="story-step-line"></span>'),v=`<span class="story-step-line"></span><span class="story-step-chest ${s.stage===2?"is-active":""}"><img class="story-step-chest-img" src="${o.routeChest}" alt="" draggable="false" /></span>`,$=`<span class="story-stars-goal">${A(!0,"exp-inline-star")} ${s.earnedStars}/${w}+</span>`,b=n?s.ceremony?`<span class="story-rank-pill"><img class="story-rank-icon" src="${f}" alt="" draggable="false" /><span>${s.ceremony.rankedUp?e("seals.rankPromoted",{rank:s.ceremony.rankTitle}):s.ceremony.rankTitle}</span></span>`:"":`<div class="story-steps-track" aria-label="${e("story.progressAria")}">${u}${v}${$}</div>`,S=s.ceremony?(()=>{const a=_(s.ceremony.sealId);return`
          <div class="story-wax-ceremony" aria-live="polite">
            <div class="story-wax-burst" aria-hidden="true"></div>
            <div class="story-wax-medallion" aria-hidden="true">
              <img class="story-wax-art" src="${C[s.ceremony.sealId]}" alt="" draggable="false" />
            </div>
            <div class="story-wax-caption">
              <span class="story-wax-kicker">${e("seals.ceremonyBadge")}</span>
              <strong class="story-wax-title">${a}</strong>
            </div>
          </div>
        `})():"";t.innerHTML=`
    <div class="modal-backdrop story-clue-backdrop ${s.isEdgeEvent?"is-edge":""} ${n?"is-narrative":""}" style="${h()}${I()}">
      ${L}
      <div class="story-clue-stage" role="dialog" aria-modal="true">
        <div class="story-clue-frame">
          <div class="story-clue-banner">
            <span class="story-clue-exp-title">${s.expeditionTitle}</span>
            ${b}
          </div>
          <div class="story-clue-comic-wrap">
            <img class="story-clue-comic-img" src="${m}" alt="" draggable="false" />
            ${S}
          </div>
        </div>

        <div class="story-clue-dialogue-col">
          <div class="story-scout-portrait-wrap">
            <img class="story-scout-portrait" src="${d}" alt="${l}" draggable="false" />
          </div>
          <div class="story-dialogue-box">
            <div class="story-dialogue-speaker">${l}</div>
            <p class="story-dialogue-text">${s.speech}</p>
            <div class="story-dialogue-actions">
              ${i&&!n?`<button type="button" class="story-btn-back" id="btnStoryBack">${e("story.laterBtn")}</button>`:""}
              <button type="button" class="exp-folio-launch-btn story-btn-go" id="btnStoryGo">${g}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,s.ceremony&&window.setTimeout(()=>{c.playSealStamp()},220),t.querySelector("#btnStoryGo")?.addEventListener("click",()=>{c.playTap(),t.innerHTML="",y()}),t.querySelector("#btnStoryBack")?.addEventListener("click",()=>{c.playTap(),t.innerHTML="",i?.()})}export{B as renderStoryClueModal};
