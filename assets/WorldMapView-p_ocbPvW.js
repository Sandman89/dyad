var Ue=Object.defineProperty;var Ne=(t,e,n)=>e in t?Ue(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var x=(t,e,n)=>Ne(t,typeof e!="symbol"?e+"":e,n);/* empty css            */import{W as $}from"./storyArt-Cyqhhswm.js";/* empty css               */import{g as qe}from"./expeditionSprites-BI1-T3kU.js";import{v as _e,w as de,x as De,W as F,y as O,z as Re,B as Se,t as A,m as He,F as I,C as Oe,D as Xe,H as Ge,E as Me,G as C,A as je,b as Ve,s as M,I as Ye,J as ce,M as We,q as ze,K as Ke,L as Je,N as Qe,O as Ze}from"./index-DkY0R9ZE.js";const U=48,et=`
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    vUv.y = 1.0 - vUv.y;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`,tt=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uColor;
  uniform sampler2D uParch;
  uniform vec3 uBlobs[${U}];
  uniform int uBlobCount;
  uniform float uAspect;
  uniform float uTime;
  uniform float uActiveEnergy;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p = p * 2.07 + vec2(13.7, 9.2);
      amp *= 0.5;
    }
    return v;
  }

  float smin(float a, float b, float k) {
    float h = max(k - abs(a - b), 0.0) / k;
    return min(a, b) - h * h * k * 0.25;
  }

  void main() {
    vec3 col = texture2D(uColor, vUv).rgb;
    vec3 par = texture2D(uParch, vUv).rgb;

    float d = 9.0;
    for (int i = 0; i < ${U}; i++) {
      if (i >= uBlobCount) break;
      vec3 b = uBlobs[i];
      if (b.z <= 0.0005) continue;
      vec2 delta = vec2((vUv.x - b.x) * uAspect, vUv.y - b.y);
      float di = length(delta) - b.z;
      d = smin(d, di, 0.13);
    }

    vec2 np = vec2(vUv.x * uAspect, vUv.y);
    float n = (fbm(np * 6.5) - 0.5) * 0.095 + (fbm(np * 19.0) - 0.5) * 0.032;
    float dist = -d + n;

    float t = smoothstep(-0.022, 0.022, dist);

    if (t >= 0.999) {
      gl_FragColor = vec4(col, 1.0);
      return;
    }
    if (t <= 0.001) {
      gl_FragColor = vec4(par, 1.0);
      return;
    }

    float satKeep = smoothstep(0.18, 0.96, t);
    float lum = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 sepiaWash = clamp(vec3(lum * 1.05 + 0.165, lum * 0.98 + 0.118, lum * 0.82 + 0.047), 0.0, 1.0);
    vec3 warmed = mix(sepiaWash, col, satKeep);

    float bt = smoothstep(0.06, 0.90, t);
    vec3 outCol = mix(par, warmed, bt);

    float rim = exp(-pow((t - 0.32) / 0.14, 2.0));
    vec3 pigment = vec3(0.635, 0.525, 0.376);
    outCol = mix(outCol, pigment, rim * 0.24);

    float shimmer = exp(-pow((t - 0.52) / 0.12, 2.0)) * uActiveEnergy * (0.75 + 0.25 * sin(uTime * 6.0 + np.x * 18.0));
    outCol = mix(outCol, vec3(0.98, 0.86, 0.54), clamp(shimmer * 0.32, 0.0, 0.35));

    gl_FragColor = vec4(outCol, 1.0);
  }
`;function st(t){return 1-Math.pow(1-t,3)}function Ae(t){return new Promise((e,n)=>{const s=new Image;s.decoding="async",s.onload=()=>{typeof s.decode=="function"?s.decode().then(()=>e(s),()=>e(s)):e(s)},s.onerror=n,s.src=t})}let _=null,K=null;function nt(){return _!==null}function Be(t=8e3){if(_)return Promise.resolve();K||(K=Promise.all([Ae($.colorMap),Ae($.pencilMap)]).then(n=>(_=n,n)).catch(n=>{throw K=null,n}));const e=K;return new Promise(n=>{let s=!1;const a=()=>{s||(s=!0,window.clearTimeout(r),n())},r=window.setTimeout(a,t);e.then(a,a)})}function Fe(t,e,n){const s=t.createShader(e);return s?(t.shaderSource(s,n),t.compileShader(s),t.getShaderParameter(s,t.COMPILE_STATUS)?s:(t.deleteShader(s),null)):null}function Ie(t,e,n){const s=t.createTexture();return s?(t.activeTexture(t.TEXTURE0+n),t.bindTexture(t.TEXTURE_2D,s),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),s):null}class it{constructor(e,n,s){x(this,"canvas");x(this,"gl",null);x(this,"ctx2d",null);x(this,"colorImg",null);x(this,"parchImg",null);x(this,"uBlobsLoc",null);x(this,"uCountLoc",null);x(this,"uTimeLoc",null);x(this,"uEnergyLoc",null);x(this,"flat",new Float32Array(U*3));x(this,"blobs",[]);x(this,"rafId",0);x(this,"destroyed",!1);x(this,"ready",!1);x(this,"dirty",!0);x(this,"onReady");this.canvas=e,this.blobs=n.slice(0,U),this.onReady=s,_?this.finishInit(_[0],_[1]):this.init()}finishInit(e,n){if(this.destroyed)return;this.colorImg=e,this.parchImg=n,this.canvas.width=e.naturalWidth,this.canvas.height=e.naturalHeight;const s=this.canvas.getContext("webgl",{antialias:!0,preserveDrawingBuffer:!1});s&&this.setupWebGl(s,e,n)?this.gl=s:this.ctx2d=this.canvas.getContext("2d");const a=performance.now();for(const r of this.blobs)r.curR<r.targetR&&typeof r.delayMs=="number"&&(r.startTime=a+r.delayMs);this.ready=!0,this.dirty=!0,this.scheduleFrame(),this.onReady?.()}async init(){try{if(await Be(),this.destroyed||!_)return;this.finishInit(_[0],_[1])}catch{this.ready=!1}}setupWebGl(e,n,s){const a=Fe(e,e.VERTEX_SHADER,et),r=Fe(e,e.FRAGMENT_SHADER,tt);if(!a||!r)return!1;const i=e.createProgram();if(!i||(e.attachShader(i,a),e.attachShader(i,r),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)))return!1;e.useProgram(i);const c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const u=e.getAttribLocation(i,"aPos");return e.enableVertexAttribArray(u),e.vertexAttribPointer(u,2,e.FLOAT,!1,0,0),Ie(e,n,0),Ie(e,s,1),e.uniform1i(e.getUniformLocation(i,"uColor"),0),e.uniform1i(e.getUniformLocation(i,"uParch"),1),e.uniform1f(e.getUniformLocation(i,"uAspect"),n.naturalWidth/n.naturalHeight),this.uBlobsLoc=e.getUniformLocation(i,"uBlobs"),this.uCountLoc=e.getUniformLocation(i,"uBlobCount"),this.uTimeLoc=e.getUniformLocation(i,"uTime"),this.uEnergyLoc=e.getUniformLocation(i,"uActiveEnergy"),!0}setBlobs(e){this.blobs=e.slice(0,U),this.dirty=!0,this.ready&&!this.rafId&&this.scheduleFrame()}scheduleFrame(){this.destroyed||this.rafId||(this.rafId=requestAnimationFrame(e=>{this.rafId=0,this.render(e)}))}render(e){if(this.destroyed||!this.ready)return;let n=!1,s=0;const a=Math.min(this.blobs.length,U);for(let r=0;r<a;r++){const i=this.blobs[r];if(i.curR<i.targetR)if(e<i.startTime)n=!0;else{const c=Math.max(0,Math.min(1,(e-i.startTime)/Math.max(1,i.duration)));i.curR=i.targetR*st(c),c<1&&(n=!0,s=Math.max(s,Math.sin(c*Math.PI)))}this.flat[r*3]=i.x,this.flat[r*3+1]=i.y,this.flat[r*3+2]=i.curR}if(this.gl){const r=this.gl;r.viewport(0,0,this.canvas.width,this.canvas.height),r.uniform3fv(this.uBlobsLoc,this.flat),r.uniform1i(this.uCountLoc,a),r.uniform1f(this.uTimeLoc,e*.001),r.uniform1f(this.uEnergyLoc,s),r.drawArrays(r.TRIANGLE_STRIP,0,4)}else this.ctx2d&&this.colorImg&&this.parchImg&&this.renderFallback2d(a);this.dirty=!1,(n||this.dirty)&&this.scheduleFrame()}renderFallback2d(e){const n=this.ctx2d,s=this.canvas.width,a=this.canvas.height;n.clearRect(0,0,s,a),n.drawImage(this.parchImg,0,0,s,a),n.save(),n.beginPath();for(let r=0;r<e;r++){const i=this.blobs[r];if(i.curR<=.001)continue;const c=i.x*s,u=i.y*a,d=i.curR*a;n.moveTo(c+d,u),n.arc(c,u,d,0,Math.PI*2)}n.clip(),n.drawImage(this.colorImg,0,0,s,a),n.restore()}destroy(){this.destroyed=!0,this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.gl&&(this.gl.getExtension("WEBGL_lose_context")?.loseContext(),this.gl=null)}}const Ce=[$.currentFlag,$.farWatersPin,$.expeditionPin,$.lockedStrip,$.lockIcon,C.starLit,C.btnSound,C.btnWideWood];function wt(){return nt()&&Qe(Ce)}async function yt(t=8e3){await Promise.all([Be(t),Ze(Ce,t)])}let J=null,Q=null;function at(){Q&&(Q(),Q=null),J&&(J.destroy(),J=null)}function gt(t,e){t.querySelector("#btnWmMute")?.classList.toggle("is-muted",e)}function ot(t,e,n){const s=performance.now(),a=[];for(const i of We){if(!O(t,i))continue;const c=e.has(i);F.filter(y=>y.biome===i).forEach((y,l)=>{const f=c?260+l*175:0;a.push({x:y.x,y:y.y,targetR:y.revealRadius,curR:c?0:y.revealRadius,startTime:s+f,delayMs:f,duration:1450})}),(Je[i]??[]).forEach(([y,l,f],m)=>{const p=c?420+m*160:0;a.push({x:y,y:l,targetR:f,curR:c?0:f,startTime:s+p,delayMs:p,duration:1450})})}const r=new Set(t.revealedFarIslets??[]);for(const i of I){if(!r.has(i.index))continue;const c=n.has(i.index),u=c?300:0;a.push({x:i.x,y:i.y,targetR:i.revealRadius,curR:c?0:i.revealRadius,startTime:s+u,delayMs:u,duration:1500})}return a}function rt(t){const e=[];for(let n=1;n<=3;n++){const s=n<=t;e.push(`<img class="wm-star ${s?"is-lit":""}" src="${s?C.starLit:C.starEmpty}" alt="" draggable="false" />`)}return e.join("")}function H(t,e,n,s,a){const r=t*1e3,i=e*562.5,c=n*1e3,u=s*562.5,d=c-r,y=u-i,l=Math.hypot(d,y)||1,f=-y/l,m=d/l,p=a%2===0?1:-1,g=Math.min(34,Math.max(16,l*.28))*p,v=Math.min(28,Math.max(12,l*.22))*-p,R=(r+d*.34+f*g).toFixed(1),k=(i+y*.34+m*g).toFixed(1),N=(r+d*.68+f*v).toFixed(1),Z=(i+y*.68+m*v).toFixed(1);return`M ${r.toFixed(1)} ${i.toFixed(1)} C ${R} ${k}, ${N} ${Z}, ${c.toFixed(1)} ${u.toFixed(1)}`}function lt(t){const e=t.getTotalLength();if(!Number.isFinite(e)||e<12)return[];const n=Math.min(11,e*.12),s=Math.max(8,e-n*2),a=Math.max(4,Math.round(s/16)),r=s/a,i=Math.min(9.5,r*.56),c=[];for(let u=0;u<a;u++){const d=n+u*r+(r-i)*.5,y=d+i,l=t.getPointAtLength(d),f=t.getPointAtLength(d+i*.33),m=t.getPointAtLength(d+i*.67),p=t.getPointAtLength(y);c.push(`M ${l.x.toFixed(1)} ${l.y.toFixed(1)} L ${f.x.toFixed(1)} ${f.y.toFixed(1)} L ${m.x.toFixed(1)} ${m.y.toFixed(1)} L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)}return c}function Pe(t,e,n,s="",a=""){const r=n==="island"?6.2:4.6,i=n==="island"?3:2.1,c=["wm-route-dot",n==="junction"?"is-junction":"",s].filter(Boolean).join(" ");return`<g${a?` id="${a}"`:""} class="${c}" transform="translate(${(t*1e3).toFixed(1)}, ${(e*562.5).toFixed(1)})"><circle class="wm-route-dot-outer" r="${r}" /><circle class="wm-route-dot-inner" r="${i}" /></g>`}function ct(t,e){const n=[],s=new Map,a=de(t),r=t.activeWorldExpedition??null;let i="",c="",u="";const d=(l,f,m,p="island")=>{s.has(l)||s.set(l,{x:f,y:m,kind:p})};for(const l of We){if(!O(t,l))continue;const f=F.filter(m=>m.biome===l);for(const m of f)t.completedLevels[m.level]&&d(`lvl-${m.level}`,m.x,m.y,"island");for(let m=0;m<f.length-1;m++){const p=f[m],g=f[m+1],v=e?.fromLevel===p.level&&e?.toLevel===g.level,R=!!t.completedLevels[p.level]&&a>=g.level;if(v)i=`<path id="wmRouteGuidePath" d="${H(p.x,p.y,g.x,g.y,p.level)}" fill="none" stroke="none" />`,c='<g id="wmRouteDashGroup"></g>',u=Pe(g.x,g.y,"island","is-pending","wmRouteDestDot"),d(`lvl-${p.level}`,p.x,p.y,"island");else if(R){const k=H(p.x,p.y,g.x,g.y,p.level);n.push(`<path d="${k}" class="wm-route-line is-done" />`),d(`lvl-${p.level}`,p.x,p.y,"island"),d(`lvl-${g.level}`,g.x,g.y,"island")}}}ze.forEach((l,f)=>{const m=F.find(v=>v.level===l.requiredLevel);if(!m||!O(t,l.fromBiome))return;const p=r?.kind==="story"&&r.storyId===l.id,g=Ke(t,l.id);if(g||p){const v=H(m.x,m.y,l.x,l.y,100+f*2);n.push(`<path d="${v}" class="wm-route-line is-done is-bridge" />`),d(`lvl-${m.level}`,m.x,m.y,"island"),d(`exp-${l.id}`,l.x,l.y,"junction")}if(g)if(l.toBiome!=="far_waters"){const v=F.find(R=>R.level===l.requiredLevel+1);if(v&&a>=v.level){const R=H(l.x,l.y,v.x,v.y,101+f*2);n.push(`<path d="${R}" class="wm-route-line is-done is-bridge" />`),d(`exp-${l.id}`,l.x,l.y,"junction"),d(`lvl-${v.level}`,v.x,v.y,"island")}}else{const v=I[(t.farWatersSignalIndex??0)%I.length];if(v){const R=H(l.x,l.y,v.x,v.y,101+f*2);n.push(`<path d="${R}" class="wm-route-line is-done is-bridge" />`),d(`exp-${l.id}`,l.x,l.y,"junction")}}}),e&&s.delete(`lvl-${e.toLevel}`);const y=Array.from(s.values()).map(l=>Pe(l.x,l.y,l.kind)).join("");return`<svg class="wm-routes-svg" viewBox="0 0 1000 562.5" preserveAspectRatio="none" aria-hidden="true">${i}${n.join("")}${c}${y}${u}</svg>`}function dt(t,e){if(e){const c=F.find(d=>d.level===e.fromLevel),u=F.find(d=>d.level===e.toLevel);if(c&&u)return{x:(c.x+u.x)*.5,y:(c.y+u.y)*.5};if(u)return{x:u.x,y:u.y}}const n=t.pendingRevealBiomes?.[0];if(n){const c=F.find(u=>u.biome===n);if(c)return{x:c.x,y:c.y}}const s=t.pendingRevealFarIslets?.[0];if(typeof s=="number"&&I[s])return{x:I[s].x,y:I[s].y};const a=_e(t);if(a)return{x:a.x,y:a.y};if(De(t)){const c=I[(t.farWatersSignalIndex??0)%I.length];if(c)return{x:c.x,y:c.y}}const r=de(t),i=ce[r];return i&&O(t,i.biome)?{x:i.x,y:i.y}:{x:F[0].x,y:F[0].y}}function xt(t,e,n,s,a){at();const r=[...e.pendingRevealBiomes??[]],i=[...e.pendingRevealFarIslets??[]],c=new Set(r),u=new Set(i),d=_e(e),y=de(e),l=De(e),f=e.activeWorldExpedition??null,m=Object.values(e.completedLevels).reduce((o,h)=>o+(h.stars??0),0),p=e.discoveredAnimals.length,g=je.length,v=dt(e,a),R=F.map(o=>{if(!O(e,o.biome))return"";const L=e.completedLevels[o.level],E=Re(e,o.level),T=o.level===y,S=a?.fromLevel===o.level,D=a?.toLevel===o.level,P=!!L,ie=L?.stars??0,z=Se(o.level),ae=["wm-island-node",E?"is-playable":"is-upcoming",T?"is-frontier":"",P?"is-done":""].filter(Boolean).join(" "),re=D||S||T&&!a?`<span class="wm-island-flag ${D?"is-pending":S?"is-departing":""}" aria-hidden="true"><span class="wm-flag-ripple"></span><img class="wm-flag-img" src="${$.currentFlag}" alt="" draggable="false" /></span>`:"",B=E?"":`<img class="wm-island-lock" src="${$.lockIcon}" alt="" draggable="false" />`;return`
      <button
        type="button"
        class="${ae}"
        data-level="${o.level}"
        style="left:${(o.x*100).toFixed(2)}%;top:${(o.y*100).toFixed(2)}%;"
        aria-label="${o.level}. ${z}"
      >
        <span class="wm-island-hit">
          ${re}
        </span>
        <span class="wm-island-caption">
          ${P?`<span class="wm-island-stars">${rt(ie)}</span>`:""}
          <span class="wm-island-name-row">${B}<span class="wm-island-name"><span class="wm-island-num">${o.level}.</span> ${z}</span></span>
        </span>
      </button>
    `}).join(""),k=d?(()=>{const h=f?.kind==="story"&&f.storyId===d.id?A("map.expeditionResume",{cur:f.stage+1}):A("map.expeditionThreeLandings");return`
          <button
            type="button"
            class="wm-exp-pin is-story"
            data-story-id="${d.id}"
            style="left:${(d.x*100).toFixed(2)}%;top:${(d.y*100).toFixed(2)}%;"
          >
            <span class="wm-pin-glow" aria-hidden="true"></span>
            <img class="wm-pin-img" src="${$.expeditionPin}" alt="" draggable="false" />
            <span class="wm-pin-label">
              <span class="wm-pin-title">${He(d.id)}</span>
              <span class="wm-pin-sub">${h}</span>
            </span>
          </button>
        `})():"",N=I[(e.farWatersSignalIndex??0)%I.length],Z=l?(()=>{const o=f?.kind==="far_waters",h=o?!!f?.isEdgeEvent:Oe(e),L=o?A("map.expeditionResume",{cur:(f?.stage??0)+1}):A("map.expeditionThreeLandings"),E=h?A("map.farEdgeTitle"):Xe(N.index);return`
          <button
            type="button"
            class="wm-exp-pin is-far ${h?"is-edge":""}"
            id="btnFarWatersPin"
            style="left:${(N.x*100).toFixed(2)}%;top:${(N.y*100).toFixed(2)}%;"
          >
            <span class="wm-gulls" aria-hidden="true">
              <span class="wm-gull g1"></span>
              <span class="wm-gull g2"></span>
              <span class="wm-gull g3"></span>
            </span>
            <span class="wm-pin-glow" aria-hidden="true"></span>
            <img class="wm-pin-img" src="${$.farWatersPin}" alt="" draggable="false" />
            <span class="wm-pin-label">
              <span class="wm-pin-title">${E}</span>
              <span class="wm-pin-sub">${L}</span>
            </span>
          </button>
        `})():"";t.innerHTML=`
    <div class="wm-screen ${a?"is-auto-sailing":""}" style="${Ve()}${qe()}--wm-locked-strip:url('${$.lockedStrip}');">
      ${Ge}
      <header class="wm-top-hud">
        <div class="wm-hud-left">
          <button type="button" class="wm-hud-btn wm-hud-back" id="btnWmBack" aria-label="${A("common.back")}">
            ${Me.arrowLeft}
            <span class="wm-hud-btn-text">${A("common.menu")}</span>
          </button>
          <div class="wm-hud-pill" title="${A("map.starsTitle")}">
            <img class="wm-hud-pill-star" src="${C.starLit}" alt="" draggable="false" />
            <span>${m}/75</span>
          </div>
        </div>
        <div class="wm-hud-right">
          <button type="button" class="wm-hud-btn wm-hud-deck" id="btnWmDeck">
            ${Me.paw}
            <span class="wm-hud-btn-text">${p}/${g}</span>
          </button>
          <button type="button" class="wm-hud-icon-btn ${n?"is-muted":""}" id="btnWmMute" aria-label="${A("menu.mute")}">
            <img src="${C.btnSound}" alt="" draggable="false" />
          </button>
        </div>
      </header>

      <div class="wm-viewport" id="wmViewport">
        <div class="wm-stage" id="wmStage">
          <canvas class="wm-canvas" id="wmCanvas"></canvas>
          ${ct(e,a)}
          ${R}
          ${k}
          ${Z}
        </div>
      </div>

      <div class="wm-toast" id="wmToast" role="status" aria-live="polite"></div>
    </div>
  `;let ue=0,ee=0,X=0,G=0,j=0,b=!1;const me=t.querySelector(".wm-screen"),fe=t.querySelector("#wmCanvas");if(fe){const o=ot(e,c,u);J=new it(fe,o,()=>{!a&&(r.length>0||i.length>0)&&(ue=window.setTimeout(()=>{s.onRevealAnimated(r,i)},1200))})}const w=t.querySelector("#wmViewport"),te=t.querySelector("#wmStage"),V=t.querySelector("#wmToast");let se=0;const ke=o=>{V&&(V.textContent=o,V.classList.add("is-visible"),window.clearTimeout(se),se=window.setTimeout(()=>{V.classList.remove("is-visible")},2800))},pe=(o,h,L=!1)=>{if(!w||!te)return;const E=te.clientWidth,T=te.clientHeight,S=Math.max(0,Math.min(E-w.clientWidth,o*E-w.clientWidth*.5)),D=Math.max(0,Math.min(T-w.clientHeight,h*T-w.clientHeight*.52));w.scrollTo({left:S,top:D,behavior:L?"smooth":"auto"})};requestAnimationFrame(()=>pe(v.x,v.y,!1));const q=()=>{!a||b||(b=!0,window.clearTimeout(ee),window.clearTimeout(X),window.clearTimeout(G),window.clearTimeout(j),s.onStartIsland(a.toLevel))};if(a){const o=t.querySelector("#wmRouteGuidePath"),h=t.querySelector("#wmRouteDashGroup"),L=t.querySelector("#wmRouteDestDot"),E=t.querySelector(`.wm-island-node[data-level="${a.fromLevel}"] .wm-island-flag`),T=t.querySelector(`.wm-island-node[data-level="${a.toLevel}"]`),S=T?.querySelector(".wm-island-flag")??null,D=360,P=180,ie=a.dashIntervalMs??220,z=340,ae=950;if(o&&h){const oe=lt(o),Te="http://www.w3.org/2000/svg",re=()=>{b||(L?.classList.remove("is-pending"),L?.classList.add("is-arrived"),M.playTap(),G=window.setTimeout(()=>{if(!b){if(S?.classList.remove("is-pending"),S?.classList.add("is-planting"),T?.classList.add("is-arriving"),M.playStarPop(2),a.stayOnMap){b=!0,me?.classList.remove("is-auto-sailing");return}j=window.setTimeout(()=>{b||(me?.classList.add("is-launching"),j=window.setTimeout(q,300))},ae)}},z))};ee=window.setTimeout(()=>{if(b)return;E?.classList.add("is-lifted"),M.playTap();let B=0;const $e=()=>{if(b)return;if(B>=oe.length){re();return}const le=document.createElementNS(Te,"path");le.setAttribute("d",oe[B]),le.setAttribute("class","wm-route-dash"),h.appendChild(le),B%2===0&&M.playBonusTick(Math.min(4,Math.floor(B/2))),B++,X=window.setTimeout($e,ie)};X=window.setTimeout($e,P)},D)}else G=window.setTimeout(q,500)}let ne=!1,W=!1,he=0,ve=0,we=0,ye=0;const ge=o=>{if(a&&!b){q();return}w&&(o.pointerType!=="mouse"||o.button!==0||(ne=!0,W=!1,he=o.clientX,ve=o.clientY,we=w.scrollLeft,ye=w.scrollTop))},xe=o=>{if(!ne||!w)return;const h=o.clientX-he,L=o.clientY-ve;(Math.abs(h)>8||Math.abs(L)>8)&&(W=!0,w.classList.add("is-dragging")),W&&(w.scrollLeft=we-h,w.scrollTop=ye-L)},Y=()=>{ne=!1,w?.classList.remove("is-dragging"),window.setTimeout(()=>{W=!1},30)},be=o=>{w&&Math.abs(o.deltaY)>Math.abs(o.deltaX)&&(w.scrollLeft+=o.deltaY*.9,o.preventDefault())},Le=o=>{if(a&&!b&&(o.key==="Enter"||o.key===" ")){q();return}w&&(document.querySelector(".modal-backdrop, .col-screen")||(o.key==="ArrowRight"&&w.scrollBy({left:160,behavior:"smooth"}),o.key==="ArrowLeft"&&w.scrollBy({left:-160,behavior:"smooth"})))},Ee=()=>{pe(v.x,v.y,!1)};w?.addEventListener("pointerdown",ge),window.addEventListener("pointermove",xe),window.addEventListener("pointerup",Y),window.addEventListener("pointercancel",Y),w?.addEventListener("wheel",be,{passive:!1}),window.addEventListener("keydown",Le),window.addEventListener("resize",Ee),Q=()=>{b=!0,window.clearTimeout(se),window.clearTimeout(ue),window.clearTimeout(ee),window.clearTimeout(X),window.clearTimeout(G),window.clearTimeout(j),w?.removeEventListener("pointerdown",ge),window.removeEventListener("pointermove",xe),window.removeEventListener("pointerup",Y),window.removeEventListener("pointercancel",Y),w?.removeEventListener("wheel",be),window.removeEventListener("keydown",Le),window.removeEventListener("resize",Ee)},t.querySelector("#btnWmBack")?.addEventListener("click",()=>{a&&!b||(M.playTap(),s.onBackToMenu())}),t.querySelector("#btnWmDeck")?.addEventListener("click",()=>{a&&!b||(M.playTap(),s.onOpenDeck())}),t.querySelector("#btnWmMute")?.addEventListener("click",()=>{s.onToggleMute()}),t.querySelectorAll(".wm-island-node").forEach(o=>{o.addEventListener("click",()=>{if(W)return;if(a&&!b){q();return}const h=Number(o.dataset.level);if(!Number.isFinite(h))return;if(!Re(e,h)){M.playBlocked(),o.classList.remove("is-lock-shake"),o.offsetWidth,o.classList.add("is-lock-shake");const T=Ye(e),S=T!==null&&T<h?T:Math.max(1,h-1),D=Se(S);ke(A("map.needSpecificIsland",{num:S,name:D}));const P=t.querySelector(`.wm-island-node[data-level="${S}"]`);P&&(P.classList.remove("is-nudge"),P.offsetWidth,P.classList.add("is-nudge"));return}const L=ce[y],E=ce[h];if(h===y+1&&L&&E&&L.biome===E.biome){M.playTap(),s.onSailToIsland(y,h);return}M.playTap(),s.onStartIsland(h)})}),t.querySelector(".wm-exp-pin.is-story")?.addEventListener("click",o=>{if(W||a)return;const h=o.currentTarget.dataset.storyId;h&&(M.playTap(),s.onStartStoryExpedition(h))}),t.querySelector("#btnFarWatersPin")?.addEventListener("click",()=>{W||a&&!b||(M.playTap(),s.onStartFarWaters())})}export{wt as areWorldMapAssetsReady,at as destroyWorldMapView,yt as preloadWorldMapAssets,xt as renderWorldMapView,gt as setWorldMapMuted};
