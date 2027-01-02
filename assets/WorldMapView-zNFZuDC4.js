var ke=Object.defineProperty;var Ne=(t,e,i)=>e in t?ke(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i;var y=(t,e,i)=>Ne(t,typeof e!="symbol"?e+"":e,i);/* empty css            */import{W as T}from"./storyArt-CRCJ1Fg_.js";/* empty css               */import{g as qe}from"./expeditionSprites-BI1-T3kU.js";import{v as _e,w as de,x as De,W as M,y as q,z as Se,B as $e,t as $,m as He,F as A,C as Oe,D as Xe,H as Ge,E as Me,G as B,A as Ve,b as Ye,s as S,I as je,J as ce,M as We,q as ze,K as Ke,L as Je,N as Qe,O as Ze}from"./index-BpmeVn98.js";const U=48,et=`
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
`;function st(t){return 1-Math.pow(1-t,3)}function Ae(t){return new Promise((e,i)=>{const s=new Image;s.decoding="async",s.onload=()=>{typeof s.decode=="function"?s.decode().then(()=>e(s),()=>e(s)):e(s)},s.onerror=i,s.src=t})}let P=null,j=null;function nt(){return P!==null}function Be(t=8e3){if(P)return Promise.resolve();j||(j=Promise.all([Ae(T.colorMap),Ae(T.pencilMap)]).then(i=>(P=i,i)).catch(i=>{throw j=null,i}));const e=j;return new Promise(i=>{let s=!1;const a=()=>{s||(s=!0,window.clearTimeout(r),i())},r=window.setTimeout(a,t);e.then(a,a)})}function Fe(t,e,i){const s=t.createShader(e);return s?(t.shaderSource(s,i),t.compileShader(s),t.getShaderParameter(s,t.COMPILE_STATUS)?s:(t.deleteShader(s),null)):null}function Ie(t,e,i){const s=t.createTexture();return s?(t.activeTexture(t.TEXTURE0+i),t.bindTexture(t.TEXTURE_2D,s),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),s):null}class it{constructor(e,i,s){y(this,"canvas");y(this,"gl",null);y(this,"ctx2d",null);y(this,"colorImg",null);y(this,"parchImg",null);y(this,"uBlobsLoc",null);y(this,"uCountLoc",null);y(this,"uTimeLoc",null);y(this,"uEnergyLoc",null);y(this,"flat",new Float32Array(U*3));y(this,"blobs",[]);y(this,"rafId",0);y(this,"destroyed",!1);y(this,"ready",!1);y(this,"dirty",!0);y(this,"onReady");this.canvas=e,this.blobs=i.slice(0,U),this.onReady=s,P?this.finishInit(P[0],P[1]):this.init()}finishInit(e,i){if(this.destroyed)return;this.colorImg=e,this.parchImg=i,this.canvas.width=e.naturalWidth,this.canvas.height=e.naturalHeight;const s=this.canvas.getContext("webgl",{antialias:!0,preserveDrawingBuffer:!1});s&&this.setupWebGl(s,e,i)?this.gl=s:this.ctx2d=this.canvas.getContext("2d");const a=performance.now();for(const r of this.blobs)r.curR<r.targetR&&typeof r.delayMs=="number"&&(r.startTime=a+r.delayMs);this.ready=!0,this.dirty=!0,this.scheduleFrame(),this.onReady?.()}async init(){try{if(await Be(),this.destroyed||!P)return;this.finishInit(P[0],P[1])}catch{this.ready=!1}}setupWebGl(e,i,s){const a=Fe(e,e.VERTEX_SHADER,et),r=Fe(e,e.FRAGMENT_SHADER,tt);if(!a||!r)return!1;const n=e.createProgram();if(!n||(e.attachShader(n,a),e.attachShader(n,r),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS)))return!1;e.useProgram(n);const c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const d=e.getAttribLocation(n,"aPos");return e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0),Ie(e,i,0),Ie(e,s,1),e.uniform1i(e.getUniformLocation(n,"uColor"),0),e.uniform1i(e.getUniformLocation(n,"uParch"),1),e.uniform1f(e.getUniformLocation(n,"uAspect"),i.naturalWidth/i.naturalHeight),this.uBlobsLoc=e.getUniformLocation(n,"uBlobs"),this.uCountLoc=e.getUniformLocation(n,"uBlobCount"),this.uTimeLoc=e.getUniformLocation(n,"uTime"),this.uEnergyLoc=e.getUniformLocation(n,"uActiveEnergy"),!0}setBlobs(e){this.blobs=e.slice(0,U),this.dirty=!0,this.ready&&!this.rafId&&this.scheduleFrame()}scheduleFrame(){this.destroyed||this.rafId||(this.rafId=requestAnimationFrame(e=>{this.rafId=0,this.render(e)}))}render(e){if(this.destroyed||!this.ready)return;let i=!1,s=0;const a=Math.min(this.blobs.length,U);for(let r=0;r<a;r++){const n=this.blobs[r];if(n.curR<n.targetR)if(e<n.startTime)i=!0;else{const c=Math.max(0,Math.min(1,(e-n.startTime)/Math.max(1,n.duration)));n.curR=n.targetR*st(c),c<1&&(i=!0,s=Math.max(s,Math.sin(c*Math.PI)))}this.flat[r*3]=n.x,this.flat[r*3+1]=n.y,this.flat[r*3+2]=n.curR}if(this.gl){const r=this.gl;r.viewport(0,0,this.canvas.width,this.canvas.height),r.uniform3fv(this.uBlobsLoc,this.flat),r.uniform1i(this.uCountLoc,a),r.uniform1f(this.uTimeLoc,e*.001),r.uniform1f(this.uEnergyLoc,s),r.drawArrays(r.TRIANGLE_STRIP,0,4)}else this.ctx2d&&this.colorImg&&this.parchImg&&this.renderFallback2d(a);this.dirty=!1,(i||this.dirty)&&this.scheduleFrame()}renderFallback2d(e){const i=this.ctx2d,s=this.canvas.width,a=this.canvas.height;i.clearRect(0,0,s,a),i.drawImage(this.parchImg,0,0,s,a),i.save(),i.beginPath();for(let r=0;r<e;r++){const n=this.blobs[r];if(n.curR<=.001)continue;const c=n.x*s,d=n.y*a,h=n.curR*a;i.moveTo(c+h,d),i.arc(c,d,h,0,Math.PI*2)}i.clip(),i.drawImage(this.colorImg,0,0,s,a),i.restore()}destroy(){this.destroyed=!0,this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.gl&&(this.gl.getExtension("WEBGL_lose_context")?.loseContext(),this.gl=null)}}const Ce=[T.currentFlag,T.farWatersPin,T.expeditionPin,T.lockedStrip,T.lockIcon,B.starLit,B.btnSound,B.btnWideWood];function wt(){return nt()&&Qe(Ce)}async function yt(t=8e3){await Promise.all([Be(t),Ze(Ce,t)])}let K=null,J=null;function at(){J&&(J(),J=null),K&&(K.destroy(),K=null)}function gt(t,e){t.querySelector("#btnWmMute")?.classList.toggle("is-muted",e)}function ot(t,e,i){const s=performance.now(),a=[];for(const n of We){if(!q(t,n))continue;const c=e.has(n);M.filter(u=>u.biome===n).forEach((u,v)=>{const l=c?260+v*175:0;a.push({x:u.x,y:u.y,targetR:u.revealRadius,curR:c?0:u.revealRadius,startTime:s+l,delayMs:l,duration:1450})}),(Je[n]??[]).forEach(([u,v,l],f)=>{const m=c?420+f*160:0;a.push({x:u,y:v,targetR:l,curR:c?0:l,startTime:s+m,delayMs:m,duration:1450})})}const r=new Set(t.revealedFarIslets??[]);for(const n of A){if(!r.has(n.index))continue;const c=i.has(n.index),d=c?300:0;a.push({x:n.x,y:n.y,targetR:n.revealRadius,curR:c?0:n.revealRadius,startTime:s+d,delayMs:d,duration:1500})}return a}function rt(t){const e=[];for(let i=1;i<=3;i++){const s=i<=t;e.push(`<img class="wm-star ${s?"is-lit":""}" src="${s?B.starLit:B.starEmpty}" alt="" draggable="false" />`)}return e.join("")}function z(t,e,i,s,a){const r=t*1e3,n=e*562.5,c=i*1e3,d=s*562.5,h=c-r,u=d-n,v=Math.hypot(h,u)||1,l=-u/v,f=h/v,m=a%2===0?1:-1,b=Math.min(34,Math.max(16,v*.28))*m,F=Math.min(28,Math.max(12,v*.22))*-m,C=(r+h*.34+l*b).toFixed(1),Q=(n+u*.34+f*b).toFixed(1),k=(r+h*.68+l*F).toFixed(1),Z=(n+u*.68+f*F).toFixed(1);return`M ${r.toFixed(1)} ${n.toFixed(1)} C ${C} ${Q}, ${k} ${Z}, ${c.toFixed(1)} ${d.toFixed(1)}`}function lt(t){const e=t.getTotalLength();if(!Number.isFinite(e)||e<12)return[];const i=Math.min(11,e*.12),s=Math.max(8,e-i*2),a=Math.max(4,Math.round(s/16)),r=s/a,n=Math.min(9.5,r*.56),c=[];for(let d=0;d<a;d++){const h=i+d*r+(r-n)*.5,u=h+n,v=t.getPointAtLength(h),l=t.getPointAtLength(h+n*.33),f=t.getPointAtLength(h+n*.67),m=t.getPointAtLength(u);c.push(`M ${v.x.toFixed(1)} ${v.y.toFixed(1)} L ${l.x.toFixed(1)} ${l.y.toFixed(1)} L ${f.x.toFixed(1)} ${f.y.toFixed(1)} L ${m.x.toFixed(1)} ${m.y.toFixed(1)}`)}return c}function Pe(t,e,i,s="",a=""){const r=i==="island"?6.2:4.6,n=i==="island"?3:2.1,c=["wm-route-dot",i==="junction"?"is-junction":"",s].filter(Boolean).join(" ");return`<g${a?` id="${a}"`:""} class="${c}" transform="translate(${(t*1e3).toFixed(1)}, ${(e*562.5).toFixed(1)})"><circle class="wm-route-dot-outer" r="${r}" /><circle class="wm-route-dot-inner" r="${n}" /></g>`}function ct(t,e){const i=[],s=new Map,a=de(t);let r="",n="",c="";const d=(u,v,l,f="island")=>{s.has(u)||s.set(u,{x:v,y:l,kind:f})};for(const u of We){if(!q(t,u))continue;const v=M.filter(l=>l.biome===u);for(const l of v)t.completedLevels[l.level]&&d(`lvl-${l.level}`,l.x,l.y,"island");for(let l=0;l<v.length-1;l++){const f=v[l],m=v[l+1],b=e?.fromLevel===f.level&&e?.toLevel===m.level,F=!!t.completedLevels[f.level]&&a>=m.level;if(b)r=`<path id="wmRouteGuidePath" d="${z(f.x,f.y,m.x,m.y,f.level)}" fill="none" stroke="none" />`,n='<g id="wmRouteDashGroup"></g>',c=Pe(m.x,m.y,"island","is-pending","wmRouteDestDot"),d(`lvl-${f.level}`,f.x,f.y,"island");else if(F){const C=z(f.x,f.y,m.x,m.y,f.level);i.push(`<path d="${C}" class="wm-route-line is-done" />`),d(`lvl-${f.level}`,f.x,f.y,"island"),d(`lvl-${m.level}`,m.x,m.y,"island")}}}ze.forEach((u,v)=>{const l=M.find(m=>m.level===u.requiredLevel);if(!l||!q(t,u.fromBiome))return;if(Ke(t,u.id))if(u.toBiome!=="far_waters"){const m=M.find(b=>b.level===u.requiredLevel+1);if(m){const b=z(l.x,l.y,m.x,m.y,100+v);i.push(`<path d="${b}" class="wm-route-line is-done is-bridge" />`),d(`lvl-${l.level}`,l.x,l.y,"island"),d(`lvl-${m.level}`,m.x,m.y,"island")}}else{const m=A[(t.farWatersSignalIndex??0)%A.length];if(m){const b=z(l.x,l.y,m.x,m.y,101+v);i.push(`<path d="${b}" class="wm-route-line is-done is-bridge" />`),d(`lvl-${l.level}`,l.x,l.y,"island")}}}),e&&s.delete(`lvl-${e.toLevel}`);const h=Array.from(s.values()).map(u=>Pe(u.x,u.y,u.kind)).join("");return`<svg class="wm-routes-svg" viewBox="0 0 1000 562.5" preserveAspectRatio="none" aria-hidden="true">${r}${i.join("")}${n}${h}${c}</svg>`}function dt(t,e){if(e){const c=M.find(h=>h.level===e.fromLevel),d=M.find(h=>h.level===e.toLevel);if(c&&d)return{x:(c.x+d.x)*.5,y:(c.y+d.y)*.5};if(d)return{x:d.x,y:d.y}}const i=t.pendingRevealBiomes?.[0];if(i){const c=M.find(d=>d.biome===i);if(c)return{x:c.x,y:c.y}}const s=t.pendingRevealFarIslets?.[0];if(typeof s=="number"&&A[s])return{x:A[s].x,y:A[s].y};const a=_e(t);if(a)return{x:a.x,y:a.y};if(De(t)){const c=A[(t.farWatersSignalIndex??0)%A.length];if(c)return{x:c.x,y:c.y}}const r=de(t),n=ce[r];return n&&q(t,n.biome)?{x:n.x,y:n.y}:{x:M[0].x,y:M[0].y}}function xt(t,e,i,s,a){at();const r=[...e.pendingRevealBiomes??[]],n=[...e.pendingRevealFarIslets??[]],c=new Set(r),d=new Set(n),h=_e(e),u=de(e),v=De(e),l=e.activeWorldExpedition??null,f=Object.values(e.completedLevels).reduce((o,p)=>o+(p.stars??0),0),m=e.discoveredAnimals.length,b=Ve.length,F=dt(e,a),C=M.map(o=>{if(!q(e,o.biome))return"";const x=e.completedLevels[o.level],L=Se(e,o.level),E=o.level===u,R=a?.fromLevel===o.level,_=a?.toLevel===o.level,I=!!x,ie=x?.stars??0,Y=$e(o.level),ae=["wm-island-node",L?"is-playable":"is-upcoming",E?"is-frontier":"",I?"is-done":""].filter(Boolean).join(" "),re=_||R||E&&!a?`<span class="wm-island-flag ${_?"is-pending":R?"is-departing":""}" aria-hidden="true"><span class="wm-flag-ripple"></span><img class="wm-flag-img" src="${T.currentFlag}" alt="" draggable="false" /></span>`:"",W=L?"":`<img class="wm-island-lock" src="${T.lockIcon}" alt="" draggable="false" />`;return`
      <button
        type="button"
        class="${ae}"
        data-level="${o.level}"
        style="left:${(o.x*100).toFixed(2)}%;top:${(o.y*100).toFixed(2)}%;"
        aria-label="${o.level}. ${Y}"
      >
        <span class="wm-island-hit">
          ${re}
        </span>
        <span class="wm-island-caption">
          ${I?`<span class="wm-island-stars">${rt(ie)}</span>`:""}
          <span class="wm-island-name-row">${W}<span class="wm-island-name"><span class="wm-island-num">${o.level}.</span> ${Y}</span></span>
        </span>
      </button>
    `}).join(""),Q=h?(()=>{const p=l?.kind==="story"&&l.storyId===h.id?$("map.expeditionResume",{cur:l.stage+1}):$("map.expeditionThreeLandings");return`
          <button
            type="button"
            class="wm-exp-pin is-story"
            data-story-id="${h.id}"
            style="left:${(h.x*100).toFixed(2)}%;top:${(h.y*100).toFixed(2)}%;"
          >
            <span class="wm-pin-glow" aria-hidden="true"></span>
            <img class="wm-pin-img" src="${T.expeditionPin}" alt="" draggable="false" />
            <span class="wm-pin-label">
              <span class="wm-pin-title">${He(h.id)}</span>
              <span class="wm-pin-sub">${p}</span>
            </span>
          </button>
        `})():"",k=A[(e.farWatersSignalIndex??0)%A.length],Z=v?(()=>{const o=l?.kind==="far_waters",p=o?!!l?.isEdgeEvent:Oe(e),x=o?$("map.expeditionResume",{cur:(l?.stage??0)+1}):$("map.expeditionThreeLandings"),L=p?$("map.farEdgeTitle"):Xe(k.index);return`
          <button
            type="button"
            class="wm-exp-pin is-far ${p?"is-edge":""}"
            id="btnFarWatersPin"
            style="left:${(k.x*100).toFixed(2)}%;top:${(k.y*100).toFixed(2)}%;"
          >
            <span class="wm-gulls" aria-hidden="true">
              <span class="wm-gull g1"></span>
              <span class="wm-gull g2"></span>
              <span class="wm-gull g3"></span>
            </span>
            <span class="wm-pin-glow" aria-hidden="true"></span>
            <img class="wm-pin-img" src="${T.farWatersPin}" alt="" draggable="false" />
            <span class="wm-pin-label">
              <span class="wm-pin-title">${L}</span>
              <span class="wm-pin-sub">${x}</span>
            </span>
          </button>
        `})():"";t.innerHTML=`
    <div class="wm-screen ${a?"is-auto-sailing":""}" style="${Ye()}${qe()}--wm-locked-strip:url('${T.lockedStrip}');">
      ${Ge}
      <header class="wm-top-hud">
        <div class="wm-hud-left">
          <button type="button" class="wm-hud-btn wm-hud-back" id="btnWmBack" aria-label="${$("common.back")}">
            ${Me.arrowLeft}
            <span class="wm-hud-btn-text">${$("common.menu")}</span>
          </button>
          <div class="wm-hud-pill" title="${$("map.starsTitle")}">
            <img class="wm-hud-pill-star" src="${B.starLit}" alt="" draggable="false" />
            <span>${f}/75</span>
          </div>
        </div>
        <div class="wm-hud-right">
          <button type="button" class="wm-hud-btn wm-hud-deck" id="btnWmDeck">
            ${Me.paw}
            <span class="wm-hud-btn-text">${m}/${b}</span>
          </button>
          <button type="button" class="wm-hud-icon-btn ${i?"is-muted":""}" id="btnWmMute" aria-label="${$("menu.mute")}">
            <img src="${B.btnSound}" alt="" draggable="false" />
          </button>
        </div>
      </header>

      <div class="wm-viewport" id="wmViewport">
        <div class="wm-stage" id="wmStage">
          <canvas class="wm-canvas" id="wmCanvas"></canvas>
          ${ct(e,a)}
          ${C}
          ${Q}
          ${Z}
        </div>
      </div>

      <div class="wm-toast" id="wmToast" role="status" aria-live="polite"></div>
    </div>
  `;let ue=0,ee=0,H=0,O=0,X=0,g=!1;const me=t.querySelector(".wm-screen"),fe=t.querySelector("#wmCanvas");if(fe){const o=ot(e,c,d);K=new it(fe,o,()=>{!a&&(r.length>0||n.length>0)&&(ue=window.setTimeout(()=>{s.onRevealAnimated(r,n)},1200))})}const w=t.querySelector("#wmViewport"),te=t.querySelector("#wmStage"),G=t.querySelector("#wmToast");let se=0;const Ue=o=>{G&&(G.textContent=o,G.classList.add("is-visible"),window.clearTimeout(se),se=window.setTimeout(()=>{G.classList.remove("is-visible")},2800))},pe=(o,p,x=!1)=>{if(!w||!te)return;const L=te.clientWidth,E=te.clientHeight,R=Math.max(0,Math.min(L-w.clientWidth,o*L-w.clientWidth*.5)),_=Math.max(0,Math.min(E-w.clientHeight,p*E-w.clientHeight*.52));w.scrollTo({left:R,top:_,behavior:x?"smooth":"auto"})};requestAnimationFrame(()=>pe(F.x,F.y,!1));const N=()=>{!a||g||(g=!0,window.clearTimeout(ee),window.clearTimeout(H),window.clearTimeout(O),window.clearTimeout(X),s.onStartIsland(a.toLevel))};if(a){const o=t.querySelector("#wmRouteGuidePath"),p=t.querySelector("#wmRouteDashGroup"),x=t.querySelector("#wmRouteDestDot"),L=t.querySelector(`.wm-island-node[data-level="${a.fromLevel}"] .wm-island-flag`),E=t.querySelector(`.wm-island-node[data-level="${a.toLevel}"]`),R=E?.querySelector(".wm-island-flag")??null,_=360,I=180,ie=a.dashIntervalMs??220,Y=340,ae=950;if(o&&p){const oe=lt(o),Te="http://www.w3.org/2000/svg",re=()=>{g||(x?.classList.remove("is-pending"),x?.classList.add("is-arrived"),S.playTap(),O=window.setTimeout(()=>{if(!g){if(R?.classList.remove("is-pending"),R?.classList.add("is-planting"),E?.classList.add("is-arriving"),S.playStarPop(2),a.stayOnMap){g=!0,me?.classList.remove("is-auto-sailing");return}X=window.setTimeout(()=>{g||(me?.classList.add("is-launching"),X=window.setTimeout(N,300))},ae)}},Y))};ee=window.setTimeout(()=>{if(g)return;L?.classList.add("is-lifted"),S.playTap();let W=0;const Re=()=>{if(g)return;if(W>=oe.length){re();return}const le=document.createElementNS(Te,"path");le.setAttribute("d",oe[W]),le.setAttribute("class","wm-route-dash"),p.appendChild(le),W%2===0&&S.playBonusTick(Math.min(4,Math.floor(W/2))),W++,H=window.setTimeout(Re,ie)};H=window.setTimeout(Re,I)},_)}else O=window.setTimeout(N,500)}let ne=!1,D=!1,he=0,ve=0,we=0,ye=0;const ge=o=>{if(a&&!g){N();return}w&&(o.pointerType!=="mouse"||o.button!==0||(ne=!0,D=!1,he=o.clientX,ve=o.clientY,we=w.scrollLeft,ye=w.scrollTop))},xe=o=>{if(!ne||!w)return;const p=o.clientX-he,x=o.clientY-ve;(Math.abs(p)>8||Math.abs(x)>8)&&(D=!0,w.classList.add("is-dragging")),D&&(w.scrollLeft=we-p,w.scrollTop=ye-x)},V=()=>{ne=!1,w?.classList.remove("is-dragging"),window.setTimeout(()=>{D=!1},30)},be=o=>{w&&Math.abs(o.deltaY)>Math.abs(o.deltaX)&&(w.scrollLeft+=o.deltaY*.9,o.preventDefault())},Le=o=>{if(a&&!g&&(o.key==="Enter"||o.key===" ")){N();return}w&&(document.querySelector(".modal-backdrop, .col-screen")||(o.key==="ArrowRight"&&w.scrollBy({left:160,behavior:"smooth"}),o.key==="ArrowLeft"&&w.scrollBy({left:-160,behavior:"smooth"})))},Ee=()=>{pe(F.x,F.y,!1)};w?.addEventListener("pointerdown",ge),window.addEventListener("pointermove",xe),window.addEventListener("pointerup",V),window.addEventListener("pointercancel",V),w?.addEventListener("wheel",be,{passive:!1}),window.addEventListener("keydown",Le),window.addEventListener("resize",Ee),J=()=>{g=!0,window.clearTimeout(se),window.clearTimeout(ue),window.clearTimeout(ee),window.clearTimeout(H),window.clearTimeout(O),window.clearTimeout(X),w?.removeEventListener("pointerdown",ge),window.removeEventListener("pointermove",xe),window.removeEventListener("pointerup",V),window.removeEventListener("pointercancel",V),w?.removeEventListener("wheel",be),window.removeEventListener("keydown",Le),window.removeEventListener("resize",Ee)},t.querySelector("#btnWmBack")?.addEventListener("click",()=>{a&&!g||(S.playTap(),s.onBackToMenu())}),t.querySelector("#btnWmDeck")?.addEventListener("click",()=>{a&&!g||(S.playTap(),s.onOpenDeck())}),t.querySelector("#btnWmMute")?.addEventListener("click",()=>{s.onToggleMute()}),t.querySelectorAll(".wm-island-node").forEach(o=>{o.addEventListener("click",()=>{if(D)return;if(a&&!g){N();return}const p=Number(o.dataset.level);if(!Number.isFinite(p))return;if(!Se(e,p)){S.playBlocked(),o.classList.remove("is-lock-shake"),o.offsetWidth,o.classList.add("is-lock-shake");const E=je(e),R=E!==null&&E<p?E:Math.max(1,p-1),_=$e(R);Ue($("map.needSpecificIsland",{num:R,name:_}));const I=t.querySelector(`.wm-island-node[data-level="${R}"]`);I&&(I.classList.remove("is-nudge"),I.offsetWidth,I.classList.add("is-nudge"));return}const x=ce[u],L=ce[p];if(p===u+1&&x&&L&&x.biome===L.biome){S.playTap(),s.onSailToIsland(u,p);return}S.playTap(),s.onStartIsland(p)})}),t.querySelector(".wm-exp-pin.is-story")?.addEventListener("click",o=>{if(D||a)return;const p=o.currentTarget.dataset.storyId;p&&(S.playTap(),s.onStartStoryExpedition(p))}),t.querySelector("#btnFarWatersPin")?.addEventListener("click",()=>{D||a&&!g||(S.playTap(),s.onStartFarWaters())})}export{wt as areWorldMapAssetsReady,at as destroyWorldMapView,yt as preloadWorldMapAssets,xt as renderWorldMapView,gt as setWorldMapMuted};
