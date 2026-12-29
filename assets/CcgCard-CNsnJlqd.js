import{aR as a,a3 as R,ac as D,ad as $,aS as P,ag as O,aT as C,aU as U,aV as y,aW as T}from"./index-Bwr7LRHZ.js";import{E as h}from"./expeditionSprites-BI1-T3kU.js";const k=Object.assign({"../assets/art/curios/curio_arctic_1.webp":()=>a(()=>import("./curio_arctic_1-CsUdT_1-.js"),[],import.meta.url).then(t=>t.default),"../assets/art/curios/curio_arctic_2.webp":()=>a(()=>import("./curio_arctic_2-LWKjjdMy.js"),[],import.meta.url).then(t=>t.default),"../assets/art/curios/curio_arctic_3.webp":()=>a(()=>import("./curio_arctic_3-DRRKVvRr.js"),[],import.meta.url).then(t=>t.default),"../assets/art/curios/curio_beach_1.webp":()=>a(()=>import("./curio_beach_1-D21aM67K.js"),[],import.meta.url).then(t=>t.default),"../assets/art/curios/curio_beach_2.webp":()=>a(()=>import("./curio_beach_2-D8raSWZs.js"),[],import.meta.url).then(t=>t.default),"../assets/art/curios/curio_beach_3.webp":()=>a(()=>import("./curio_beach_3-BrOnNRsM.js"),[],import.meta.url).then(t=>t.default),"../assets/art/curios/curio_desert_1.webp":()=>a(()=>import("./curio_desert_1-BUoaqL4U.js"),[],import.meta.url).then(t=>t.default),"../assets/art/curios/curio_desert_2.webp":()=>a(()=>import("./curio_desert_2-ZghiYZWw.js"),[],import.meta.url).then(t=>t.default),"../assets/art/curios/curio_desert_3.webp":()=>a(()=>import("./curio_desert_3-OvvrX-Xa.js"),[],import.meta.url).then(t=>t.default),"../assets/art/curios/curio_edge_1.webp":()=>a(()=>import("./curio_edge_1-Ct9K_e66.js"),[],import.meta.url).then(t=>t.default),"../assets/art/curios/curio_edge_2.webp":()=>a(()=>import("./curio_edge_2-B0snbzA5.js"),[],import.meta.url).then(t=>t.default),"../assets/art/curios/curio_edge_3.webp":()=>a(()=>import("./curio_edge_3-5YFqQJtA.js"),[],import.meta.url).then(t=>t.default),"../assets/art/curios/curio_jungle_1.webp":()=>a(()=>import("./curio_jungle_1-fGfu9m0t.js"),[],import.meta.url).then(t=>t.default),"../assets/art/curios/curio_jungle_2.webp":()=>a(()=>import("./curio_jungle_2-CbmU2ARX.js"),[],import.meta.url).then(t=>t.default),"../assets/art/curios/curio_jungle_3.webp":()=>a(()=>import("./curio_jungle_3-B-0fd3g5.js"),[],import.meta.url).then(t=>t.default),"../assets/art/curios/curio_volcano_1.webp":()=>a(()=>import("./curio_volcano_1-DgGgZrRq.js"),[],import.meta.url).then(t=>t.default),"../assets/art/curios/curio_volcano_2.webp":()=>a(()=>import("./curio_volcano_2-CWqBqg07.js"),[],import.meta.url).then(t=>t.default),"../assets/art/curios/curio_volcano_3.webp":()=>a(()=>import("./curio_volcano_3-BZqzk8h-.js"),[],import.meta.url).then(t=>t.default)}),v={};for(const[t,r]of Object.entries(k)){const e=t.match(/\/([^/]+)\.webp$/);e&&(v[e[1]]=r)}const m=new Map,_=new Map;function V(t){const r=m.get(t);if(r)return Promise.resolve(r);const e=_.get(t);if(e)return e;const s=v[t];if(!s)return Promise.resolve(null);const i=s().then(o=>(m.set(t,o),o)).catch(()=>(_.delete(t),null));return _.set(t,i),i}function x(t,r="win-curio-img"){const e=m.get(t);return e?`<img class="${r}" src="${e}" alt="" draggable="false" />`:`<img class="${r} is-loading" data-curio-art="${t}" alt="" draggable="false" />`}function G(t){t.querySelectorAll("img[data-curio-art]").forEach(e=>{const s=e.dataset.curioArt;s&&V(s).then(i=>{!i||!e.isConnected||(e.src=i,e.classList.remove("is-loading"),e.removeAttribute("data-curio-art"))})})}const B=""+new URL("card_bg_desert-C_3xLIZf.webp",import.meta.url).href,I=""+new URL("card_bg_jungle-DAbi0ksO.webp",import.meta.url).href,M=""+new URL("card_bg_beach-Dk8zkuJF.webp",import.meta.url).href,S=""+new URL("card_bg_arctic-DVawwCAu.webp",import.meta.url).href,j=""+new URL("card_bg_volcano-2Vkq4eou.webp",import.meta.url).href,N=""+new URL("card_bg_edge-DihntZiY.webp",import.meta.url).href,F=""+new URL("card_frame_wood-DoNjWsSI.webp",import.meta.url).href,H=""+new URL("card_frame_gold-CteQ2uaS.webp",import.meta.url).href,f={desert:B,jungle:I,beach:M,arctic:S,volcano:j,edge:N},g={wood:F,gold:H};function W(t){return T(t)}function J(t,r){const e=R[t],s=D(t),i=f[e.biome],o=h[e.biome],c=!!r.golden,n=c?g.gold:g.wood,d=!!e.legendary,l=r.tag??(r.variant==="compact"||r.variant==="book"?"button":"div"),u=l==="button"?' type="button"':"",b=r.dataAttr?` ${r.dataAttr}`:"",w=s.length>=13||s.includes(" "),p=y(t),E=["ccg-ticket",`is-${r.variant}`,`is-biome-${e.biome}`,c?"is-golden":"",d?"is-legendary":"",w?"is-long-name":"",p?"has-scene-art":""].filter(Boolean).join(" "),A=r.variant==="compact"?$(t):W(t),L=p?`
        ${P(t,i,"ccg-scene-art")}
        <div class="ccg-art-vignette" aria-hidden="true"></div>
      `:`
        <img class="ccg-art-bg" src="${i}" alt="" draggable="false" />
        <div class="ccg-art-vignette" aria-hidden="true"></div>
        <div class="ccg-ground-shadow" aria-hidden="true"></div>
        <div class="ccg-art-animal">${O(t,"ccg-full-art")}</div>
      `;return`
    <${l}${u} class="${E}"${b}>
      <div class="ccg-ticket-art">
        ${L}
      </div>
      <img class="ccg-ticket-frame" src="${n}" alt="" draggable="false" />
      <div class="ccg-ticket-head">
        <img class="ccg-ticket-emblem" src="${o}" alt="" draggable="false" />
        <span class="ccg-ticket-title">${s}</span>
      </div>
      <div class="ccg-ticket-text">
        <p class="ccg-ticket-desc">${A}</p>
      </div>
      ${c?'<span class="ccg-ticket-foil" aria-hidden="true"></span>':""}
    </${l}>
  `}function X(t,r){const e=C(t),s=U(t),i=f[r],o=h[r],c=e.length>=13||e.includes(" ");return`
    <div class="${["ccg-ticket","is-reveal","is-curio",`is-biome-${r}`,c?"is-long-name":""].filter(Boolean).join(" ")}">
      <div class="ccg-ticket-art">
        <img class="ccg-art-bg" src="${i}" alt="" draggable="false" />
        <div class="ccg-art-vignette" aria-hidden="true"></div>
        <div class="ccg-ground-shadow" aria-hidden="true"></div>
        <div class="ccg-art-animal is-curio-window">${x(t,"ccg-full-art ccg-curio-art")}</div>
      </div>
      <img class="ccg-ticket-frame" src="${g.wood}" alt="" draggable="false" />
      <div class="ccg-ticket-head">
        <img class="ccg-ticket-emblem" src="${o}" alt="" draggable="false" />
        <span class="ccg-ticket-title">${e}</span>
      </div>
      <div class="ccg-ticket-text">
        <p class="ccg-ticket-desc">${s}</p>
      </div>
    </div>
  `}function Z(t){if(typeof window>"u"||!window.matchMedia?.("(hover: hover) and (pointer: fine)").matches)return;t.querySelectorAll(".hades-card-pedestal .ccg-ticket.is-reveal").forEach(e=>{const s=o=>{const c=e.getBoundingClientRect();if(c.width<=0||c.height<=0)return;const n=(o.clientX-c.left)/c.width*2-1,d=(o.clientY-c.top)/c.height*2-1,l=Math.max(-9,Math.min(9,n*8.5)),u=Math.max(-8,Math.min(8,-d*7.5));e.classList.add("is-tilting"),e.style.setProperty("--tilt-rx",`${u.toFixed(2)}deg`),e.style.setProperty("--tilt-ry",`${l.toFixed(2)}deg`),e.style.setProperty("--sheen-x",`${Math.round((n*.5+.5)*100)}%`)},i=()=>{e.classList.remove("is-tilting"),e.style.removeProperty("--tilt-rx"),e.style.removeProperty("--tilt-ry"),e.style.removeProperty("--sheen-x")};e.addEventListener("pointermove",s),e.addEventListener("pointerleave",i),e.addEventListener("pointercancel",i)})}export{X as a,Z as b,G as h,J as r};
