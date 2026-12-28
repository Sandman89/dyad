import{E as u,g as r}from"./expeditionSprites-DVkrYaWk.js";import{K as I,i as f,p as S,t as s,z as m,g as c,Q as n,a8 as x,a9 as A,aa as E,ab as w,ac as C,ad as H,s as B,aP as v}from"./index-BKcnfAxZ.js";import{r as D,b as M}from"./CcgCard-VVo_xSTp.js";function O(t,a,$,k=!1){const l=I(a.biome),o=u[a.biome],h=a.tier==="gold";a.animalId&&(f(a.animalId),S(a.animalId));const d=`${a.totalStars}/9`,y=()=>{const e=h?s("chest.goldTitle"):s("chest.normalTitle");t.innerHTML=`
      <div class="modal-backdrop" id="chestBackdrop" style="${c()}${r()}">
        <article class="chest-modal-card" role="dialog" aria-modal="true" aria-label="${e}">
          <h2 class="chest-modal-title">${e}</h2>
          <div class="chest-modal-sub">${l} · ${n(!0,"exp-inline-star")} ${d}</div>
          <div class="chest-reveal-stage">
            <button type="button" class="chest-tap-wrap" id="chestOpenTap" aria-label="${s("chest.openAria")}">
              <img class="chest-sprite-big ${h?"is-gold":""}" src="${m.chestClosed}" alt="" draggable="false" />
            </button>
          </div>
          <div class="chest-desc-box">${s("chest.tapHint")}</div>
        </article>
      </div>
    `,t.querySelector("#chestOpenTap")?.addEventListener("click",()=>{B.playWin(),p()})},p=()=>{if(a.tier==="junk"||!a.animalId){const e=a.isStoryRetry?s("chest.storyRetryTitle"):s("chest.lowStarsTitle"),i=a.isStoryRetry?s("chest.storyRetryDesc",{stars:a.totalStars,min:v}):s("chest.lowStarsDesc",{stars:a.totalStars,min:v});t.innerHTML=`
        <div class="modal-backdrop" id="chestBackdrop" style="${c()}${r()}">
          <article class="chest-modal-card" role="dialog" aria-modal="true" aria-label="${e}">
            <h2 class="chest-modal-title">${e}</h2>
            <div class="chest-modal-sub">${l} · ${n(!0,"exp-inline-star")} ${d}</div>
            <div class="chest-reveal-stage">
              <img class="chest-stage-img" src="${m.chestOpen}" alt="" draggable="false" />
            </div>
            <div class="chest-desc-box">${i}</div>
            <button type="button" class="exp-folio-launch-btn" id="chestDoneBtn">${s("chest.btnRetry")}</button>
          </article>
        </div>
      `}else{const e=x(a.animalId),i=A(a.animalId),b=E(a.animalId),g=a.kind==="new_animal"?a.becameGold?s("chest.newGold"):s("chest.newPassenger"):a.kind==="gold_upgrade"?s("chest.goldUpgrade"):a.kind==="master"?s("chest.biomeMaster"):s("chest.familiar"),T=a.kind==="duplicate"?`<div class="hades-sub-note">${s("chest.duplicateNote",{animal:e})}</div>`:"";t.innerHTML=`
        <div class="modal-backdrop hades-backdrop" id="chestBackdrop" style="${c()}${r()}">
          <div class="hades-scene ${a.becameGold?"is-gold-scene":""}" role="dialog" aria-modal="true" aria-label="${g}">
            <div class="hades-stage">
              <div class="hades-reward-zone">
                <div class="hades-kicker-ribbon">
                  <img class="hades-kicker-emblem" src="${o}" alt="" draggable="false" />
                  <span>${g}</span>
                  <span class="hades-kicker-stars">${n(!0,"exp-inline-star")} ${d}</span>
                </div>
                <div class="hades-card-pedestal">
                  ${D(a.animalId,{golden:a.becameGold,variant:"reveal",tag:"div"})}
                </div>
              </div>

              <div class="hades-portrait-zone" aria-hidden="true">
                <div class="hades-bust-wrap">
                  ${w(a.animalId,"hades-bust-img")}
                </div>
              </div>
            </div>

            <section class="hades-dialogue-box">
              <div class="hades-speaker-plate">
                <img class="hades-speaker-emblem" src="${o}" alt="" draggable="false" />
                <div class="hades-speaker-meta">
                  <strong class="hades-speaker-name">${e}</strong>
                  <span class="hades-speaker-sub">${i} · ${l}</span>
                </div>
              </div>
              <div class="hades-dialogue-body">
                ${b?`<blockquote class="hades-dialogue-text">${C(b)}</blockquote>`:""}
                ${T}
                <div class="hades-dialogue-actions">
                  <button type="button" class="exp-folio-launch-btn hades-cta-btn" id="chestDoneBtn">${s("common.claim")}</button>
                </div>
              </div>
            </section>
          </div>
        </div>
      `,H(t),M(t)}t.querySelector("#chestDoneBtn")?.addEventListener("click",$)};k||a.tier==="junk"||!a.animalId?p():y()}export{O as renderChestModal};
