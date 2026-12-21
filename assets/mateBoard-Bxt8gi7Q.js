import{S as st,L as E,e as Z,s as A,r as nt}from"./cine-WKQ2xH9b.js";import{s as K,X as G,i as rt,G as it,a6 as ct,P as lt,t as O,b as ft,o as pt,_ as Y,M as ut,Z as ht,Q as J,b6 as tt,V as $}from"./three.module-D-pc-FX9.js";import{shards as dt}from"./core-GILBrAs0.js";import{l as mt}from"./horizon-B48wg-QL.js";const gt=0,I=1,W=2,L=3,et=[[-.45,-.36,gt,1.22,1.72,-.09,.06,.95],[-.36,-.24,I,1.18,1.39,-.08,.06,.92],[-.24,-.115,I,1.04,1.72,-.08,.12,.83],[-.115,0,W,.78,2.38,-.1,.18,.61]],vt=[...et,[0,.126,L,1.19,1.28,.135,-.21,.84],[.126,.256,L,1.12,1.52,.092,-.28,.91],[.256,.405,W,.87,2.16,.06,-.34,1.09],[.405,.55,I,.8,2.6,.02,-.42,1.25],[1.01,1.13,I,1.25,1.68,-.18,.52,1.56],[1.13,1.29,W,1.18,1.94,-.155,.42,1.5],[1.29,1.45,L,1,2.36,-.09,.31,1.4],[1.45,1.625,L,.86,2.84,-.015,.17,1.3],[1.625,1.75,I,.73,3.04,.01,.04,1.24],[2.83,2.9,I,.45,2.9,-.08,.14,1.84],[2.9,3.043,W,.28,2.87,.07,.29,1.73],[3.043,3.195,I,.23,3.46,.04,.32,2.05]],xt=[...et,[0,.125,L,.85,2.32,-.05,-.2,.43],[.125,.236,W,.79,2.65,.03,-.12,.54],[.835,.905,I],[.905,1.046,L],[1.046,1.19,W],[1.19,1.32,I]],bt=`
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
 }`;function Dt(n,e,r){const{U:p,cine:s,camera:l,att:u}=n,c=r?.cuts??(e?xt:vt),o={tDiffuse:{value:null},depth:p.tDepth,normalMap:p.tNormal,pixel:p.uInkPx,aspect:{value:1},stage:{value:0},frame:{value:0},clock:{value:0},accent:{value:r?r.accent:e?new K(.08,.69,.96):new K(.93,.034,.084)}},i=new st(new G({uniforms:o,depthWrite:!1,depthTest:!1,defines:r?{[r.theme]:1}:e?{SEA:1}:{},vertexShader:"varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:bt}));return s.composer.addPass(i),i.enabled=!1,{pose(d,t){const a=t?-1:c.findIndex(([v,g])=>d+1e-7>=v&&d+1e-7<g),h=c[a];return i.enabled=!!h,u.visible=!h,h?(o.frame.value=a,o.clock.value=h[0],o.stage.value=h[2],o.aspect.value=l.aspect,h):null},dispose:()=>i.dispose()}}const x=(...n)=>new K(...n),U=x(0,1,0);function ot(n){n.updateWorldMatrix(!0,!0);const e=[],r=[];return n.traverse(p=>{if(!p.isMesh)return;const{position:s}=p.geometry.attributes,l=e.length;for(let o=0;o<s.count;o++)e.push(x().fromBufferAttribute(s,o).applyMatrix4(p.matrixWorld).sub(n.position));const u=p.geometry.index,c=o=>e[l+(u?u.getX(o):o)];for(let o=0;o<(u?u.count:s.count);o+=3)r.push([c(o),c(o+1),c(o+2)])}),{points:e,faces:r}}function yt(n,e){let r,p=-1/0;for(let s=0;s<64;s++){const l=s*Math.PI/32,u=x(Math.sin(l),0,Math.cos(l)),c=e.clone().addScaledVector(u,1.53),o=n.local(c),i=new tt(e,c),d=x();let t=2;for(const g of n.obstacles)t=Math.min(t,i.closestPointToPoint(g,!0,d).distanceTo(g));const a=Math.max(Math.abs(o.x),Math.abs(o.z))<4.24,v=(t>.615?8:t*4)+(a?3:0)+u.z*.62+u.x*.45+Math.min(t,1)*.52;v>p&&(r=u,p=v)}return r}function _t(n,e){const{points:r}=ot(n),p=n.position.clone(),s=yt(e,p),l=x().crossVectors(U,s),u=r.map(d=>[d.dot(s),d.y]),c=Array.from({length:101},(d,t)=>{const a=t*.018,h=Math.cos(a),v=Math.sin(a);let g=0;for(const[b,M]of u)g=Math.max(g,b*v-M*h);return g}),o=c[87],i=c.indexOf(Math.min(...c.slice(87)),87)*.018;return{dir:s,apply(d){const t=d-.29,a=A(t,0,.615),h=Math.max(0,t-.615),v=i*a**1.65-.155*Math.abs(Math.sin(h*19))*Math.exp(-h*8.4),g=Math.max(0,v/.018),b=Math.min(99,Math.floor(g)),M=O.lerp(c[b],c[b+1],g-b);n.quaternion.setFromAxisAngle(l,v),n.position.copy(p).addScaledVector(s,o*(1-Math.cos(v))+.085*Z.out2(A(h,0,.23))),n.position.y=M}}}function Mt(n,e,r){const p=[],s=[],l=[];for(const t of n){const a=[],h=[];let v=t[t.length-1],g=e.dot(v)-r;for(const b of t){const M=e.dot(b)-r;if(g<0!=M<0){const V=v.clone().lerp(b,g/(g-M));a.push(V),h.push(V),l.push(V)}(M<0?a:h).push(b),v=b,g=M}for(const[b,M]of[[a,p],[h,s]])b.length>=3&&(b.inner=t.inner,M.push(b))}if(l.length<3)return null;const u=l.reduce((t,a)=>t.add(a),x()).divideScalar(l.length),c=x().crossVectors(e,Math.abs(e.y)<.8?U:x(1,0,0)).normalize(),o=x().crossVectors(e,c),i=l.map(t=>{const a=t.clone().sub(u);return{p:t,angle:Math.atan2(a.dot(o),a.dot(c))}}).sort((t,a)=>t.angle-a.angle).map(t=>t.p),d=i.slice().reverse();return i.inner=d.inner=!0,p.push(i),s.push(d),[p,s]}function at(n,e,r,p){const s=new ft;for(const t of n)for(const a of t)s.expandByPoint(a);const l=s.getSize(x()),u=s.getCenter(x());if(e&&l.length()>.115){const t=l.y>l.x&&l.y>l.z?"y":l.x>l.z?"x":"z",a=x(r()-.5,r()-.5,r()-.5);a[t]=1,a.normalize();const h=Mt(n,a,a.dot(u)+(r()-.5)*l[t]*.25);if(h){for(const v of h)at(v,e-1,r,p);return}}const c=[],o=[];function i(t,a){c.push(t.x-u.x,t.y-u.y,t.z-u.z),o.push(a?1:0)}for(const t of n)for(let a=1;a<t.length-1;a++)i(t[0],t.inner),i(t[a],t.inner),i(t[a+1],t.inner);const d=new pt;d.setAttribute("position",new Y(c,3)),d.setAttribute("interior",new Y(o,1)),d.computeVertexNormals(),p.push({geo:d,center:u})}function wt(n,e,r,p,s,l,u){const{center:c,geo:o}=n,i=new ut(o,p);i.layers.set(E),s.add(i);const d=c.clone().add(x(e.half,0,0)),t=x(c.x+(r()-.5)*.24,0,c.z+(r()-.5)*.24).normalize(),a=.83+r()*1.94,h=x(r()-.5,r()-.5,r()-.5).normalize(),v=3.1+r()*8.9,g=.54+r()*1.76,b=(1.44-c.y)*.17+r()*.041,M=(g+Math.sqrt(g*g+20*c.y))/10,V=x().copy(d);let T=a*(M+.28);for(let y=.06;y<T;y+=.06){V.copy(d).addScaledVector(t,y);const w=e.local(V);if(Math.max(Math.abs(w.x),Math.abs(w.z))>4.35||e.obstacles.some(q=>Math.hypot(V.x-q.x,V.z-q.z)<.43)){T=y;break}}o.computeBoundingSphere();const R=o.boundingSphere.radius*2.52,f=new ht,m=o.attributes.position,k=x(),j=new J;return(y,w,q)=>{i.layers.set(q?0:E);const P=Math.max(0,y-b),z=Math.max(0,P-M),D=a*(Math.min(P,M)+.28*(1-Math.exp(-z*6))),_=D<T?D:T-.16*(1-Math.exp(-4*(D-T)));i.position.copy(d).addScaledVector(t,_+w*.023),i.quaternion.setFromAxisAngle(h,v*(Math.min(P,M)+.26*(1-Math.exp(-z*6.8)))),k.copy(U).applyQuaternion(j.copy(i.quaternion).invert());let S=0;for(let C=0;C<m.count;C++)S=Math.max(S,-k.x*m.getX(C)-k.y*m.getY(C)-k.z*m.getZ(C));const N=c.y+g*P-5*P*P;i.position.y=Math.max(S,N)+Math.abs(Math.sin(18*z))*.16*Math.exp(-z*6.4);const B=R*(1-A(i.position.y-S,0,.49));f.makeScale(B,1,B).setPosition(i.position.x,.006,i.position.z),l.setMatrixAt(u,f)}}function Bt(n,e,r=!1){const{faces:p}=ot(n.king),s=nt(6431),l=[];at(p,n.lite?5:6,s,l);const u={value:0},c=new G({side:rt,uniforms:{heat:u,glow:{value:r?x(4.5,1.53,.064):x(3.1,.035,.007)},black:{value:+(n.king.userData.code[0]==="b")}},vertexShader:`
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
     }`}),o=new it;n.scene.add(o);const i=new ct(new lt(1,1).rotateX(-Math.PI/2),new G({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;
      void main(){
       v=uv-.5;
       gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec2 v;
      void main(){gl_FragColor=vec4(.001,0.,.005,.9*(1.-smoothstep(.16,.5,length(v))));}`}),l.length);o.add(i),i.layers.set(E),i.frustumCulled=!1;const d=l.map((a,h)=>wt(a,e,s,c,o,i,h)),t=dt(o,Array.from({length:n.lite?40:95},()=>{const a=s()*Math.PI*2,h=.18+s()*1.23;return{at:(1.41-h)*.17,o:x(e.half,h,0),v:x(Math.cos(a),.21+s(),Math.sin(a)).multiplyScalar(1.43+s()*2.9),spin:x(32*s(),23*s(),44*s()),size:.005+.013*s(),life:.35+s()*.32,stretch:x(1,2.4,1)}}),{color:16725510});return t.mesh.material.emissive.setRGB(3.5,r?1.6:.16,.012),t.mesh.layers.set(E),(a,h)=>{if(o.visible=a>=0,n.king.visible=!o.visible,!o.visible)return;const v=Z.out2(A(a,0,.26));u.value=1-Z.smooth(A(a,.42,3.04));const g=a*.134+.866*Math.max(0,a-2.34);for(const b of d)b(g,v,h);i.instanceMatrix.needsUpdate=!0,t.update(g)}}const F=(...n)=>new K(...n),H=F(0,1,0);function kt({chess:n,color:e,kingSq:r,pieceAt:p}){const s=new Set(n.attackers(r,e)),l=r.charCodeAt(0),u=Number(r[1]);for(let c=l-1;c<=l+1;c++)for(let o=u-1;o<=u+1;o++){if(c<97||c>104||o<1||o>8)continue;const i=String.fromCharCode(c)+o,d=n.get(i);if(d&&d.color!==e)continue;const t=n.attackers(i,e);t.length===1&&s.add(t[0])}return new Set([...s].map(p))}function zt(n,e,r,p={value:1}){return new G({uniforms:{...n,shade:p,tint:{value:e},role:{value:r}},vertexShader:`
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
    }`})}function St(n,e){return new G({uniforms:{black:{value:+n},guard:{value:+e},fade:{value:1}},transparent:!0,vertexShader:`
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
    }`})}function Ft(n,e){const{G:r,scene:p,king:s,att:l,mid:u,d:c,camera:o}=n,i=r.parent,d=Math.atan2(c.z,c.x);i.rotation.y=d,i.position.copy(u).applyAxisAngle(H,d).negate(),i.updateMatrixWorld(!0);const t=n.P.distanceTo(n.K)*.5,a=i.position.clone(),h=kt(n);e.foot={value:new $},e.tip={value:new $},e.ground={value:1};const v=[],g=new Map,b=f=>[Math.round(f.x*2),Math.round(f.z*2)].join(",");for(const f of n.pieces){const m=f===s?4:f===l?3:h.has(f)?2:1,k=f.getWorldPosition(F()),j=f.userData.code[0]==="b",y=m>=3?mt(e,j):St(j,m===2);g.set(b(f.position),{role:m,shade:y.uniforms.fade}),f.traverse(w=>{w.isMesh&&(w.material=y,m<3&&w.layers.set(E))}),m<3&&v.push({p:k,mat:y})}for(const f of[l,s])p.attach(f),f.quaternion.identity();const M=new Map;for(const f of r.children){if(!f.isMesh||f.geometry.type!=="BoxGeometry")continue;const m=g.get(b(f.position)),k=f.geometry.parameters.width>1?-1:m?.role||0,j=Math.abs(Math.round(f.position.x+f.position.z))%2,y=m?.shade??k*2+j;M.has(y)||M.set(y,zt(e,j,k,m?.shade)),f.material=M.get(y)}const V=[];for(const f of[-4.56,4.56])for(const m of[-4.56,4.56])for(const k of[-.38,1.42])V.push(i.localToWorld(F(f,k,m)));function T(f,m,k=!1){const y=a.clone().setY(.42),w=F(Math.sin(f)*Math.cos(m),Math.sin(m),Math.cos(f)*Math.cos(m)),q=F().crossVectors(H,w).normalize(),P=F().crossVectors(w,q),z=Math.tan(O.degToRad(38*.5)),D=k?o.aspect<1?.49:.405:.792,_=.787;let S=0,N=-1/0,B=1/0;for(const C of V){const X=C.clone().sub(y),Q=X.dot(w);S=Math.max(S,Q+Math.abs(X.dot(q))/(o.aspect*.935*z)),N=Math.max(N,X.dot(P)+Q*D*z),B=Math.min(B,X.dot(P)-Q*_*z)}return S=Math.max(S,(N-B)/((D+_)*z)),y.addScaledVector(P,(N+B+(_-D)*S*z)*.5),{pos:y.clone().addScaledVector(w,S),look:y,fov:38}}function R(f){const m=F(0,1.31,0).applyQuaternion(s.quaternion).add(s.position);e.foot.value.set(s.position.x,s.position.z),e.tip.value.set(m.x,m.z);const k=e.tip.value.clone().sub(e.foot.value),j=s.quaternion.angleTo(new J);e.foot.value.addScaledVector(k.normalize(),.285*Math.cos(j)*A(j,0,.37)),e.tip.value.lerp(e.foot.value,A(m.y,.36,1.06)),e.ground.value=s.visible?1:1-A(f,.42,2.24);const y=o.position,w=new tt(y,F()),q=F(),P=[s.position,l.position,m];for(const{p:z,mat:D}of v){let _=1;for(const S of P){if(w.end.copy(S).y=S===m?m.y:Math.max(.4,Math.min(.67,m.y)),w.closestPointToPoint(z,!0,q),q.distanceTo(w.end)<.3)continue;const N=Math.max(0,q.y-1.1),B=Math.hypot(z.x-q.x,z.z-q.z,N);_=Math.min(_,.025+.975*A(B,.31,.72))}D.uniforms.fade.value=_,D.depthWrite=_>.98}}return{half:t,center:a,overview:T,focus:R,obstacles:[...v.map(f=>f.p),l.position.clone()],local:f=>i.worldToLocal(f.clone())}}export{Bt as c,Dt as k,Ft as m,_t as t};
