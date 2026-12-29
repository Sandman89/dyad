import{S as E,C as T}from"./storyArt-ByxVnzTY.js";/* empty css               */import{a,g as k}from"./expeditionSprites-BI1-T3kU.js";import{t as r,G as H,aS as f,Z as I,H as L,b as _,s as n,d as x}from"./index-CZkP-OwX.js";function G(t,s,p,c){const d=E[s.mood],y=T[s.clueArt],i=x()==="en"?"Macaw · Lookout":"Ара · Вперёдсмотрящий",u=s.ctaLabel??r("story.landBtn"),g=[0,1,2].map(e=>{const o=e<s.stage,l=e===s.stage,$=o?a.pinDone:l?a.pinActive:a.pinIdle,b=o?"is-done":l?"is-active":"is-idle",S=o?`<span class="story-pin-check">${H.check}</span>`:`<span class="story-pin-num">${e+1}</span>`;return`<span class="story-step-pin ${b}"><img class="story-step-pin-img" src="${$}" alt="" draggable="false" />${S}</span>`}).join('<span class="story-step-line"></span>'),v=`<span class="story-step-line"></span><span class="story-step-chest ${s.stage===2?"is-active":""}"><img class="story-step-chest-img" src="${a.routeChest}" alt="" draggable="false" /></span>`,m=`<span class="story-stars-goal">${I(!0,"exp-inline-star")} ${s.earnedStars}/${f}+</span>`;t.innerHTML=`
    <div class="modal-backdrop story-clue-backdrop ${s.isEdgeEvent?"is-edge":""}" style="${_()}${k()}">
      ${L}
      <div class="story-clue-stage" role="dialog" aria-modal="true">
        <div class="story-clue-frame">
          <div class="story-clue-banner">
            <span class="story-clue-exp-title">${s.expeditionTitle}</span>
            <div class="story-steps-track" aria-label="${r("story.progressAria")}">${g}${v}${m}</div>
          </div>
          <div class="story-clue-comic-wrap">
            <img class="story-clue-comic-img" src="${y}" alt="" draggable="false" />
          </div>
        </div>

        <div class="story-clue-dialogue-col">
          <div class="story-scout-portrait-wrap">
            <img class="story-scout-portrait" src="${d}" alt="${i}" draggable="false" />
          </div>
          <div class="story-dialogue-box">
            <div class="story-dialogue-speaker">${i}</div>
            <p class="story-dialogue-text">${s.speech}</p>
            <div class="story-dialogue-actions">
              ${c?`<button type="button" class="story-btn-back" id="btnStoryBack">${r("story.laterBtn")}</button>`:""}
              <button type="button" class="exp-folio-launch-btn story-btn-go" id="btnStoryGo">${u}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,t.querySelector("#btnStoryGo")?.addEventListener("click",()=>{n.playTap(),t.innerHTML="",p()}),t.querySelector("#btnStoryBack")?.addEventListener("click",()=>{n.playTap(),t.innerHTML="",c?.()})}export{G as renderStoryClueModal};
