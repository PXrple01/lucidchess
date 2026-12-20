const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./scene-CwLgLLRJ.js","./cine-DuLobpAT.js","./index-HNNhzNbD.js","./index-D5GJcF_U.css","./three.module--T60Npcw.js","./stage-DdIBQ29x.js","./RoomEnvironment-CcK6ysSW.js","./models-1YnXqN8v.js","./RoundedBoxGeometry-7G4N48J4.js","./glb-BUaS7isY.js","./board3d-CnkA0qgu.js","./cine-CUTq1rnE.css","./stormSound-BPqJp-E7.js","./horizon-Dn8HNulR.js","./nightDuel-CRz3e0Yt.js","./tidal-BZ_yezaw.js","./sea-DElr8qVE.js","./ninja-DOUm4qMD.js","./slice-mcd-qhQ4.js"])))=>i.map(i=>d[i]);
import{a8 as Z,_ as M}from"./index-HNNhzNbD.js";import{S as ee,s as V,L,f as te,g as ae,h as ne,r as oe,i as re,j as ie,k as U,e as se}from"./cine-DuLobpAT.js";import{aa as le,J as C,X as B,C as j,t as ce,ab as Q,S as fe,M as K,P as pe,o as ue,p as de,q as me,Y as X,a0 as $,r as he,s as g,ac as ve,Q as I,a6 as be,ad as ye,Z as we,d as xe,j as ge,a2 as ke,a1 as Me,E as qe,ae as Se,N as _e}from"./three.module--T60Npcw.js";import{squarePos as Y}from"./board3d-CnkA0qgu.js";import"./stage-DdIBQ29x.js";import"./RoomEnvironment-CcK6ysSW.js";import"./models-1YnXqN8v.js";import"./RoundedBoxGeometry-7G4N48J4.js";import"./glb-BUaS7isY.js";const Ae=""+new URL("krone-CpjV7PAh.png",import.meta.url).href,Pe=` uniform sampler2D label;
 float tone(vec2 uv) {return texture2D(map,uv).r;}
 void main(){

   vec2 q=vec2(p.x*aspect,p.y);
   vec3 bg=texture2D(tDiffuse,p*.5+.5).rgb;
   bg=mix(bg,printGround(q,bg)*.79,force);
   float lift=smoothstep(.505,.755,time);
   float hit=1.-smoothstep(.166,.29,time);
   float divisor=(1.32-.32*lift+.11*second*hit)*min(1.04,aspect*.67);
   float centerY=anchor*lift;
   vec2 v=(q-vec2(0.,centerY))*vec2(1.,-1.);
   vec2 mid=vec2(508.,196.);
   vec2 local=v*480./divisor;
   vec2 at=mid+local;
   vec2 uv=at/vec2(1024.,384.);
   if(abs(local.y)<158. && at.x>1. && at.x<1023.){
     vec3 ink=texture2D(map,uv).rgb;
     float alpha=smoothstep(.035,.94,ink.r);
     float gold=smoothstep(.23,.71,(ink.r-ink.b)/max(.001,ink.r));
     vec3 ivory=vec3(1.,.959,.841);
     vec3 lit=mix(ivory,accent,gold);
     float polish=1.-smoothstep(.0,.09,abs(.6+v.y*2.9+v.x*.33));
     float grit=hash(floor(at*.95));
     vec2 unit=vec2(1./1024.,1./384.);
     float key=0., shade=0.,back=0.;
     for(int i=0;i<12;i++){
       float a=float(i)*.5235988;
       vec2 n=vec2(cos(a),sin(a));
       key=max(key,tone(uv+n*unit*4.4));
       shade=max(shade,tone(uv+(n*8.-vec2(1.8,5.))*unit));
       back=max(back,tone(uv+(n*3.2-vec2(1.4,6.))*unit));
     }
     vec3 abyss=vec3(.024,.012,.038);
     float fall=1.-smoothstep(.12,.38,abs(q.y-centerY));
     bg*=1.-fall*.32;
     bg=mix(bg,abyss,shade*.82);
     bg=mix(bg,accent*.61,back*.73);
     bg=mix(bg,abyss,key);
     float raised = 1.-tone(uv-vec2(1.,2.)*unit);
     float cut=1.-tone(uv+vec2(.5,2.)*unit);
     lit*=.975+.048*grit-.099*cut;
     lit+=vec3(.21,.21,.16)*raised+.12*polish;
     bg=mix(bg,lit,alpha*mix(1.-gold,1.,second));
   }
   if(caption>0.){
     float fit=min(1.,aspect*.94);
     vec2 st=(q-vec2(0.,centerY-.32*fit))/vec2(.88*fit,.083*fit);
     if(max(abs(st.x),abs(st.y))<1.){
       vec4 sub=texture2D(label,st*.5+.5);
       bg=mix(bg,sub.rgb,sub.a*caption);
     }
   }
   gl_FragColor=vec4(bg,1.);
 }
`,G={temple:{ink:"#ffac35"},express:{ink:"#60ffdf"},will:{ink:"#ff8425",sub:"Niemand bleibt stehen"},shadow:{ink:"#c4afff",sub:"Er hat es nicht kommen sehen"},seal:{ink:"#ff4737",sub:"Versiegelt"},broadside:{ink:"#ffb53b"},ebb:{ink:"#74caff"},riftDark:{ink:"#ff3947"},sunsetDark:{ink:"#61edff"}},De=`
 varying vec2 p;
 void main(){p=position.xy;gl_Position=vec4(p,0.,1.);}`,Ee=`
 uniform sampler2D map,tDiffuse;
 uniform vec3 accent;
 uniform float aspect,force,second,anchor,caption,time;
 varying vec2 p;
 float hash(vec2 v){return fract(sin(dot(mod(v,116.),vec2(35.14,52.74)))*425.18);}
 float noise(vec2 p){
   vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
 }
 mat2 rot(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}

 // Die Papierkante zieht quer durchs Schlussbild. Der unterbrochene
 // Pinselstrich dahinter folgt der Bewegung des jeweiligen Finishers.
 vec3 printGround(vec2 q,vec3 rgb){
   float tick=floor(time*12.);
   float grain=hash(floor(q*411.));
   float grit=noise(q*vec2(4.,54.));
   float a=atan(q.y,q.x);
   float r=length(q);
   float speed=hash(vec2(floor(a*121.),floor(min(tick,5.)/2.)));
   float rake=step(.51+speed*.79,r)*step(.66,speed);
   float pattern=0.;
   float shape=0.;
   vec3 tint=accent;
   #if defined(TEMPLE)
     float waves=length(q*vec2(1.,1.62))+.038*grit-.91*time;
     pattern=.79*step(.81,fract(3.*waves));
     shape=step(.96,fract(3.*waves))*step(.42,grain);
   #elif defined(EXPRESS)
     float track=abs(q.y-.11*q.x);
     pattern=.86*step(abs(track-.455),.042)+.39*step(track,.43)*step(.81,fract(4.*q.x-6.*time));
     shape=step(.94,fract(12.*track+.037*grit))*step(.61,grit);
   #elif defined(RIFTDARK)
     float fracture=abs(q.x-.74*q.y+.38*(noise(vec2(q.y*4.,1.))-.5)+.086*(noise(vec2(q.y*29.,0.))-.5));
     float fork=abs(fracture-.09-.036*sin(q.y*27.));
     pattern=1.-smoothstep(.012,.24,fracture)+.27*step(fork,.007);
     shape=step(fracture,.022+.019*grit)+.6*step(fork,.004);
   #elif defined(EBB) || defined(SUNSETDARK)
     vec2 sun=q+vec2(.55,.14);
     float water=q.y+.1+.23*sin(2.83*q.x+time*3.)+.065*sin(6.3*q.x)+.038*grit;
     pattern=(.26*step(water,0.)+.47*step(.81,fract(9.*water)))*step(water,.23);
     shape=step(abs(water),.023)+.36*step(abs(water+.051),.007);
     #if defined(SUNSETDARK)
       if(water>0. && length(sun)<.68){pattern=.91;tint=vec3(1.,.108,.045);}
     #else
       pattern+=.97*step(length(sun),.67)*step(.56,length(sun-vec2(.064,.12)));
     #endif
   #elif defined(SEAL)
     vec2 st=rot(.21)*q;
     float box=max(abs(st.x),abs(st.y));
     pattern=.65*step(abs(box-.65),.027)+.63*step(abs(box-.73),.013);
     shape=step(.92,fract(4.*r-a/6.283))*step(r,.6);
   #elif defined(WILL)
     float ring=fract((r-.277*time+.017*grit)*4.8);
     pattern=.68*step(.78,ring)*max(.05,1.-r*.55);
     shape=step(.95,ring)*step(.46,grit);
   #elif defined(BROADSIDE)
     float ash=noise(q*vec2(6.,16.)+2.6*grit);
     pattern=step(.45,ash)*(.54+.24*ash)+.2*step(.72,ash);
     shape=pow(abs(cos(a*5.+.3)),69.)*.79;
   #elif defined(SHADOW)
     pattern=.97*step(length(q-vec2(.31,.1)),.66)*step(.56,length(q-vec2(.18,.21)));
     shape=step(abs(q.y-.38*q.x),.007)+.44*step(abs(q.y-.38*q.x+.15),.012);
   #endif
   float lum=dot(rgb,vec3(.3,.59,.11));
   float screen=length(fract(rot(.67)*q*81.)-.5);
   float dots=step(screen,.34*lum);
   vec3 black=vec3(.012,.009,.023);
   vec3 paper=black+.095*lum+.12*dots;
   paper+=tint*pattern*(.3+.49*grit+.18*grain);
   paper+=vec3(.94,.88,.69)*shape*.8;
   paper+=mix(tint,vec3(.97,.91,.72),step(.94,speed))*rake*.58;
   return paper*(.84+.16*grain);
 }
`;function Te(e){const t=document.createElement("canvas");t.width=2048,t.height=192;const n=t.getContext("2d");n.font='900 110px "DejaVu Sans", sans-serif',n.textAlign="center";const r=e.toLocaleUpperCase("de"),a=Math.min(2020,n.measureText(r).width+100);return n.fillStyle="#08060d",n.fillRect(1024-a/2,12,a,168),n.fillStyle="#fff5de",n.fillText(r,1024,135,a-85),new j(t)}async function Re(e,t,n=G[t].sub){const r=await new le().loadAsync(Ae);r.flipY=!1;const a={tDiffuse:{value:null},map:{value:r},label:{value:n?Te(n):null},accent:{value:new C(G[t].ink).convertLinearToSRGB()},anchor:{value:.512},aspect:{value:1},force:{value:0},second:{value:0},caption:{value:0},time:{value:0}},i=new ee(new B({uniforms:a,defines:{[t.toUpperCase()]:1},depthTest:!1,depthWrite:!1,vertexShader:De,fragmentShader:Ee+Pe}));e.addPass(i),i.enabled=!1;const o=(l,s,f)=>{i.enabled=s>=0,i.enabled&&(f&&(s=1),a.force.value=1-ce.smootherstep(s,.48,.74),a.second.value=+(s>=.166),a.caption.value=n?V(s,.72,.83):0,a.aspect.value=l,a.time.value=Math.min(1,s))};return o.dispose=()=>{r.dispose(),a.label.value?.dispose(),i.dispose()},o}const He=["will","shadow","seal","broadside","ebb","riftDark","sunsetDark","temple","express"],H={temple:()=>M(()=>import("./scene-CwLgLLRJ.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]),import.meta.url).then(e=>e.belfry),express:()=>M(()=>import("./scene-CwLgLLRJ.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]),import.meta.url).then(e=>e.midnight),riftDark:()=>M(()=>import("./nightDuel-CRz3e0Yt.js"),__vite__mapDeps([14,1,2,3,4,5,6,7,8,9,10,11,13,12]),import.meta.url).then(e=>e.riftDark),sunsetDark:()=>M(()=>import("./nightDuel-CRz3e0Yt.js"),__vite__mapDeps([14,1,2,3,4,5,6,7,8,9,10,11,13,12]),import.meta.url).then(e=>e.sunsetDark),broadside:()=>M(()=>import("./tidal-BZ_yezaw.js"),__vite__mapDeps([15,1,2,3,4,5,6,7,8,9,10,11,13]),import.meta.url).then(e=>e.broadside),ebb:()=>M(()=>import("./tidal-BZ_yezaw.js"),__vite__mapDeps([15,1,2,3,4,5,6,7,8,9,10,11,13]),import.meta.url).then(e=>e.ebb),will:()=>M(()=>import("./sea-DElr8qVE.js"),__vite__mapDeps([16,1,2,3,4,5,6,7,8,9,10,11]),import.meta.url).then(e=>e.will),shadow:()=>M(()=>import("./ninja-DOUm4qMD.js"),__vite__mapDeps([17,1,2,3,4,5,6,7,8,9,10,11,18]),import.meta.url).then(e=>e.shadow),seal:()=>M(()=>import("./ninja-DOUm4qMD.js"),__vite__mapDeps([17,1,2,3,4,5,6,7,8,9,10,11,18]),import.meta.url).then(e=>e.seal)},W=new Map;function D(e,t,n){if(W.has(e))return W.get(e);const r=document.createElement("canvas");r.width=r.height=t,n(r.getContext("2d"),t);const a=new j(r);return a.colorSpace=fe,W.set(e,a),a}const z={cloud:()=>D("cloud",256,(e,t)=>{const n=[[.3,.6,.17],[.46,.47,.22],[.64,.52,.19],[.77,.62,.13],[.2,.67,.11],[.52,.64,.18]],r=a=>{e.beginPath(),n.forEach(([i,o,l])=>(e.moveTo(i*t+l*t+a,o*t),e.arc(i*t,o*t,l*t+a,0,7)))};e.save(),e.beginPath(),e.rect(0,0,t,t*.74),e.clip(),e.fillStyle="#1b1a24",r(5),e.fill(),e.fillStyle="#ffffff",r(0),e.fill(),e.globalCompositeOperation="source-atop",e.fillStyle="#b9d3ee",e.fillRect(0,t*.63,t,t),e.restore()}),star:()=>D("star",64,(e,t)=>{e.translate(t/2,t/2),e.fillStyle="#ffffff",e.beginPath();for(let n=0;n<8;n++){const r=n*Math.PI/4,a=n%2?t*.1:t*.48;e.lineTo(Math.cos(r)*a,Math.sin(r)*a)}e.fill()}),leaf:()=>D("leaf",64,(e,t)=>{e.translate(t/2,t/2),e.rotate(.6),e.fillStyle="#ffffff",e.beginPath(),e.ellipse(0,0,t*.42,t*.18,0,0,7),e.fill(),e.strokeStyle="rgba(0,0,0,.35)",e.lineWidth=2,e.beginPath(),e.moveTo(-t*.4,0),e.lineTo(t*.4,0),e.stroke()}),dot:()=>D("dot",64,(e,t)=>{const n=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,255,255,.6)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,t,t)}),drop:()=>D("drop",64,(e,t)=>{e.fillStyle="#10131a",e.beginPath(),e.arc(t/2,t/2,t*.42,0,7),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(t/2,t/2,t*.36,0,7),e.fill(),e.fillStyle="#bfe4ff",e.beginPath(),e.arc(t/2+t*.08,t/2+t*.1,t*.18,0,7),e.fill()})};let P=null;function J(){if(P)return P;const e=new Uint8Array([72,72,72,255,152,152,152,255,232,232,232,255]);return P=new Se(e,3,1),P.minFilter=P.magFilter=_e,P.needsUpdate=!0,P}function Ne(e,t=null){const n=new Map;e.traverse(r=>{if(!r.isMesh||!r.material)return;let a=!1;for(let o=r;o;o=o.parent)o.userData?.code&&(a=o.userData.code[0]==="b");const i=o=>{if(!o.isMeshStandardMaterial||o.transparent)return o;const l=`${o.uuid}|${a}`;if(!n.has(l)){const s=o.color.clone();a&&o.map&&s.setRGB(.2,.17,.16),t&&t(s,o),n.set(l,new Q({color:s,map:o.map||null,gradientMap:J()}))}return n.get(l)};r.material=Array.isArray(r.material)?r.material.map(i):i(r.material),r.userData.sharedMat=!1})}z.puff=()=>D("puff",128,(e,t)=>{const n=[[.5,.42,.24],[.32,.55,.19],[.68,.56,.2],[.5,.66,.2],[.36,.36,.14],[.66,.36,.15]],r=(a,i=0,o=0)=>{e.beginPath(),n.forEach(([l,s,f])=>(e.moveTo((l+i)*t+f*t+a,(s+o)*t),e.arc((l+i)*t,(s+o)*t,f*t+a,0,7)))};e.fillStyle="#1a1722",r(3.5),e.fill(),e.fillStyle="#aaa1c2",r(0),e.fill(),e.save(),r(0),e.clip(),e.fillStyle="#ffffff",r(0,-.045,-.055),e.fill(),e.restore()});const Ce=e=>new Q({color:e,gradientMap:J()});z.disc=()=>D("disc",128,(e,t)=>{e.fillStyle="#16131c",e.beginPath(),e.arc(t/2,t/2,t*.48,0,7),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(t/2,t/2,t*.44,0,7),e.fill()});function je(e,t){const n=new Set;for(const a of t)a.traverse(i=>i.isMesh&&n.add(i));for(const a of n)a.material=Array.isArray(a.material)?a.material.map(i=>i.clone()):a.material.clone();const r=new Map;return e.traverse(a=>{if(!(!a.isMesh||n.has(a)||a.layers.mask===1<<L))for(const i of[a.material].flat())i?.color&&!r.has(i)&&r.set(i,i.color.clone())}),a=>r.forEach((i,o)=>o.color.copy(i).multiplyScalar(a))}function Qe(e){const t=e.G.getWorldQuaternion(new I).invert(),n=[...e.tiles].map(([a,i])=>({sq:a,mesh:i,pos:i.position.clone(),quat:i.quaternion.clone(),w:i.getWorldPosition(new g).setY(0)})),r=new Map(n.map(a=>[a.sq,a]));return{list:n,at:a=>r.get(a),reset(){for(const a of n)a.mesh.position.copy(a.pos),a.mesh.quaternion.copy(a.quat),a.mesh.scale.set(1,1,1),a.mesh.visible=!0,a.mesh.layers.set(U)},pose(a,i=0,o=null,l=null,s=0){const f=a.mesh;f.position.copy(a.pos),f.position.y+=i,o&&f.position.add(o.clone().applyQuaternion(t)),f.quaternion.copy(a.quat),l&&s&&Le(f,l,s),f.layers.set(Math.abs(i)>.004||Math.abs(s)>.01?0:U)}}}function Ke(e,t,{color:n=9071184,geo:r=new ye(1,0),g:a=9.8,floor:i=0,life:o=3}={}){const l=new be(r,Ce(n),Math.max(1,t.length));l.frustumCulled=!1,l.castShadow=!0,e.add(l);const s=new we,f=new I,u=new qe,d=new g,w=new g;function m(q){t.forEach((p,_)=>{const c=q-p.at,v=p.life??o;if(c<0||c>v){l.setMatrixAt(_,s.compose(d.set(0,-50,0),f.identity(),w.setScalar(0)));return}const x=i+p.size*.6,b=p.v.y,h=(b+Math.sqrt(b*b+2*a*Math.max(0,p.o.y-x)))/a;let S=c;if(c<h)d.set(p.o.x+p.v.x*c,p.o.y+b*c-.5*a*c*c,p.o.z+p.v.z*c);else{const k=c-h,R=(a*h-b)*.33,E=.5*(1-Math.exp(-k*3))/3;d.set(p.o.x+p.v.x*(h+E),x+Math.max(0,R*k-.5*a*k*k),p.o.z+p.v.z*(h+E)),S=h+(1-Math.exp(-k*2.5))*.4}u.set(p.spin.x*S,p.spin.y*S,p.spin.z*S),f.setFromEuler(u),w.setScalar(p.size*(1-V(c,v-.4,v))),p.stretch&&w.multiply(p.stretch),l.setMatrixAt(_,s.compose(d,f,w))}),l.instanceMatrix.needsUpdate=!0}return m(-1),{mesh:l,update:m}}const Xe=(e,t=.35)=>e<-.05?0:e<t?Math.sin(Math.PI*V(e,-.05,t)):-Math.sin((e-t)*14)*Math.exp(-(e-t)*6)*.2;function $e(e,t,n=.03){const r=a=>a<e?a:a<e+t?e+(a-e)*n:e+t*n+(a-e-t);return r.real=a=>a<e?a:a<e+t*n?e+(a-e)/n:a-t*n+t,r}function Je(e,{n:t,tex:n=z.dot(),color:r=16777215,size:a=.06,opacity:i=1,additive:o=!1}){const l=new ue,s=new Float32Array(t*3);l.setAttribute("position",new de(s,3));const f=new me({map:n,color:r,size:a,transparent:!0,opacity:i,depthWrite:!1,alphaTest:o?0:.35,blending:o?X:$}),u=new he(l,f);return u.layers.set(L),u.frustumCulled=!1,e.add(u),{pts:u,mat:f,write:(d,w,m,q)=>s.set([w,m,q],d*3),hide:d=>s.set([0,-99,0],d*3),done:()=>l.attributes.position.needsUpdate=!0}}function Ze(e,t,{color:n=16777215,scale:r=1,opacity:a=1,additive:i=!1,fx:o=!0}={}){const l=new ke({map:t,color:n,transparent:!0,opacity:a,depthWrite:!1,blending:i?X:$}),s=new Me(l);return s.scale.setScalar(r),o&&s.layers.set(L),e.add(s),s}function et(e,t,n=.08,r=8,a=1){if(e<t)return new g;const i=Math.exp(-(e-t)*r)*n,o=(e-t)*60;return new g(Math.sin(o*1.7+a)*i,Math.sin(o*2.3+a*2)*i,Math.sin(o*1.1+a*3)*i*.5)}function tt(e,t,n,r,{lift:a=0}={}){const i=new g().crossVectors(new g(0,1,0),n).normalize(),o=se.in2(r)*Math.PI*.5;e.position.copy(t).addScaledVector(n,Math.sin(o)*.32).setY(t.y+a+Math.sin(o)*.12-(1-Math.cos(o))*.02),e.quaternion.premultiply(new I().setFromAxisAngle(i,o))}const N=new I;function Le(e,t,n){e.parent.getWorldQuaternion(N).invert();const r=t.clone().applyQuaternion(N).normalize();e.quaternion.premultiply(new I().setFromAxisAngle(r,n))}function at(e,t){const n=t.clone().project(e);return{x:(n.x*.5+.5)*100,y:(-n.y*.5+.5)*100}}function Ie(e,t,n){let r;try{r=new Z(e)}catch{return null}if(!r.isCheckmate())return null;const a=t?.color||(r.turn()==="w"?"b":"w");if(n&&a!==n)return null;const i=a==="w"?"b":"w",o=r.board().flat().find(f=>f&&f.type==="k"&&f.color===i)?.square,l=o?r.attackers(o,a):[],s=l.includes(t?.to)?t.to:l[0];return!o||!s?null:{chess:r,color:a,opp:i,kingSq:o,attSq:s,fullmove:Number(e.split(" ")[5])||1}}async function nt(e,{fen:t,move:n,myColor:r,reduced:a=!1,lite:i=!1}){const o=Ie(t,n,r);if(!o||!H[e])return!1;const l=await H[e](),s=te({dark:!0,lite:i,dof:!1,bloom:[.5,.4,1]});if(!s)return!1;let f,u;try{const{scene:d,camera:w,U:m}=s,{board:q,G:p,M:_,W:c,pieceAt:v}=await ae(s,{fen:t,orientation:o.color}),x=v(o.kingSq),b=v(o.attSq);if(!x||!b)throw new Error("Figur fehlt");const h=c(Y(o.kingSq)),S=c(Y(o.attSq)),k=h.clone().sub(S).setY(0).normalize(),R=new g(-k.z,0,k.x);R.z<0&&R.negate();const E=p.children.filter(y=>y.userData.code);m.uInkStr.value=1,m.uInk.value=1,m.uPaper.value=0,m.uVig.value=.45,m.uInkCol.value.set(.03,.025,.04),d.environmentIntensity=.35;const F=new ve(13159664,3812388,.85);d.add(F),f=await Re(s.composer,e);const O={...o,move:n,title:f,cine:s,hemi:F,scene:d,camera:w,U:m,G:p,M:_,W:c,pieceAt:v,tiles:q.tiles,pieces:E,king:x,att:b,K:h,P:S,d:k,s:R,mid:h.clone().lerp(S,.5),lite:i,reduced:a,...re(),R:oe(o.kingSq.charCodeAt(0)*31+o.attSq.charCodeAt(1)),home:new Map(E.map(y=>[y,{pos:y.position.clone(),quat:y.quaternion.clone(),scale:y.scale.clone()}])),reset(y=E){for(const A of y){const T=O.home.get(A);T&&(A.position.copy(T.pos),A.quaternion.copy(T.quat),A.scale.copy(T.scale),A.visible=!0)}},aim:(y,A,T)=>ne(w,y,A,T),local:y=>p.worldToLocal(y.clone())};return u=await l(O),s.shadows(d,y=>!i||y.parent===x||y.parent===b),u.apply(0,{still:!1}),await s.compile(),u.apply(u.still,{still:!0}),await s.compile(),u.apply(0,{still:!1}),await ie({kind:`anime cine-${e}`,cine:s,duration:u.duration,fade:.45,still:u.still,apply:u.apply,html:u.html||"",live:u.live,reduced:a,cues:u.cues||[]})}catch(d){throw s.dispose(),d}finally{f?.dispose(),u?.dispose?.()}}function ot(e,t=.8,n=.95){const{K:r,d:a,pieces:i,king:o,att:l}=e,s=i.filter(c=>c!==o&&c!==l).map(c=>c.getWorldPosition(new g)),f=c=>Math.abs(c.x)<3.72&&Math.abs(c.z)<3.72,u=c=>s.reduce((v,x)=>v+(x.distanceTo(c)<.42?1:0),0);let d=null;for(const c of[0,.785,-.785,1.571,-1.571,2.356,-2.356,3.1416]){const v=a.clone().applyAxisAngle(new g(0,1,0),c),x=r.clone().addScaledVector(v,-t),b=r.clone().addScaledVector(v,n),h=(f(x)?0:10)+(f(b)?0:10)+u(x)*3+u(b)*3+Math.abs(c)*.5;(!d||h<d.score)&&(d={e:v,score:h})}const w=d.e;let m=new g(-w.z,0,w.x);const q=c=>s.reduce((v,x)=>{const b=x.clone().sub(r),h=b.dot(c);return v+(h>.3&&h<3&&Math.abs(b.dot(w))<.6+h*.35?1:0)},0),p=q(m),_=q(m.clone().negate());return(_<p||_===p&&m.z<0)&&m.negate(),{d:w,s:m}}function rt(e,t){let n=0;for(;n<t.length-1&&e>=t[n+1];)n++;const r=t[n],a=t[n+1]??r+1;return{i:n,k:V(e,r,a)}}function it(e,{top:t,horizon:n,bottom:r=n,radius:a=34}){const i=new B({uniforms:{uTop:{value:new C(t)},uHor:{value:new C(n)},uBot:{value:new C(r)}},vertexShader:"varying vec3 vP; void main() { vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uTop, uHor, uBot; varying vec3 vP;
      void main() {
        float y = vP.y;
        vec3 c = y > 0.0 ? mix(uHor, uTop, smoothstep(0.0, 0.55, y)) : mix(uHor, uBot, smoothstep(0.0, 0.25, -y));
        gl_FragColor = vec4(c, 1.0);
      }`,side:xe,depthWrite:!1}),o=new K(new ge(a,32,16),i);return o.layers.set(L),o.renderOrder=-10,e.add(o),e.fog=null,o}function st(e,t,n,{width:r=.12,y:a=.02}={}){const i=new B({uniforms:{uA:{value:0},uW:{value:r},uCol:{value:new C(n)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uA, uW; uniform vec3 uCol; varying vec2 vUv;
      void main() {
        float r = length(vUv - 0.5) * 2.0;
        float ring = step(1.0 - uW, r) * step(r, 1.0);
        float inner = step(r, 1.0) * 0.12 * r;
        float a = uA * max(ring, inner);
        if (a < 0.01) discard;
        gl_FragColor = vec4(uCol, a);
      }`,transparent:!0,depthWrite:!1}),o=new K(new pe(2,2),i);return o.rotation.x=-Math.PI/2,o.position.copy(t).setY(a),o.layers.set(L),e.add(o),{mesh:o,set(l,s){o.scale.setScalar(Math.max(.001,l)),i.uniforms.uA.value=s,o.visible=s>.01}}}export{He as STYLES,z as TEX,Xe as bump,D as canvasTex,je as focusDim,st as groundRing,Je as particles,nt as playAnimeFinisher,Le as rotW,et as shakeAt,Ke as shards,rt as shot,it as skyDome,Ze as sprite,ot as strikeAxis,Qe as tileRig,$e as timeWarp,at as toScreen,Ce as toonMat,Ne as toonify,tt as topple};
