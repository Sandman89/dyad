import{C as I,S as H}from"./storyArt-BOFnhQBH.js";/* empty css               */import{a as o,g as f}from"./expeditionSprites-BI1-T3kU.js";import{t as r,E as y,aY as w,b0 as L,aU as _,aW as A,H as C,b as D,s as i,Y as N,d as U}from"./index-C1rQcxf4.js";function G(e,s,d,l){const m=H[s.mood],g=I[s.clueArt],c=U()==="en"?"Macaw · Lookout":"Ара · Вперёдсмотрящий",v=s.ctaLabel??r("story.landBtn"),n=s.mode==="narrative",u=[0,1,2].map(t=>{const a=t<s.stage,p=t===s.stage,T=a?o.pinDone:p?o.pinActive:o.pinIdle,E=a?"is-done":p?"is-active":"is-idle",x=a?`<span class="story-pin-check">${y.check}</span>`:`<span class="story-pin-num">${t+1}</span>`;return`<span class="story-step-pin ${E}"><img class="story-step-pin-img" src="${T}" alt="" draggable="false" />${x}</span>`}).join('<span class="story-step-line"></span>'),$=`<span class="story-step-line"></span><span class="story-step-chest ${s.stage===2?"is-active":""}"><img class="story-step-chest-img" src="${o.routeChest}" alt="" draggable="false" /></span>`,b=`<span class="story-stars-goal">${N(!0,"exp-inline-star")} ${s.earnedStars}/${w}+</span>`,S=n?s.ceremony?`<span class="story-rank-pill">${y.seal}<span>${s.ceremony.rankedUp?r("seals.rankPromoted",{rank:s.ceremony.rankTitle}):s.ceremony.rankTitle}</span></span>`:"":`<div class="story-steps-track" aria-label="${r("story.progressAria")}">${u}${$}${b}</div>`,k=s.ceremony?(()=>{const t=L[s.ceremony.sealId],a=_(s.ceremony.sealId);return`
          <div class="story-wax-ceremony" aria-live="polite">
            <div class="story-wax-burst" aria-hidden="true"></div>
            <div class="story-wax-medallion">
              <span class="story-wax-inner">${A(t.icon)}</span>
            </div>
            <div class="story-wax-caption">
              <span class="story-wax-kicker">${r("seals.ceremonyBadge")}</span>
              <strong class="story-wax-title">${a}</strong>
            </div>
          </div>
        `})():"";e.innerHTML=`
    <div class="modal-backdrop story-clue-backdrop ${s.isEdgeEvent?"is-edge":""} ${n?"is-narrative":""}" style="${D()}${f()}">
      ${C}
      <div class="story-clue-stage" role="dialog" aria-modal="true">
        <div class="story-clue-frame">
          <div class="story-clue-banner">
            <span class="story-clue-exp-title">${s.expeditionTitle}</span>
            ${S}
          </div>
          <div class="story-clue-comic-wrap">
            <img class="story-clue-comic-img" src="${g}" alt="" draggable="false" />
            ${k}
          </div>
        </div>

        <div class="story-clue-dialogue-col">
          <div class="story-scout-portrait-wrap">
            <img class="story-scout-portrait" src="${m}" alt="${c}" draggable="false" />
          </div>
          <div class="story-dialogue-box">
            <div class="story-dialogue-speaker">${c}</div>
            <p class="story-dialogue-text">${s.speech}</p>
            <div class="story-dialogue-actions">
              ${l&&!n?`<button type="button" class="story-btn-back" id="btnStoryBack">${r("story.laterBtn")}</button>`:""}
              <button type="button" class="exp-folio-launch-btn story-btn-go" id="btnStoryGo">${v}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,s.ceremony&&window.setTimeout(()=>{i.playSealStamp()},220),e.querySelector("#btnStoryGo")?.addEventListener("click",()=>{i.playTap(),e.innerHTML="",d()}),e.querySelector("#btnStoryBack")?.addEventListener("click",()=>{i.playTap(),e.innerHTML="",l?.()})}export{G as renderStoryClueModal};
