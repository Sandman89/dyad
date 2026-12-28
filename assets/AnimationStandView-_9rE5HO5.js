/* empty css            */import{GameView as D}from"./GameView-COa0lhJ0.js";import"./storyArt-BHrikXnk.js";import{renderDeckModal as I}from"./DeckModal-ByGgvY-A.js";import{g as H}from"./expeditionSprites-DvXjI7i-.js";import{g as R,a as _,s as i,b as O,c as N,d as V,e as W,f as j,S as F,h as x,p as U,i as P,j as k,t as w,A as C,k as G,F as Y,l as X}from"./index-CE5YK03H.js";import{generateSolvableBoard as z}from"./generator-Di2m-1E4.js";import{r as Q,b as J}from"./CcgCard-DPz76OvU.js";import{renderChestModal as K}from"./ChestModal-BIFfvaHv.js";import{renderStoryClueModal as $}from"./StoryClueModal-B04aIcWR.js";import{renderWorldMapView as b,destroyWorldMapView as Z}from"./WorldMapView-C1ghTSex.js";import"./solver-Cafkagi1.js";function g(l){const t=G();if(t.pendingRevealBiomes=[],t.pendingRevealFarIslets=[],t.activeWorldExpedition=null,t.pendingChestOutcome=null,l==="fresh")return t.completedLevels={},t.completedStoryExpeditions=[],t.maxUnlockedLevel=1,t.chartedLevel=1,t.discoveredAnimals=[],t.goldenAnimals=[],t;if(l==="cleared1")return t.completedLevels={1:{moves:11,combos:2,stars:3,score:220}},t.completedStoryExpeditions=[],t.maxUnlockedLevel=2,t.chartedLevel=1,t.discoveredAnimals=["lion"],t.goldenAnimals=[],t;if(l==="reveal_jungle")return t.completedLevels={1:{moves:11,combos:2,stars:3,score:220},2:{moves:13,combos:2,stars:3,score:240},3:{moves:14,combos:2,stars:3,score:260},4:{moves:15,combos:2,stars:3,score:280},5:{moves:16,combos:2,stars:3,score:300}},t.completedStoryExpeditions=["to_jungle"],t.pendingRevealBiomes=["jungle"],t.maxUnlockedLevel=6,t.chartedLevel=5,t.discoveredAnimals=["lion","elephant","giraffe","zebra","hippo","toucan"],t.goldenAnimals=["lion"],t;t.completedLevels={};for(let n=1;n<=25;n++)t.completedLevels[n]={moves:14,combos:2,stars:3,score:300};return t.completedStoryExpeditions=k.map(n=>n.id),t.maxUnlockedLevel=26,t.chartedLevel=25,t.farWatersCompleted=3,t.revealedFarIslets=Y.map(n=>n.index),t.discoveredAnimals=C.map(n=>n.id),t.goldenAnimals=["lion","toucan","tiger","polar_bear","mammoth"],t}function pe(l,t){let n="route_anim",L=!1,S=220,u=1,m="to_jungle",v=0,y="lion",E=!1,f=null;l.innerHTML=`
    <div class="stand-shell" style="${R()}${H()}">
      <div class="stand-viewport" id="standViewport"></div>
      <div class="stand-modal-host" id="standModalHost"></div>
      <aside class="stand-drawer" id="standDrawer">
        <div class="stand-drawer-head">
          <span class="stand-drawer-title">Стенд анимаций</span>
          <div class="stand-head-actions">
            <button type="button" class="stand-mini-btn" id="standReplayBtn" title="Повторить сцену">↻</button>
            <button type="button" class="stand-mini-btn" id="standLangBtn">${_().toUpperCase()}</button>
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
              <button type="button" class="stand-scene-btn" data-scene="island_win">Победа (Hades)</button>
              <button type="button" class="stand-scene-btn" data-scene="chest_closed">Короб → открытие</button>
              <button type="button" class="stand-scene-btn" data-scene="chest_perfect">Короб 15/15 ★</button>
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
  `;const p=l.querySelector("#standViewport"),h=l.querySelector("#standModalHost"),B=l.querySelector("#standDrawer"),r=l.querySelector("#standSceneControls"),M=l.querySelector("#standLangBtn"),T=l.querySelector("#standToggleBtn"),A=()=>{Z(),f&&(f.destroy(),f=null),p.innerHTML="",h.innerHTML=""},q=()=>{if(n==="route_anim"){r.innerHTML=`
        <label class="stand-row">
          <span>Шаг штриха: <strong id="standDashVal">${S} мс</strong></span>
          <input type="range" id="standDashRange" min="70" max="380" step="15" value="${S}" />
        </label>
        <label class="stand-row">
          <span>Отрезок</span>
          <select id="standSegmentSelect">
            <option value="1" ${u===1?"selected":""}>1 → 2 (Саванна)</option>
            <option value="2" ${u===2?"selected":""}>2 → 3 (Саванна)</option>
            <option value="3" ${u===3?"selected":""}>3 → 4 (Саванна)</option>
            <option value="4" ${u===4?"selected":""}>4 → 5 (Саванна)</option>
          </select>
        </label>
        <div class="stand-note">На стенде карта остаётся на месте после посадки флажка. Жми «↻» для повтора.</div>
      `,r.querySelector("#standDashRange")?.addEventListener("input",o=>{S=Number(o.currentTarget.value);const e=r.querySelector("#standDashVal");e&&(e.textContent=`${S} мс`)}),r.querySelector("#standDashRange")?.addEventListener("change",()=>{s()}),r.querySelector("#standSegmentSelect")?.addEventListener("change",o=>{u=Number(o.currentTarget.value),s()});return}if(n==="post_win_map"){r.innerHTML=`
        <div class="stand-note">Остров 1 пройден (3 ★), но игрок нажал «Карта»: флажок остался на 1-м острове, линии к 2-му нет. Кликни по «Каменной арке» (2), чтобы увидеть прорисовку маршрута!</div>
      `;return}if(n==="story_clue"){const o=[...k.map(e=>`<option value="${e.id}" ${m===e.id?"selected":""}>${x(e.id)}</option>`),`<option value="far_waters" ${m==="far_waters"?"selected":""}>${w("map.farWatersName")}</option>`,`<option value="edge_event" ${m==="edge_event"?"selected":""}>${w("map.farEdgeTitle")}</option>`].join("");r.innerHTML=`
        <label class="stand-row">
          <span>Экспедиция</span>
          <select id="standExpSelect">${o}</select>
        </label>
        <label class="stand-row">
          <span>Высадка</span>
          <select id="standStageSelect">
            <option value="0" ${v===0?"selected":""}>1 / 3</option>
            <option value="1" ${v===1?"selected":""}>2 / 3</option>
            <option value="2" ${v===2?"selected":""}>3 / 3</option>
          </select>
        </label>
      `,r.querySelector("#standExpSelect")?.addEventListener("change",e=>{m=e.currentTarget.value,s()}),r.querySelector("#standStageSelect")?.addEventListener("change",e=>{v=Number(e.currentTarget.value),s()});return}if(n==="card_3d"){const o=C.map(e=>`<option value="${e.id}" ${y===e.id?"selected":""}>${e.name}</option>`).join("");r.innerHTML=`
        <label class="stand-row">
          <span>Зверь</span>
          <select id="standAnimalSelect">${o}</select>
        </label>
        <label class="stand-row">
          <span>Золотая карта</span>
          <input type="checkbox" id="standGoldCheck" ${E?"checked":""} />
        </label>
        <div class="stand-note">Поводи мышью по карточке для 3D-наклона.</div>
      `,r.querySelector("#standAnimalSelect")?.addEventListener("change",e=>{y=e.currentTarget.value,s()}),r.querySelector("#standGoldCheck")?.addEventListener("change",e=>{E=e.currentTarget.checked,s()});return}r.innerHTML=`
      <div class="stand-note">Жми «↻» в шапке стенда, чтобы повторить анимацию с нуля, или «▾», чтобы свернуть панель.</div>
    `},s=()=>{A(),l.querySelectorAll(".stand-scene-btn").forEach(e=>{e.classList.toggle("is-active",e.dataset.scene===n)}),q();const o=e=>({onBackToMenu:()=>t(),onStartIsland:()=>{},onSailToIsland:(a,c)=>{b(p,e,i.isMuted(),o(e),{fromLevel:a,toLevel:c,dashIntervalMs:S,stayOnMap:!0})},onStartStoryExpedition:()=>{},onStartFarWaters:()=>{},onOpenDeck:()=>{n="bestiary",s()},onToggleMute:()=>{i.setMuted(!i.isMuted()),s()},onRevealAnimated:()=>{}});if(n==="route_anim"){const e=g("cleared1");for(let a=1;a<=u;a++)e.completedLevels[a]={moves:12,combos:2,stars:3,score:240};e.maxUnlockedLevel=u+1,e.chartedLevel=u,b(p,e,i.isMuted(),o(e),{fromLevel:u,toLevel:u+1,dashIntervalMs:S,stayOnMap:!0});return}if(n==="post_win_map"){const e=g("cleared1");b(p,e,i.isMuted(),o(e),null);return}if(n==="biome_reveal"){const e=g("reveal_jungle");b(p,e,i.isMuted(),o(e),null);return}if(n==="full_map"){const e=g("all");b(p,e,i.isMuted(),o(e),null);return}if(n==="island_win"){const e=V(1),a={...e,allowedAnimals:W(e.biome)},c=j(a,z(a).grid);c.status="won",c.score=195,c.moves=11,c.combosDone=2,f=new D(p,c,i.isMuted(),{onBackToMap:()=>{n="post_win_map",s()},onOpenDeck:()=>{n="bestiary",s()},onRestart:()=>s(),onNewQuickIsland:()=>s(),onNextLevel:()=>{n="route_anim",u=1,s()},onToggleMute:()=>i.setMuted(!i.isMuted()),onRequestRewarded:d=>d(),onStateChanged:()=>{}},{goldenAnimals:new Set}),f.setWinOutcomeMeta({hasPendingChest:!1,hasPendingStory:!1,rescuedAnimal:"lion"});return}if(n==="chest_closed"||n==="chest_perfect"){const e=g("all");b(p,e,i.isMuted(),o(e),null);const a=n==="chest_perfect";K(h,{biome:a?"desert":"jungle",totalStars:a?15:8,tier:"gold",kind:a?"gold_upgrade":"new_animal",animalId:a?"lion":"toucan",becameGold:!0,isPerfectBiomeReward:a},()=>s(),a);return}if(n==="story_clue"){const e=g("all");b(p,e,i.isMuted(),o(e),null);const a=_()==="en";if(m==="far_waters"||m==="edge_event"){const c=m==="edge_event",d=X("desert",v,c);$(h,{expeditionTitle:c?w("map.farEdgeTitle"):w("map.farWatersName"),stepTitle:a?d.title.en:d.title.ru,speech:a?d.speech.en:d.speech.ru,clueArt:d.clueArt,mood:d.mood,stage:v,earnedStars:v*3,isEdgeEvent:c},()=>s(),()=>s())}else{const d=F[m].steps[v];$(h,{expeditionTitle:x(m),stepTitle:a?d.title.en:d.title.ru,speech:a?d.speech.en:d.speech.ru,clueArt:d.clueArt,mood:d.mood,stage:v,earnedStars:v*3},()=>s(),()=>s())}return}if(n==="card_3d"){U(y),P(y),p.innerHTML=`
        <div class="stand-card-stage">
          <div class="hades-card-pedestal">
            ${Q(y,{golden:E,variant:"reveal",tag:"div"})}
          </div>
        </div>
      `,J(p);return}if(n==="bestiary"){const e=g("all");I(h,e,()=>{n="full_map",s()})}};l.querySelectorAll(".stand-scene-btn").forEach(o=>{o.addEventListener("click",()=>{n=o.dataset.scene,s()})}),l.querySelector("#standReplayBtn")?.addEventListener("click",()=>{i.playTap(),s()}),M.addEventListener("click",()=>{O(_()==="ru"?"en":"ru"),N(),M.textContent=_().toUpperCase(),s()}),l.querySelector("#standExitBtn")?.addEventListener("click",()=>{A(),t()}),T.addEventListener("click",()=>{L=!L,B.classList.toggle("is-collapsed",L),T.textContent=L?"▸":"▾"}),s()}export{pe as mountAnimationStand};
