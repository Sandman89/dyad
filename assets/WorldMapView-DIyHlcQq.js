var Nt=Object.defineProperty;var kt=(e,t,i)=>t in e?Nt(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var x=(e,t,i)=>kt(e,typeof t!="symbol"?t+"":t,i);/* empty css            */import{W as _}from"./storyArt-fV2Mi1mz.js";import{g as qt}from"./expeditionSprites-DvXjI7i-.js";import{m as Ht,n as Wt,o as dt,q as _t,W as A,r as X,u as $t,v as St,t as M,h as Xt,F,w as Ot,x as Gt,H as jt,y as Mt,z as B,A as Vt,g as Yt,s as S,B as zt,C as ct,M as Dt,j as Kt,D as Jt,E as Qt,G as Zt}from"./index-QVm-jAvN.js";const U=48,te=`
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    vUv.y = 1.0 - vUv.y;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`,ee=`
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
`;function se(e){return 1-Math.pow(1-e,3)}function At(e){return new Promise((t,i)=>{const s=new Image;s.decoding="async",s.onload=()=>{typeof s.decode=="function"?s.decode().then(()=>t(s),()=>t(s)):t(s)},s.onerror=i,s.src=e})}let P=null,K=null;function ne(){return P!==null}function Bt(e=8e3){if(P)return Promise.resolve();K||(K=Promise.all([At(_.colorMap),At(_.pencilMap)]).then(i=>(P=i,i)).catch(i=>{throw K=null,i}));const t=K;return new Promise(i=>{let s=!1;const a=()=>{s||(s=!0,window.clearTimeout(r),i())},r=window.setTimeout(a,e);t.then(a,a)})}function Ft(e,t,i){const s=e.createShader(t);return s?(e.shaderSource(s,i),e.compileShader(s),e.getShaderParameter(s,e.COMPILE_STATUS)?s:(e.deleteShader(s),null)):null}function It(e,t,i){const s=e.createTexture();return s?(e.activeTexture(e.TEXTURE0+i),e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),s):null}class ie{constructor(t,i,s){x(this,"canvas");x(this,"gl",null);x(this,"ctx2d",null);x(this,"colorImg",null);x(this,"parchImg",null);x(this,"uBlobsLoc",null);x(this,"uCountLoc",null);x(this,"uTimeLoc",null);x(this,"uEnergyLoc",null);x(this,"flat",new Float32Array(U*3));x(this,"blobs",[]);x(this,"rafId",0);x(this,"destroyed",!1);x(this,"ready",!1);x(this,"dirty",!0);x(this,"onReady");this.canvas=t,this.blobs=i.slice(0,U),this.onReady=s,P?this.finishInit(P[0],P[1]):this.init()}finishInit(t,i){if(this.destroyed)return;this.colorImg=t,this.parchImg=i;const s=Math.min(window.devicePixelRatio||1,1.5),a=Math.max(this.canvas.clientWidth||window.innerWidth,1280),r=Math.min(t.naturalWidth,Math.max(1280,Math.round(a*s))),n=Math.round(r*t.naturalHeight/t.naturalWidth);this.canvas.width=r,this.canvas.height=n;const l=this.canvas.getContext("webgl",{antialias:!0,preserveDrawingBuffer:!1});l&&this.setupWebGl(l,t,i)?this.gl=l:this.ctx2d=this.canvas.getContext("2d");const u=performance.now();for(const d of this.blobs)d.curR<d.targetR&&typeof d.delayMs=="number"&&(d.startTime=u+d.delayMs);this.ready=!0,this.dirty=!0,this.scheduleFrame(),this.onReady?.()}async init(){try{if(await Bt(),this.destroyed||!P)return;this.finishInit(P[0],P[1])}catch{this.ready=!1}}setupWebGl(t,i,s){const a=Ft(t,t.VERTEX_SHADER,te),r=Ft(t,t.FRAGMENT_SHADER,ee);if(!a||!r)return!1;const n=t.createProgram();if(!n||(t.attachShader(n,a),t.attachShader(n,r),t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS)))return!1;t.useProgram(n);const l=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,l),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);const u=t.getAttribLocation(n,"aPos");return t.enableVertexAttribArray(u),t.vertexAttribPointer(u,2,t.FLOAT,!1,0,0),It(t,i,0),It(t,s,1),t.uniform1i(t.getUniformLocation(n,"uColor"),0),t.uniform1i(t.getUniformLocation(n,"uParch"),1),t.uniform1f(t.getUniformLocation(n,"uAspect"),i.naturalWidth/i.naturalHeight),this.uBlobsLoc=t.getUniformLocation(n,"uBlobs"),this.uCountLoc=t.getUniformLocation(n,"uBlobCount"),this.uTimeLoc=t.getUniformLocation(n,"uTime"),this.uEnergyLoc=t.getUniformLocation(n,"uActiveEnergy"),!0}setBlobs(t){this.blobs=t.slice(0,U),this.dirty=!0,this.ready&&!this.rafId&&this.scheduleFrame()}scheduleFrame(){this.destroyed||this.rafId||(this.rafId=requestAnimationFrame(t=>{this.rafId=0,this.render(t)}))}render(t){if(this.destroyed||!this.ready)return;let i=!1,s=0;const a=Math.min(this.blobs.length,U);for(let r=0;r<a;r++){const n=this.blobs[r];if(n.curR<n.targetR)if(t<n.startTime)i=!0;else{const l=Math.max(0,Math.min(1,(t-n.startTime)/Math.max(1,n.duration)));n.curR=n.targetR*se(l),l<1&&(i=!0,s=Math.max(s,Math.sin(l*Math.PI)))}this.flat[r*3]=n.x,this.flat[r*3+1]=n.y,this.flat[r*3+2]=n.curR}if(this.gl){const r=this.gl;r.viewport(0,0,this.canvas.width,this.canvas.height),r.uniform3fv(this.uBlobsLoc,this.flat),r.uniform1i(this.uCountLoc,a),r.uniform1f(this.uTimeLoc,t*.001),r.uniform1f(this.uEnergyLoc,s),r.drawArrays(r.TRIANGLE_STRIP,0,4)}else this.ctx2d&&this.colorImg&&this.parchImg&&this.renderFallback2d(a);this.dirty=!1,(i||this.dirty)&&this.scheduleFrame()}renderFallback2d(t){const i=this.ctx2d,s=this.canvas.width,a=this.canvas.height;i.clearRect(0,0,s,a),i.drawImage(this.parchImg,0,0,s,a),i.save(),i.beginPath();for(let r=0;r<t;r++){const n=this.blobs[r];if(n.curR<=.001)continue;const l=n.x*s,u=n.y*a,d=n.curR*a;i.moveTo(l+d,u),i.arc(l,u,d,0,Math.PI*2)}i.clip(),i.drawImage(this.colorImg,0,0,s,a),i.restore()}destroy(){this.destroyed=!0,this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.gl&&(this.gl.getExtension("WEBGL_lose_context")?.loseContext(),this.gl=null)}}const Ct=[_.currentFlag,_.farWatersPin,_.expeditionPin,B.starLit,B.btnSound,B.btnWideWood];function ve(){return ne()&&Zt(Ct)}async function we(e=8e3){await Promise.all([Bt(e),Ht(Ct,e)])}let J=null,Q=null;function ae(){Q&&(Q(),Q=null),J&&(J.destroy(),J=null)}function ye(e,t){e.querySelector("#btnWmMute")?.classList.toggle("is-muted",t)}function oe(e,t,i){const s=performance.now(),a=[];for(const n of Dt){if(!X(e,n))continue;const l=t.has(n);A.filter(y=>y.biome===n).forEach((y,c)=>{const f=l?260+c*175:0;a.push({x:y.x,y:y.y,targetR:y.revealRadius,curR:l?0:y.revealRadius,startTime:s+f,delayMs:f,duration:1450})}),(Qt[n]??[]).forEach(([y,c,f],m)=>{const h=l?420+m*160:0;a.push({x:y,y:c,targetR:f,curR:l?0:f,startTime:s+h,delayMs:h,duration:1450})})}const r=new Set(e.revealedFarIslets??[]);for(const n of F){if(!r.has(n.index))continue;const l=i.has(n.index),u=l?300:0;a.push({x:n.x,y:n.y,targetR:n.revealRadius,curR:l?0:n.revealRadius,startTime:s+u,delayMs:u,duration:1500})}return a}function re(e){const t=[];for(let i=1;i<=3;i++){const s=i<=e;t.push(`<img class="wm-star ${s?"is-lit":""}" src="${s?B.starLit:B.starEmpty}" alt="" draggable="false" />`)}return t.join("")}function H(e,t,i,s,a){const r=e*1e3,n=t*562.5,l=i*1e3,u=s*562.5,d=l-r,y=u-n,c=Math.hypot(d,y)||1,f=-y/c,m=d/c,h=a%2===0?1:-1,g=Math.min(34,Math.max(16,c*.28))*h,v=Math.min(28,Math.max(12,c*.22))*-h,T=(r+d*.34+f*g).toFixed(1),C=(n+y*.34+m*g).toFixed(1),N=(r+d*.68+f*v).toFixed(1),Z=(n+y*.68+m*v).toFixed(1);return`M ${r.toFixed(1)} ${n.toFixed(1)} C ${T} ${C}, ${N} ${Z}, ${l.toFixed(1)} ${u.toFixed(1)}`}function le(e){const t=e.getTotalLength();if(!Number.isFinite(t)||t<12)return[];const i=Math.min(11,t*.12),s=Math.max(8,t-i*2),a=Math.max(4,Math.round(s/16)),r=s/a,n=Math.min(9.5,r*.56),l=[];for(let u=0;u<a;u++){const d=i+u*r+(r-n)*.5,y=d+n,c=e.getPointAtLength(d),f=e.getPointAtLength(d+n*.33),m=e.getPointAtLength(d+n*.67),h=e.getPointAtLength(y);l.push(`M ${c.x.toFixed(1)} ${c.y.toFixed(1)} L ${f.x.toFixed(1)} ${f.y.toFixed(1)} L ${m.x.toFixed(1)} ${m.y.toFixed(1)} L ${h.x.toFixed(1)} ${h.y.toFixed(1)}`)}return l}function Pt(e,t,i,s="",a=""){const r=i==="island"?6.2:4.6,n=i==="island"?3:2.1,l=["wm-route-dot",i==="junction"?"is-junction":"",s].filter(Boolean).join(" ");return`<g${a?` id="${a}"`:""} class="${l}" transform="translate(${(e*1e3).toFixed(1)}, ${(t*562.5).toFixed(1)})"><circle class="wm-route-dot-outer" r="${r}" /><circle class="wm-route-dot-inner" r="${n}" /></g>`}function ce(e,t){const i=[],s=new Map,a=dt(e),r=e.activeWorldExpedition??null;let n="",l="",u="";const d=(c,f,m,h="island")=>{s.has(c)||s.set(c,{x:f,y:m,kind:h})};for(const c of Dt){if(!X(e,c))continue;const f=A.filter(m=>m.biome===c);for(const m of f)e.completedLevels[m.level]&&d(`lvl-${m.level}`,m.x,m.y,"island");for(let m=0;m<f.length-1;m++){const h=f[m],g=f[m+1],v=t?.fromLevel===h.level&&t?.toLevel===g.level,T=!!e.completedLevels[h.level]&&a>=g.level;if(v)n=`<path id="wmRouteGuidePath" d="${H(h.x,h.y,g.x,g.y,h.level)}" fill="none" stroke="none" />`,l='<g id="wmRouteDashGroup"></g>',u=Pt(g.x,g.y,"island","is-pending","wmRouteDestDot"),d(`lvl-${h.level}`,h.x,h.y,"island");else if(T){const C=H(h.x,h.y,g.x,g.y,h.level);i.push(`<path d="${C}" class="wm-route-line is-done" />`),d(`lvl-${h.level}`,h.x,h.y,"island"),d(`lvl-${g.level}`,g.x,g.y,"island")}}}Kt.forEach((c,f)=>{const m=A.find(v=>v.level===c.requiredLevel);if(!m||!X(e,c.fromBiome))return;const h=r?.kind==="story"&&r.storyId===c.id,g=Jt(e,c.id);if(g||h){const v=H(m.x,m.y,c.x,c.y,100+f*2);i.push(`<path d="${v}" class="wm-route-line is-done is-bridge" />`),d(`lvl-${m.level}`,m.x,m.y,"island"),d(`exp-${c.id}`,c.x,c.y,"junction")}if(g)if(c.toBiome!=="far_waters"){const v=A.find(T=>T.level===c.requiredLevel+1);if(v&&a>=v.level){const T=H(c.x,c.y,v.x,v.y,101+f*2);i.push(`<path d="${T}" class="wm-route-line is-done is-bridge" />`),d(`exp-${c.id}`,c.x,c.y,"junction"),d(`lvl-${v.level}`,v.x,v.y,"island")}}else{const v=F[(e.farWatersSignalIndex??0)%F.length];if(v){const T=H(c.x,c.y,v.x,v.y,101+f*2);i.push(`<path d="${T}" class="wm-route-line is-done is-bridge" />`),d(`exp-${c.id}`,c.x,c.y,"junction")}}}),t&&s.delete(`lvl-${t.toLevel}`);const y=Array.from(s.values()).map(c=>Pt(c.x,c.y,c.kind)).join("");return`<svg class="wm-routes-svg" viewBox="0 0 1000 562.5" preserveAspectRatio="none" aria-hidden="true">${n}${i.join("")}${l}${y}${u}</svg>`}function de(e,t){if(t){const l=A.find(d=>d.level===t.fromLevel),u=A.find(d=>d.level===t.toLevel);if(l&&u)return{x:(l.x+u.x)*.5,y:(l.y+u.y)*.5};if(u)return{x:u.x,y:u.y}}const i=e.pendingRevealBiomes?.[0];if(i){const l=A.find(u=>u.biome===i);if(l)return{x:l.x,y:l.y}}const s=e.pendingRevealFarIslets?.[0];if(typeof s=="number"&&F[s])return{x:F[s].x,y:F[s].y};const a=Wt(e);if(a)return{x:a.x,y:a.y};const r=dt(e),n=ct[r];if(n&&X(e,n.biome))return{x:n.x,y:n.y};if(_t(e)){const l=F[(e.farWatersSignalIndex??0)%F.length];if(l)return{x:l.x,y:l.y}}return{x:A[0].x,y:A[0].y}}function ge(e,t,i,s,a){ae();const r=[...t.pendingRevealBiomes??[]],n=[...t.pendingRevealFarIslets??[]],l=new Set(r),u=new Set(n),d=Wt(t),y=dt(t),c=_t(t),f=t.activeWorldExpedition??null,m=Object.values(t.completedLevels).reduce((o,p)=>o+(p.stars??0),0),h=t.discoveredAnimals.length,g=Vt.length,v=de(t,a),T=A.map(o=>{if(!X(t,o.biome))return"";const L=t.completedLevels[o.level],R=$t(t,o.level),E=o.level===y,$=a?.fromLevel===o.level,W=a?.toLevel===o.level,I=!!L,it=L?.stars??0,z=St(o.level),at=["wm-island-node",R?"is-playable":"is-upcoming",E?"is-frontier":"",I?"is-done":""].filter(Boolean).join(" "),rt=W||$||E&&!a?`<span class="wm-island-flag ${W?"is-pending":$?"is-departing":""}" aria-hidden="true"><span class="wm-flag-ripple"></span><img class="wm-flag-img" src="${_.currentFlag}" alt="" draggable="false" /></span>`:"";return`
      <button
        type="button"
        class="${at}"
        data-level="${o.level}"
        style="left:${(o.x*100).toFixed(2)}%;top:${(o.y*100).toFixed(2)}%;"
        aria-label="${o.level}. ${z}"
      >
        <span class="wm-island-hit">
          ${rt}
        </span>
        <span class="wm-island-caption">
          ${I?`<span class="wm-island-stars">${re(it)}</span>`:""}
          <span class="wm-island-name"><span class="wm-island-num">${o.level}.</span> ${z}</span>
        </span>
      </button>
    `}).join(""),C=d?(()=>{const p=f?.kind==="story"&&f.storyId===d.id?M("map.expeditionResume",{cur:f.stage+1}):M("map.expeditionThreeLandings");return`
          <button
            type="button"
            class="wm-exp-pin is-story"
            data-story-id="${d.id}"
            style="left:${(d.x*100).toFixed(2)}%;top:${(d.y*100).toFixed(2)}%;"
          >
            <span class="wm-pin-glow" aria-hidden="true"></span>
            <img class="wm-pin-img" src="${_.expeditionPin}" alt="" draggable="false" />
            <span class="wm-pin-label">
              <span class="wm-pin-title">${Xt(d.id)}</span>
              <span class="wm-pin-sub">${p}</span>
            </span>
          </button>
        `})():"",N=F[(t.farWatersSignalIndex??0)%F.length],Z=c?(()=>{const o=f?.kind==="far_waters",p=o?!!f?.isEdgeEvent:Ot(t),L=o?M("map.expeditionResume",{cur:(f?.stage??0)+1}):M("map.expeditionThreeLandings"),R=p?M("map.farEdgeTitle"):Gt(N.index);return`
          <button
            type="button"
            class="wm-exp-pin is-far ${p?"is-edge":""}"
            id="btnFarWatersPin"
            style="left:${(N.x*100).toFixed(2)}%;top:${(N.y*100).toFixed(2)}%;"
          >
            <span class="wm-gulls" aria-hidden="true">
              <span class="wm-gull g1"></span>
              <span class="wm-gull g2"></span>
              <span class="wm-gull g3"></span>
            </span>
            <span class="wm-pin-glow" aria-hidden="true"></span>
            <img class="wm-pin-img" src="${_.farWatersPin}" alt="" draggable="false" />
            <span class="wm-pin-label">
              <span class="wm-pin-title">${R}</span>
              <span class="wm-pin-sub">${L}</span>
            </span>
          </button>
        `})():"";e.innerHTML=`
    <div class="wm-screen ${a?"is-auto-sailing":""}" style="${Yt()}${qt()}">
      ${jt}
      <header class="wm-top-hud">
        <div class="wm-hud-left">
          <button type="button" class="wm-hud-btn wm-hud-back" id="btnWmBack" aria-label="${M("common.back")}">
            ${Mt.arrowLeft}
            <span class="wm-hud-btn-text">${M("common.menu")}</span>
          </button>
          <div class="wm-hud-pill" title="${M("map.starsTitle")}">
            <img class="wm-hud-pill-star" src="${B.starLit}" alt="" draggable="false" />
            <span>${m}/75</span>
          </div>
        </div>
        <div class="wm-hud-right">
          <button type="button" class="wm-hud-btn wm-hud-deck" id="btnWmDeck">
            ${Mt.paw}
            <span class="wm-hud-btn-text">${h}/${g}</span>
          </button>
          <button type="button" class="wm-hud-icon-btn ${i?"is-muted":""}" id="btnWmMute" aria-label="${M("menu.mute")}">
            <img src="${B.btnSound}" alt="" draggable="false" />
          </button>
        </div>
      </header>

      <div class="wm-viewport" id="wmViewport">
        <div class="wm-stage" id="wmStage">
          <canvas class="wm-canvas" id="wmCanvas"></canvas>
          ${ce(t,a)}
          ${T}
          ${C}
          ${Z}
        </div>
      </div>

      <div class="wm-toast" id="wmToast" role="status" aria-live="polite"></div>
    </div>
  `;let ut=0,tt=0,O=0,G=0,j=0,b=!1;const mt=e.querySelector(".wm-screen"),ft=e.querySelector("#wmCanvas");if(ft){const o=oe(t,l,u);J=new ie(ft,o,()=>{!a&&(r.length>0||n.length>0)&&(ut=window.setTimeout(()=>{s.onRevealAnimated(r,n)},1200))})}const w=e.querySelector("#wmViewport"),et=e.querySelector("#wmStage"),V=e.querySelector("#wmToast");let st=0;const Ut=o=>{V&&(V.textContent=o,V.classList.add("is-visible"),window.clearTimeout(st),st=window.setTimeout(()=>{V.classList.remove("is-visible")},2800))},ht=(o,p,L=!1)=>{if(!w||!et)return;const R=et.clientWidth,E=et.clientHeight,$=Math.max(0,Math.min(R-w.clientWidth,o*R-w.clientWidth*.5)),W=Math.max(0,Math.min(E-w.clientHeight,p*E-w.clientHeight*.52));w.scrollTo({left:$,top:W,behavior:L?"smooth":"auto"})};requestAnimationFrame(()=>ht(v.x,v.y,!1));const k=()=>{!a||b||(b=!0,window.clearTimeout(tt),window.clearTimeout(O),window.clearTimeout(G),window.clearTimeout(j),s.onStartIsland(a.toLevel))};if(a){const o=e.querySelector("#wmRouteGuidePath"),p=e.querySelector("#wmRouteDashGroup"),L=e.querySelector("#wmRouteDestDot"),R=e.querySelector(`.wm-island-node[data-level="${a.fromLevel}"] .wm-island-flag`),E=e.querySelector(`.wm-island-node[data-level="${a.toLevel}"]`),$=E?.querySelector(".wm-island-flag")??null,W=360,I=180,it=a.dashIntervalMs??220,z=340,at=950;if(o&&p){const ot=le(o),Tt="http://www.w3.org/2000/svg",rt=()=>{b||(L?.classList.remove("is-pending"),L?.classList.add("is-arrived"),S.playTap(),G=window.setTimeout(()=>{if(!b){if($?.classList.remove("is-pending"),$?.classList.add("is-planting"),E?.classList.add("is-arriving"),S.playStarPop(2),a.stayOnMap){b=!0,mt?.classList.remove("is-auto-sailing");return}j=window.setTimeout(()=>{b||(mt?.classList.add("is-launching"),j=window.setTimeout(k,300))},at)}},z))};tt=window.setTimeout(()=>{if(b)return;R?.classList.add("is-lifted"),S.playTap();let q=0;const Rt=()=>{if(b)return;if(q>=ot.length){rt();return}const lt=document.createElementNS(Tt,"path");lt.setAttribute("d",ot[q]),lt.setAttribute("class","wm-route-dash"),p.appendChild(lt),q%2===0&&S.playBonusTick(Math.min(4,Math.floor(q/2))),q++,O=window.setTimeout(Rt,it)};O=window.setTimeout(Rt,I)},W)}else G=window.setTimeout(k,500)}let nt=!1,D=!1,pt=0,vt=0,wt=0,yt=0;const gt=o=>{if(a&&!b){k();return}w&&(o.pointerType!=="mouse"||o.button!==0||(nt=!0,D=!1,pt=o.clientX,vt=o.clientY,wt=w.scrollLeft,yt=w.scrollTop))},xt=o=>{if(!nt||!w)return;const p=o.clientX-pt,L=o.clientY-vt;(Math.abs(p)>8||Math.abs(L)>8)&&(D=!0,w.classList.add("is-dragging")),D&&(w.scrollLeft=wt-p,w.scrollTop=yt-L)},Y=()=>{nt=!1,w?.classList.remove("is-dragging"),window.setTimeout(()=>{D=!1},30)},bt=o=>{w&&Math.abs(o.deltaY)>Math.abs(o.deltaX)&&(w.scrollLeft+=o.deltaY*.9,o.preventDefault())},Lt=o=>{if(a&&!b&&(o.key==="Enter"||o.key===" ")){k();return}w&&(document.querySelector(".modal-backdrop, .col-screen")||(o.key==="ArrowRight"&&w.scrollBy({left:160,behavior:"smooth"}),o.key==="ArrowLeft"&&w.scrollBy({left:-160,behavior:"smooth"})))},Et=()=>{ht(v.x,v.y,!1)};w?.addEventListener("pointerdown",gt),window.addEventListener("pointermove",xt),window.addEventListener("pointerup",Y),window.addEventListener("pointercancel",Y),w?.addEventListener("wheel",bt,{passive:!1}),window.addEventListener("keydown",Lt),window.addEventListener("resize",Et),Q=()=>{b=!0,window.clearTimeout(st),window.clearTimeout(ut),window.clearTimeout(tt),window.clearTimeout(O),window.clearTimeout(G),window.clearTimeout(j),w?.removeEventListener("pointerdown",gt),window.removeEventListener("pointermove",xt),window.removeEventListener("pointerup",Y),window.removeEventListener("pointercancel",Y),w?.removeEventListener("wheel",bt),window.removeEventListener("keydown",Lt),window.removeEventListener("resize",Et)},e.querySelector("#btnWmBack")?.addEventListener("click",()=>{a&&!b||(S.playTap(),s.onBackToMenu())}),e.querySelector("#btnWmDeck")?.addEventListener("click",()=>{a&&!b||(S.playTap(),s.onOpenDeck())}),e.querySelector("#btnWmMute")?.addEventListener("click",()=>{s.onToggleMute()}),e.querySelectorAll(".wm-island-node").forEach(o=>{o.addEventListener("click",()=>{if(D)return;if(a&&!b){k();return}const p=Number(o.dataset.level);if(!Number.isFinite(p))return;if(!$t(t,p)){S.playTap();const E=zt(t),$=E!==null&&E<p?E:Math.max(1,p-1),W=St($);Ut(M("map.needSpecificIsland",{num:$,name:W}));const I=e.querySelector(`.wm-island-node[data-level="${$}"]`);I&&(I.classList.remove("is-nudge"),I.offsetWidth,I.classList.add("is-nudge"));return}const L=ct[y],R=ct[p];if(p===y+1&&L&&R&&L.biome===R.biome){S.playTap(),s.onSailToIsland(y,p);return}S.playTap(),s.onStartIsland(p)})}),e.querySelector(".wm-exp-pin.is-story")?.addEventListener("click",o=>{if(D||a)return;const p=o.currentTarget.dataset.storyId;p&&(S.playTap(),s.onStartStoryExpedition(p))}),e.querySelector("#btnFarWatersPin")?.addEventListener("click",()=>{D||a&&!b||(S.playTap(),s.onStartFarWaters())})}export{ve as areWorldMapAssetsReady,ae as destroyWorldMapView,we as preloadWorldMapAssets,ge as renderWorldMapView,ye as setWorldMapMuted};
