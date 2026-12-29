/* empty css               */import{R as T,o as S,n as f,t as s,I as m,b as r,Z as n,ad as u,ae as x,af as A,ag as w,ah as E,ai as C,aj as H,s as B,aT as v}from"./index-DBBkcG6y.js";import{E as D,g as c}from"./expeditionSprites-BI1-T3kU.js";import{r as G,b as M}from"./CcgCard-D7DquILU.js";function q(l,a,$,k=!1){const t=T(a.biome),h=D[a.biome],o=a.tier==="gold";a.animalId&&(S(a.animalId),f(a.animalId));const d=`${a.totalStars}/9`,y=()=>{const e=o?s("chest.goldTitle"):s("chest.normalTitle");l.innerHTML=`
      <div class="modal-backdrop" id="chestBackdrop" style="${r()}${c()}">
        <article class="chest-modal-card" role="dialog" aria-modal="true" aria-label="${e}">
          <h2 class="chest-modal-title">${e}</h2>
          <div class="chest-modal-sub">${t} · ${n(!0,"exp-inline-star")} ${d}</div>
          <div class="chest-reveal-stage">
            <button type="button" class="chest-tap-wrap" id="chestOpenTap" aria-label="${s("chest.openAria")}">
              <img class="chest-sprite-big ${o?"is-gold":""}" src="${m.chestClosed}" alt="" draggable="false" />
            </button>
          </div>
          <div class="chest-desc-box">${s("chest.tapHint")}</div>
        </article>
      </div>
    `,l.querySelector("#chestOpenTap")?.addEventListener("click",()=>{B.playWin(),p()})},p=()=>{if(a.tier==="junk"||!a.animalId){const e=a.isStoryRetry?s("chest.storyRetryTitle"):s("chest.lowStarsTitle"),i=a.isStoryRetry?s("chest.storyRetryDesc",{stars:a.totalStars,min:v}):s("chest.lowStarsDesc",{stars:a.totalStars,min:v});l.innerHTML=`
        <div class="modal-backdrop" id="chestBackdrop" style="${r()}${c()}">
          <article class="chest-modal-card" role="dialog" aria-modal="true" aria-label="${e}">
            <h2 class="chest-modal-title">${e}</h2>
            <div class="chest-modal-sub">${t} · ${n(!0,"exp-inline-star")} ${d}</div>
            <div class="chest-reveal-stage">
              <img class="chest-stage-img" src="${m.chestOpen}" alt="" draggable="false" />
            </div>
            <div class="chest-desc-box">${i}</div>
            <button type="button" class="exp-folio-launch-btn" id="chestDoneBtn">${s("chest.btnRetry")}</button>
          </article>
        </div>
      `}else{const e=u(a.animalId),i=x(a.animalId),b=a.becameGold||a.kind!=="new_animal"?A(a.animalId):w(a.animalId),g=a.kind==="new_animal"?a.becameGold?s("chest.newGold"):s("chest.newPassenger"):a.kind==="gold_upgrade"?s("chest.goldUpgrade"):a.kind==="master"?s("chest.biomeMaster"):s("chest.familiar"),I=a.kind==="duplicate"?`<div class="hades-sub-note">${s("chest.duplicateNote",{animal:e})}</div>`:"";l.innerHTML=`
        <div class="modal-backdrop hades-backdrop" id="chestBackdrop" style="${r()}${c()}">
          <div class="hades-scene ${a.becameGold?"is-gold-scene":""}" role="dialog" aria-modal="true" aria-label="${g}">
            <div class="hades-stage">
              <div class="hades-reward-zone">
                <div class="hades-kicker-ribbon">
                  <img class="hades-kicker-emblem" src="${h}" alt="" draggable="false" />
                  <span>${g}</span>
                  <span class="hades-kicker-stars">${n(!0,"exp-inline-star")} ${d}</span>
                </div>
                <div class="hades-card-pedestal">
                  ${G(a.animalId,{golden:a.becameGold,variant:"reveal",tag:"div"})}
                </div>
              </div>

              <div class="hades-portrait-zone" aria-hidden="true">
                <div class="hades-bust-wrap">
                  ${E(a.animalId,"hades-bust-img")}
                </div>
              </div>
            </div>

            <section class="hades-dialogue-box">
              <div class="hades-speaker-plate">
                <img class="hades-speaker-emblem" src="${h}" alt="" draggable="false" />
                <div class="hades-speaker-meta">
                  <strong class="hades-speaker-name">${e}</strong>
                  <span class="hades-speaker-sub">${i} · ${t}</span>
                </div>
              </div>
              <div class="hades-dialogue-body">
                ${b?`<blockquote class="hades-dialogue-text">${C(b)}</blockquote>`:""}
                ${I}
                <div class="hades-dialogue-actions">
                  <button type="button" class="exp-folio-launch-btn hades-cta-btn" id="chestDoneBtn">${s("common.claim")}</button>
                </div>
              </div>
            </section>
          </div>
        </div>
      `,H(l),M(l)}l.querySelector("#chestDoneBtn")?.addEventListener("click",$)};k||a.tier==="junk"||!a.animalId?p():y()}export{q as renderChestModal};
