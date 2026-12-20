import{S as se,L as E,e as O,s as _,r as re}from"./cine-DuLobpAT.js";import{s as X,X as G,i as ie,G as ce,a6 as le,P as fe,t as J,b as ue,o as pe,_ as U,M as de,Z as me,Q as ee,b6 as te,V as Y}from"./three.module--T60Npcw.js";import{shards as he}from"./core-Cec2cvb3.js";import{l as ge}from"./horizon-Dn8HNulR.js";import{bO as ve,aC as xe}from"./index-HNNhzNbD.js";const be=0,R=1,W=2,L=3,oe=[[-.45,-.36,be,1.22,1.72,-.09,.06,.95],[-.36,-.24,R,1.18,1.39,-.08,.06,.92],[-.24,-.115,R,1.04,1.72,-.08,.12,.83],[-.115,0,W,.78,2.38,-.1,.18,.61]],ye=[...oe,[0,.126,L,1.19,1.28,.135,-.21,.84],[.126,.256,L,1.12,1.52,.092,-.28,.91],[.256,.405,W,.87,2.16,.06,-.34,1.09],[.405,.55,R,.8,2.6,.02,-.42,1.25],[1.01,1.13,R,1.25,1.68,-.18,.52,1.56],[1.13,1.29,W,1.18,1.94,-.155,.42,1.5],[1.29,1.45,L,1,2.36,-.09,.31,1.4],[1.45,1.625,L,.86,2.84,-.015,.17,1.3],[1.625,1.75,R,.73,3.04,.01,.04,1.24],[2.83,2.9,R,.45,2.9,-.08,.14,1.84],[2.9,3.043,W,.28,2.87,.07,.29,1.73],[3.043,3.195,R,.23,3.46,.04,.32,2.05]],Me=[...oe,[0,.125,L,.85,2.32,-.05,-.2,.43],[.125,.236,W,.79,2.65,.03,-.12,.54],[.835,.905,R],[.905,1.046,L],[1.046,1.19,W],[1.19,1.32,R]],we=`
 varying vec2 uv0;
 uniform sampler2D tDiffuse,depth,normalMap;
 uniform vec2 pixel;
 uniform float aspect,stage,frame,clock;
 uniform vec3 accent;
 float hash(float x){return fract(sin(x)*14327.31);}
 float hash2(vec2 xy){return hash(dot(mod(xy,71.),vec2(123.14,41.61)));}
 float noise(float x){
   float a=floor(x);
   return mix(hash(a),hash(a+1.),fract(x))-.5;
 }
 // Fast senkrechter Stamm mit gesplitterten, ausdünnenden Nebenästen.
 float bolt(vec2 q){
   float y=q.y;
   float x=q.x-.16*y-.135*noise(y*4.)-.061*noise(y*14.)-.018*noise(y*38.);
   float d=abs(x);
   float right=.33-y,left=.08-y;
   if(right>0. && right<.63)
     d=min(d,abs(x-.78*right-.062*noise(right*19.))*(1.9+right*8.));
   if(left>0. && left<.64)
     d=min(d,abs(x+.93*left+.078*noise(left*11.))*(1.7+left*8.));
   return d;
 }
 void main(){
   vec2 q=(uv0-.5)*vec2(aspect,1.)*2.;
   float grit=hash2(floor(q*420.));
   vec3 black=vec3(.017,.012,.027);
   vec3 white=vec3(1.,.945,.83);
   vec2 uv=uv0+pixel*(grit-.5)*.8;
   float obj=1.-step(.999998,texture2D(depth,uv).r);
   vec3 n=texture2D(normalMap,uv).xyz*2.-1.;
   vec3 orig=texture2D(tDiffuse,uv0).rgb;
   float edge=length(fwidth(n));
   float light=dot(n,normalize(vec3(-.69,.75,.41)));
   // Zwei Strichrichtungen in den Halbtönen, feine Rasterpunkte im Weiß.
   float stroke=step(.49,fract(88.*q.y+42.*q.x+.13*grit));
   float crosscut=step(.73,fract(65.*q.y-62.*q.x+.06*grit));
   float shade=step(.11,light)*.55+.45*step(.59,light);
   shade*=1.-stroke*step(light,.59)-.28*crosscut;
   float rim=1.-smoothstep(.17,.43,n.z);
   float rimLight=max(rim,step(.49,edge));
   vec3 stone=mix(black,white,clamp(shade+.74*rimLight,0.,1.));

   // Der erste Druck läuft zur Krone, der zweite reißt seitlich auf.
   // Beim Aufprall laufen die Linien flach übers Brett.
   float burst=step(.94,clock);
   float land=step(2.7,clock);
   #ifdef SEA
     land=step(.82,clock);
   #endif
   vec2 d=q-vec2(.02,.18-.27*land);
   d.y+=d.x*(.18*burst-.24*land);
   d.y*=1.+.39*burst+2.55*land;
   float r=length(d),a=atan(d.y,d.x);
   float sector=a*52.+.18*noise(a*39.);
   float seed=floor(sector)+frame*83.;
   float jitter=hash(seed);
   float tooth=abs(fract(sector)-.48+(hash(seed+103.)-.5)*.49);
   float fine=step(tooth,.009+.06*r)*step(.38+.83*jitter,r)*step(.55,hash(seed+4.));
   float cut=step(tooth,.01+.49*r)*step(.32+.72*jitter,r)*step(.85,hash(seed+3.));
   float flare=pow(max(0.,cos(a*13.+frame)),42.)*(1.-smoothstep(.21,.81,r));
   float dust=step(.86,hash2(floor(q*88.)))*step(.67,grit);
   float focus=1.-smoothstep(.08,1.24,r);
   float slash=abs(d.y+d.x*.31+.045*noise(q.x*13.));
   float plume=step(r,.5+.47*noise(a*9.)+.36*noise(a*27.)+.08*grit);
   float ring=.38+.39*fract(.24*frame);
   float wake=1.-smoothstep(.002,.022,abs(length(d*vec2(.7,1.))-ring+.023*grit+.035*noise(a*5.)));
   wake*=smoothstep(-.4,.51,sin(3.*a+frame)+.6*noise(a*8.));
   vec3 ground=black;
   if(stage<.5){
     // Schwarzer Atemzug. Nur die erste Kante und der Funke bleiben.
     stone=accent*rimLight*.28;
   }else if(stage<1.5){
     ground+=accent*(.13*focus+.16*fine+.28*cut+.28*flare+.13*plume);
     ground+=white*wake*burst*.47;
     stone=mix(black,accent,rimLight*.90)+white*step(.39,light)*.66;
   }else if(stage<2.5){
     ground=mix(black,accent,.13+.47*focus+.43*plume);
     ground=mix(ground,black,max(cut,fine));
     ground+=white*(flare+.63*step(slash,.014)+.65*wake);
     stone=mix(black,white,max(shade*.51,.84*rimLight));
   }else{
     float dots=step(length(fract(uv0/pixel/4.)-.5),.17*r);
     ground=mix(white,accent,.03+dots*.29+.08*grit);
     ground=mix(ground,black,clamp(.8*fine+cut+.57*dust,0.,1.));
     ground=mix(ground,accent,clamp(.78*wake+.91*plume+.4*step(slash,.066),0.,1.));
     stone=mix(stone,black,smoothstep(.26,.64,edge));
   }
   // Beim Aufschlag bleibt die reale Brettperspektive als zweifarbiger
   // Holzschnitt unter den Trümmern sichtbar.
   if(land>.5){
     float l=dot(orig,vec3(.39,.5,.11));
     float tone=step(.16,l)*.24+.42*step(.28,l)+.31*step(.56,l);
     tone*=1.-.41*stroke*step(l,.47);
     vec3 floorInk=mix(black,accent,tone)+white*.45*step(.75,l);
     if(stage>2.5)floorInk=mix(white,accent,.16+.84*tone);
     ground=mix(ground,floorInk,.72)+white*(.22*fine+.7*wake);
   }
   vec3 rgb=mix(ground,stone,obj);
   #if defined(TEMPLE)
     float wave=length(q*vec2(.73,1.42))+.018*grit+.015*noise(a*11.);
     float ripple=step(.94,fract(wave*3.-clock))*step(.51,grit);
     rgb+=accent*(.31*ripple+.62*wake)*(1.-obj);
     rgb+=accent*obj*smoothstep(.22,.44,orig.r-orig.b);
   #elif defined(EXPRESS)
     float rail=q.y+.14*q.x;
     float streak=hash(floor(rail*142.)+frame);
     float cutout=step(.84,streak)*step(.31+hash(streak)*.71,abs(q.x));
     rgb=mix(rgb,mix(white,accent,grit),cutout*.76);
     rgb+=vec3(.81,.021,.036)*step(abs(rail),.014+.009*grit);
   #elif defined(SEA)
     // Zwei auslaufende Schaumbögen hinter der Figur.
     float x=q.x;
     float front=q.y+.41+.26*x-.28*x*x+.063*noise(x*8.)+.081*noise(x*18.);
     float spray=abs(front-.09+.17*noise(x*23.));
     float foam=1.-smoothstep(.016,.039,abs(front)+.026*grit);
     float water=1.-smoothstep(-.4,.02,front);
     if(obj<.5 && land<.5){
       rgb=mix(rgb,accent,.65*water+.57*step(spray,.013));
       rgb+=white*.84*(foam+step(abs(front+.088),.008));
     }
   #else
     if(clock<.55){
       float dist=bolt(q);
       float reach=smoothstep(-.032,.032,q.y+clamp((clock+.44)*5.-.59,-.59,1.));
       float glow=exp(-31.*dist)*reach;
       rgb=mix(rgb,accent,glow);
       rgb+=white*reach*(1.-smoothstep(.003,.014,dist));
     }
     if(clock>0.){
       float core=orig.r-max(orig.b,orig.g);
       rgb=mix(rgb,accent*1.22,obj*smoothstep(.19,.62,core));
     }
   #endif
   gl_FragColor=vec4(rgb*(.88+.12*grit),1.);
 }`;function Ce(r,u,d){const{U:x,cine:a,camera:g,att:b}=r,c=d?.cuts??(u?Me:ye),l={tDiffuse:{value:null},depth:x.tDepth,normalMap:x.tNormal,pixel:x.uInkPx,aspect:{value:1},stage:{value:0},frame:{value:0},clock:{value:0},accent:{value:d?d.accent:u?new X(.08,.69,.96):new X(.93,.034,.084)}},t=new se(new G({uniforms:l,depthWrite:!1,depthTest:!1,defines:d?{[d.theme]:1}:u?{SEA:1}:{},vertexShader:"varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:we}));return a.composer.addPass(t),t.enabled=!1,{pose(o,e){const s=e?-1:c.findIndex(([k,w])=>o+1e-7>=k&&o+1e-7<w),m=c[s];return t.enabled=!!m,b.visible=!m,m?(l.frame.value=s,l.clock.value=m[0],l.stage.value=m[2],l.aspect.value=g.aspect,m):null},dispose:()=>t.dispose()}}const S=(...r)=>new X(...r),Z=S(0,1,0);function ae(r){r.updateWorldMatrix(!0,!0);const u=[],d=[];return r.traverse(x=>{if(!x.isMesh)return;const{position:a}=x.geometry.attributes,g=u.length;for(let l=0;l<a.count;l++)u.push(S().fromBufferAttribute(a,l).applyMatrix4(x.matrixWorld).sub(r.position));const b=x.geometry.index,c=l=>u[g+(b?b.getX(l):l)];for(let l=0;l<(b?b.count:a.count);l+=3)d.push([c(l),c(l+1),c(l+2)])}),{points:u,faces:d}}function ke(r,u){let d,x=-1/0;for(let a=0;a<64;a++){const g=a*Math.PI/32,b=S(Math.sin(g),0,Math.cos(g)),c=u.clone().addScaledVector(b,1.53),l=r.local(c),t=new te(u,c),o=S();let e=2;for(const w of r.obstacles)e=Math.min(e,t.closestPointToPoint(w,!0,o).distanceTo(w));const s=Math.max(Math.abs(l.x),Math.abs(l.z))<4.24,k=(e>.615?8:e*4)+(s?3:0)+b.z*.62+b.x*.45+Math.min(e,1)*.52;k>x&&(d=b,x=k)}return d}function Re(r,u){const{points:d}=ae(r),x=r.position.clone(),a=ke(u,x),g=S().crossVectors(Z,a),b=d.map(o=>[o.dot(a),o.y]),c=Array.from({length:101},(o,e)=>{const s=e*.018,m=Math.cos(s),k=Math.sin(s);let w=0;for(const[z,T]of b)w=Math.max(w,z*k-T*m);return w}),l=c[87],t=c.indexOf(Math.min(...c.slice(87)),87)*.018;return{dir:a,apply(o){const e=o-.29,s=_(e,0,.615),m=Math.max(0,e-.615),k=t*s**1.65-.155*Math.abs(Math.sin(m*19))*Math.exp(-m*8.4),w=Math.max(0,k/.018),z=Math.min(99,Math.floor(w)),T=J.lerp(c[z],c[z+1],w-z);r.quaternion.setFromAxisAngle(g,k),r.position.copy(x).addScaledVector(a,l*(1-Math.cos(k))+.085*O.out2(_(m,0,.23))),r.position.y=T}}}function ze(r,u,d){const x=[],a=[],g=[];for(const e of r){const s=[],m=[];let k=e[e.length-1],w=u.dot(k)-d;for(const z of e){const T=u.dot(z)-d;if(w<0!=T<0){const n=k.clone().lerp(z,w/(w-T));s.push(n),m.push(n),g.push(n)}(T<0?s:m).push(z),k=z,w=T}for(const[z,T]of[[s,x],[m,a]])z.length>=3&&(z.inner=e.inner,T.push(z))}if(g.length<3)return null;const b=g.reduce((e,s)=>e.add(s),S()).divideScalar(g.length),c=S().crossVectors(u,Math.abs(u.y)<.8?Z:S(1,0,0)).normalize(),l=S().crossVectors(u,c),t=g.map(e=>{const s=e.clone().sub(b);return{p:e,angle:Math.atan2(s.dot(l),s.dot(c))}}).sort((e,s)=>e.angle-s.angle).map(e=>e.p),o=t.slice().reverse();return t.inner=o.inner=!0,x.push(t),a.push(o),[x,a]}function ne(r,u,d,x){const a=new ue;for(const e of r)for(const s of e)a.expandByPoint(s);const g=a.getSize(S()),b=a.getCenter(S());if(u&&g.length()>.115){const e=g.y>g.x&&g.y>g.z?"y":g.x>g.z?"x":"z",s=S(d()-.5,d()-.5,d()-.5);s[e]=1,s.normalize();const m=ze(r,s,s.dot(b)+(d()-.5)*g[e]*.25);if(m){for(const k of m)ne(k,u-1,d,x);return}}const c=[],l=[];function t(e,s){c.push(e.x-b.x,e.y-b.y,e.z-b.z),l.push(s?1:0)}for(const e of r)for(let s=1;s<e.length-1;s++)t(e[0],e.inner),t(e[s],e.inner),t(e[s+1],e.inner);const o=new pe;o.setAttribute("position",new U(c,3)),o.setAttribute("interior",new U(l,1)),o.computeVertexNormals(),x.push({geo:o,center:b})}function qe(r,u,d,x,a,g,b){const{center:c,geo:l}=r,t=new de(l,x);t.layers.set(E),a.add(t);const o=c.clone().add(S(u.half,0,0)),e=S(c.x+(d()-.5)*.24,0,c.z+(d()-.5)*.24).normalize(),s=.83+d()*1.94,m=S(d()-.5,d()-.5,d()-.5).normalize(),k=3.1+d()*8.9,w=.54+d()*1.76,z=(1.44-c.y)*.17+d()*.041,T=(w+Math.sqrt(w*w+20*c.y))/10,n=S().copy(o);let f=s*(T+.28);for(let v=.06;v<f;v+=.06){n.copy(o).addScaledVector(e,v);const M=u.local(n);if(Math.max(Math.abs(M.x),Math.abs(M.z))>4.35||u.obstacles.some(V=>Math.hypot(n.x-V.x,n.z-V.z)<.43)){f=v;break}}l.computeBoundingSphere();const h=l.boundingSphere.radius*2.52,i=new me,p=l.attributes.position,y=S(),q=new ee;return(v,M,V)=>{t.layers.set(V?0:E);const B=Math.max(0,v-z),P=Math.max(0,B-T),D=s*(Math.min(B,T)+.28*(1-Math.exp(-P*6))),F=D<f?D:f-.16*(1-Math.exp(-4*(D-f)));t.position.copy(o).addScaledVector(e,F+M*.023),t.quaternion.setFromAxisAngle(m,k*(Math.min(B,T)+.26*(1-Math.exp(-P*6.8)))),y.copy(Z).applyQuaternion(q.copy(t.quaternion).invert());let A=0;for(let N=0;N<p.count;N++)A=Math.max(A,-y.x*p.getX(N)-y.y*p.getY(N)-y.z*p.getZ(N));const I=c.y+w*B-5*B*B;t.position.y=Math.max(A,I)+Math.abs(Math.sin(18*P))*.16*Math.exp(-P*6.4);const j=h*(1-_(t.position.y-A,0,.49));i.makeScale(j,1,j).setPosition(t.position.x,.006,t.position.z),g.setMatrixAt(b,i)}}function _e(r,u,d=!1){const{faces:x}=ae(r.king),a=re(6431),g=[];ne(x,r.lite?5:6,a,g);const b={value:0},c=new G({side:ie,uniforms:{heat:b,glow:{value:d?S(4.5,1.53,.064):S(3.1,.035,.007)},black:{value:+(r.king.userData.code[0]==="b")}},vertexShader:`
     attribute float interior;
     varying float broken;
     varying vec3 n;
     void main(){
       n=normalMatrix*normal;broken=interior;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,fragmentShader:`
     uniform float heat,black;
     uniform vec3 glow;
     varying float broken;
     varying vec3 n;
     void main(){
       vec3 N=normalize(n);
       float f=dot(N,vec3(-.44,.69,.56));
       vec3 color=mix(vec3(.39,.62,.81),vec3(.058,.04,.109),black)*(.33+.69*step(.14,f)+.6*step(.63,f));
       color+=vec3(.59,.069,.076)*smoothstep(.3,.95,-N.x);
       vec3 inside=vec3(.014,.007,.023)+vec3(.053,.039,.08)*step(.01,f)+vec3(.18,.13,.16)*step(.56,f);
       inside+=vec3(.42,.11,.08)*max(0.,-.35-N.x);
       inside+=glow*heat*(.13+.48*step(-.3,f)+.52*step(.5,f));
       gl_FragColor=vec4(mix(color,inside,broken),1.);
     }`}),l=new ce;r.scene.add(l);const t=new le(new fe(1,1).rotateX(-Math.PI/2),new G({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;
      void main(){
       v=uv-.5;
       gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec2 v;
      void main(){gl_FragColor=vec4(.001,0.,.005,.9*(1.-smoothstep(.16,.5,length(v))));}`}),g.length);l.add(t),t.layers.set(E),t.frustumCulled=!1;const o=g.map((s,m)=>qe(s,u,a,c,l,t,m)),e=he(l,Array.from({length:r.lite?40:95},()=>{const s=a()*Math.PI*2,m=.18+a()*1.23;return{at:(1.41-m)*.17,o:S(u.half,m,0),v:S(Math.cos(s),.21+a(),Math.sin(s)).multiplyScalar(1.43+a()*2.9),spin:S(32*a(),23*a(),44*a()),size:.005+.013*a(),life:.35+a()*.32,stretch:S(1,2.4,1)}}),{color:16725510});return e.mesh.material.emissive.setRGB(3.5,d?1.6:.16,.012),e.mesh.layers.set(E),(s,m)=>{if(l.visible=s>=0,r.king.visible=!l.visible,!l.visible)return;const k=O.out2(_(s,0,.26));b.value=1-O.smooth(_(s,.42,3.04));const w=s*.134+.866*Math.max(0,s-2.34);for(const z of o)z(w,k,m);t.instanceMatrix.needsUpdate=!0,e.update(w)}}const C=(...r)=>new X(...r),$=C(0,1,0);function Se({chess:r,color:u,kingSq:d,pieceAt:x}){const a=new Set(r.attackers(d,u)),g=d.charCodeAt(0),b=Number(d[1]);for(let c=g-1;c<=g+1;c++)for(let l=b-1;l<=b+1;l++){if(c<97||c>104||l<1||l>8)continue;const t=String.fromCharCode(c)+l,o=r.get(t);if(o&&o.color!==u)continue;const e=r.attackers(t,u);e.length===1&&a.add(e[0])}return new Set([...a].map(x))}function Ve(r,u,d,x={value:1}){return new G({uniforms:{...r,shade:x,tint:{value:u},role:{value:d}},vertexShader:`
    varying vec3 p,local;
    void main(){
      local=position;
      p=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:`
    varying vec3 p,local;
    uniform float tint,role,flare,bolt,shade;
    uniform vec2 crown,foot,tip;
    uniform float ground;
    void main(){
      vec2 uv=abs(local.xz);
      float edge=max(uv.x,uv.y);
      if(role<0.){
        float e=4.55-edge;
        float trim=step(abs(e-.12),.018)+step(abs(e-.37),.012)+step(abs(p.y+.17),.016);
        vec3 gold=vec3(.44,.16,.056);
        gl_FragColor=vec4(vec3(.026,.007,.023)+gold*trim+
          vec3(.083,.012,.026)*step(-.05,p.y),1.);
        return;
      }
      vec3 color=mix(vec3(.016,.01,.038),vec3(.095,.064,.125),tint);
      float grain=.53+.34*sin(97.*p.z+sin(8.*p.x)+.33*sin(p.z*212.));
      color+=vec3(.018,.006,.013)*grain;
      color*=1.-.73*smoothstep(.48,.5,edge);
      float radius=length(uv);
      float frame=1.-smoothstep(.007,.019,abs(edge-.454));
      vec3 accent=role>3.5?vec3(1.,.017,.026):role>2.5?vec3(.92,.44,.074):vec3(.076,.30,.39);
      if(role>=2.)color+=accent*(.35*frame+.22*(1.-smoothstep(.29,.62,radius)));
      if(role>2.5) color+=accent*flare*.21;
      if(role>.5 && role<3.5)color*=1.-.77*shade*(1.-smoothstep(.21,.41,radius));
      vec2 axis=tip-foot;
      float f=clamp(dot(p.xz-foot,axis)/max(.001,dot(axis,axis)),0.,1.);
      float dist=length(p.xz-foot-axis*f);
      color*=1.-ground*.91*(1.-smoothstep(.11,.42-.12*f,dist));
      color+=bolt*vec3(1.38,.009,.017)*exp(-2.8*distance(p.xz,crown));
      gl_FragColor=vec4(color,1.);
    }`})}function Te(r,u){return new G({uniforms:{black:{value:+r},guard:{value:+u},fade:{value:1}},transparent:!0,vertexShader:`
    varying vec3 n;
    void main(){
      n=normalMatrix*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    uniform float black,guard,fade;
    varying vec3 n;
    void main(){
      vec3 N=normalize(n);
      float light=dot(N,vec3(-.62,.65,.41));
      float rim=1.-smoothstep(.08,.51,N.z);
      vec3 base=mix(vec3(.036,.029,.064),vec3(.008,.005,.021),black);
      vec3 c=base*(.32+.51*step(-.21,light)+.42*step(.59,light));
      c+=vec3(.072,.023,.045)*rim;
      c+=guard*vec3(.14,.41,.62)*(.32*step(.32,light)+.73*rim+.05);
      gl_FragColor=vec4(c,fade);
    }`})}function Ie(r,u){const{G:d,scene:x,king:a,att:g,mid:b,d:c,camera:l}=r,t=d.parent,o=Math.atan2(c.z,c.x);t.rotation.y=o,t.position.copy(b).applyAxisAngle($,o).negate(),t.updateMatrixWorld(!0);const e=r.P.distanceTo(r.K)*.5,s=t.position.clone(),m=Se(r);u.foot={value:new Y},u.tip={value:new Y},u.ground={value:1};const k=[],w=new Map,z=i=>[Math.round(i.x*2),Math.round(i.z*2)].join(",");for(const i of r.pieces){const p=i===a?4:i===g?3:m.has(i)?2:1,y=i.getWorldPosition(C()),q=i.userData.code[0]==="b",v=p>=3?ge(u,q):Te(q,p===2);w.set(z(i.position),{role:p,shade:v.uniforms.fade}),i.traverse(M=>{M.isMesh&&(M.material=v,p<3&&M.layers.set(E))}),p<3&&k.push({p:y,mat:v})}for(const i of[g,a])x.attach(i),i.quaternion.identity();const T=new Map;for(const i of d.children){if(!i.isMesh||i.geometry.type!=="BoxGeometry")continue;const p=w.get(z(i.position)),y=i.geometry.parameters.width>1?-1:p?.role||0,q=Math.abs(Math.round(i.position.x+i.position.z))%2,v=p?.shade??y*2+q;T.has(v)||T.set(v,Ve(u,q,y,p?.shade)),i.material=T.get(v)}const n=[];for(const i of[-4.56,4.56])for(const p of[-4.56,4.56])for(const y of[-.38,1.42])n.push(t.localToWorld(C(i,y,p)));function f(i,p,y=!1){const v=s.clone().setY(.42),M=C(Math.sin(i)*Math.cos(p),Math.sin(p),Math.cos(i)*Math.cos(p)),V=C().crossVectors($,M).normalize(),B=C().crossVectors(M,V),P=Math.tan(J.degToRad(38*.5)),D=y?l.aspect<1?.49:.405:.792,F=.787;let A=0,I=-1/0,j=1/0;for(const N of n){const Q=N.clone().sub(v),K=Q.dot(M);A=Math.max(A,K+Math.abs(Q.dot(V))/(l.aspect*.935*P)),I=Math.max(I,Q.dot(B)+K*D*P),j=Math.min(j,Q.dot(B)-K*F*P)}return A=Math.max(A,(I-j)/((D+F)*P)),v.addScaledVector(B,(I+j+(F-D)*A*P)*.5),{pos:v.clone().addScaledVector(M,A),look:v,fov:38}}function h(i){const p=C(0,1.31,0).applyQuaternion(a.quaternion).add(a.position);u.foot.value.set(a.position.x,a.position.z),u.tip.value.set(p.x,p.z);const y=u.tip.value.clone().sub(u.foot.value),q=a.quaternion.angleTo(new ee);u.foot.value.addScaledVector(y.normalize(),.285*Math.cos(q)*_(q,0,.37)),u.tip.value.lerp(u.foot.value,_(p.y,.36,1.06)),u.ground.value=a.visible?1:1-_(i,.42,2.24);const v=l.position,M=new te(v,C()),V=C(),B=[a.position,g.position,p];for(const{p:P,mat:D}of k){let F=1;for(const A of B){if(M.end.copy(A).y=A===p?p.y:Math.max(.4,Math.min(.67,p.y)),M.closestPointToPoint(P,!0,V),V.distanceTo(M.end)<.3)continue;const I=Math.max(0,V.y-1.1),j=Math.hypot(P.x-V.x,P.z-V.z,I);F=Math.min(F,.025+.975*_(j,.31,.72))}D.uniforms.fade.value=F,D.depthWrite=F>.98}}return{half:e,center:s,overview:f,focus:h,obstacles:[...k.map(i=>i.p),g.position.clone()],local:i=>t.worldToLocal(i.clone())}}const H=11.68;function Pe(r,u){const d=r.createBuffer(1,r.sampleRate*3,r.sampleRate),x=d.getChannelData(0);let a=7983;function g(){return a=Math.imul(1664525,a)+1013904223|0,(a>>>0)/4294967296}for(let n=0;n<x.length;n++)x[n]=g()*2-1;function b(n,f,h,i,p,y,q){const v=r.createGain(),M=v.gain;if(M.setValueAtTime(0,f),M.linearRampToValueAtTime(i,f+p),M.exponentialRampToValueAtTime(1e-5,f+h),q?n.connect(q).connect(v):n.connect(v),y&&r.createStereoPanner){const V=r.createStereoPanner();V.pan.value=y,v.connect(V).connect(u)}else v.connect(u);n.buffer?n.start(f,g()*2.9):n.start(f),n.stop(f+h+.01)}function c(n,f,h,i,p,y=.005,q=0,v=.85){const M=r.createBufferSource();M.buffer=d,M.loop=!0;const V=r.createBiquadFilter();V.type="bandpass",V.frequency.setValueAtTime(h,n),V.frequency.exponentialRampToValueAtTime(i,n+f),V.Q.value=v,b(M,n,f,p,y,q,V)}function l(n,f,h,i,p,y=.006,q=0,v="sine"){const M=r.createOscillator();M.type=v,M.frequency.setValueAtTime(h,n),M.frequency.exponentialRampToValueAtTime(i,n+f),b(M,n,f,p,y,q)}function t(n,f,h,i,p){for(const y of[-.54,.54]){const q=r.createOscillator();q.type="sawtooth",q.frequency.setValueAtTime(h+y*1.52,n),q.frequency.exponentialRampToValueAtTime(h*.93+y*.77,n+f);const v=r.createBiquadFilter();v.type="lowpass",v.Q.value=4.2,v.frequency.setValueAtTime(h*2.7,n),v.frequency.linearRampToValueAtTime(h*5.2,n+p),v.frequency.exponentialRampToValueAtTime(h*2.13,n+f),b(q,n,f,i,p,y,v)}}function o(n,f,h=.85){l(n,h*.42,131,43,.36*f,.007,0,"triangle"),l(n+.019,h,65,32,.59*f,.015),c(n,h*.61,298,80,1.35*f,.009),c(n,h*.2,1240,188,.42*f)}function e(n,f){o(n,f,.57),o(n+.185,f*.53,.41)}function s(n,f,h){for(let i=0;i<7;i++){const p=330+g()*710,y=n+.009*i*i;c(y,.13+g()*.16,p*2.7,p*.4,f*(.65-i*.075),.002,h,1.8),l(y,.12,p*.46,p*.29,f*(.09-i*.011),.002,h,"triangle")}c(n,.67,282,133,f,.01,h,4.2)}function m(n,f,h){for(const[i,p,y]of[[0,1,h],[.071,.4,-h],[.186,.27,h],[.37,.19,-h]])c(n+i,.48,3950,209,f*p*.86,.002,y),c(n+i,.93,670,111,f*p*1.13,.007,y);c(n+.056,1.86,163,57,f*1.92,.17,-h*.54),o(n+.036,f*.77,1.4)}function k(n,f,h){for(const[i,p]of[[-.62,-1.7],[.62,1.7]]){const y=f-.09;l(n,f,72+p,69+p*1.53,.084*h,y,i,"triangle"),l(n,f,143+p,139+p*2.1,.048*h,y,i,"triangle"),c(n,f,192,386+p*5,.75*h,y,i,7.2),c(n,f,430,1850+p*23,.185*h,y,i,2.4)}}function w(n,f,h){for(const i of[-.85,.85])c(n,f,380,117,1.28*h,f*.29,i),c(n+.08,f-.08,1650,426,.37*h,f*.36,i),c(n+.16,f-.2,4850,950,.095*h,f*.32,i)}function z(n){c(n,.15,5300,280,.95,.001),c(n,.29,1170,98,1.48,.004),o(n,.87,.44),c(n+.13,.31,223,2460,.56,.27,-.28),c(n+.16,.28,290,1530,.48,.245,.47)}function T(n,f){o(n,1.23,f);for(const h of[-.7,.7])c(n,f*.84,1880,134,1.25,.007,h),c(n+.014,f*.94,412,63,1.9,.05,h),l(n,f,90+h*3,45,.22,.022,h,"triangle")}return{band:c,tone:l,drum:o,heart:e,timber:s,thunder:m,tension:k,breakers:w,fracture:z,crash:T,hull:t}}function Ne(r,u,d){let x;const a=(t,o,e)=>[t,()=>{ve((s,m,k)=>{x??(x=Pe(s,k)),o(x,m)}),e&&xe(e)}],g=[a(0,({band:t,breakers:o,drum:e,hull:s},m)=>{s(m,3.06,r?44:49,r?.067:.075,1.51),t(m,4.52,208,117,1.12,.36,-.45),t(m,4.28,477,164,.4,.72,.48,1.35),o(m,3.8,.34),e(m+.26,.36,1.84)}),a(1.33,({timber:t,heart:o},e)=>{t(e,.25,-.6),o(e+.42,.29)})],b=r?[a(2.23,({tension:t,breakers:o,hull:e},s)=>{e(s,3.52,41,.108,3.35),t(s,3.52,1.32),o(s,3.51,.85)}),a(3.64,({thunder:t,heart:o},e)=>{t(e,.51,.52),o(e+.6,.53)}),a(4.79,({band:t,drum:o},e)=>{o(e,.61),t(e,.96,230,1270,1.12,.914,-.69),t(e,.96,460,3100,.41,.92,.66)}),a(6.26,({heart:t},o)=>t(o,.44)),a(7.82,({heart:t},o)=>t(o,.55))]:[a(2.54,({band:t,tension:o},e)=>{t(e,.52,180,1900,.56,.47,-.5),o(e,4.38,1.26)}),a(3.07,({thunder:t},o)=>t(o,.76,-.63)),a(4.2,({timber:t,drum:o},e)=>{t(e,1.11,.22),o(e,.85)}),a(4.96,({thunder:t,hull:o},e)=>{t(e,1.02,.36),o(e,1.93,47,.125,1.72)}),a(5.78,({band:t,heart:o},e)=>{o(e,.58),t(e,1.14,174,876,.87,1.07,-.37),t(e,1.14,200,1370,.52,1.08,.42)}),a(8.15,({band:t},o)=>t(o,.15,764,182,.42,.004,0,2.3))],c=[a(u,({fracture:t},o)=>t(o),18),a(d,({crash:t},o)=>t(o,r?2.36:.58),[28,35,48])],l=r?[a(d+.08,({breakers:t,thunder:o},e)=>{t(e,2.63,1.36),o(e+.14,.63,.24)}),a(11.26,({drum:t,breakers:o,hull:e},s)=>{e(s,1.71,42,.088,.09),t(s,.52,1.67),o(s,1.62,.28)})]:[a(H-.54,({timber:t,band:o},e)=>{t(e,.38,.26),o(e,.526,233,910,.41,.49,.35)}),a(H,({crash:t,timber:o,breakers:e,hull:s},m)=>{s(m,2.52,41,.134,.09),t(m,2.43),o(m+.026,.86,.54),e(m+.1,2.45,.52)},36)];return[...g,...b,...c,...l]}export{_e as c,H as f,Pe as i,Ce as k,Ie as m,Ne as s,Re as t};
