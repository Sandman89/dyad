var Bt=Object.defineProperty;var Wt=(e,t,i)=>t in e?Bt(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var x=(e,t,i)=>Wt(e,typeof t!="symbol"?t+"":t,i);/* empty css            */import{W as k}from"./storyArt-BHrikXnk.js";import{g as Ct}from"./expeditionSprites-DvXjI7i-.js";import{m as It,n as lt,o as Pt,W as F,q,r as Tt,u as $t,t as M,h as Ut,F as A,w as Nt,v as kt,H as qt,x as Rt,y as K,A as Ht,g as Xt,s as S,z as Ot,B as rt,M as _t,j as Gt,C as jt,D as Vt}from"./index-CnPTAmfB.js";const B=48,Yt=`
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    vUv.y = 1.0 - vUv.y;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`,zt=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uColor;
  uniform sampler2D uParch;
  uniform vec3 uBlobs[${B}];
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
    for (int i = 0; i < ${B}; i++) {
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
`;function Kt(e){return 1-Math.pow(1-e,3)}function St(e){return new Promise((t,i)=>{const n=new Image;n.onload=()=>t(n),n.onerror=i,n.src=e})}function Mt(e,t,i){const n=e.createShader(t);return n?(e.shaderSource(n,i),e.compileShader(n),e.getShaderParameter(n,e.COMPILE_STATUS)?n:(e.deleteShader(n),null)):null}function Ft(e,t,i){const n=e.createTexture();return n?(e.activeTexture(e.TEXTURE0+i),e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),n):null}class Jt{constructor(t,i,n){x(this,"canvas");x(this,"gl",null);x(this,"ctx2d",null);x(this,"colorImg",null);x(this,"parchImg",null);x(this,"uBlobsLoc",null);x(this,"uCountLoc",null);x(this,"uTimeLoc",null);x(this,"uEnergyLoc",null);x(this,"flat",new Float32Array(B*3));x(this,"blobs",[]);x(this,"rafId",0);x(this,"destroyed",!1);x(this,"ready",!1);x(this,"dirty",!0);x(this,"onReady");this.canvas=t,this.blobs=i.slice(0,B),this.onReady=n,this.init()}async init(){try{const[t,i]=await Promise.all([St(k.colorMap),St(k.pencilMap)]);if(this.destroyed)return;this.colorImg=t,this.parchImg=i;const n=Math.min(window.devicePixelRatio||1,1.5),a=Math.max(this.canvas.clientWidth||window.innerWidth,1280),r=Math.min(t.naturalWidth,Math.max(1280,Math.round(a*n))),s=Math.round(r*t.naturalHeight/t.naturalWidth);this.canvas.width=r,this.canvas.height=s;const l=this.canvas.getContext("webgl",{antialias:!0,preserveDrawingBuffer:!1});l&&this.setupWebGl(l,t,i)?this.gl=l:this.ctx2d=this.canvas.getContext("2d");const u=performance.now();for(const d of this.blobs)d.curR<d.targetR&&typeof d.delayMs=="number"&&(d.startTime=u+d.delayMs);this.ready=!0,this.dirty=!0,this.scheduleFrame(),this.onReady?.()}catch{this.ready=!1}}setupWebGl(t,i,n){const a=Mt(t,t.VERTEX_SHADER,Yt),r=Mt(t,t.FRAGMENT_SHADER,zt);if(!a||!r)return!1;const s=t.createProgram();if(!s||(t.attachShader(s,a),t.attachShader(s,r),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS)))return!1;t.useProgram(s);const l=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,l),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);const u=t.getAttribLocation(s,"aPos");return t.enableVertexAttribArray(u),t.vertexAttribPointer(u,2,t.FLOAT,!1,0,0),Ft(t,i,0),Ft(t,n,1),t.uniform1i(t.getUniformLocation(s,"uColor"),0),t.uniform1i(t.getUniformLocation(s,"uParch"),1),t.uniform1f(t.getUniformLocation(s,"uAspect"),i.naturalWidth/i.naturalHeight),this.uBlobsLoc=t.getUniformLocation(s,"uBlobs"),this.uCountLoc=t.getUniformLocation(s,"uBlobCount"),this.uTimeLoc=t.getUniformLocation(s,"uTime"),this.uEnergyLoc=t.getUniformLocation(s,"uActiveEnergy"),!0}setBlobs(t){this.blobs=t.slice(0,B),this.dirty=!0,this.ready&&!this.rafId&&this.scheduleFrame()}scheduleFrame(){this.destroyed||this.rafId||(this.rafId=requestAnimationFrame(t=>{this.rafId=0,this.render(t)}))}render(t){if(this.destroyed||!this.ready)return;let i=!1,n=0;const a=Math.min(this.blobs.length,B);for(let r=0;r<a;r++){const s=this.blobs[r];if(s.curR<s.targetR)if(t<s.startTime)i=!0;else{const l=Math.max(0,Math.min(1,(t-s.startTime)/Math.max(1,s.duration)));s.curR=s.targetR*Kt(l),l<1&&(i=!0,n=Math.max(n,Math.sin(l*Math.PI)))}this.flat[r*3]=s.x,this.flat[r*3+1]=s.y,this.flat[r*3+2]=s.curR}if(this.gl){const r=this.gl;r.viewport(0,0,this.canvas.width,this.canvas.height),r.uniform3fv(this.uBlobsLoc,this.flat),r.uniform1i(this.uCountLoc,a),r.uniform1f(this.uTimeLoc,t*.001),r.uniform1f(this.uEnergyLoc,n),r.drawArrays(r.TRIANGLE_STRIP,0,4)}else this.ctx2d&&this.colorImg&&this.parchImg&&this.renderFallback2d(a);this.dirty=!1,(i||this.dirty)&&this.scheduleFrame()}renderFallback2d(t){const i=this.ctx2d,n=this.canvas.width,a=this.canvas.height;i.clearRect(0,0,n,a),i.drawImage(this.parchImg,0,0,n,a),i.save(),i.beginPath();for(let r=0;r<t;r++){const s=this.blobs[r];if(s.curR<=.001)continue;const l=s.x*n,u=s.y*a,d=s.curR*a;i.moveTo(l+d,u),i.arc(l,u,d,0,Math.PI*2)}i.clip(),i.drawImage(this.colorImg,0,0,n,a),i.restore()}destroy(){this.destroyed=!0,this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.gl&&(this.gl.getExtension("WEBGL_lose_context")?.loseContext(),this.gl=null)}}let Y=null,z=null;function Qt(){z&&(z(),z=null),Y&&(Y.destroy(),Y=null)}function ce(e,t){e.querySelector("#btnWmMute")?.classList.toggle("is-muted",t)}function Zt(e,t,i){const n=performance.now(),a=[];for(const s of _t){if(!q(e,s))continue;const l=t.has(s);F.filter(y=>y.biome===s).forEach((y,c)=>{const f=l?260+c*175:0;a.push({x:y.x,y:y.y,targetR:y.revealRadius,curR:l?0:y.revealRadius,startTime:n+f,delayMs:f,duration:1450})}),(Vt[s]??[]).forEach(([y,c,f],m)=>{const p=l?420+m*160:0;a.push({x:y,y:c,targetR:f,curR:l?0:f,startTime:n+p,delayMs:p,duration:1450})})}const r=new Set(e.revealedFarIslets??[]);for(const s of A){if(!r.has(s.index))continue;const l=i.has(s.index),u=l?300:0;a.push({x:s.x,y:s.y,targetR:s.revealRadius,curR:l?0:s.revealRadius,startTime:n+u,delayMs:u,duration:1500})}return a}function te(e){const t=[];for(let i=1;i<=3;i++){const n=i<=e;t.push(`<img class="wm-star ${n?"is-lit":""}" src="${n?K.starLit:K.starEmpty}" alt="" draggable="false" />`)}return t.join("")}function N(e,t,i,n,a){const r=e*1e3,s=t*562.5,l=i*1e3,u=n*562.5,d=l-r,y=u-s,c=Math.hypot(d,y)||1,f=-y/c,m=d/c,p=a%2===0?1:-1,g=Math.min(34,Math.max(16,c*.28))*p,v=Math.min(28,Math.max(12,c*.22))*-p,T=(r+d*.34+f*g).toFixed(1),D=(s+y*.34+m*g).toFixed(1),W=(r+d*.68+f*v).toFixed(1),J=(s+y*.68+m*v).toFixed(1);return`M ${r.toFixed(1)} ${s.toFixed(1)} C ${T} ${D}, ${W} ${J}, ${l.toFixed(1)} ${u.toFixed(1)}`}function ee(e){const t=e.getTotalLength();if(!Number.isFinite(t)||t<12)return[];const i=Math.min(11,t*.12),n=Math.max(8,t-i*2),a=Math.max(4,Math.round(n/16)),r=n/a,s=Math.min(9.5,r*.56),l=[];for(let u=0;u<a;u++){const d=i+u*r+(r-s)*.5,y=d+s,c=e.getPointAtLength(d),f=e.getPointAtLength(d+s*.33),m=e.getPointAtLength(d+s*.67),p=e.getPointAtLength(y);l.push(`M ${c.x.toFixed(1)} ${c.y.toFixed(1)} L ${f.x.toFixed(1)} ${f.y.toFixed(1)} L ${m.x.toFixed(1)} ${m.y.toFixed(1)} L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)}return l}function At(e,t,i,n="",a=""){const r=i==="island"?6.2:4.6,s=i==="island"?3:2.1,l=["wm-route-dot",i==="junction"?"is-junction":"",n].filter(Boolean).join(" ");return`<g${a?` id="${a}"`:""} class="${l}" transform="translate(${(e*1e3).toFixed(1)}, ${(t*562.5).toFixed(1)})"><circle class="wm-route-dot-outer" r="${r}" /><circle class="wm-route-dot-inner" r="${s}" /></g>`}function se(e,t){const i=[],n=new Map,a=lt(e),r=e.activeWorldExpedition??null;let s="",l="",u="";const d=(c,f,m,p="island")=>{n.has(c)||n.set(c,{x:f,y:m,kind:p})};for(const c of _t){if(!q(e,c))continue;const f=F.filter(m=>m.biome===c);for(const m of f)e.completedLevels[m.level]&&d(`lvl-${m.level}`,m.x,m.y,"island");for(let m=0;m<f.length-1;m++){const p=f[m],g=f[m+1],v=t?.fromLevel===p.level&&t?.toLevel===g.level,T=!!e.completedLevels[p.level]&&a>=g.level;if(v)s=`<path id="wmRouteGuidePath" d="${N(p.x,p.y,g.x,g.y,p.level)}" fill="none" stroke="none" />`,l='<g id="wmRouteDashGroup"></g>',u=At(g.x,g.y,"island","is-pending","wmRouteDestDot"),d(`lvl-${p.level}`,p.x,p.y,"island");else if(T){const D=N(p.x,p.y,g.x,g.y,p.level);i.push(`<path d="${D}" class="wm-route-line is-done" />`),d(`lvl-${p.level}`,p.x,p.y,"island"),d(`lvl-${g.level}`,g.x,g.y,"island")}}}Gt.forEach((c,f)=>{const m=F.find(v=>v.level===c.requiredLevel);if(!m||!q(e,c.fromBiome))return;const p=r?.kind==="story"&&r.storyId===c.id,g=jt(e,c.id);if(g||p){const v=N(m.x,m.y,c.x,c.y,100+f*2);i.push(`<path d="${v}" class="wm-route-line is-done is-bridge" />`),d(`lvl-${m.level}`,m.x,m.y,"island"),d(`exp-${c.id}`,c.x,c.y,"junction")}if(g)if(c.toBiome!=="far_waters"){const v=F.find(T=>T.level===c.requiredLevel+1);if(v&&a>=v.level){const T=N(c.x,c.y,v.x,v.y,101+f*2);i.push(`<path d="${T}" class="wm-route-line is-done is-bridge" />`),d(`exp-${c.id}`,c.x,c.y,"junction"),d(`lvl-${v.level}`,v.x,v.y,"island")}}else{const v=A[(e.farWatersSignalIndex??0)%A.length];if(v){const T=N(c.x,c.y,v.x,v.y,101+f*2);i.push(`<path d="${T}" class="wm-route-line is-done is-bridge" />`),d(`exp-${c.id}`,c.x,c.y,"junction")}}}),t&&n.delete(`lvl-${t.toLevel}`);const y=Array.from(n.values()).map(c=>At(c.x,c.y,c.kind)).join("");return`<svg class="wm-routes-svg" viewBox="0 0 1000 562.5" preserveAspectRatio="none" aria-hidden="true">${s}${i.join("")}${l}${y}${u}</svg>`}function ne(e,t){if(t){const l=F.find(d=>d.level===t.fromLevel),u=F.find(d=>d.level===t.toLevel);if(l&&u)return{x:(l.x+u.x)*.5,y:(l.y+u.y)*.5};if(u)return{x:u.x,y:u.y}}const i=e.pendingRevealBiomes?.[0];if(i){const l=F.find(u=>u.biome===i);if(l)return{x:l.x,y:l.y}}const n=e.pendingRevealFarIslets?.[0];if(typeof n=="number"&&A[n])return{x:A[n].x,y:A[n].y};const a=It(e);if(a)return{x:a.x,y:a.y};const r=lt(e),s=rt[r];if(s&&q(e,s.biome))return{x:s.x,y:s.y};if(Pt(e)){const l=A[(e.farWatersSignalIndex??0)%A.length];if(l)return{x:l.x,y:l.y}}return{x:F[0].x,y:F[0].y}}function de(e,t,i,n,a){Qt();const r=[...t.pendingRevealBiomes??[]],s=[...t.pendingRevealFarIslets??[]],l=new Set(r),u=new Set(s),d=It(t),y=lt(t),c=Pt(t),f=t.activeWorldExpedition??null,m=Object.values(t.completedLevels).reduce((o,h)=>o+(h.stars??0),0),p=t.discoveredAnimals.length,g=Ht.length,v=ne(t,a),T=F.map(o=>{if(!q(t,o.biome))return"";const L=t.completedLevels[o.level],$=Tt(t,o.level),E=o.level===y,R=a?.fromLevel===o.level,P=a?.toLevel===o.level,I=!!L,st=L?.stars??0,V=$t(o.level),nt=["wm-island-node",$?"is-playable":"is-upcoming",E?"is-frontier":"",I?"is-done":""].filter(Boolean).join(" "),at=P||R||E&&!a?`<span class="wm-island-flag ${P?"is-pending":R?"is-departing":""}" aria-hidden="true"><span class="wm-flag-ripple"></span><img class="wm-flag-img" src="${k.currentFlag}" alt="" draggable="false" /></span>`:"";return`
      <button
        type="button"
        class="${nt}"
        data-level="${o.level}"
        style="left:${(o.x*100).toFixed(2)}%;top:${(o.y*100).toFixed(2)}%;"
        aria-label="${o.level}. ${V}"
      >
        <span class="wm-island-hit">
          ${at}
        </span>
        <span class="wm-island-caption">
          ${I?`<span class="wm-island-stars">${te(st)}</span>`:""}
          <span class="wm-island-name"><span class="wm-island-num">${o.level}.</span> ${V}</span>
        </span>
      </button>
    `}).join(""),D=d?(()=>{const h=f?.kind==="story"&&f.storyId===d.id?M("map.expeditionResume",{cur:f.stage+1}):M("map.expeditionThreeLandings");return`
          <button
            type="button"
            class="wm-exp-pin is-story"
            data-story-id="${d.id}"
            style="left:${(d.x*100).toFixed(2)}%;top:${(d.y*100).toFixed(2)}%;"
          >
            <span class="wm-pin-glow" aria-hidden="true"></span>
            <img class="wm-pin-img" src="${k.expeditionPin}" alt="" draggable="false" />
            <span class="wm-pin-label">
              <span class="wm-pin-title">${Ut(d.id)}</span>
              <span class="wm-pin-sub">${h}</span>
            </span>
          </button>
        `})():"",W=A[(t.farWatersSignalIndex??0)%A.length],J=c?(()=>{const o=f?.kind==="far_waters",h=o?!!f?.isEdgeEvent:Nt(t),L=o?M("map.expeditionResume",{cur:(f?.stage??0)+1}):M("map.expeditionThreeLandings"),$=h?M("map.farEdgeTitle"):kt(W.index);return`
          <button
            type="button"
            class="wm-exp-pin is-far ${h?"is-edge":""}"
            id="btnFarWatersPin"
            style="left:${(W.x*100).toFixed(2)}%;top:${(W.y*100).toFixed(2)}%;"
          >
            <span class="wm-gulls" aria-hidden="true">
              <span class="wm-gull g1"></span>
              <span class="wm-gull g2"></span>
              <span class="wm-gull g3"></span>
            </span>
            <span class="wm-pin-glow" aria-hidden="true"></span>
            <img class="wm-pin-img" src="${k.farWatersPin}" alt="" draggable="false" />
            <span class="wm-pin-label">
              <span class="wm-pin-title">${$}</span>
              <span class="wm-pin-sub">${L}</span>
            </span>
          </button>
        `})():"";e.innerHTML=`
    <div class="wm-screen ${a?"is-auto-sailing":""}" style="${Xt()}${Ct()}">
      ${qt}
      <header class="wm-top-hud">
        <div class="wm-hud-left">
          <button type="button" class="wm-hud-btn wm-hud-back" id="btnWmBack" aria-label="${M("common.back")}">
            ${Rt.arrowLeft}
            <span class="wm-hud-btn-text">${M("common.menu")}</span>
          </button>
          <div class="wm-hud-pill" title="${M("map.starsTitle")}">
            <img class="wm-hud-pill-star" src="${K.starLit}" alt="" draggable="false" />
            <span>${m}/75</span>
          </div>
        </div>
        <div class="wm-hud-right">
          <button type="button" class="wm-hud-btn wm-hud-deck" id="btnWmDeck">
            ${Rt.paw}
            <span class="wm-hud-btn-text">${p}/${g}</span>
          </button>
          <button type="button" class="wm-hud-icon-btn ${i?"is-muted":""}" id="btnWmMute" aria-label="${M("menu.mute")}">
            <img src="${K.btnSound}" alt="" draggable="false" />
          </button>
        </div>
      </header>

      <div class="wm-viewport" id="wmViewport">
        <div class="wm-stage" id="wmStage">
          <canvas class="wm-canvas" id="wmCanvas"></canvas>
          ${se(t,a)}
          ${T}
          ${D}
          ${J}
        </div>
      </div>

      <div class="wm-toast" id="wmToast" role="status" aria-live="polite"></div>
    </div>
  `;let ct=0,Q=0,H=0,X=0,O=0,b=!1;const dt=e.querySelector(".wm-screen"),ut=e.querySelector("#wmCanvas");if(ut){const o=Zt(t,l,u);Y=new Jt(ut,o,()=>{!a&&(r.length>0||s.length>0)&&(ct=window.setTimeout(()=>{n.onRevealAnimated(r,s)},1200))})}const w=e.querySelector("#wmViewport"),Z=e.querySelector("#wmStage"),G=e.querySelector("#wmToast");let tt=0;const Dt=o=>{G&&(G.textContent=o,G.classList.add("is-visible"),window.clearTimeout(tt),tt=window.setTimeout(()=>{G.classList.remove("is-visible")},2800))},mt=(o,h,L=!1)=>{if(!w||!Z)return;const $=Z.clientWidth,E=Z.clientHeight,R=Math.max(0,Math.min($-w.clientWidth,o*$-w.clientWidth*.5)),P=Math.max(0,Math.min(E-w.clientHeight,h*E-w.clientHeight*.52));w.scrollTo({left:R,top:P,behavior:L?"smooth":"auto"})};requestAnimationFrame(()=>mt(v.x,v.y,!1));const C=()=>{!a||b||(b=!0,window.clearTimeout(Q),window.clearTimeout(H),window.clearTimeout(X),window.clearTimeout(O),n.onStartIsland(a.toLevel))};if(a){const o=e.querySelector("#wmRouteGuidePath"),h=e.querySelector("#wmRouteDashGroup"),L=e.querySelector("#wmRouteDestDot"),$=e.querySelector(`.wm-island-node[data-level="${a.fromLevel}"] .wm-island-flag`),E=e.querySelector(`.wm-island-node[data-level="${a.toLevel}"]`),R=E?.querySelector(".wm-island-flag")??null,P=360,I=180,st=a.dashIntervalMs??220,V=340,nt=950;if(o&&h){const it=ee(o),Lt="http://www.w3.org/2000/svg",at=()=>{b||(L?.classList.remove("is-pending"),L?.classList.add("is-arrived"),S.playTap(),X=window.setTimeout(()=>{if(!b){if(R?.classList.remove("is-pending"),R?.classList.add("is-planting"),E?.classList.add("is-arriving"),S.playStarPop(2),a.stayOnMap){b=!0,dt?.classList.remove("is-auto-sailing");return}O=window.setTimeout(()=>{b||(dt?.classList.add("is-launching"),O=window.setTimeout(C,300))},nt)}},V))};Q=window.setTimeout(()=>{if(b)return;$?.classList.add("is-lifted"),S.playTap();let U=0;const Et=()=>{if(b)return;if(U>=it.length){at();return}const ot=document.createElementNS(Lt,"path");ot.setAttribute("d",it[U]),ot.setAttribute("class","wm-route-dash"),h.appendChild(ot),U%2===0&&S.playBonusTick(Math.min(4,Math.floor(U/2))),U++,H=window.setTimeout(Et,st)};H=window.setTimeout(Et,I)},P)}else X=window.setTimeout(C,500)}let et=!1,_=!1,ft=0,pt=0,ht=0,vt=0;const wt=o=>{if(a&&!b){C();return}w&&(o.pointerType!=="mouse"||o.button!==0||(et=!0,_=!1,ft=o.clientX,pt=o.clientY,ht=w.scrollLeft,vt=w.scrollTop))},yt=o=>{if(!et||!w)return;const h=o.clientX-ft,L=o.clientY-pt;(Math.abs(h)>8||Math.abs(L)>8)&&(_=!0,w.classList.add("is-dragging")),_&&(w.scrollLeft=ht-h,w.scrollTop=vt-L)},j=()=>{et=!1,w?.classList.remove("is-dragging"),window.setTimeout(()=>{_=!1},30)},gt=o=>{w&&Math.abs(o.deltaY)>Math.abs(o.deltaX)&&(w.scrollLeft+=o.deltaY*.9,o.preventDefault())},xt=o=>{if(a&&!b&&(o.key==="Enter"||o.key===" ")){C();return}w&&(document.querySelector(".modal-backdrop, .col-screen")||(o.key==="ArrowRight"&&w.scrollBy({left:160,behavior:"smooth"}),o.key==="ArrowLeft"&&w.scrollBy({left:-160,behavior:"smooth"})))},bt=()=>{mt(v.x,v.y,!1)};w?.addEventListener("pointerdown",wt),window.addEventListener("pointermove",yt),window.addEventListener("pointerup",j),window.addEventListener("pointercancel",j),w?.addEventListener("wheel",gt,{passive:!1}),window.addEventListener("keydown",xt),window.addEventListener("resize",bt),z=()=>{b=!0,window.clearTimeout(tt),window.clearTimeout(ct),window.clearTimeout(Q),window.clearTimeout(H),window.clearTimeout(X),window.clearTimeout(O),w?.removeEventListener("pointerdown",wt),window.removeEventListener("pointermove",yt),window.removeEventListener("pointerup",j),window.removeEventListener("pointercancel",j),w?.removeEventListener("wheel",gt),window.removeEventListener("keydown",xt),window.removeEventListener("resize",bt)},e.querySelector("#btnWmBack")?.addEventListener("click",()=>{a&&!b||(S.playTap(),n.onBackToMenu())}),e.querySelector("#btnWmDeck")?.addEventListener("click",()=>{a&&!b||(S.playTap(),n.onOpenDeck())}),e.querySelector("#btnWmMute")?.addEventListener("click",()=>{n.onToggleMute()}),e.querySelectorAll(".wm-island-node").forEach(o=>{o.addEventListener("click",()=>{if(_)return;if(a&&!b){C();return}const h=Number(o.dataset.level);if(!Number.isFinite(h))return;if(!Tt(t,h)){S.playTap();const E=Ot(t),R=E!==null&&E<h?E:Math.max(1,h-1),P=$t(R);Dt(M("map.needSpecificIsland",{num:R,name:P}));const I=e.querySelector(`.wm-island-node[data-level="${R}"]`);I&&(I.classList.remove("is-nudge"),I.offsetWidth,I.classList.add("is-nudge"));return}const L=rt[y],$=rt[h];if(h===y+1&&L&&$&&L.biome===$.biome){S.playTap(),n.onSailToIsland(y,h);return}S.playTap(),n.onStartIsland(h)})}),e.querySelector(".wm-exp-pin.is-story")?.addEventListener("click",o=>{if(_||a)return;const h=o.currentTarget.dataset.storyId;h&&(S.playTap(),n.onStartStoryExpedition(h))}),e.querySelector("#btnFarWatersPin")?.addEventListener("click",()=>{_||a&&!b||(S.playTap(),n.onStartFarWaters())})}export{Qt as destroyWorldMapView,de as renderWorldMapView,ce as setWorldMapMuted};
