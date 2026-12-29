/* empty css            */import{GameView as I}from"./GameView-BL9N2Pap.js";import"./storyArt-ByxVnzTY.js";import{renderDeckModal as H}from"./DeckModal-DYJkhkms.js";/* empty css               */import{g as R}from"./expeditionSprites-BI1-T3kU.js";import{b as O,d as h,s as i,e as N,h as V,j as W,k as j,l as F,S as U,m as x,n as G,o as P,q as C,t as M,A as k,r as Y,F as X,u as z}from"./index-Bwr7LRHZ.js";import{generateSolvableBoard as Q}from"./generator-BpBKV_zC.js";import{r as J,b as K}from"./CcgCard-CNsnJlqd.js";import{renderChestModal as Z}from"./ChestModal-DZJ6OIKM.js";import{renderStoryClueModal as $}from"./StoryClueModal-BzfFIsKq.js";import{renderWorldMapView as b,destroyWorldMapView as ee}from"./WorldMapView-DEqOd5Fl.js";function g(o){const t=Y();if(t.pendingRevealBiomes=[],t.pendingRevealFarIslets=[],t.activeWorldExpedition=null,t.pendingChestOutcome=null,o==="fresh")return t.completedLevels={},t.completedStoryExpeditions=[],t.maxUnlockedLevel=1,t.chartedLevel=1,t.discoveredAnimals=[],t.goldenAnimals=[],t;if(o==="cleared1")return t.completedLevels={1:{moves:11,combos:2,stars:3,score:220}},t.completedStoryExpeditions=[],t.maxUnlockedLevel=2,t.chartedLevel=1,t.discoveredAnimals=["lion"],t.goldenAnimals=[],t;if(o==="reveal_jungle")return t.completedLevels={1:{moves:11,combos:2,stars:3,score:220},2:{moves:13,combos:2,stars:3,score:240},3:{moves:14,combos:2,stars:3,score:260},4:{moves:15,combos:2,stars:3,score:280},5:{moves:16,combos:2,stars:3,score:300}},t.completedStoryExpeditions=["to_jungle"],t.pendingRevealBiomes=["jungle"],t.maxUnlockedLevel=6,t.chartedLevel=5,t.discoveredAnimals=["lion","elephant","giraffe","zebra","hippo","toucan"],t.goldenAnimals=["lion"],t;t.completedLevels={};for(let s=1;s<=25;s++)t.completedLevels[s]={moves:14,combos:2,stars:3,score:300};return t.completedStoryExpeditions=C.map(s=>s.id),t.maxUnlockedLevel=26,t.chartedLevel=25,t.farWatersCompleted=3,t.revealedFarIslets=X.map(s=>s.index),t.discoveredAnimals=k.map(s=>s.id),t.goldenAnimals=["lion","toucan","tiger","polar_bear","mammoth"],t}function me(o,t){let s="route_anim",L=!1,S=220,c=1,m="to_jungle",p=0,y="lion",w=!1,f=null;o.innerHTML=`
    <div class="stand-shell" style="${O()}${R()}">
      <div class="stand-viewport" id="standViewport"></div>
      <div class="stand-modal-host" id="standModalHost"></div>
      <aside class="stand-drawer" id="standDrawer">
        <div class="stand-drawer-head">
          <span class="stand-drawer-title">Стенд анимаций</span>
          <div class="stand-head-actions">
            <button type="button" class="stand-mini-btn" id="standReplayBtn" title="Повторить сцену">↻</button>
            <button type="button" class="stand-mini-btn" id="standLangBtn">${h().toUpperCase()}</button>
            <button type="button" class="stand-mini-btn" id="standExitBtn">В игру</button>
            <button type="button" class="stand-mini-btn" id="standToggleBtn">▾</button>
          </div>
        </div>
        <div class="stand-drawer-body" id="standBody">
          <div class="stand-group">
            <div class="stand-group-label">Карта мира и маршруты</div>
            <div class="stand-btn-grid">
              <button type="button" class="stand-scene-btn" data-scene="route_anim">Маршрут по штрихам</button>
              <button type="button" class="stand-scene-btn" data-scene="post_win_map">Победа → Карта</button>
              <button type="button" class="stand-scene-btn" data-scene="biome_reveal">Раскрытие биома</button>
              <button type="button" class="stand-scene-btn" data-scene="full_map">Вся карта (25)</button>
            </div>
          </div>

          <div class="stand-group">
            <div class="stand-group-label">Диалоги и награды</div>
            <div class="stand-btn-grid">
              <button type="button" class="stand-scene-btn" data-scene="island_win">Победа 3★ (Hades)</button>
              <button type="button" class="stand-scene-btn" data-scene="island_missed">Победа 1–2★ (Находка)</button>
              <button type="button" class="stand-scene-btn" data-scene="chest_closed">Короб → открытие</button>
              <button type="button" class="stand-scene-btn" data-scene="story_clue">Улика (Ара)</button>
            </div>
          </div>

          <div class="stand-group">
            <div class="stand-group-label">Карточки и книга</div>
            <div class="stand-btn-grid">
              <button type="button" class="stand-scene-btn" data-scene="card_3d">3D-карта крупно</button>
              <button type="button" class="stand-scene-btn" data-scene="bestiary">Бестиарий (119)</button>
            </div>
          </div>

          <div class="stand-controls" id="standSceneControls"></div>
        </div>
      </aside>
    </div>
  `;const u=o.querySelector("#standViewport"),_=o.querySelector("#standModalHost"),q=o.querySelector("#standDrawer"),d=o.querySelector("#standSceneControls"),E=o.querySelector("#standLangBtn"),T=o.querySelector("#standToggleBtn"),A=()=>{ee(),f&&(f.destroy(),f=null),u.innerHTML="",_.innerHTML=""},B=()=>{if(s==="route_anim"){d.innerHTML=`
        <label class="stand-row">
          <span>Шаг штриха: <strong id="standDashVal">${S} мс</strong></span>
          <input type="range" id="standDashRange" min="70" max="380" step="15" value="${S}" />
        </label>
        <label class="stand-row">
          <span>Отрезок</span>
          <select id="standSegmentSelect">
            <option value="1" ${c===1?"selected":""}>1 → 2 (Саванна)</option>
            <option value="2" ${c===2?"selected":""}>2 → 3 (Саванна)</option>
            <option value="3" ${c===3?"selected":""}>3 → 4 (Саванна)</option>
            <option value="4" ${c===4?"selected":""}>4 → 5 (Саванна)</option>
          </select>
        </label>
        <div class="stand-note">На стенде карта остаётся на месте после посадки флажка. Жми «↻» для повтора.</div>
      `,d.querySelector("#standDashRange")?.addEventListener("input",l=>{S=Number(l.currentTarget.value);const e=d.querySelector("#standDashVal");e&&(e.textContent=`${S} мс`)}),d.querySelector("#standDashRange")?.addEventListener("change",()=>{n()}),d.querySelector("#standSegmentSelect")?.addEventListener("change",l=>{c=Number(l.currentTarget.value),n()});return}if(s==="post_win_map"){d.innerHTML=`
        <div class="stand-note">Остров 1 пройден (3 ★), но игрок нажал «Карта»: флажок остался на 1-м острове, линии к 2-му нет. Кликни по «Каменной арке» (2), чтобы увидеть прорисовку маршрута!</div>
      `;return}if(s==="story_clue"){const l=[...C.map(e=>`<option value="${e.id}" ${m===e.id?"selected":""}>${x(e.id)}</option>`),`<option value="far_waters" ${m==="far_waters"?"selected":""}>${M("map.farWatersName")}</option>`,`<option value="edge_event" ${m==="edge_event"?"selected":""}>${M("map.farEdgeTitle")}</option>`].join("");d.innerHTML=`
        <label class="stand-row">
          <span>Экспедиция</span>
          <select id="standExpSelect">${l}</select>
        </label>
        <label class="stand-row">
          <span>Высадка</span>
          <select id="standStageSelect">
            <option value="0" ${p===0?"selected":""}>1 / 3</option>
            <option value="1" ${p===1?"selected":""}>2 / 3</option>
            <option value="2" ${p===2?"selected":""}>3 / 3</option>
          </select>
        </label>
      `,d.querySelector("#standExpSelect")?.addEventListener("change",e=>{m=e.currentTarget.value,n()}),d.querySelector("#standStageSelect")?.addEventListener("change",e=>{p=Number(e.currentTarget.value),n()});return}if(s==="card_3d"){const l=k.map(e=>`<option value="${e.id}" ${y===e.id?"selected":""}>${e.name}</option>`).join("");d.innerHTML=`
        <label class="stand-row">
          <span>Зверь</span>
          <select id="standAnimalSelect">${l}</select>
        </label>
        <label class="stand-row">
          <span>Золотая карта</span>
          <input type="checkbox" id="standGoldCheck" ${w?"checked":""} />
        </label>
        <div class="stand-note">Поводи мышью по карточке для 3D-наклона.</div>
      `,d.querySelector("#standAnimalSelect")?.addEventListener("change",e=>{y=e.currentTarget.value,n()}),d.querySelector("#standGoldCheck")?.addEventListener("change",e=>{w=e.currentTarget.checked,n()});return}d.innerHTML=`
      <div class="stand-note">Жми «↻» в шапке стенда, чтобы повторить анимацию с нуля, или «▾», чтобы свернуть панель.</div>
    `},n=()=>{A(),o.querySelectorAll(".stand-scene-btn").forEach(e=>{e.classList.toggle("is-active",e.dataset.scene===s)}),B();const l=e=>({onBackToMenu:()=>t(),onStartIsland:()=>{},onSailToIsland:(r,v)=>{b(u,e,i.isMuted(),l(e),{fromLevel:r,toLevel:v,dashIntervalMs:S,stayOnMap:!0})},onStartStoryExpedition:()=>{},onStartFarWaters:()=>{},onOpenDeck:()=>{s="bestiary",n()},onToggleMute:()=>{i.setMuted(!i.isMuted()),n()},onRevealAnimated:()=>{}});if(s==="route_anim"){const e=g("cleared1");for(let r=1;r<=c;r++)e.completedLevels[r]={moves:12,combos:2,stars:3,score:240};e.maxUnlockedLevel=c+1,e.chartedLevel=c,b(u,e,i.isMuted(),l(e),{fromLevel:c,toLevel:c+1,dashIntervalMs:S,stayOnMap:!0});return}if(s==="post_win_map"){const e=g("cleared1");b(u,e,i.isMuted(),l(e),null);return}if(s==="biome_reveal"){const e=g("reveal_jungle");b(u,e,i.isMuted(),l(e),null);return}if(s==="full_map"){const e=g("all");b(u,e,i.isMuted(),l(e),null);return}if(s==="island_win"||s==="island_missed"){const e=s==="island_missed",r=W(e?2:1),v={...r,allowedAnimals:j(r.biome)},a=F(v,Q(v).grid);a.status="won",a.score=e?185:195,a.moves=e?13:11,a.combosDone=e?0:2,f=new I(u,a,i.isMuted(),{onBackToMap:()=>{s="post_win_map",n()},onOpenDeck:()=>{s="bestiary",n()},onRestart:()=>n(),onNewQuickIsland:()=>n(),onNextLevel:()=>{s="route_anim",c=e?2:1,n()},onToggleMute:()=>i.setMuted(!i.isMuted()),onRequestRewarded:D=>D(),onStateChanged:()=>{}},{goldenAnimals:new Set}),f.setWinOutcomeMeta({hasPendingChest:!1,hasPendingStory:!1,rescuedAnimal:e?null:"lion",missedCurio:e?"curio_desert_3":null});return}if(s==="chest_closed"){const e=g("all");b(u,e,i.isMuted(),l(e),null),Z(_,{biome:"jungle",totalStars:8,tier:"gold",kind:"new_animal",animalId:"toucan",becameGold:!0},()=>n(),!1);return}if(s==="story_clue"){const e=g("all");b(u,e,i.isMuted(),l(e),null);const r=h()==="en";if(m==="far_waters"||m==="edge_event"){const v=m==="edge_event",a=z("desert",p,v);$(_,{expeditionTitle:v?M("map.farEdgeTitle"):M("map.farWatersName"),stepTitle:r?a.title.en:a.title.ru,speech:r?a.speech.en:a.speech.ru,clueArt:a.clueArt,mood:a.mood,stage:p,earnedStars:p*3,isEdgeEvent:v},()=>n(),()=>n())}else{const a=U[m].steps[p];$(_,{expeditionTitle:x(m),stepTitle:r?a.title.en:a.title.ru,speech:r?a.speech.en:a.speech.ru,clueArt:a.clueArt,mood:a.mood,stage:p,earnedStars:p*3},()=>n(),()=>n())}return}if(s==="card_3d"){G(y),P(y),u.innerHTML=`
        <div class="stand-card-stage">
          <div class="hades-card-pedestal">
            ${J(y,{golden:w,variant:"reveal",tag:"div"})}
          </div>
        </div>
      `,K(u);return}if(s==="bestiary"){const e=g("all");H(_,e,()=>{s="full_map",n()})}};o.querySelectorAll(".stand-scene-btn").forEach(l=>{l.addEventListener("click",()=>{s=l.dataset.scene,n()})}),o.querySelector("#standReplayBtn")?.addEventListener("click",()=>{i.playTap(),n()}),E.addEventListener("click",()=>{N(h()==="ru"?"en":"ru"),V(),E.textContent=h().toUpperCase(),n()}),o.querySelector("#standExitBtn")?.addEventListener("click",()=>{A(),t()}),T.addEventListener("click",()=>{L=!L,q.classList.toggle("is-collapsed",L),T.textContent=L?"▸":"▾"}),n()}export{me as mountAnimationStand};
