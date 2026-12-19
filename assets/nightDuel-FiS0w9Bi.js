import{e as X,b as D,L as J,r as de,S as je}from"./cine-Qwp2UoOv.js";import{shards as De,shakeAt as re}from"./core-DkdqZkJT.js";import{l as Ie,h as Re,f as We}from"./horizon-DE2lbwKH.js";import{_ as $,i as fe,P as me,j as Se,ap as Le,a3 as qe,n as Me,k as Ee,M as ve,s as R,o as Ve,aS as oe,V as he,Q as Te,b5 as Pe,t as ge,G as Ge,b as Ke,Z as Qe}from"./three.module-B8YuKwmy.js";import{bN as Ze,aC as He}from"./index-D9VQAF14.js";import"./stage-C7FDxBGQ.js";import"./RoomEnvironment-BjubtNCr.js";import"./models-CDC3xOli.js";import"./RoundedBoxGeometry-Cam7wfAf.js";import"./glb-BvVhOdL3.js";import"./board3d-CDvt4UKW.js";import"./mateStamp-MfB2a0qI.js";function Oe(n){return{uniforms:{gap:{value:0},sunset:{value:+n}},sky:Ue+`
      void main(){
        gl_FragColor=vec4(skyColor(normalize(wp-cameraPosition)),1.);
      }`}}const Ue=`
      uniform float gap,sunset;
      vec3 skyColor(vec3 v){
        float h=max(0.,v.y), d=length(v-sun);
        vec3 warm=lightColor();
        // Ohne den roten Horizont der versunkenen Sonne fällt der
        // Wolkenbruch in der Nacht ins Violette.
        float eclipse=night*(1.-sunset);
        vec3 low=mix(vec3(1.7,.32,.085),vec3(.39,.012,.049),night);
        vec3 high=mix(vec3(.012,.24,.89),vec3(.003,.004,.029),night);
        vec3 rose=mix(vec3(.54,.034,.157),vec3(.09,.009,.058),night);
        vec3 c=mix(low,rose,smoothstep(.0,.32,h));
        c=mix(c,high,smoothstep(.2,.72,h));
        c+=warm*(.32*exp(-d*4.)+.11*exp(-h*19.));

        // Zwei Wolkenbänke treiben auseinander. Nahe der Naht rollen
        // mehrere unterschiedlich schnelle Schichten über die Lichtkante.
        float x=v.x-sun.x+.42*(h-sun.y);
        float seam=abs(x+.034*sin(h*14.)+.075*(noise2(v.xy*19.)-.5));
        vec2 p=vec2(v.x,v.z)/(h+.19)*2.65;
        p.x+=.048*t-sign(x)*gap*.84;
        float ink=brush(p*1.52);
        float n=brush(p+ink*.92)+.062*noise2(p*14.);
        float lip=seam-gap*(.028+.23*h+.05*ink)+.038*(n-.53);
        float opening=gap*(1.-smoothstep(-.006,.002,lip));
        vec3 clear=mix(vec3(.002,.49,1.49),vec3(.033,.014,.19),night);
        vec3 gold=mix(vec3(2.14,.91,.047),vec3(2.7,.063,.029),night);
        c=mix(c,clear+gold*(.74*exp(-d*7.)+.12*exp(-abs(lip)*23.)),opening);
        float f=n+.22*smoothstep(.22,.52,h)*(1.-sunset)-.12*exp(-6.*d);
        float mask=smoothstep(.493,.505,f)*smoothstep(.015,.082,h)*(1.-opening);
        vec3 deep=mix(vec3(.043,.026,.13),vec3(.004,.003,.021),night);
        vec3 cloud=mix(deep,rose,.7*(1.-smoothstep(.48,.69,f)));
        cloud+=warm*(.26+.73*exp(-d*4.))*(1.-smoothstep(.516,.54,f));
        cloud+=warm*(.18*step(.61,ink)*step(f,.62)+.48*exp(-abs(f-.504)*115.));
        c=mix(c,cloud,mask);
        c+=gap*gold*(1.4*exp(-abs(lip)*130.)+.28*exp(-abs(lip)*16.));
        // Scheibe mit hellem Saum, schmalen Wolkenbändern und Strahlen.
        float rad=mix(.087,.185,sunset);
        vec3 disc=mix(vec3(3.2,1.37,.21),vec3(2.9,.26,.055),night);
        disc=mix(disc,mix(vec3(2.4,.14,.006),vec3(2.3,.018,.037),night),sunset*smoothstep(.06,.39,h));
        float angle=atan(v.y-sun.y,v.x-sun.x);
        float beams=noise2(vec2(angle*18.,t*.11));
        c+=gold*exp(-d*3.1)*(.23+.35*step(.67,beams)+.2*beams);
        c=mix(c,disc,1.-smoothstep(rad-.002,rad,d));
        c+=gold*.72*exp(-abs(d-rad)*145.);
        vec2 q=vec2(v.x*6.+t*.08,h*84.);
        float band=noise2(q)+.24*noise2(q*2.7);
        c=mix(c,rose*.5,sunset*.74*smoothstep(.888,.93,band)*(1.-smoothstep(.04,.32,h)));
        c+=flare*vec3(.31,.008,.02)*exp(-abs(x)*3.)*(1.-mask*.82);
        c=mix(c,vec3(c.r*.51,c.g*.79,c.b+.37*c.r),eclipse*smoothstep(rad,rad+.27,d));
        return c;
      }`;function ce(n,o,p){const h=new ve(o,p);return h.layers.set(J),h.frustumCulled=!1,n.add(h),h}function Xe(n,o){const p=ce(n,new Ee(.026,.05,3.54,10),new Me({color:1445156})),h=ce(n,new Se(.062,12,8),new Me({color:16362582})),i=ce(n,new me(1,1,55,18),new $({side:fe,uniforms:o,vertexShader:`
    varying vec2 st; varying float fold;
    uniform float t;
    void main(){
      st=uv;
      float a=uv.x*10.-t*5.+uv.y*1.3;
      fold=cos(a)+.21*cos(a*3.);
      vec3 p=vec3(1.86*uv.x,uv.y*.78+.12*uv.x*sin(a-.73)-.14*uv.x,uv.x*.19*sin(a));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,fragmentShader:`
    varying vec2 st; varying float fold;
    uniform float night;
    void main(){
      float r=fract(sin(floor(st.y*63.)*81.)*149.3);
      if(st.x>.74+.5*abs(st.y-.42)+.083*r ||
        (st.x>.49 && abs(st.y-.24-.018*sin(st.x*14.))<.055*(st.x-.49)) ||
        (st.x>.65 && abs(st.y-.73-.033*sin(st.x*7.))<.025))discard;
      vec3 c=mix(vec3(.55,.008,.015),vec3(.038,.004,.029),night);
      vec2 p=(st-vec2(.31,.5))*vec2(2.38,1.);
      float a=atan(p.y,p.x);
      float d=length(p);
      if(abs(d-.21)<.014 || d<.107 || (d<.31&&d>.241&&cos(8.*a)>.64) ||
        min(st.y,1.-st.y)<.029)c=vec3(1.6,.59,.103);
      gl_FragColor=vec4(c*(.23+.46*step(-.26,fold)+.27*step(.72,fold)),1.);
    }`}));return g=>{const x=-X.smooth(D(g,.08,.57))*3.9;p.position.set(-2.87,1.57+x,-1.2),h.position.set(-2.87,3.35+x,-1.2),i.position.set(-2.87,2.48+x,-1.2)}}function $e(n,o,p,h=0){const i={value:0},g={value:0},x=ce(n,new me(1,1,p?96:186,p?38:76),new $({uniforms:{...o,height:i,fall:g},side:fe,vertexShader:`
      varying vec2 st;
      varying float lip;
      uniform float t,height,fall;
      void main(){
        float x=(uv.x-.5)*24.+1.5,h=uv.y;
        float a=x*1.2+t*2.4;
        float ripple=.23*sin(a)+.12*sin(2.78*a)+.06*sin(9.*a)+.024*sin(15.*a);
        float hill=exp(-.066*(x-1.6)*(x-1.6));
        float curl=smoothstep(.56,1.,h);
        lip=.08*sin(x*2.86+t*5.)+.05*sin(x*7.-t*2.)+.029*sin(x*18.+t);
        float y=(.63+.37*hill)*(sin(h*1.85)-.065*curl*curl+ripple*.16*h);
        float z=-2.6-4.1*(1.-h)*(1.-h)+height*(1.06*curl+ripple*.6-1.4+hill*.91);
        z+=fall*(3.2*h+.78)+.33*height*sin(a+h*6.);
        st=vec2(x+.48*sin(h*4.+x*.43-t),h);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(x,-.64+height*6.86*y,z,1.);
      }`,fragmentShader:`
      uniform float night,t,fall;
      varying vec2 st;
      varying float lip;
      float hash(vec2 p){return fract(sin(dot(mod(p,88.),vec2(47.1,13.7)))*316.78);}
      float n(vec2 p){
        vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
      }
      void main(){
        float h=st.y;
        vec2 p=vec2(st.x*3.,6.*h-t*2.);
        float a=n(p);
        float b=n(p*vec2(3.1,1.9)+a*2.);
        float c=n(p*vec2(6.7,7.)+b*2.);
        float s=.55*a+.29*b+.16*c;
        float foam=h+lip+.26*s+.046*c+.53*fall;
        vec3 deep=mix(vec3(.006,.036,.158),vec3(.004,.002,.033),night);
        vec3 teal=mix(vec3(.008,.67,.87),vec3(.027,.11,.375),night);
        vec3 ice=mix(vec3(1.48,2.24,2.15),vec3(.35,.91,1.86),night);
        vec3 sun=mix(vec3(2.5,1.18,.34),vec3(1.8,.08,.17),night);
        vec3 col=mix(deep,teal,.69*smoothstep(.16,.88,h));
        col+=teal*(.18*step(.45,s)+.34*step(.59,s)+.54*step(.72,s));
        float vein=abs(b-.49+.31*(a-.5));
        col+=ice*.34*(1.-smoothstep(.014,.04,vein))*smoothstep(.32,.68,h);
        col+=sun*exp(-abs(st.x-1.5)*.8)*(.08+.45*step(.58,s))*h;
        col=mix(col,ice*.49,step(.856,foam));
        col=mix(col,ice,step(.935,foam));
        col+=sun*(.12+.55*step(.55,b))*step(1.018,foam);
        if(h>.96)col+=sun*.75;
        gl_FragColor=vec4(col,1.);
      }`}));return x.position.x=h,(c,l)=>{g.value=X.out2(D(l,0,.47)),i.value=c*(1-X.smooth(D(l,0,.58))),x.visible=i.value>.001}}function Ye(n,o,p){const h=de(843),i=p?840:2250,g=new Float32Array(i*4);for(let e=0;e<i;e++)g.set([h()*10-5,h(),h()*6.2-2.7,.006+Math.pow(h(),5)*.043],4*e);const x=new Se(1,p?5:9,p?4:6);x.setAttribute("seed",new Le(g,4));const c={value:0},l={value:0},t=new $({uniforms:{...o,rise:c,release:l},vertexShader:`
    uniform float t,rise,release;
    attribute vec4 seed;
    varying vec3 N;
    void main(){
      float a=seed.x*2.+t*1.1;
      float air=rise*rise;
      vec3 p=vec3(seed.x+.44*sin(a),-.2+air*(.48+seed.y*5.2+.49*cos(a*1.4)),
        seed.z-(1.-air)*5.);
      p+=vec3(seed.x*.8,1.8-8.*release,4.)*release;
      float scale=seed.w*rise*smoothstep(.22,1.06,length(p-cameraPosition));
      vec3 pos=p+position*scale*vec3(1.,1.24+.4*sin(a),1.);
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
      N=mat3(viewMatrix)*normal;
    }`,fragmentShader:`
    varying vec3 N;
    uniform float night;
    void main(){
      vec3 n=normalize(N);
      vec3 lit=mix(vec3(2.6,1.18,.32),vec3(2.3,.17,.13),night);
      vec3 c=mix(vec3(.006,.037,.119),vec3(.081,.78,1.19),smoothstep(.06,.68,-n.y));
      if(n.z<.58)c=lit;
      if(length(n.xy-vec2(-.34,.49))<.32||abs(n.y+.67)<.08)c=vec3(3.);
      gl_FragColor=vec4(c,1.);
    }`}),s=new qe(x,t,i);return s.layers.set(J),s.frustumCulled=!1,n.add(s),(e,a)=>{l.value=a,c.value=e*(1-X.smooth(D(a,.31,1.05))),s.visible=c.value>.01}}function Je(n,o,p){const h=de(512),i=[],g=[],x=[],c=[],l=[];function t(a,d,z,k){if(!k){a.push(z);return}const S=d.clone().lerp(z,.37+.26*h()),P=(h()-.5)*.37;S.x-=(z.y-d.y)*P,S.y+=(z.x-d.x)*P,S.z+=d.distanceTo(z)*.09*(h()-.5),t(a,d,S,k-1),t(a,S,z,k-1)}function s(a,d,z,k,S,P=[],r=!1){const f=[a[0]];for(let m=1;m<a.length;m++){const q=a[m-1],y=a[m];t(f,q,y,Math.max(1,Math.ceil(Math.log2(q.distanceTo(y)/.077))))}const M=[0];for(let m=1;m<f.length;m++)M.push(M[m-1]+f[m].distanceTo(f[m-1]));const u=m=>M[m]/M[M.length-1],v=i.length/3;for(let m=0;m<f.length;m++){const q=f[m],y=u(m),V=m?q.clone().sub(f[m-1]).normalize():new R,C=m<f.length-1?f[m+1].clone().sub(q).normalize():new R,F=V.add(C).normalize(),j=Math.pow(1-y,r?.85:.56),I=d*j*(.56+h()*.68);for(const N of[-1,1])i.push(q.x,q.y,q.z),g.push(F.x,F.y,F.z),x.push(N,I,y,+r),c.push(z+k*y,S,z);if(m){const N=v+m*2;l.push(N-2,N-1,N,N,N-1,N+1)}}for(const[m,q,y,V]of P){const C=M.findIndex((N,b)=>u(b)>=m),F=f[C],j=z+k*u(C),I=F.clone().add(new R(q,y,V));s([F,I],d*.43,j,k*.26,S,[],!0)}}if(p){const d=new R(o,1.41,0),z=[[0,0],[.13,.14],[.24,-.35],[.37,.32],[.55,.04],[.67,.43],[.78,-.11],[.87,.13],[.93,-.083],[1,0]].map(([k,S])=>new R(-2.04+(o- -2.04)*k+S,10.4-8.99*k,-1.7*(1-k)));z.push(d.clone().setY(.95)),s(z,.088,6.85,1.34,9.42,[[.24,1.17,-1.64,.34],[.39,-1.36,-1.19,.15],[.65,.83,-1.2,.03],[.79,-.67,-.51,0]]);for(const k of[-1,1])s([d,new R(o+k*.22,1.17,.06),new R(o+k*.16,.92,.17),new R(o+k*.12,.56,.11),new R(o+k*.36,.02,.17)],.027,8.15,.18,9.66,[],!0)}else{let a=!0;const d=(z,...k)=>s(z.map(([S,P,r])=>new R(a?S+1.5-o:S*(P>1.3?1:o/1.5),P,r)),...k);if(d([[-1.53,.1,-.07],[-1.96,.29,-.19],[-2.08,.64,-.15],[-1.89,.94,-.13],[-1.97,1.32,-.21],[-2.4,1.64,-.32],[-2.54,2.01,-.4]],.023,3.04,.18,4.46,[[.28,-.45,.17,-.16],[.73,-.02,.52,-.19]]),d([[-1.51,.91,-.06],[-1.13,1.14,-.12],[-.99,1.41,-.19],[-.73,1.53,-.24],[-.64,1.79,-.26],[-.31,1.98,-.4]],.022,3.23,.125,4.46,[[.47,.62,.09,-.23]]),d([[-1.5,.18,-.04],[-1.04,.32,-.14],[-.88,.65,-.26],[-.47,.79,-.38],[-.18,.7,-.5]],.015,3.49,.14,4.19,[[.64,.37,.31,-.23]]),!n){a=!1;const z=[.03,.026,.07];d([[-1.5,.94,-.05],[-1.12,.87,-.08],[-.81,1.01,-.045],[-.67,.82,0],[-.31,.69,.07],[-.37,.48,.12],[-.12,.29,.12],z],.032,4.01,.19,5.27,[[.41,.4,.18,-.09],[.66,.08,-.29,-.03]]),d([z,[-.11,.8,-.21],[.11,1.31,-.3],[-.25,1.94,-.43],[-.15,2.43,-.51],[-.86,3.36,-.73],[-.67,3.83,-.82],[-1.55,5.1,-1.02],[-1.43,5.75,-1.19],[-2.24,7.27,-1.52],[-2.2,10.5,-1.82]],.049,4.94,.62,6.53,[[.08,-.51,.27,.11],[.14,.55,.68,-.46],[.28,-.79,.58,-.16],[.34,-.88,1.06,-.2],[.42,.59,1.02,-.52],[.56,-1.41,1.15,-.6],[.69,.55,1.32,.19]])}}const e=new Ve;return e.setAttribute("position",new oe(i,3)),e.setAttribute("direction",new oe(g,3)),e.setAttribute("profile",new oe(x,4)),e.setAttribute("timing",new oe(c,3)),e.setIndex(l),e}function ke(n,o,p,h=1.5,i=!1){const g=Je(p,h,i),x={value:0},c={value:0},l=[1,0].map(t=>{const s=new $({uniforms:{phase:x,power:c,halo:{value:t},resolution:n.U.uRes},transparent:!0,depthWrite:!1,side:fe,forceSinglePass:!0,vertexShader:`
    uniform float phase,power,halo;
    uniform vec2 resolution;
    attribute vec3 direction;
    attribute vec4 profile;
    attribute vec3 timing;
    varying float side,energy,tip,branch,heat;
    void main(){
      side=profile.x;
      tip=profile.z;
      branch=profile.w;
      float age=phase-timing.x;
      float draw=smoothstep(-.018,.013,age);
      float tail=1.-smoothstep(timing.y-.22,timing.y,phase);
      // Kurze Nachentladungen laufen über die gezeichnete Bahn.
      float wave=fract((phase-timing.z)*2.65-.57*tip);
      float pulse=exp(-92.*(wave-.32)*(wave-.32));
      float spark=exp(-max(0.,age)*13.);
      heat=min(1.,.12+.78*spark+.84*pulse);
      energy=power*draw*tail*(1.-branch*.31*(1.-heat));
      // Eine wandernde Welle bewegt den ganzen Kanal. Verzweigungen
      // verwenden am Ansatz dieselbe räumliche Funktion wie der Hauptast.
      vec3 p=position;
      float field=2.6*p.y+1.9*p.x;
      float sway=sin(phase*10.-field)+.39*sin(phase*17.+field*2.35)+.14*sin(floor(phase*15.)+field*9.);
      p.xy+=vec2(.031,.016)*sway*smoothstep(.03,.55,p.y);
      vec4 view=modelViewMatrix*vec4(p,1.);
      vec2 dir=(mat3(modelViewMatrix)*direction).xy;
      vec2 offset=normalize(vec2(-dir.y,dir.x)+vec2(.0001));
      float pixel=-2.*view.z/(resolution.y*projectionMatrix[1][1]);
      float w=profile.y*(.60+heat*.72)*energy;
      float radius=(1.+4.7*halo)*w;
      view.xy+=offset*side*(radius+pixel*.91);
      gl_Position=projectionMatrix*view;
    }`,fragmentShader:`
    uniform float halo;
    varying float side,energy,tip,branch,heat;
    void main(){
      float d=abs(side);
      float aa=clamp(fwidth(side),.01,.93);
      float coverage=1.-smoothstep(1.-1.8*aa,1.,d);
      float fade=energy*(1.-smoothstep(.88,1.,tip));
      if(halo>.5){
        gl_FragColor=vec4(1.34,.0001,.038,.62*pow(1.-min(d,1.),2.)*fade);
      }else{
        float ink=(1.-smoothstep(.33,.86,tip)*.91)*(1.-branch*.72);
        float core=1.-smoothstep(.42*ink-.49*aa,.42*ink+.49*aa,d);
        vec3 red=vec3(1.28,.0001,.044)+heat*vec3(.94,.005,.024);
        vec3 hot=vec3(3.4,1.52,1.24);
        vec3 color=mix(red,vec3(.003,.0001,.006),core*ink);
        float highlight=1.-smoothstep(.14,.55,d);
        color=mix(color,hot,smoothstep(.55,.95,heat)*highlight);
        gl_FragColor=vec4(color,coverage*fade);
      }
    }`}),e=new ve(g,s);return e.layers.set(J),e.frustumCulled=!1,e.renderOrder=5-t,n.scene.add(e),e});return i?t=>{x.value=t,c.value=1.22;for(const s of l)s.visible=t>=6.8&&t<9.67}:(t,s)=>{const e=o.t.value;x.value=s>0?3.78:p?e-1.95:e,c.value=s>0?s*s:t,o.flare.value=.89*s+t*(.82+.13*Math.sin(e*19));for(const a of l)a.visible=c.value>.01&&x.value<6.53}}const le=11.68;function et(n,o){const p=n.createBuffer(1,n.sampleRate*3,n.sampleRate),h=p.getChannelData(0);let i=7983;function g(){return i=Math.imul(1664525,i)+1013904223|0,(i>>>0)/4294967296}for(let r=0;r<h.length;r++)h[r]=g()*2-1;function x(r,f,M,u,v,m,q){const y=n.createGain(),V=y.gain;if(V.setValueAtTime(0,f),V.linearRampToValueAtTime(u,f+v),V.exponentialRampToValueAtTime(1e-5,f+M),q?r.connect(q).connect(y):r.connect(y),m&&n.createStereoPanner){const C=n.createStereoPanner();C.pan.value=m,y.connect(C).connect(o)}else y.connect(o);r.buffer?r.start(f,g()*2.9):r.start(f),r.stop(f+M+.01)}function c(r,f,M,u,v,m=.005,q=0,y=.85){const V=n.createBufferSource();V.buffer=p,V.loop=!0;const C=n.createBiquadFilter();C.type="bandpass",C.frequency.setValueAtTime(M,r),C.frequency.exponentialRampToValueAtTime(u,r+f),C.Q.value=y,x(V,r,f,v,m,q,C)}function l(r,f,M,u,v,m=.006,q=0,y="sine"){const V=n.createOscillator();V.type=y,V.frequency.setValueAtTime(M,r),V.frequency.exponentialRampToValueAtTime(u,r+f),x(V,r,f,v,m,q)}function t(r,f,M,u,v){for(const m of[-.54,.54]){const q=n.createOscillator();q.type="sawtooth",q.frequency.setValueAtTime(M+m*1.52,r),q.frequency.exponentialRampToValueAtTime(M*.93+m*.77,r+f);const y=n.createBiquadFilter();y.type="lowpass",y.Q.value=4.2,y.frequency.setValueAtTime(M*2.7,r),y.frequency.linearRampToValueAtTime(M*5.2,r+v),y.frequency.exponentialRampToValueAtTime(M*2.13,r+f),x(q,r,f,u,v,m,y)}}function s(r,f,M=.85){l(r,M*.42,131,43,.36*f,.007,0,"triangle"),l(r+.019,M,65,32,.59*f,.015),c(r,M*.61,298,80,1.35*f,.009),c(r,M*.2,1240,188,.42*f)}function e(r,f){s(r,f,.57),s(r+.185,f*.53,.41)}function a(r,f,M){for(let u=0;u<7;u++){const v=330+g()*710,m=r+.009*u*u;c(m,.13+g()*.16,v*2.7,v*.4,f*(.65-u*.075),.002,M,1.8),l(m,.12,v*.46,v*.29,f*(.09-u*.011),.002,M,"triangle")}c(r,.67,282,133,f,.01,M,4.2)}function d(r,f,M){for(const[u,v,m]of[[0,1,M],[.071,.4,-M],[.186,.27,M],[.37,.19,-M]])c(r+u,.48,3950,209,f*v*.86,.002,m),c(r+u,.93,670,111,f*v*1.13,.007,m);c(r+.056,1.86,163,57,f*1.92,.17,-M*.54),s(r+.036,f*.77,1.4)}function z(r,f,M){for(const[u,v]of[[-.62,-1.7],[.62,1.7]]){const m=f-.09;l(r,f,72+v,69+v*1.53,.084*M,m,u,"triangle"),l(r,f,143+v,139+v*2.1,.048*M,m,u,"triangle"),c(r,f,192,386+v*5,.75*M,m,u,7.2),c(r,f,430,1850+v*23,.185*M,m,u,2.4)}}function k(r,f,M){for(const u of[-.85,.85])c(r,f,380,117,1.28*M,f*.29,u),c(r+.08,f-.08,1650,426,.37*M,f*.36,u),c(r+.16,f-.2,4850,950,.095*M,f*.32,u)}function S(r){c(r,.15,5300,280,.95,.001),c(r,.29,1170,98,1.48,.004),s(r,.87,.44),c(r+.13,.31,223,2460,.56,.27,-.28),c(r+.16,.28,290,1530,.48,.245,.47)}function P(r,f){s(r,1.23,f);for(const M of[-.7,.7])c(r,f*.84,1880,134,1.25,.007,M),c(r+.014,f*.94,412,63,1.9,.05,M),l(r,f,90+M*3,45,.22,.022,M,"triangle")}return{band:c,tone:l,drum:s,heart:e,timber:a,thunder:d,tension:z,breakers:k,fracture:S,crash:P,hull:t}}function tt(n,o,p){let h;const i=(t,s,e)=>[t,()=>{Ze((a,d,z)=>{h??(h=et(a,z)),s(h,d)}),e&&He(e)}],g=[i(0,({band:t,breakers:s,drum:e,hull:a},d)=>{a(d,3.06,n?44:49,n?.067:.075,1.51),t(d,4.52,208,117,1.12,.36,-.45),t(d,4.28,477,164,.4,.72,.48,1.35),s(d,3.8,.34),e(d+.26,.36,1.84)}),i(1.33,({timber:t,heart:s},e)=>{t(e,.25,-.6),s(e+.42,.29)})],x=n?[i(2.23,({tension:t,breakers:s,hull:e},a)=>{e(a,3.52,41,.108,3.35),t(a,3.52,1.32),s(a,3.51,.85)}),i(3.64,({thunder:t,heart:s},e)=>{t(e,.51,.52),s(e+.6,.53)}),i(4.79,({band:t,drum:s},e)=>{s(e,.61),t(e,.96,230,1270,1.12,.914,-.69),t(e,.96,460,3100,.41,.92,.66)}),i(6.26,({heart:t},s)=>t(s,.44)),i(7.82,({heart:t},s)=>t(s,.55))]:[i(2.54,({band:t,tension:s},e)=>{t(e,.52,180,1900,.56,.47,-.5),s(e,4.38,1.26)}),i(3.07,({thunder:t},s)=>t(s,.76,-.63)),i(4.2,({timber:t,drum:s},e)=>{t(e,1.11,.22),s(e,.85)}),i(4.96,({thunder:t,hull:s},e)=>{t(e,1.02,.36),s(e,1.93,47,.125,1.72)}),i(5.78,({band:t,heart:s},e)=>{s(e,.58),t(e,1.14,174,876,.87,1.07,-.37),t(e,1.14,200,1370,.52,1.08,.42)}),i(8.15,({band:t},s)=>t(s,.15,764,182,.42,.004,0,2.3))],c=[i(o,({fracture:t},s)=>t(s),18),i(p,({crash:t},s)=>t(s,n?2.36:.58),[28,35,48])],l=n?[i(p+.08,({breakers:t,thunder:s},e)=>{t(e,2.63,1.36),s(e+.14,.63,.24)}),i(11.26,({drum:t,breakers:s,hull:e},a)=>{e(a,1.71,42,.088,.09),t(a,.52,1.67),s(a,1.62,.28)})]:[i(le-.54,({timber:t,band:s},e)=>{t(e,.38,.26),s(e,.526,233,910,.41,.49,.35)}),i(le,({crash:t,timber:s,breakers:e,hull:a},d)=>{a(d,2.52,41,.134,.09),t(d,2.43),s(d+.026,.86,.54),e(d+.1,2.45,.52)},36)];return[...g,...x,...c,...l]}const O=(...n)=>new R(...n),ze=O(0,1,0);function ot({chess:n,color:o,kingSq:p,pieceAt:h}){const i=new Set(n.attackers(p,o)),g=p.charCodeAt(0),x=Number(p[1]);for(let c=g-1;c<=g+1;c++)for(let l=x-1;l<=x+1;l++){if(c<97||c>104||l<1||l>8)continue;const t=String.fromCharCode(c)+l,s=n.get(t);if(s&&s.color!==o)continue;const e=n.attackers(t,o);e.length===1&&i.add(e[0])}return new Set([...i].map(h))}function at(n,o,p,h={value:1}){return new $({uniforms:{...n,shade:h,tint:{value:o},role:{value:p}},vertexShader:`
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
    }`})}function nt(n,o){return new $({uniforms:{black:{value:+n},guard:{value:+o},fade:{value:1}},transparent:!0,vertexShader:`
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
    }`})}function st(n,o){const{G:p,scene:h,king:i,att:g,mid:x,d:c,camera:l}=n,t=p.parent,s=Math.atan2(c.z,c.x);t.rotation.y=s,t.position.copy(x).applyAxisAngle(ze,s).negate(),t.updateMatrixWorld(!0);const e=n.P.distanceTo(n.K)*.5,a=t.position.clone(),d=ot(n);o.foot={value:new he},o.tip={value:new he},o.ground={value:1};const z=[],k=new Map,S=u=>[Math.round(u.x*2),Math.round(u.z*2)].join(",");for(const u of n.pieces){const v=u===i?4:u===g?3:d.has(u)?2:1,m=u.getWorldPosition(O()),q=u.userData.code[0]==="b",y=v>=3?Ie(o,q):nt(q,v===2);k.set(S(u.position),{role:v,shade:y.uniforms.fade}),u.traverse(V=>{V.isMesh&&(V.material=y,v<3&&V.layers.set(J))}),v<3&&z.push({p:m,mat:y})}for(const u of[g,i])h.attach(u),u.quaternion.identity();const P=new Map;for(const u of p.children){if(!u.isMesh||u.geometry.type!=="BoxGeometry")continue;const v=k.get(S(u.position)),m=u.geometry.parameters.width>1?-1:v?.role||0,q=Math.abs(Math.round(u.position.x+u.position.z))%2,y=v?.shade??m*2+q;P.has(y)||P.set(y,at(o,q,m,v?.shade)),u.material=P.get(y)}const r=[];for(const u of[-4.56,4.56])for(const v of[-4.56,4.56])for(const m of[-.38,1.42])r.push(t.localToWorld(O(u,m,v)));function f(u,v,m=!1){const y=a.clone().setY(.42),V=O(Math.sin(u)*Math.cos(v),Math.sin(v),Math.cos(u)*Math.cos(v)),C=O().crossVectors(ze,V).normalize(),F=O().crossVectors(V,C),j=Math.tan(ge.degToRad(38*.5)),I=m?l.aspect<1?.49:.405:.792,N=.787;let b=0,W=-1/0,E=1/0;for(const G of r){const Z=G.clone().sub(y),te=Z.dot(V);b=Math.max(b,te+Math.abs(Z.dot(C))/(l.aspect*.935*j)),W=Math.max(W,Z.dot(F)+te*I*j),E=Math.min(E,Z.dot(F)-te*N*j)}return b=Math.max(b,(W-E)/((I+N)*j)),y.addScaledVector(F,(W+E+(N-I)*b*j)*.5),{pos:y.clone().addScaledVector(V,b),look:y,fov:38}}function M(u){const v=O(0,1.31,0).applyQuaternion(i.quaternion).add(i.position);o.foot.value.set(i.position.x,i.position.z),o.tip.value.set(v.x,v.z);const m=o.tip.value.clone().sub(o.foot.value),q=i.quaternion.angleTo(new Te);o.foot.value.addScaledVector(m.normalize(),.285*Math.cos(q)*D(q,0,.37)),o.tip.value.lerp(o.foot.value,D(v.y,.36,1.06)),o.ground.value=i.visible?1:1-D(u,.42,2.24);const y=l.position,V=new Pe(y,O()),C=O(),F=[i.position,g.position,v];for(const{p:j,mat:I}of z){let N=1;for(const b of F){if(V.end.copy(b).y=b===v?v.y:Math.max(.4,Math.min(.67,v.y)),V.closestPointToPoint(j,!0,C),C.distanceTo(V.end)<.3)continue;const W=Math.max(0,C.y-1.1),E=Math.hypot(j.x-C.x,j.z-C.z,W);N=Math.min(N,.025+.975*D(E,.31,.72))}I.uniforms.fade.value=N,I.depthWrite=N>.98}}return{half:e,center:a,overview:f,focus:M,obstacles:[...z.map(u=>u.p),g.position.clone()],local:u=>t.worldToLocal(u.clone())}}const it=0,U=1,ne=2,ae=3,Ce=[[-.45,-.36,it,1.22,1.72,-.09,.06,.95],[-.36,-.24,U,1.18,1.39,-.08,.06,.92],[-.24,-.115,U,1.04,1.72,-.08,.12,.83],[-.115,0,ne,.78,2.38,-.1,.18,.61]],rt=[...Ce,[0,.126,ae,1.19,1.28,.135,-.21,.84],[.126,.256,ae,1.12,1.52,.092,-.28,.91],[.256,.405,ne,.87,2.16,.06,-.34,1.09],[.405,.55,U,.8,2.6,.02,-.42,1.25],[1.01,1.13,U,1.25,1.68,-.18,.52,1.56],[1.13,1.29,ne,1.18,1.94,-.155,.42,1.5],[1.29,1.45,ae,1,2.36,-.09,.31,1.4],[1.45,1.625,ae,.86,2.84,-.015,.17,1.3],[1.625,1.75,U,.73,3.04,.01,.04,1.24],[2.83,2.9,U,.45,2.9,-.08,.14,1.84],[2.9,3.043,ne,.28,2.87,.07,.29,1.73],[3.043,3.195,U,.23,3.46,.04,.32,2.05]],ct=[...Ce,[0,.125,ae,.85,2.32,-.05,-.2,.43],[.125,.236,ne,.79,2.65,.03,-.12,.54],[.835,.905,U],[.905,1.046,ae],[1.046,1.19,ne],[1.19,1.32,U]],lt=`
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
 }`;function ft(n,o,p){const{U:h,cine:i,camera:g,att:x}=n,c=o?ct:rt,l={tDiffuse:{value:null},depth:h.tDepth,normalMap:h.tNormal,pixel:h.uInkPx,aspect:{value:1},stage:{value:0},frame:{value:0},clock:{value:0},accent:{value:o?new R(.08,.69,.96):new R(.93,.034,.084)}},t=new je(new $({uniforms:l,depthWrite:!1,depthTest:!1,defines:o?{SEA:1}:{},vertexShader:"varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:lt}));return i.composer.addPass(t),t.enabled=!1,{pose(s,e){const a=e?-1:c.findIndex(([z,k])=>s+1e-7>=z&&s+1e-7<k),d=c[a];return t.enabled=!!d,x.visible=!d,d?(l.frame.value=a,l.clock.value=d[0],l.stage.value=d[2],l.aspect.value=g.aspect,d):null},dispose:()=>t.dispose()}}const B=(...n)=>new R(...n),xe=B(0,1,0);function Fe(n){n.updateWorldMatrix(!0,!0);const o=[],p=[];return n.traverse(h=>{if(!h.isMesh)return;const{position:i}=h.geometry.attributes,g=o.length;for(let l=0;l<i.count;l++)o.push(B().fromBufferAttribute(i,l).applyMatrix4(h.matrixWorld).sub(n.position));const x=h.geometry.index,c=l=>o[g+(x?x.getX(l):l)];for(let l=0;l<(x?x.count:i.count);l+=3)p.push([c(l),c(l+1),c(l+2)])}),{points:o,faces:p}}function pt(n,o){let p,h=-1/0;for(let i=0;i<64;i++){const g=i*Math.PI/32,x=B(Math.sin(g),0,Math.cos(g)),c=o.clone().addScaledVector(x,1.53),l=n.local(c),t=new Pe(o,c),s=B();let e=2;for(const k of n.obstacles)e=Math.min(e,t.closestPointToPoint(k,!0,s).distanceTo(k));const a=Math.max(Math.abs(l.x),Math.abs(l.z))<4.24,z=(e>.615?8:e*4)+(a?3:0)+x.z*.62+x.x*.45+Math.min(e,1)*.52;z>h&&(p=x,h=z)}return p}function ut(n,o){const{points:p}=Fe(n),h=n.position.clone(),i=pt(o,h),g=B().crossVectors(xe,i),x=p.map(s=>[s.dot(i),s.y]),c=Array.from({length:101},(s,e)=>{const a=e*.018,d=Math.cos(a),z=Math.sin(a);let k=0;for(const[S,P]of x)k=Math.max(k,S*z-P*d);return k}),l=c[87],t=c.indexOf(Math.min(...c.slice(87)),87)*.018;return{dir:i,apply(s){const e=s-.29,a=D(e,0,.615),d=Math.max(0,e-.615),z=t*a**1.65-.155*Math.abs(Math.sin(d*19))*Math.exp(-d*8.4),k=Math.max(0,z/.018),S=Math.min(99,Math.floor(k)),P=ge.lerp(c[S],c[S+1],k-S);n.quaternion.setFromAxisAngle(g,z),n.position.copy(h).addScaledVector(i,l*(1-Math.cos(z))+.085*X.out2(D(d,0,.23))),n.position.y=P}}}function ht(n,o,p){const h=[],i=[],g=[];for(const e of n){const a=[],d=[];let z=e[e.length-1],k=o.dot(z)-p;for(const S of e){const P=o.dot(S)-p;if(k<0!=P<0){const r=z.clone().lerp(S,k/(k-P));a.push(r),d.push(r),g.push(r)}(P<0?a:d).push(S),z=S,k=P}for(const[S,P]of[[a,h],[d,i]])S.length>=3&&(S.inner=e.inner,P.push(S))}if(g.length<3)return null;const x=g.reduce((e,a)=>e.add(a),B()).divideScalar(g.length),c=B().crossVectors(o,Math.abs(o.y)<.8?xe:B(1,0,0)).normalize(),l=B().crossVectors(o,c),t=g.map(e=>{const a=e.clone().sub(x);return{p:e,angle:Math.atan2(a.dot(l),a.dot(c))}}).sort((e,a)=>e.angle-a.angle).map(e=>e.p),s=t.slice().reverse();return t.inner=s.inner=!0,h.push(t),i.push(s),[h,i]}function _e(n,o,p,h){const i=new Ke;for(const e of n)for(const a of e)i.expandByPoint(a);const g=i.getSize(B()),x=i.getCenter(B());if(o&&g.length()>.115){const e=g.y>g.x&&g.y>g.z?"y":g.x>g.z?"x":"z",a=B(p()-.5,p()-.5,p()-.5);a[e]=1,a.normalize();const d=ht(n,a,a.dot(x)+(p()-.5)*g[e]*.25);if(d){for(const z of d)_e(z,o-1,p,h);return}}const c=[],l=[];function t(e,a){c.push(e.x-x.x,e.y-x.y,e.z-x.z),l.push(a?1:0)}for(const e of n)for(let a=1;a<e.length-1;a++)t(e[0],e.inner),t(e[a],e.inner),t(e[a+1],e.inner);const s=new Ve;s.setAttribute("position",new oe(c,3)),s.setAttribute("interior",new oe(l,1)),s.computeVertexNormals(),h.push({geo:s,center:x})}function dt(n,o,p,h,i,g,x){const{center:c,geo:l}=n,t=new ve(l,h);t.layers.set(J),i.add(t);const s=c.clone().add(B(o.half,0,0)),e=B(c.x+(p()-.5)*.24,0,c.z+(p()-.5)*.24).normalize(),a=.83+p()*1.94,d=B(p()-.5,p()-.5,p()-.5).normalize(),z=3.1+p()*8.9,k=.54+p()*1.76,S=(1.44-c.y)*.17+p()*.041,P=(k+Math.sqrt(k*k+20*c.y))/10,r=B().copy(s);let f=a*(P+.28);for(let y=.06;y<f;y+=.06){r.copy(s).addScaledVector(e,y);const V=o.local(r);if(Math.max(Math.abs(V.x),Math.abs(V.z))>4.35||o.obstacles.some(C=>Math.hypot(r.x-C.x,r.z-C.z)<.43)){f=y;break}}l.computeBoundingSphere();const M=l.boundingSphere.radius*2.52,u=new Qe,v=l.attributes.position,m=B(),q=new Te;return(y,V,C)=>{t.layers.set(C?0:J);const F=Math.max(0,y-S),j=Math.max(0,F-P),I=a*(Math.min(F,P)+.28*(1-Math.exp(-j*6))),N=I<f?I:f-.16*(1-Math.exp(-4*(I-f)));t.position.copy(s).addScaledVector(e,N+V*.023),t.quaternion.setFromAxisAngle(d,z*(Math.min(F,P)+.26*(1-Math.exp(-j*6.8)))),m.copy(xe).applyQuaternion(q.copy(t.quaternion).invert());let b=0;for(let G=0;G<v.count;G++)b=Math.max(b,-m.x*v.getX(G)-m.y*v.getY(G)-m.z*v.getZ(G));const W=c.y+k*F-5*F*F;t.position.y=Math.max(b,W)+Math.abs(Math.sin(18*j))*.16*Math.exp(-j*6.4);const E=M*(1-D(t.position.y-b,0,.49));u.makeScale(E,1,E).setPosition(t.position.x,.006,t.position.z),g.setMatrixAt(x,u)}}function mt(n,o,p=!1){const{faces:h}=Fe(n.king),i=de(6431),g=[];_e(h,n.lite?5:6,i,g);const x={value:0},c=new $({side:fe,uniforms:{heat:x,glow:{value:p?B(4.5,1.53,.064):B(3.1,.035,.007)},black:{value:+(n.king.userData.code[0]==="b")}},vertexShader:`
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
     }`}),l=new Ge;n.scene.add(l);const t=new qe(new me(1,1).rotateX(-Math.PI/2),new $({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;
      void main(){
       v=uv-.5;
       gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec2 v;
      void main(){gl_FragColor=vec4(.001,0.,.005,.9*(1.-smoothstep(.16,.5,length(v))));}`}),g.length);l.add(t),t.layers.set(J),t.frustumCulled=!1;const s=g.map((a,d)=>dt(a,o,i,c,l,t,d)),e=De(l,Array.from({length:n.lite?40:95},()=>{const a=i()*Math.PI*2,d=.18+i()*1.23;return{at:(1.41-d)*.17,o:B(o.half,d,0),v:B(Math.cos(a),.21+i(),Math.sin(a)).multiplyScalar(1.43+i()*2.9),spin:B(32*i(),23*i(),44*i()),size:.005+.013*i(),life:.35+i()*.32,stretch:B(1,2.4,1)}}),{color:16725510});return e.mesh.material.emissive.setRGB(3.5,p?1.6:.16,.012),e.mesh.layers.set(J),(a,d)=>{if(l.visible=a>=0,n.king.visible=!l.visible,!l.visible)return;const z=X.out2(D(a,0,.26));x.value=1-X.smooth(D(a,.42,3.04));const k=a*.134+.866*Math.max(0,a-2.34);for(const S of s)S(k,z,d);t.instanceMatrix.needsUpdate=!0,e.update(k)}}const Pt=n=>Ae(n,!1),Ct=n=>Ae(n,!0),A=(...n)=>new R(...n),_=(n,o,p)=>X.smooth(D(n,o,p));function Ae(n,o){const{scene:p,U:h,att:i,king:g,cine:x,camera:c,lite:l}=n;x.renderer.shadowMap.enabled=!1,x.bloom.threshold=1.68,x.bloom.strength=.22,h.uVig.value=.53,h.uFadeNear.value=12,h.uFadeFar.value=32;const{u:t,sea:s}=Re(n,!0,Oe(o));t.sun.value.set(o?.276:.038,o?.236:.237,-1).normalize(),t.bolt={value:0},t.crown={value:new he(n.P.distanceTo(n.K)*.5,0)};const e=st(n,t),{half:a}=e,d=We(p,!0),z=ke(n,t,o,a),k=o?null:ke(n,t,!1,a,!0),S=o?null:mt(n,e),P=o?ut(g,e):null,r=o?$e(p,t,l,a-1.5):null,f=o?Ye(p,t,l):null,M=o?Xe(p,t):null,u=o?11.26:12.48,v=P?A(-P.dir.z,0,P.dir.x):null;v&&v.z+v.x*2.4<0&&v.negate();const m=v?Math.atan2(v.x,v.z):0,q=o?8.68:8.33,y=q+.45,V=o?13:14.5,C=o?11.06:12.27,F=o?5.75:7.06,j=ft(n,o),I=A(-a,.74,0);function N(b,{still:W}){const E=b-q,G=b-y,Z=j.pose(G,W),te=Z?.[0]??G,L=Math.max(te,0),pe=c.aspect,Y=Math.max(1,.97/pe),be=Math.max(1,(a+.56)/2.04)*Math.max(1,1.4/pe),se=G<0?0:Math.exp(-L*3.6),ue=Math.min(b,F)+L,ye=o?_(ue,2.38,F):0,we=(o?_(b,4.43,5.63):_(b,2.96,3.35))*(1-_(b,o?y:6.68,o?y+.21:7.07));t.t.value=ue,t.seaLight.value=.25+.53*_(b,1.72,2.85)*(1-_(b,C-.24,C+.28)),t.surge.value=o?se+.074*we:0,t.front.value=o&&G>=0?L*7.32:-10,t.gap.value=o?0:_(b,5.14,6.95)*(1-_(b,10.63,le+.14)),t.backlight.value=(o?.43:.06)*(1-_(L,.11,1.48)),t.bolt.value=o?0:_(b,7.63,8.33)*(1-_(b,9.12,10.87)),s.position.y=-.43,d(ue,s.position.y,t.front.value),r?.(ye,L),f?.(ye,L),M?.(L),z(we,o?se:0),k?.(b),S?.(te,!!Z),P?.apply(L);const Be=(o?_(b,7.83,8.52):_(b,6.17,7.07))*(1-_(L,.08,.75));i.rotation.z=-.089*Be+.12*se,i.position.y=Math.abs(Math.sin(i.rotation.z))*.28,h.uTime.value=b,h.uImpact.value=0,h.uSpeed.value=W?0:.78*se,h.uCA.value=W?0:.008*se;function K(w,T,Q,H=0,ee=1){const Ne=w.y,ie=w.sub(T).multiplyScalar(ee).add(T);ee>1&&(ie.y=Math.max(Ne,.52+.24*Math.min(ee-1,2.2))),!W&&!Z&&(ie.add(re(b,y,.084,6.9)),o?ie.add(re(b,y+.905,.07,10)):ie.add(re(b,4.2,.04,5.5)).add(re(b,le,.097,8.8))),n.aim(ie,T,Q),c.rotateZ(H),c.updateMatrixWorld()}if(b<(o?2.23:3.07)){const w=_(b,o?1.13:1.55,o?2.62:3.58),T=e.overview(.41-.07*b-.14*w,.54-.12*w),Q=A(.65,.97,Math.max(6.6,4.85*be)),H=A(0,.87,0);K(T.pos.lerp(Q,w),T.look.lerp(H,w),T.fov+4*w)}else if(E<0&&o)if(b<F){const w=D(b,2.23,F),T=_(b,2.71,5.98);K(A(a-.58-.99*w,.53+.26*w,3.4+3.46*T),A(a-.55*w,.96+1.23*T,-.38),46+6*T,.048-.116*w,Y)}else if(b<7.75){const w=_(D(b,F,7.75),-.23,1.24),T=a*(1-2*w);K(A(T+.93,2.34-1.51*w,3.67-1.84*w),A(T,1.14-.35*w,0),52,-.08+.18*w,Y)}else{const w=D(b,7.75,q);K(A(-a+.68-.28*w,.45,2.29-.22*w),I,44,-.08+.045*w,Y)}else if(E<0)if(b<4.2){const w=D(b,3.07,4.2);K(A(-a+.82-w*.49,.44+.38*w,2.84-.38*w),I,42,-.084+.068*w,Y)}else if(b<6.88){const w=_(b,4.26,5.08),T=_(b,4.87,6.51),Q=A(-.02-.89*T,.45+.37*w+2.81*T,-.17-.7*T),H=A(.65-.77*w,1.75-1.27*w,3.41+.84*w),ee=ge.lerp(be,1,T);K(H,Q,43+12*T,-.069+.11*w-.11*T,ee)}else{const w=_(b,6.88,8.3),T=A(-.91,3.63,-.87).lerp(A(a,1.08,0),w),Q=A(-.12,.48,4.25).lerp(A(a+.38,.87,2.71),w);K(Q,T,55-14*w,-.069+.094*w,1+(Y-1)*w)}else if(Z?.length>3){const[,,,w,T,Q,H,ee]=Z;K(A(a+T*Math.sin(H),ee,T*Math.cos(H)),A(a,w,0),43,Q,Y)}else if(b<C)if(o){const w=X.out2(D(L,0,1.86)),T=m*(.32+.68*_(L,-.13,1.08)),Q=A(a,.84-.52*_(L,.42,.89),0).addScaledVector(P.dir,.92*_(L,.32,.82)),H=A(Math.sin(T),0,Math.cos(T)).multiplyScalar(3.43-.75*w);K(H.add(A(a,.62+1.88*w,0)),Q,44,-.055+.065*w,Y)}else{const w=_(b,y-.35,C+.32),T=_(b,10.86,12.05);K(A(a-1.03+2.08*w,1.71+.78*w,2.71+.68*w+1.38*T),A(a,.88-.56*T,0),43+.86*w,.065-.1*w,Y)}else{const w=D(b,C,V),T=e.overview(-.48+.165*w,.47+.09*w,!0);K(T.pos,T.look,T.fov)}e.focus(L),n.title(pe,b-u,W)}return{duration:V,still:V-.57,apply:N,dispose:j.dispose,cues:tt(o,q,y),live:o?"Schachmatt! Die Welle wirft den König auf dem Brett um.":"Schachmatt! Ein roter Blitz aus dem gespaltenen Himmel lässt den König zerbröseln."}}export{Pt as riftDark,Ct as sunsetDark};
