import{L as H,e as Y0,s as E,r as N0}from"./cine-DYhJXADE.js";import{shakeAt as C0}from"./core-DrRwzR5L.js";import{m as Q0,c as U0,k as q0}from"./mateBoard-BYrwTEWT.js";import{s as _0,ar as K0,S as j0,X as $,ba as O0,P as K,G as Y,n as J,i as b0,a6 as h0,ae as G0,J as l0,t as r0,M as c0,B as m0,a1 as $0,a2 as H0,Y as x0,z as Z0,bd as J0,C as E0,T as O,k as W,L as tt,V as L0,j as a0,H as et,I as D0,p as ot,y as nt,o as at,_ as st,Z as F0,bf as it,v as R0}from"./three.module-D-pc-FX9.js";import{m as rt}from"./glb-Cc3v7key.js";import{bO as ct,aC as lt}from"./index-DhN7myv4.js";import{i as ft}from"./stormSound-CxxOk_Pq.js";import"./stage-BgQqhRBC.js";import"./RoomEnvironment-DzQEa3Q2.js";import"./models-COxyulb6.js";import"./RoundedBoxGeometry-C_Xeiu8J.js";import"./board3d-CqKgHiM9.js";import"./mateTitle-MAusfNRg.js";import"./horizon-DX-4vq1v.js";const pt=""+new URL("panoramas-DTJ8OAyU.webp",import.meta.url).href,P=(...r)=>new _0(...r),G=(r,a,s)=>Y0.smooth(E(r,a,s));function L(r,a,s,t,i,o){const c=s.isMaterial?s:new J({color:s,fog:!1}),f=new c0(a,c);return f.position.set(t,i,o),f.layers.set(H),r.add(f),f}function T(r,a,s,t,i,o,c,f){return L(r,new m0(o,c,f),a,s,t,i)}function y0(r,a,s){const t=document.createElement("canvas");t.width=r,t.height=a,s(t.getContext("2d"));const i=new E0(t);return i.colorSpace=j0,i.anisotropy=4,i}async function dt(r,a){const s=await new K0().loadAsync(pt);s.colorSpace=j0;const t={art:{value:s},frame:{value:new O0},gain:{value:1}},i=L(r.scene,new K(2,2),new $({uniforms:t,depthWrite:!1,vertexShader:`varying vec2 p;
      void main(){p=position.xy;gl_Position=vec4(p,.999999,1.);}`,fragmentShader:`varying vec2 p;
      uniform vec4 frame;
      uniform sampler2D art;
      uniform float gain;
      void main(){
        vec2 uv=frame.xy+p*frame.zw;
        vec3 c=texture2D(art,uv).rgb;
        float falloff=smoothstep(-.85,.27,p.y);
        gl_FragColor=vec4(c*(.27+.73*falloff)*gain,1.);
      }`}),0,0,0);return i.frustumCulled=!1,i.renderOrder=-20,(o,c)=>{const f=Math.min(.497,r.camera.aspect*.162);t.frame.value.set(.5+(.498-f)*o,a?.245:.753,f,.239),t.gain.value=c}}function z0(r,a,s,t,i,o){const c=new $0(new H0({color:o,blending:x0,depthWrite:!1,fog:!1,map:y0(128,128,f=>{const n=f.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"white"),n.addColorStop(.21,"#ffffff65"),n.addColorStop(1,"#ffffff00"),f.fillStyle=n,f.fillRect(0,0,128,128)})}));return c.position.set(a,s,t),c.scale.setScalar(i),c.layers.set(H),r.add(c),c}function mt(){const r=new Z0;r.moveTo(0,-.49);for(let a=-3;a<=3;a++){const s=a*.71,t=.55-Math.abs(a)*.063;for(const[i,o]of[[-.36,.29],[-.26,.67],[-.14,.59],[0,1],[.14,.59],[.26,.67],[.36,.29]])r.lineTo(Math.sin(s+i)*o*t,Math.cos(s+i)*o*t)}return r.lineTo(.027,-.49),new J0(r)}function ut(r,a){const s=(r.lite?52:104)*(a?9:1),t=N0(731),i=new J({side:b0,fog:!1,transparent:a,depthWrite:!a,opacity:a?.39:1}),o=new h0(a?new K:mt(),i,s);o.layers.set(H),o.frustumCulled=!1,r.scene.add(o);const c=new G0,f=Array.from({length:s},(n,e)=>{const p=a?[7593438,2982282,12447729]:[14297371,16730638,9640481,16752419];return o.setColorAt(e,new l0(p[e%p.length])),{x:t()*18,y:t()*10,z:t()*14-10.7,a:t()*6.28,size:.06+t()*.24}});return(n,e,p,u)=>{o.position.set(p,0,u);for(const[h,x]of f.entries()){if(a){const b=r0.euclideanModulo(x.y-n*(8.2+x.size*31),10);c.position.set(x.x-9+b*.21,b-1,x.z),c.rotation.z=u?-.52:-.21,c.scale.set(.008,x.size*1.1,1)}else{const b=x.a+n*1.95,k=(x.x+.64*n+e*4.7)%18-9;c.position.set(k+.28*Math.sin(b),(x.y+20-.73*n+.18*Math.sin(2*b)+e*1.6)%10-1,x.z+.42*Math.cos(b)),c.rotation.set(b,.8*Math.cos(b),x.a+.7*n+e*4),c.scale.setScalar(x.size*(.75+.23*Math.cos(b)))}c.updateMatrix(),o.setMatrixAt(h,c.matrix)}o.instanceMatrix.needsUpdate=!0}}function vt(r,a,s){const t=new $({uniforms:{...a,black:{value:+(r.king.userData.code[0]==="b")},edge:{value:-1}},defines:s?{TICKETS:1}:{},vertexShader:`varying vec3 p,n;
      void main(){
        n=normalMatrix*normal;
        p=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 p,n;
      uniform vec2 crown;
      uniform float edge,black,surge,flare;
      float hash(vec2 p) {return fract(sin(dot(p,vec2(73.1,317.73)))*42751.74);}
      float joints(vec2 uv) {
        vec2 d=vec2(4.);
        for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
          vec2 b=vec2(float(i),float(j)), id=floor(uv)+b;
          vec2 v=b+.08+.84*vec2(hash(id),hash(id+23.))-fract(uv);
          float r=dot(v,v);
          d=vec2(min(d.x,r),min(d.y,max(d.x,r)));
        }
        return sqrt(d.y)-sqrt(d.x);
      }
      void main(){
        vec3 N=normalize(n);
        float a=dot(N,normalize(vec3(-.67,.67,.26)));
        float rim=1.-abs(N.z);
        vec3 c=mix(vec3(.39,.55,.72),vec3(.039,.032,.089),black)*(.25+.69*step(-.15,a)+1.15*step(.62,a));
        c+=vec3(.49,.74,.96)*(.17*step(.59,rim)+.36*step(.87,rim)+.45*step(.974,a));
        vec2 local=p.xz-crown;
        vec2 uv=vec2(atan(local.x,local.y)*.262,p.y);
        #ifdef TICKETS
          float blade=p.y-edge+.14*hash(floor(uv*vec2(13.,10.)))+.072*sin(uv.x*33.);
          if(blade<0.) discard;
          c+=vec3(.055,.91,.76)*(.29*step(.14,-N.x)+.62*step(.68,rim)+surge*(.34+.42*rim));
          c+=vec3(1.,.04,.018)*smoothstep(.42,.71,N.x)*(.24+.93*flare);
          c+=vec3(.46,3.8,2.1)*(1.-smoothstep(.017,.062,blade));
        #else
          c+=vec3(1.34,.49,.06)*(.21*step(.29,-N.x)+.56*step(.62,rim)+.54*step(.71,-N.x));
          float d=joints(uv*5.7+.033*sin(uv.yx*115.));
          float g=smoothstep(-.08,.1,edge-p.y+.11*sin(23.*uv.x));
          c+=vec3(1.54,.48,.052)*(surge*(.08+.39*rim)+g*(.28*exp(-9.*d)+2.4*(1.-smoothstep(.012,.053,d))));
        #endif
        gl_FragColor=vec4(c,1.);
      }`});return r.king.traverse(i=>{i.isMesh&&(i.material=t)}),i=>{t.uniforms.edge.value=i}}function ht(r,a,s){const t=a.center,i=new $({defines:s?{STATION:1}:{},uniforms:{t:{value:0}},vertexShader:`varying vec3 p;
      void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      uniform float t;
      varying vec3 p;
      float hash(vec2 p){return fract(sin(dot(p,vec2(79.2,41.9)))*29253.5);}
      void main(){
        vec2 v=p.xz;
        float seam=fract(v.y*1.77);
        float id=floor(v.y*1.77);
        float grain=hash(floor(v*vec2(1.7,99.)));
        float slat=.43+.31*hash(vec2(id,3.))+grain*.22;
        float strip=step(.02,seam)*step(seam,.985);
        float trim=step(.962,seam);
        vec3 base,light;
        #ifdef STATION
          base=vec3(.007,.027,.039);light=vec3(.06,.32,.29);
          float drift=hash(floor(v*vec2(.38,49.)+vec2(.09*t,.0)));
          float glare=exp(-1.32*abs(abs(v.x)-4.5+.73*drift));
          base+=glare*vec3(.24,.007,.015)*(.13+.77*drift);
          float margin=abs(v.y+6.32);
          if(margin<.052 || (margin<.26 && fract(v.x*1.38)<.65))base=vec3(.68,.27,.024);
        #else
          base=vec3(.068,.014,.025);light=vec3(.61,.17,.036);
          base+=vec3(.21,.059,.013)*exp(-.39*abs(v.x+3.))*(.21+.63*grain);
        #endif
        vec3 rgb=slat*(base*strip+light*trim*.34);
        rgb*=.32+.68*smoothstep(3.41,6.52,length(v));
        if(p.y<.34)rgb=vec3(.008,.003,.013)+light*step(.327,abs(p.y))*.39;
        gl_FragColor=vec4(rgb,1.);
      }`}),o=new Y;o.position.set(t.x,-.38,t.z),r.scene.add(o),T(o,i,0,-.37,0,15,.74,13.7);for(const c of[-6.9,-4.56,4.56,6.9])for(const f of[-6.3,6.3])T(o,1380129,c,-3.93,f,.49,6.84,.49),T(o,s?2512217:9970713,c,-1.05,f,.61,.163,.61);return c=>{i.uniforms.t.value=c}}const B=Math.PI,xt=(...r)=>new _0(...r),o0=0,A=1,d0=2,u0=3,B0=4,yt=5,gt=6;function wt(r){const a=document.createElement("canvas");a.width=a.height=768;const s=a.getContext("2d");function t(c,f,n){s.strokeStyle=c,s.lineWidth=f,s.stroke(new Path2D(n))}s.fillStyle="#cc0000",s.fill(new Path2D("M192 406 A207 207 0 1 0 564 239 A247 247 0 0 1 192 406")),t("#ae0000",5,"M236 518 A223 223 0 1 1 513 535");for(let c=0;c<32;c++)s.save(),s.translate(384,350),s.rotate(c*B/16),s.fill(new Path2D(c%4?"M0 -253L7 -232L0 -222L-7 -232Z":"M0 -290L11 -234L0 -217L-11 -234Z")),s.restore();for(const c of[0,768]){s.save(),s.translate(c,0),c&&s.scale(-1,1);for(let f=0;f<3;f++){s.translate(0,49),s.fillStyle="#000000";const n="M-8 482Q85 461 91 409Q105 484 64 510Q184 436 275 498Q221 487 211 522Q309 500 401 577L404 801H-8Z";s.fill(new Path2D(n)),t("#e10000",7,n),t("#a20000",4,"M-1 509Q72 471 89 450M142 493Q181 481 203 490M253 534L349 570")}s.restore()}s.fillStyle="black",s.fillRect(44,178,680,269),t("#d40000",7,"M0 164H768M0 454H768M22 179H746V432H22Z"),s.font='italic 900 184px "DejaVu Serif",serif',s.textAlign="center",s.fillStyle="#00ff00",s.fillText(r,379,374,628);const o=new E0(a);return o.anisotropy=4,o}function Mt(r){return new $({uniforms:{mark:{value:wt(r)},reveal:{value:0},strike:{value:0}},vertexShader:`
      attribute float kind;
      varying vec3 p,n,eye;
      varying float alloy;
      void main(){
        p=position;
        n=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
        alloy=kind;
        vec4 world=modelMatrix*vec4(p,1.);
        eye=cameraPosition-world.xyz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`
      varying vec3 p,n,eye;
      varying float alloy;
      uniform sampler2D mark;
      uniform float reveal,strike;
      void main(){
        vec3 N=normalize(n),V=normalize(eye);
        float key=dot(N,vec3(-.72,.59,.36));
        float stripe=dot(reflect(-V,N),vec3(-.74,.34,.57));
        float edge=1.-max(0.,dot(N,V));
        float brush=sin(130.*p.x+sin(25.*p.y+11.*p.z)*2.)*sin(165.*p.y+90.*p.z);
        vec3 sun=vec3(1.,.51,.112);
        vec3 moon=vec3(.09,.27,.54);
        float light=.18+.49*step(.06,key)+.46*step(.55,key);
        float gleam=.23*step(.69,stripe)+.66*step(.92,stripe)+.54*step(.963,stripe);
        vec3 gild=vec3(.04,.012,.009)+sun*(.87*light*light+gleam*2.7+.23*edge);
        vec3 c=vec3(.007,.009,.023)+vec3(.026,.109,.099)*light;
        c+=sun*(.081*step(.61,key)+.17*gleam);
        c+=moon*step(.83,N.x)*.24;
        if(alloy>5.5){
          float az=atan(p.x,p.z)+.22;
          if(p.y<.56 && p.y>.13){
            float leaf=p.y-.25-.16*pow(1.-abs(fract(az*4.138)-.5)*2.,.6);
            float aa=min(.026,.45*fwidth(leaf));
            float gilt=1.-smoothstep(.007-aa,.009+aa,abs(leaf));
            gilt+=.44*(1.-smoothstep(.005-aa,.007+aa,abs(leaf+.034)));
            c=mix(c,gild,gilt);
            c+=sun*.055*step(leaf,0.);
          }
          vec2 uv=vec2(az/1.49+.5,(p.y-.525)/1.31);
          if(min(uv.x,uv.y)>0. && max(uv.x,uv.y)<1.){
            vec2 ink=texture2D(mark,uv).rg;
            c=mix(c,gild+sun*strike,ink.r);
            c+=ink.g*sun*(.04+1.52*smoothstep(uv.x-.14,uv.x+.14,reveal*1.35-.08)+strike*1.66);
          }
          c+=sun*strike*(.088+.39*edge);
        }else if(alloy>4.5){
          float a=atan(p.y,p.z);
          float grain=sin(a*28.+2.6*sin(p.x*3.+4.*a)+1.4*sin(18.*a));
          c=vec3(.045,.009,.008)+vec3(.44,.135,.043)*light*(.59+.24*step(.1,grain));
          if(abs(N.x)>.95)c=sun*(.22+.1*sin(201.*length(p.yz)));
        }else if(alloy>3.5)c=vec3(.46,.22,.077)*light;
        else if(alloy>2.5)c=vec3(.82,.024,.013)*light*light;
        else if(alloy>1.5)c=vec3(.009,.007,.021)+moon*(.11*light+.52*gleam);
        else if(alloy>.5)c=gild+strike*sun*.62;
        c+=step(.7,edge)*(N.x>0.?moon*.91:sun*.78);
        c+=step(.915,edge)*sun*.49;
        gl_FragColor=vec4(c*(1.+.055*brush),1.);
      }`})}function v0(r,a){const s=[];function t(f,n){f.setAttribute("kind",new ot(new Float32Array(f.attributes.position.count).fill(n),1)),s.push(f)}function i(f,n,e,p){t(new O(f,n,7,64).rotateX(B/2).translate(0,e,0),p)}function o(f,n,e){const p=new et(f.map(([u,h,x])=>xt(u,h,x)));t(new D0(p,f.length*3,n,8),e)}function c(){const f=new c0(rt(s),a);return r.add(f),f}return{add:t,ring:i,pipe:o,mount:c}}function bt(r,a){const{add:s,ring:t,pipe:i,mount:o}=v0(r,a),c=[[0,2.52],[.65,2.48],[.74,2.24],[.79,1.26],[.86,.35],[.99,.06],[1.01,0],[1.13,0],[1.15,.048],[1.148,.12],[1.1,.19],[1.015,.5],[.936,1.55],[.918,1.9],[.891,2.43],[.85,2.58],[.72,2.7],[.46,2.79],[.21,2.85],[0,2.85]];s(new tt(c.map(([n,e])=>new L0(n,e)),80),gt);for(const[n,e,p]of[[1.13,.071,.061],[1.085,.211,.024],[1.015,.505,.039],[.995,.577,.014],[.92,1.842,.046],[.916,1.933,.016],[.888,2.46,.046],[.791,2.663,.019],[.47,2.8,.028]])t(n,p,e,o0),t(n+p*.92,p*.24,e+.33*p,A);for(let n=0;n<4;n++){const e=B*.5*(n+.5)-.22,p=(u,h,x)=>i([[1.012,.49],[.947,1.43],[.9,2.36],[.842,2.564],[.656,2.716],[.31,2.82]].map(([b,k])=>[(b+h)*Math.sin(e),k,(b+h)*Math.cos(e)]),u,x);p(.044,0,o0),p(.011,.04,A)}for(let n=0;n<24;n++){const e=(n+.5)*B/12-.22;for(let p=0;p<3;p++){const u=2.025+p*.162,h=.913-p*.008;s(new a0(.068,10,7).scale(1,1,1.3).translate(0,u,h).rotateY(e),o0),s(new a0(.029,8,6).translate(0,u,h+.075).rotateY(e),A)}}for(let n=0;n<12;n++)s(new a0(.061,10,6).scale(.92,1.57,.82).translate(0,.203,1).rotateZ(B*n/6).rotateY(-B/2).translate(0,.85,0),A);s(new W(.17,.214,.107,44).rotateZ(B/2).translate(-1.046,.85,0),o0),s(new O(.164,.019,8,40).rotateY(B/2).translate(-1.081,.85,0),A),s(new O(.306,.074,10,44).translate(0,3.141,0),o0),s(new O(.304,.019,8,44).translate(0,3.141,.07),A);for(const n of[-1,1])i([[0,3.294,.047],[n*.31,2.918,.13],[n*.576,2.871,0],[n*.61,3.063,0],[n*.502,3.046,.05],[n*.52,2.978,.05]],.052,A),i([[n*.255,3.116,-.032],[n*.49,3.233,-.034],[n*.714,3.15,-.032],[n*.764,3.23,0]],.042,o0);const f=o();f.position.y=-3.48}function zt(r,a){const{add:s,mount:t}=v0(r,a);function i(o,c,f,n){s(new W(c,c,f,32).rotateZ(B/2).translate(o,0,0),n)}i(0,.235,2.6,yt);for(const o of[-1,1]){i(o*1.122,.25,.191,d0);for(const c of[-1,1])i(o*1.122+.085*c,.256,.015,A),i(o*.799+.156*c,.252,.035,u0);for(let c=0;c<12;c++)s(new a0(.023,8,5).translate(o*1.122,.248,0).rotateX(c*B/6),A);for(let c=-4;c<=4;c++)s(new O(.245,.023,7,30).rotateY(B/2).translate(.799*o+.03*c,0,0),c%4?u0:B0)}return t()}function St(r){const a=new Y,s=Mt(r),t=new Y;t.position.y=3.48,a.add(t),bt(t,s);const i=zt(a,s),o=v0(a,s),c=3.25;o.add(new O(.214,.052,9,38).rotateY(B/2).translate(0,3.626,0),d0),o.add(new W(.052,.052,.63,12).translate(0,4.095,0),d0);for(let e=0;e<8;e++)o.ring(.051,.022,3.852+.052*e,e%3?u0:A);const f=[-2.4-.799,-2.4+.799].map(e=>{o.add(new W(.047,.047,.31,10).translate(e,4.255,0),d0),o.add(new O(.102,.035,8,26).translate(e,4.17,0),A);const p=v0(a,s);for(const h of[-1,1])p.pipe([[0,-c,.242*h],[0,-2.86,.11*h],[0,-2.76,.025*h],[0,0,.025*h]],.033,B0);for(let h=0;h<6;h++)p.add(new W(.071,.071,.053,10).translate(0,-2.78+.055*h,0),h%4?u0:A);const u=p.mount();return u.position.set(e,c+.85,0),u});o.mount();function n(e){const p=Math.max(0,e-6),u=r0.smoothstep(e,3.1,4.9),h=.104+.009*Math.sin(e*2.08),x=e<=6?r0.lerp(h,.584,u)*Math.cos(B*.5*r0.clamp((e-4.9)/1.1,0,1)):.104*(1-Math.exp(-1.5*p))+.206*Math.exp(-.98*p)*Math.sin(3.21*p);for(const k of f)k.rotation.z=-x;i.position.set(-2.4-c*Math.sin(x),.85+c*(1-Math.cos(x)),0);const b=Math.exp(-.77*p)*Math.sin(p*2.89);t.rotation.z=.074*b+.003*Math.exp(-5*p)*Math.sin(96*p),t.rotation.y=.021*b,s.uniforms.reveal.value=r0.smoothstep(e,3.08,4.74),s.uniforms.strike.value=Math.exp(-1.96*p)*(e>=6?1+.17*Math.cos(21*p):0)}return n(0),{root:a,pose:n}}function V0(r,a,s,t){const i=new Y;r.add(i),i.position.set(a,s,t),T(i,1509662,0,-.49,0,.034,1,.034);const o=new $({vertexShader:`varying vec3 p;
      void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 p;
      void main(){
        float rib=step(.73,cos(p.y*86.));
        vec3 c=mix(vec3(1.,.026,.003),vec3(3.1,.84,.062),1.-smoothstep(.07,.53,length(p.xy)));
        gl_FragColor=vec4(c*(1.-rib*.5),1.);
      }`});L(i,new a0(.38,18,14),o,0,-1.41,0).scale.y=1.53;for(const c of[-.9,-1.92])L(i,new W(.21,.21,.12,12),1181207,0,c,0);return L(i,new W(.018,.055,.38,10),12462347,0,-2.13,0),z0(i,0,-1.42,.41,2.8,16733208).material.opacity=.39,i}function kt(r,a,s){const t=new Y;t.position.set(s+.65,1.69,-11.9),r.scene.add(t);const i=St(a);t.add(i.root),i.root.traverse(n=>n.layers.set(H));const o=[];for(const n of[-7,3.9]){L(t,new W(.24,.33,11,12),4067353,n,-.87,-.22),T(t,11678484,n-.24,-.82,-.11,.047,10.96,.14);for(const p of[-.25,2.83,4.12])T(t,1509657,n,p,-.2,.78,.46,.74),T(t,12154166,n,p+.16,-.2,.8,.048,.76);const e=Math.sign(n);o.push(V0(t,n-e*.83,4.24,.38),V0(t,n+e*.95,4.24,.25))}for(const[n,e,p,u]of[[4.39,5378074,14,.44],[4.57,12010782,14.7,.12],[4.81,1181986,15.1,.39],[5.06,13209145,15.18,.056]])T(t,e,-1.55,n,-.19,p,u,.82);T(t,1313561,-1.55,-.5,-.28,12,.4,.94),T(t,11157015,-1.55,-.28,-.28,12,.07,.97);const c=z0(t,-1.09,.85,.26,4,16756533),f=Array.from({length:7},(n,e)=>{const p=new J({color:new l0(2.8,1.13,.15),transparent:!0,depthWrite:!1,blending:x0,fog:!1,side:b0}),u=L(r.scene,new O(1,e%2?.003:.012,5,116),p,s,0,0);return e<3?u.position.set(s-.45,2.54,-11.5):u.rotation.x=Math.PI/2,u});return n=>{i.pose(n),c.material.opacity=1.61*G(n,5.86,6.03)*Math.exp(-5.4*Math.max(0,n-6.03)),o.forEach((e,p)=>{const u=Math.max(0,n-6);e.rotation.z=.058*Math.sin(n*2.6+p)+.32*Math.sin(6.6*u)*Math.exp(-1.06*u)}),f.forEach((e,p)=>{const u=p<3?E(n,6+p*.094,6.55+p*.094):E(n,6.42+(p-3)*.249,7.89+(p-3)*.249);e.visible=u>0&&u<1,e.scale.setScalar(.06+u*(p<3?5.88:4.17)),e.material.opacity=(1-u)*.85,p>=3&&(e.position.y=.056+.33*(p-3)+.29*u)})}}const q=Math.PI,_=1184546,R=2964306,X=6653077,p0=12838638,n0=15937074,t0=8459554,j=15311678,i0=16768125,Tt=[10,7,3.8],Pt=[7,.045,.007],Ct=[2,.72,.13];function Rt(){return new $({vertexShader:`
      attribute vec3 pigment;
      varying vec3 n,eye,paint;
      void main(){
        vec4 world=modelMatrix*vec4(position,1.);
        n=mat3(modelMatrix)*normal;
        paint=pigment;
        eye=cameraPosition-world.xyz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`
      varying vec3 n,eye,paint;
      void main(){
        vec3 N=normalize(n), V=normalize(eye);
        float key=dot(N,normalize(vec3(.3,.88,.31)));
        float shade=.11+.29*step(.01,key)+.41*step(.29,key)+.32*step(.8,key);
        float sky=reflect(-V,N).y;
        vec3 glint=vec3(.39,.92,1.)*(.055*step(.24,sky)+.29*step(.93,sky));
        glint+=vec3(.13,.5,.66)*step(.82,1.-dot(N,V))*smoothstep(-.26,.66,N.y);
        vec3 c=paint*shade+glint;
        if(paint.r>1.)c=paint;
        gl_FragColor=vec4(c,1.);
      }`})}function I0(r,a,s,t,i,o){const c=new c0(new K(i,i),new $({depthWrite:!1,transparent:!0,blending:x0,uniforms:{tint:{value:new l0(...o?[2,.01,.005]:[1,.7,.3])}},vertexShader:`
        varying vec2 p;
        void main(){
          p=2.*uv-1.;
          vec4 pos=modelViewMatrix*vec4(0.,0.,0.,1.);
          pos.xy+=position.xy;
          gl_Position=projectionMatrix*pos;
        }`,fragmentShader:`
        varying vec2 p;
        uniform vec3 tint;
        void main(){
          float r=length(p);
          float glow=2.3*exp(-r*9.)+.36*exp(-r*4.2);
          float streak=exp(-abs(p.y)*118.)*1.9+exp(-abs(p.x)*85.-r*3.);
          gl_FragColor=vec4(tint*(glow+streak)*(1.-smoothstep(.59,1.,r)),1.);
        }`}));c.position.set(a,s,t),r.add(c)}function Vt(){const r=new Y,a=Rt(),s=[],t=[],i=[],o=[];function c(l,g,m,w,S){const M=l.attributes.position,V=Array.isArray(g)?g:new l0(g).toArray(),d=s.length/3;l.translate(m,w,S),s.push(...M.array),t.push(...l.attributes.normal.array);for(let N=0;N<M.count;N++)i.push(...V);const z=l.getIndex();for(let N=0;N<(z?.count??M.count);N++)o.push(d+(z?z.getX(N):N));l.dispose()}function f(){const l=new at;l.setIndex(o.slice());for(const[m,w]of[["position",s],["normal",t],["pigment",i]])l.setAttribute(m,new st(w,3)),w.length=0;o.length=0;const g=new c0(l,a);return r.add(g),g}const n=(l,g,m,w,S,M,V,d=0)=>c(new m0(S,M,V).rotateZ(d),l,g,m,w);function e(l,g,m,w,S,M,V="x",d=S){const z=new W(d,S,M,S>.43?48:S>.1?24:10);V==="x"&&z.rotateZ(-q/2),V==="z"&&z.rotateX(q/2),c(z,l,g,m,w)}function p(l,g,m,w,S,M,V="x"){const d=new O(S,M,6,40);V==="x"&&d.rotateY(q/2),c(d,l,g,m,w)}const u=[-1,1];n(_,-4.65,.82,0,8.6,.6,1.17),n(_,-4.068,1.262,0,6.847,.257,1.418),n(R,-4.59,1.17,0,8.62,.15,2.26),e(R,-4.07,1.94,0,.805,6.78);for(const l of[-.78,-2.25,-3.49,-4.7,-5.93,-7.05])e(_,l,1.94,0,.834,.135),e(j,l+.036,1.94,0,.844,.034);e(_,-.66,1.94,0,.822,.1),e(R,-.58,1.94,0,.737,.09,"x",.652),p(j,-.598,1.94,0,.754,.031),p(X,-.52,1.94,0,.547,.027);for(let l=0;l<16;l++){const g=l*q/8;e(l%2?p0:j,-.54,1.94+Math.cos(g)*.685,Math.sin(g)*.685,.026,.085)}p(t0,-.491,1.94,0,.39,.061),p(i0,-.431,1.94,0,.418,.013);for(let l=0;l<4;l++)c(new m0(.061,l%2?.54:.97,.048).rotateX(l*q/4),j,-.43,1.94,0);e(t0,-.38,1.94,0,.132,.134),e(i0,-.303,1.94,0,.085,.042),e(_,-1.56,2.88,0,.32,.53,"y",.257),e(j,-1.56,3.13,0,.29,.068,"y"),e(R,-1.56,3.25,0,.279,.196,"y",.376),e(_,-1.56,3.354,0,.33,.016,"y");for(const l of[-3.02,-5.12])e(R,l,2.81,0,.34,.44,"y"),e(j,l,2.97,0,.357,.035,"y"),c(new a0(.34,20,10).scale(1,.53,1),R,l,3.02,0);e(_,-.605,2.64,0,.291,.579),e(j,-.334,2.64,0,.303,.124),e(Tt,-.259,2.64,0,.23,.046),I0(r,-.205,2.64,0,4.8,!1);const h=new c0(new W(1.57,.213,7.6,24,1,!0).rotateZ(-q/2),new $({transparent:!0,depthWrite:!1,blending:x0,vertexShader:`
        varying float fade;
        void main(){
          vec3 v=normalize((modelViewMatrix*vec4(position,1.)).xyz);
          float angular=abs(dot(v,normalMatrix*normal));
          fade=pow(1.-uv.y,3.)*smoothstep(.0,.48,angular);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying float fade;
        void main(){gl_FragColor=vec4(.86,.67,.4,.34*fade);}`}));h.position.set(3.57,2.64,0),r.add(h);for(const l of u)e(R,-.124,.824,.724*l,.084,.212),e(X,-.062,.824,.724*l,.129,.049),e(R,-.376,1.219,.924*l,.047,.448,"y"),n(R,-.669,1.566,l*.824,.774,.037,.033,.63);n(n0,-.31,.825,0,.26,.345,2.34),n(j,-.17,.695,0,.042,.039,2.36),n(_,-.145,.72,0,.29,.21,.29);for(let l=-7;l<=7;l++)n(R,-.23,.407,l*.129,.13,.57,.064,.45);for(const[l,g]of[[-8.06,2.1],[-14.14,9.32]]){n(R,l,2.078,0,g,1.94,2.168),n(_,l,.88,0,g,.46,1.75),n(_,l,3.02,0,g+.22,.116,2.43),c(new W(1.195,1.195,g+.2,32).rotateZ(q/2).scale(1,.212,1),R,l,3.05,0);for(const m of u){n(n0,l,1.66,m*1.085,g,.195,.031),n(j,l,1.5,m*1.086,g,.041,.042),n(i0,l,2.94,m*1.11,g+.08,.036,.107);const w=g>3?9:2;for(let S=0;S<w;S++){const M=l+(S-(w-1)*.5)*.936;n(_,M,2.37,m*1.096,.828,.86,.05),n(S===5||S===1?[1.32,.31,.066]:Ct,M,2.37,m*1.129,.702,.721,.018),n(t0,M,2.589,m*1.147,.782,.027,.031),n(R,M+.174,2.37,m*1.142,.025,.786,.035),n(j,M,1.958,m*1.118,.824,.035,.063)}}}n(_,-9.29,1.79,0,.389,2.23,1.927);for(const l of[-9.13,-9.27,-9.41])n(R,l,1.79,0,.05,2.35,2.063);for(const l of u){for(const m of[-10.823,-17.363,-1.317]){n(R,m,.579,.89*l,1.52,.189,.071),n(X,m,.67,.896*l,1.47,.017,.087),n(_,m,.404,.9*l,.612,.164,.102);for(let w=0;w<3;w++)n(R,m,.365+w*.047,.965*l,.512,.019,.042)}e(R,-14.084,.573,.657*l,.188,4.229);for(const m of[-12.44,-15.68])e(X,m,.573,.657*l,.196,.05);n(t0,-14.14,1.074,1.033*l,9.32,.11,.143),n(j,-14.14,1.12,1.098*l,9.32,.024,.065);for(const m of[-18.59,-9.69,-8.959,-7.188]){e(X,m,1.875,l*1.172,.016,1.581,"y");for(const w of[1.124,2.64])e(j,m,w,l*1.128,.025,.147,"z")}for(const m of[.527,.764,1.001])n(R,-9.284,m,l*.922,.746,.046,.293);for(const m of[-1.091,-2.296])for(const w of[1.502,2.143])e(X,m,w,1.065*l,.021,.049,"z");const g=new Z0;g.moveTo(-.89,1.36),g.lineTo(-.89,2.33),g.lineTo(-1.27,2.67),g.lineTo(-2.61,2.67),g.lineTo(-3.28,1.36),g.closePath(),c(new nt(g,{depth:.047,bevelEnabled:!1}),R,0,0,l*1.019-.0235),n(i0,-1.94,2.67,l*1.019,1.372,.029,.061),n(n0,-1.959,1.993,l*1.047,2.07,.177,.021,.24),n(j,-1.867,2.133,l*1.047,1.931,.021,.024,.24),n(j,-2,1.856,l*1.047,2.145,.021,.024,.24),n(n0,-4.68,1.19,l*1.132,8.66,.103,.034),n(i0,-4.68,1.269,l*1.132,8.66,.027,.034);for(const m of[1.58,1.83,2.21])e(m<2?_:j,-4.34,m,.812*l,.041,5.38);for(const m of[-1.57,-2.96,-4.41,-5.87,-6.86])e(X,m,1.75,.82*l,.024,.965,"y");e(_,-.33,1.348,l*.924,.164,.187),e(Pt,-.22,1.348,l*.924,.113,.058),I0(r,-.158,1.348,l*.924,1.76,!0);for(const m of[-.91,-1.724,-8.263,-10.36,-11.286,-16.896,-17.83])e(_,m,.386,.65*l,.386,.25,"z"),e(R,m,.386,.81*l,.266,.08,"z"),e(X,m,.386,.881*l,.105,.072,"z");e(R,-2.344,.587,.941*l,.246,.756),e(X,-2.689,.587,.941*l,.264,.085)}f();const x=.537,b=.286,k=[-3.418,-4.558,-5.698,-6.838],C=u.map(l=>{e(_,0,0,.646*l,x,.176,"z"),p(X,0,0,.761*l,x-.031,.031,"z"),p(t0,0,0,.778*l,x-.082,.03,"z");for(let d=0;d<8;d++)n(n0,0,0,.772*l,.881,.031,.054,q*d/8);e(R,0,0,.818*l,.146,.115,"z"),e(j,0,0,.884*l,.061,.044,"z"),n(t0,b*.5,0,.824*l,b,.132,.076),n(t0,-.315,0,.814*l,.14,.469,.06);const g=f(),m=k.map((d,z)=>{const N=z?g.clone():g;return z&&r.add(N),N.position.set(d,x,0),N});n(X,-5.128,0,.91*l,3.42,.097,.08),n(_,-5.128,0,.954*l,3.42,.029,.023);for(const d of k)e(p0,d,0,.912*l,.097,.159,"z"),e(j,d,0,.997*l,.062,.064,"z");const w=f(),S=1.335;n(p0,S*.5,0,1.072*l,S,.093,.074),e(X,0,0,1.091*l,.121,.122,"z"),e(n0,0,0,1.166*l,.069,.073,"z");const M=f();n(R,0,0,1.032*l,.241,.198,.252),e(p0,.432,0,.948*l,.06,.824);const V=f();return d=>{const z=-d/x+l*q/4;for(const N of m)N.rotation.z=z;w.position.set(b*Math.cos(z),x+b*Math.sin(z),0),M.position.copy(w.position),M.position.x+=k[1],M.rotation.z=Math.asin((.587-M.position.y)/S),V.position.set(M.position.x+S*Math.cos(M.rotation.z),.587,0)}});function Z(l){for(const g of C)g(l)}return Z(0),{root:r,pose:Z}}const F=529183,M0=14256449;function It(r,a,s,t){const i=new Y;r.add(i),i.position.set(a,0,.13);const o=new Y;i.add(o),o.position.z=.026;const c=y0(512,1024,h=>{h.textAlign="center",h.textBaseline="middle",h.font="bold 305px monospace";for(const[x,b]of["0","8","4",s].entries())h.fillStyle="#0c1820",h.fillRect(0,x*256,512,256),h.fillStyle="#203849",h.fillRect(0,x*256,512,127),h.fillStyle=x===3?"#ffdb8d":"#9dcbc8",h.fillText(b,256,x*256+125)}),f=(h,x,b=!1)=>{const k=new K(.61,.437),C=k.attributes.uv;for(let m=0;m<C.count;m++)C.setXY(m,.27+C.getX(m)*.46,C.getY(m)*.125+(x?.125:0));const Z=c.clone(),l=new J({map:Z,fog:!1}),g=L(h,k,l,0,h===o||x?.229:-.229,0);return b&&(g.rotation.x=Math.PI),Z},n=f(i,!0),e=f(i,!1),p=f(o,!0),u=f(o,!1,!0);return T(i,M0,-.291,0,.043,.033,.097,.035),T(i,M0,.291,0,.043,.033,.097,.035),h=>{const x=E(h,2.45+.094*t,3.17+.094*t)*3,b=Math.min(2,Math.floor(x));o.rotation.x=Math.PI*Math.pow(x-b,1.65),p.offset.y=e.offset.y=(3-b)*.25,u.offset.y=n.offset.y=(2-b)*.25}}function Nt(r,a,s){const t=new Y;t.position.set(a,3.41,-11.9),r.add(t);const i=s.length*.664+.39;T(t,F,0,.21,0,i,1.72,.24);for(const n of[-1,1]){const e=n*(i/2-.23);T(t,F,e,-.72,-.14,.14,8,.14),T(t,3436651,e+.071,-.72,-.14,.014,8,.138),T(t,8341281,0,.21+n*.804,.123,i-.12,.023,.023),T(t,8341281,n*(i/2-.078),.21,.123,.023,1.61,.023)}const o=y0(1024,144,n=>{n.fillStyle="#12242e",n.fillRect(0,0,1024,144),n.fillStyle="#abffea",n.textAlign="center",n.font="bold 87px monospace",n.fillText("LETZTER ZUG",512,102,870),n.fillStyle="#f63725",n.fillRect(15,9,16,126),n.fillRect(993,9,16,126)});L(t,new K(i-.32,.39),new J({map:o,fog:!1}),0,.738,.131);const c=Array.from(s,(n,e)=>It(t,(e-(s.length-1)/2)*.664,n,e)),f=[];for(const n of[-1,1]){const e=n*(i/2+.76);T(t,F,e,-1.32,-.1,.075,6,.1),T(t,F,e,.01,0,.64,1.4,.18);for(const p of[0,1]){const u=.37-.66*p;L(t,new R0(.273,28),2696757,e,u,.109);const h=L(t,new R0(.2,28),16717320,e,u,.115),x=z0(t,e,u,.13,2.1,16718345);f.push({lens:h,glow:x,i:p})}}return n=>{c.forEach(e=>e(n));for(const{lens:e,glow:p,i:u}of f){const h=u===Math.floor(n*3.03)%2?1:.048;e.material.color.setRGB(h*3.4,h*.028,.009),p.material.opacity=h*.84}}}function _t(r,a,s){const t=Vt(),i=Zt(t.root);t.root.traverse(e=>e.layers.set(H)),r.scene.add(t.root);const o=new Y;r.scene.add(o);const c=Nt(r.scene,a,s);o.position.set(a,-.16,11.6);for(const e of[-.64,.64])T(o,F,-12,-.101,e,83,.2,.17),T(o,9218984,-12,-.008,e,83,.036,.13);T(o,F,-12,-.59,0,83,.74,3.8),T(o,6960706,-12,-.29,1.93,83,.12,.08);const f=new h0(new m0(.37,.14,2.56),new J({color:3286068,fog:!1}),106);o.add(f),f.layers.set(H);for(let e=0;e<106;e++)f.setMatrixAt(e,new F0().makeTranslation(-53+e*.78,-.22,0));for(let e=-3;e<=2;e++){const p=e*12-5;T(o,F,p,2.23,-1.98,.14,6.11,.16);for(const u of[4.25,4.76])T(o,F,p,u,-1.83,.21,.084,1.6),T(o,F,p,u,-1.3,12.1,.035,.034);for(let u=0;u<4;u++)T(o,u%2?F:M0,p,.16+.15*u,-1.98,.16,.15,.17)}const n=new Y;r.scene.add(n);for(const e of[-1,1]){T(n,F,a+e*7.9,1,-10,.2,11,.2);for(let p=0;p<3;p++)T(n,F,a+e*7.9,4.7+.44*p,-10,1.66,.08,.2)}for(let e=0;e<4;e++){const p=new it(P(a-8,5+e*.32,-10),P(a,4.66+e*.44,-10),P(a+8,5+e*.32,-10));L(n,new D0(p,24,.013,4,!1),F,0,0,0)}return e=>{c(e);const p=(e-6.46)*22;return t.root.visible=o.visible=e>=4.21&&e<7.58,t.root.position.set(a+p,-.16,11.6),t.pose(p),i(e),p}}function jt(r,a,s){return y0(768,384,t=>{t.fillStyle="#ffedb9",t.fillRect(0,0,768,384),t.strokeStyle="#39111b",t.lineWidth=7,t.strokeRect(17,17,734,350),t.fillStyle="#192435",t.fillRect(26,26,535,75),t.fillStyle="#ffedb9",t.font="bold 47px monospace",t.fillText("LETZTER ZUG",55,80),t.fillStyle="#160e13",t.textAlign="center",t.font="italic bold 165px serif",t.fillText(r,286,267,477),t.font="bold 38px monospace",t.fillText("N° "+String(s).padStart(4,"0"),190,333),t.fillStyle="#bf1715",t.fillRect(578,26,162,327),t.fillStyle="#fff2cd",t.font="bold 95px monospace",t.fillText(a,661,324),t.fillRect(648,54,23,85),t.fillRect(617,77,85,23),t.globalCompositeOperation="destination-out";for(let i=0;i<=14;i++)t.fillRect(565,i*27,8,11);for(const[i,o,c]of[[660,191,37],[0,192,24],[768,192,24]])t.beginPath(),t.arc(i,o,c,0,Math.PI*2),t.fill()})}function Gt(r,a,s){const t=Math.max(1,r.fullmove-(r.color==="b"?1:0)),i=jt(s,r.kingSq,t),o=new J({map:i,alphaTest:.51,fog:!1,side:b0}),c=r.lite?51:98,f=N0(617),n=new K(1,.5,10,1),e=new h0(n,o,c),p=n.attributes.position;for(let k=0;k<p.count;k++)p.setZ(k,.44*p.getX(k)**2);e.frustumCulled=!1,e.layers.set(H),r.scene.add(e);const u=new G0,h=Array.from({length:c},(k,C)=>{const Z=1.41*C/c,l=f()*.6+.34;return e.setColorAt(C,new l0(l,l*.92,l*.84)),{y:Z,a:f()*Math.PI*2,length:1.48+f()*.83,lift:.73+f()*1.35,spin:3+f()*6,size:.136+f()*.19,side:.81+f()*1.48}}),x=L(r.scene,new K(.72,.36,20,1),o,a,0,0),b=L(r.scene,new K(.79,.43),new J({transparent:!0,depthWrite:!1,color:394002,fog:!1}),a,.007,0);return b.rotation.x=-Math.PI/2,k=>{if(e.visible=k>0&&k<4.64,e.visible){for(const[m,w]of h.entries()){const S=Math.max(0,k-w.y*1.52),M=E(S,0,w.length),V=.108+w.side*(M*.55+M*M*.67),d=w.a+6.25*M;u.position.set(a+Math.cos(d)*V+1.76*M*M,w.y+w.lift*M+.26*Math.sin(M*5+w.a)*M,Math.sin(d)*V),u.scale.setScalar(w.size*G(S,0,.24)*(1-G(M,.68,1))),u.rotation.set(w.a+S*w.spin,.29+w.a+S*3.1,-.28+S*w.spin*.7),u.updateMatrix(),e.setMatrixAt(m,u.matrix)}e.instanceMatrix.needsUpdate=!0}const C=E(k,2.14,4.14),Z=G(k,3.54,4.13),l=G(k,2.1,3.34);x.visible=b.visible=C>0,x.scale.setScalar(G(k,2.14,2.61)),x.position.set(a+.34*Math.sin(C*7.7)*(1-C),.014+1.35*(1-C)+.23*Math.sin(C*Math.PI*2.7)*(1-C),.29*Math.sin(Math.PI*C)),x.rotation.set(-Z*Math.PI/2+.26*Math.sin(C*9)*(1-Z),(1-l)*6.32,.19*Math.cos(C*13)*(1-Z)-.19);const g=x.geometry.attributes.position;for(let m=0;m<g.count;m++){const w=g.getX(m);g.setZ(m,(1-Z)*(.58*w*w+.034*Math.sin(10*w+14*C)))}g.needsUpdate=!0,b.position.x=x.position.x,b.position.z=x.position.z,b.material.opacity=.64*Z,b.rotation.z=x.rotation.z}}function Zt(r){const s=new h0(new K(1,1),new $({depthWrite:!1,transparent:!0,vertexShader:`
       varying vec2 p;
       varying float age;
       void main(){
         vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
         age=instanceMatrix[0][0]/2.8;
         c.xy+=position.xy*instanceMatrix[0][0];
         p=position.xy*2.;
         gl_Position=projectionMatrix*c;
       }`,fragmentShader:`
        varying vec2 p;
        varying float age;
        void main(){
          float angle=atan(p.y,p.x);
          float billow=length(p)+.08*sin(angle*7.+age*12.)+.046*sin(angle*13.);
          float rim=step(.73,billow)*step(.15,p.y);
          vec3 c=mix(vec3(.021,.036,.053),vec3(.091,.139,.17),step(.12,p.y+.13*sin(9.*p.x)));
          c+=vec3(.28,.64,.65)*rim*.59;
          gl_FragColor=vec4(c,(1.-smoothstep(.85,.89,billow))*(1.-smoothstep(.36,1.,age)));
        }`}),34);s.frustumCulled=!1,r.add(s);const t=new F0;return i=>{for(let o=0;o<34;o++){const c=(o/34+i*1.52)%1,f=.42+c*2.32+.17*Math.sin(o*3.47);t.makeScale(f,f,f).setPosition(-1.56-13.2*c,3.38+1.97*Math.sqrt(c)+.43*Math.sin(o*1.7)*Math.sqrt(c),0),s.setMatrixAt(o,t)}s.instanceMatrix.needsUpdate=!0}}function Et(r,a,s,t,i){const o=i?38.89:43.65;for(const[c,f,n]of[[1,.106,-.92],[2,.059,-1.23],[2.013,.026,-1.53],[3.005,.035,-1.96],[4.01,.018,-2.14]]){const e=r.createOscillator();e.frequency.setValueAtTime(o*c,a),e.frequency.linearRampToValueAtTime(o*c+n,a+6),e.frequency.linearRampToValueAtTime(o*c+2.6*n,a+t);const p=r.createGain();p.gain.setValueAtTime(0,a);for(const[u,h]of[[.33,.68],[2.13,.91],[4.69,.75],[6.02,1],[7.54,1.35],[9.24,1.02],[t-.59,.72],[t,0]])p.gain.linearRampToValueAtTime(f*h,a+u);e.connect(p).connect(s),e.start(a),e.stop(a+t+.01)}}function Lt({tone:r,band:a},s){for(const[t,i,o]of[[86,.29,9.3],[218,.146,7.23],[312,.076,5.78],[429,.072,4.93],[652,.055,4.38],[916,.021,3.8],[1394,.017,2.1]])r(s,o,t*1.013,t*.994,i,.029,-.32),r(s+.046,o*1.18,t*1.014+.73,t*.998,i*.62,.062,.56);a(s,1.22,2088,382,.42,.009),a(s+.13,3.5,310,159,.74,.28,-.45,3.2)}function Dt(r){return[r(0,({band:a,hull:s,drum:t},i)=>{s(i,4.2,43.56,.078,1.74),t(i+.12,.52,1.96),a(i,4.2,511,164,.57,.53,-.51,1.5),a(i+.55,4.91,315,871,.26,2.29,.49,2.2)}),r(2.33,({timber:a,heart:s},t)=>{a(t,.35,-.73),s(t+.11,.39)}),r(3.36,({band:a,hull:s,tension:t,timber:i},o)=>{i(o+.34,.5,-.4),s(o,2.89,64,.084,1.69),t(o,2.63,.69),a(o+1.48,1.35,145,1296,.51,1.08,-.42)}),r(6,(a,s)=>{Lt(a,s),a.drum(s,1.01,2.56),a.timber(s+.012,.82,-.51),a.band(s+.24,1.62,581,97,1.23,.13,.32)},24),r(6.51,({band:a,timber:s,tone:t},i)=>{for(let o=0;o<5;o++){const c=i+.166*o,f=Math.sin(o*4.3)*.51;a(c,.24,2700+o*416,579,.18+o*.052,.001,f,2.24),t(c,.39,520+56*o,94,.057,.003,f,"triangle")}s(i+.36,.43,.44)}),r(7.58,({fracture:a,hull:s},t)=>{a(t),s(t+.09,3.49,42.66,.111,1.54)},17),r(8.93,({tone:a,band:s,drum:t},i)=>{t(i,.56,1.47);for(let o=0;o<10;o++){const c=i+o*.156;a(c,.49,416+o*73,389+o*44,.038,.004,Math.cos(o)*.67),s(c,.11,6204,540,.18,.002,Math.sin(o)*.57)}}),r(10.91,({crash:a,timber:s},t)=>{a(t,2.16),s(t+.08,.79,.51),s(t+.27,.56,-.44)},28)]}function Ft(r){return[r(0,({band:a,drum:s,hull:t},i)=>{s(i+.24,.49,1.85),t(i,4.54,38.67,.074,2.51);for(const o of[-.79,.72])a(i,6.37,4673,2249,.098,2.17,o,1.16),a(i,5.75,313,152,.62,.48,o)}),r(2.33,({band:a,tone:s,drum:t},i)=>{t(i,.47,.74);for(let o=0;o<15;o++){const c=i+.19+o*.071,f=o*.088-.66;a(c,.092,2650,330,.52,.002,f),s(c,.13,510-o*13,188,.075,.002,f,"triangle")}for(let o=0;o<3;o++)s(i+.05+.59*o,.88,704,679,.054,.006,-.34)}),r(3.77,({band:a,tone:s,hull:t},i)=>{t(i,4.31,57,.117,2.56);for(const o of[155.56,185.8,219.4])s(i,2.78,o*1.05,o,.079,1.32,-.54,"triangle"),s(i+1.22,2.45,o*1.021,o*.81,.056,1.27,.55,"triangle"),a(i+.36,2.53,o*3.1,o*2.7,.29,.88,-.36,9.4)}),r(4.21,({drum:a,timber:s,band:t},i)=>{a(i,.62,1.67);for(let o=0;o<12;o++){const c=i+o*.339-o*o*.0065,f=.134*o-.74;for(const n of[0,.071])t(c+n,.248,583,67,.85,.005,f),t(c+n,.18,1576,361,.29,.003,f);o%3===0&&s(c,.29,f)}}),r(6.13,({band:a,hull:s},t)=>{s(t,2.13,51,.135,.53);for(const[i,o]of[[0,-.78],[.22,.04],[.48,.85]])a(t+i,1.19,823,185,1.03,.38,o),a(t+i,.86,137,261,1.12,.51,o)}),r(7.58,({fracture:a,hull:s,band:t},i)=>{a(i),s(i+.11,3.74,38.8,.089,1.88),t(i+.43,3.38,335,869,.51,1.28,-.43)},23),r(8.09,({band:a,tone:s},t)=>{for(let i=0;i<23;i++){const o=t+.074*i+.0021*i*i,c=.84*Math.sin(i*.72);a(o,.174,3465,679,.28,.009,c,1.6),a(o+.049,.19,968,2719,.214,.037,c,1.73),s(o,.094,231,96,.045,.006,c,"triangle")}}),r(9.42,({drum:a,tone:s},t)=>{a(t,.63,1.54),s(t,2.46,312,158,.091,.09,.38,"triangle")}),r(11.57,({band:a,timber:s},t)=>{a(t,.26,2487,415,.43,.004),s(t+.021,.24,-.34)})]}function Bt(r,a,s){let t;const i=(o,c,f)=>[o,()=>{ct((n,e,p)=>{t??(t=ft(n,p)),o===0&&Et(n,e,p,a,r),c(t,e)}),f&&lt(f)}];return[...r?Ft(i):Dt(i),i(s,({drum:o,band:c},f)=>{o(f,.68,.53),c(f,.19,305,1627,.72,.14,-.24),o(f+.167,1.03,1.73),c(f+.167,1.19,1564,137,.71,.003,.29)},19)]}const se=r=>X0(r,!1),ie=r=>X0(r,!0),Xt=[[-.33,-.18,1,.62,1.96,-.11,.29,.26],[-.18,0,2,1.04,1.77,-.08,.14,.67],[0,.16,3,1.14,1.51,.08,-.13,.87],[.16,.33,1,.89,2.38,.05,-.21,1.04],[1.35,1.51,2,1.26,1.93,-.083,.31,1.49],[1.51,1.68,3,1.17,2.24,-.05,.26,1.57],[3.32,3.47,1,.32,2.61,.045,.15,1.44],[3.47,3.64,2,.19,3.01,.028,.08,1.78]],At=[[.08,.24,1,.87,2.46,.103,-.24,.57],[.24,.43,3,.68,2.18,.081,-.18,.71],[.43,.57,2,.42,1.74,.07,-.12,.52],[1.74,1.92,1,1.14,2.33,-.091,.39,1.17],[1.92,2.08,3,1.22,1.85,-.069,.26,1.09]];function Wt(r){const a={K:"K",Q:"D",R:"T",B:"L",N:"S"},s=r.move?.san;return s?s.replace(/[KQRBN]/g,t=>a[t]):r.attSq+"#"}async function X0(r,a){const{cine:s,att:t,king:i,camera:o,U:c}=r;s.renderer.shadowMap.enabled=!1,s.bloom.threshold=1.33,s.bloom.strength=a?.21:.146,c.uVig.value=.51,c.uFadeNear.value=12,c.uFadeFar.value=35;const f={sun:{value:P(-.44,.53,-1).normalize()},crown:{value:new L0(r.P.distanceTo(r.K)*.5,0)}};for(const S of["t","night","surge","storm","backlight","flare","bolt","fracture","front"])f[S]={value:0};f.night.value=a?1:.05,f.storm.value=a?.18:.58;const n=Q0(r,f),e=n.half,p=Wt(r),u=await dt(r,a),h=ht(r,n,a),x=a?_t(r,e,p):kt(r,p,e),b=ut(r,a),k=vt(r,f,a),C=a?Gt(r,e,p):U0(r,n,!0),Z=q0(r,!1,a?{theme:"EXPRESS",cuts:At,accent:P(.038,.87,.72)}:{theme:"TEMPLE",cuts:Xt,accent:P(1,.51,.035)}),l=a?14:13.5,g=l-1.87,m=a?7.5:7.58;function w(S,{still:M}){const V=Z.pose(S-m,M),d=V?m+V[0]:S,z=d-m,N=o.aspect,Q=Math.max(1,.94/N),S0=Math.max(1,1.43/N),g0=(y,v)=>d<y?0:Math.exp(-(d-y)*v),e0=a?G(d,5.51,6.51)*(1-G(d,7.36,8.35)):g0(6,3.18),k0=g0(m,3.8);f.t.value=d,f.surge.value=.64*e0+.39*k0,f.flare.value=a?.63*e0+.24:G(d,6.35,7.4)*(1-G(z,.19,2.45)),f.backlight.value=.36*e0;const T0=x(d);h(d);const s0=S>=g-.23,A0=Math.max(0,Math.min(z,3.31)),w0=a&&d>=4.21&&d<6.1;if(b(d-.75*A0,a?0:G(d,6,9),w0?e+T0:0,w0?12:0),a)c.uInkStr.value=d>=6.38&&d<7.42?0:1,i.traverse(y=>{y.isMesh&&y.layers.set(z>0&&!V?H:0)}),k(z/1.52),i.visible=z<2.66,C(z);else{k((d-6.44)*1.76);const y=z<.44?z:z<2.97?.44+(z-.44)*.75:2.3375+(z-2.97);C(y,!!V)}const P0=a?.043*e0:.072*g0(6.6,2.2);t.rotation.z=-P0,t.position.y=Math.abs(Math.sin(P0))*.28,c.uTime.value=d,c.uCA.value=M?0:.004*e0,c.uSpeed.value=M?0:.48*k0;const W0=a?.54+.25*Math.sin(d*.79):-.59+.23*Math.cos(.92*d);u(w0?.17+(d-4.21)*.28:W0,(s0?.55:1.04)+.33*e0);function D(y,v,I=42,U=0,f0=1){y.x=v.x+(y.x-v.x)*f0,y.z=v.z+(y.z-v.z)*f0,!M&&!V&&(y.add(C0(d,a?6.46:6,a?.054:.103,a?1.8:5.2)),a||y.add(C0(d,11.06,.051,9))),r.aim(y,v,I),o.rotateZ(U),o.updateMatrixWorld()}if(s0||d<2.33){const y=s0?E(d,g-.23,l):d/2.33,v=s0?n.overview(-.38+.17*y,.49+.046*y,!0):n.overview(.29-.17*y,.51-.058*y),I=s0?0:G(d,1.04,2.63),U=Math.max(4.9,(e+.71)*2.12)*S0;D(v.pos.lerp(P(.4,1.39,U),I),v.look.lerp(P(0,.84,0),I),v.fov+4*I)}else if(V){const[,,,y,v,I,U,f0]=V;D(P(e+v*Math.sin(U),f0,v*Math.cos(U)),P(e,y,0),43,I,Q)}else if(a)if(d<4.21){const y=E(d,2.33,4.21),v=Math.max(4.45,(p.length*.664+2.26)*.82)*S0;D(P(e+1.49-1.37*y,2.91+.51*y,-11.9+v+.92*(1-y)),P(e,3.51,-11.9),42,.071-.062*y)}else if(d<6.1){const y=(v,I,U)=>P(e+T0+v,I-.16,11.6+U);if(d<5.48){const v=E(d,4.21,5.48);D(y(6.35-2.38*v,1.26-.36*v,4.4+1.34*v),y(-1.68,1.62,0),45,-.08+.053*v,Q)}else{const v=E(d,5.48,6.1);D(y(-3.02-1.11*v,.41,3.13),y(-3.79,.79,0),39,.07,Q)}}else if(d<7.5){const y=E(d,6.1,7.5);D(P(e+.24,1.14,19.5),P(e,.81,0),Math.max(9.2,6.1/N)+y*.68,-.025)}else if(z<2.42){const y=E(z,0,2.42);D(P(e+1.53+.46*y,.54+.77*y,2.58+.42*y),P(e,.67+.63*y,0),43,-.12+.19*y,Q)}else{const y=G(z,2.43,4.29),v=E(z,2.14,4.14),I=.014+1.35*(1-v)+.23*Math.sin(v*Math.PI*2.7)*(1-v);D(P(e+.34-.31*y,I+(.29+.88*y)*Q,1.94-1.53*y),P(e+.34*Math.sin(v*7.7)*(1-v),I,.29*Math.sin(Math.PI*v)),41,.035-.1*y,Q)}else{const y=(v,I,U)=>P(e+.65+v,1.69+I,-11.9+U);if(d<3.36){const v=E(d,2.33,3.36);D(P(-e+.76-.52*v,.47+.16*v,2.81-.38*v),P(-e,.76,0),41,-.078+.049*v,Q)}else if(d<5.13){const v=E(d,3.36,5.13);D(y(-3.23+.98*v,.67+.53*v,9.34-1.87*v),y(-1.61,1.44,0),39,.065-.078*v,Math.max(1,1.32/N))}else if(d<6.45){const v=E(d,5.13,6.03),I=G(d,6,6.67);D(y(-1.41-.72*v,.76,.14+4.57-1.51*v+4.73*I),y(-.63-.23*v,1.24-.24*v,.21),42,-.071+.12*I,Q)}else if(z<0){const v=G(d,6.45,7.44);D(P(e-.83+.61*v,.39+.32*v,3.17-.93*v),P(e,.59+.31*v,0),43,-.046+.12*v,Q)}else{const v=G(z,.09,3.45),I=G(z,2.47,3.96);D(P(e-1.19+2.18*v,.68+1.53*v,2.61+.56*v+1.71*I),P(e,.92+.15*Math.sin(1.09*z)-.52*I,0),43,.041-.086*v,Q)}}n.focus(Math.max(0,z))}return{apply:w,duration:l,titleAt:g,still:l-.59,dispose:Z.dispose,cues:Bt(a,l,g),live:a?"Schachmatt! Der Mitternachtsexpress fährt vorbei. Der König zerfällt in Fahrkarten.":"Schachmatt! Die Tempelglocke schlägt. Goldene Risse durchziehen den König und er zerbricht."}}export{se as belfry,ie as midnight};
