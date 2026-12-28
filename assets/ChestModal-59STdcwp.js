import{E as y,g as r}from"./expeditionSprites-BpCQIH9Z.js";import{K as I,i as S,p as u,t as s,z as g,g as c,Q as n,a7 as B,a8 as w,a9 as x,aa as A,ab as E,ac as C,s as H,aM as v}from"./index-BBqHcFxC.js";import{r as R,b as D}from"./CcgCard-BGiwVABe.js";function L(t,a,$,k=!1){const l=I(a.biome),h=y[a.biome],o=a.tier==="gold";a.animalId&&(S(a.animalId),u(a.animalId));const i=a.isPerfectBiomeReward?"15/15":`${a.totalStars}/9`,f=()=>{const e=a.isPerfectBiomeReward?s("chest.perfectBiomeTitle"):o?s("chest.goldTitle"):s("chest.normalTitle");t.innerHTML=`
      <div class="modal-backdrop" id="chestBackdrop" style="${c()}${r()}">
        <article class="chest-modal-card" role="dialog" aria-modal="true" aria-label="${e}">
          <h2 class="chest-modal-title">${e}</h2>
          <div class="chest-modal-sub">${l} · ${n(!0,"exp-inline-star")} ${i}</div>
          <div class="chest-reveal-stage">
            <button type="button" class="chest-tap-wrap" id="chestOpenTap" aria-label="${s("chest.openAria")}">
              <img class="chest-sprite-big ${o?"is-gold":""}" src="${g.chestClosed}" alt="" draggable="false" />
            </button>
          </div>
          <div class="chest-desc-box">${s("chest.tapHint")}</div>
        </article>
      </div>
    `,t.querySelector("#chestOpenTap")?.addEventListener("click",()=>{H.playWin(),p()})},p=()=>{if(a.tier==="junk"||!a.animalId){const e=a.isStoryRetry?s("chest.storyRetryTitle"):s("chest.lowStarsTitle"),d=a.isStoryRetry?s("chest.storyRetryDesc",{stars:a.totalStars,min:v}):s("chest.lowStarsDesc",{stars:a.totalStars,min:v});t.innerHTML=`
        <div class="modal-backdrop" id="chestBackdrop" style="${c()}${r()}">
          <article class="chest-modal-card" role="dialog" aria-modal="true" aria-label="${e}">
            <h2 class="chest-modal-title">${e}</h2>
            <div class="chest-modal-sub">${l} · ${n(!0,"exp-inline-star")} ${i}</div>
            <div class="chest-reveal-stage">
              <img class="chest-stage-img" src="${g.chestOpen}" alt="" draggable="false" />
            </div>
            <div class="chest-desc-box">${d}</div>
            <button type="button" class="exp-folio-launch-btn" id="chestDoneBtn">${s("chest.btnRetry")}</button>
          </article>
        </div>
      `}else{const e=B(a.animalId),d=w(a.animalId),m=x(a.animalId),b=a.isPerfectBiomeReward?s("chest.perfectBiomeTitle"):a.kind==="new_animal"?a.becameGold?s("chest.newGold"):s("chest.newPassenger"):a.kind==="gold_upgrade"?s("chest.goldUpgrade"):a.kind==="master"?s("chest.biomeMaster"):s("chest.familiar"),T=a.kind==="duplicate"?`<div class="hades-sub-note">${s("chest.duplicateNote",{animal:e})}</div>`:"";t.innerHTML=`
        <div class="modal-backdrop hades-backdrop" id="chestBackdrop" style="${c()}${r()}">
          <div class="hades-scene ${a.becameGold?"is-gold-scene":""}" role="dialog" aria-modal="true" aria-label="${b}">
            <div class="hades-stage">
              <div class="hades-reward-zone">
                <div class="hades-kicker-ribbon">
                  <img class="hades-kicker-emblem" src="${h}" alt="" draggable="false" />
                  <span>${b}</span>
                  <span class="hades-kicker-stars">${n(!0,"exp-inline-star")} ${i}</span>
                </div>
                <div class="hades-card-pedestal">
                  ${R(a.animalId,{golden:a.becameGold,variant:"reveal",tag:"div"})}
                </div>
              </div>

              <div class="hades-portrait-zone" aria-hidden="true">
                <div class="hades-bust-wrap">
                  ${A(a.animalId,"hades-bust-img")}
                </div>
              </div>
            </div>

            <section class="hades-dialogue-box">
              <div class="hades-speaker-plate">
                <img class="hades-speaker-emblem" src="${h}" alt="" draggable="false" />
                <div class="hades-speaker-meta">
                  <strong class="hades-speaker-name">${e}</strong>
                  <span class="hades-speaker-sub">${d} · ${l}</span>
                </div>
              </div>
              <div class="hades-dialogue-body">
                ${m?`<blockquote class="hades-dialogue-text">${E(m)}</blockquote>`:""}
                ${T}
                <div class="hades-dialogue-actions">
                  <button type="button" class="exp-folio-launch-btn hades-cta-btn" id="chestDoneBtn">${s("common.claim")}</button>
                </div>
              </div>
            </section>
          </div>
        </div>
      `,C(t),D(t)}t.querySelector("#chestDoneBtn")?.addEventListener("click",$)};k||a.tier==="junk"||!a.animalId?p():f()}export{L as renderChestModal};
