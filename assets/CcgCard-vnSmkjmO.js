import{a5 as f,af as w,ag as y,aT as A,aj as _,aU as U,aV as $}from"./index-BHcuC1Cw.js";import{E as L}from"./expeditionSprites-BI1-T3kU.js";const k=""+new URL("card_bg_desert-C_3xLIZf.webp",import.meta.url).href,x=""+new URL("card_bg_jungle-DAbi0ksO.webp",import.meta.url).href,B=""+new URL("card_bg_beach-Dk8zkuJF.webp",import.meta.url).href,C=""+new URL("card_bg_arctic-DVawwCAu.webp",import.meta.url).href,D=""+new URL("card_bg_volcano-2Vkq4eou.webp",import.meta.url).href,R=""+new URL("card_bg_edge-DihntZiY.webp",import.meta.url).href,E=""+new URL("card_frame_wood-DoNjWsSI.webp",import.meta.url).href,M=""+new URL("card_frame_gold-CteQ2uaS.webp",import.meta.url).href,P={desert:k,jungle:x,beach:B,arctic:C,volcano:D,edge:R},m={wood:E,gold:M};function S(t){return $(t)}function j(t,a){const e=f[t],c=w(t),n=P[e.biome],i=L[e.biome],r=!!a.golden,o=r?m.gold:m.wood,l=!!e.legendary,s=a.tag??(a.variant==="compact"||a.variant==="book"?"button":"div"),d=s==="button"?' type="button"':"",h=a.dataAttr?` ${a.dataAttr}`:"",u=c.length>=13||c.includes(" "),g=U(t),v=["ccg-ticket",`is-${a.variant}`,`is-biome-${e.biome}`,r?"is-golden":"",l?"is-legendary":"",u?"is-long-name":"",g?"has-scene-art":""].filter(Boolean).join(" "),p=a.variant==="compact"?y(t):S(t),b=g?`
        ${A(t,n,"ccg-scene-art")}
        <div class="ccg-art-vignette" aria-hidden="true"></div>
      `:`
        <img class="ccg-art-bg" src="${n}" alt="" draggable="false" />
        <div class="ccg-art-vignette" aria-hidden="true"></div>
        <div class="ccg-ground-shadow" aria-hidden="true"></div>
        <div class="ccg-art-animal">${_(t,"ccg-full-art")}</div>
      `;return`
    <${s}${d} class="${v}"${h}>
      <div class="ccg-ticket-art">
        ${b}
      </div>
      <img class="ccg-ticket-frame" src="${o}" alt="" draggable="false" />
      <div class="ccg-ticket-head">
        <img class="ccg-ticket-emblem" src="${i}" alt="" draggable="false" />
        <span class="ccg-ticket-title">${c}</span>
      </div>
      <div class="ccg-ticket-text">
        <p class="ccg-ticket-desc">${p}</p>
      </div>
      ${r?'<span class="ccg-ticket-foil" aria-hidden="true"></span>':""}
    </${s}>
  `}function H(t){if(typeof window>"u"||!window.matchMedia?.("(hover: hover) and (pointer: fine)").matches)return;t.querySelectorAll(".hades-card-pedestal .ccg-ticket.is-reveal").forEach(e=>{const c=i=>{const r=e.getBoundingClientRect();if(r.width<=0||r.height<=0)return;const o=(i.clientX-r.left)/r.width*2-1,l=(i.clientY-r.top)/r.height*2-1,s=Math.max(-9,Math.min(9,o*8.5)),d=Math.max(-8,Math.min(8,-l*7.5));e.classList.add("is-tilting"),e.style.setProperty("--tilt-rx",`${d.toFixed(2)}deg`),e.style.setProperty("--tilt-ry",`${s.toFixed(2)}deg`),e.style.setProperty("--sheen-x",`${Math.round((o*.5+.5)*100)}%`)},n=()=>{e.classList.remove("is-tilting"),e.style.removeProperty("--tilt-rx"),e.style.removeProperty("--tilt-ry"),e.style.removeProperty("--sheen-x")};e.addEventListener("pointermove",c),e.addEventListener("pointerleave",n),e.addEventListener("pointercancel",n)})}export{H as b,j as r};
