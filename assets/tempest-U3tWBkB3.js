import{e as E,b as q,L as G,r as ze}from"./cine-BaA5LQIW.js";import{sprite as Fe,TEX as _e,shakeAt as pe}from"./core-B-Dfpd4g.js";import{c as be,h as Ae,d as Re,f as We,a as we,s as Be,v as je,p as Ke}from"./tidalEffects-FczgA5HN.js";import{_ as L,i as se,P as ue,j as de,ao as Ne,a3 as Le,n as Me,k as Ie,M as U,bc as Ee,o as Ge,aS as ae,s as J,d as De}from"./three.module-ByKY7mI5.js";import{bN as I,aC as ve}from"./index-XDs2CXhE.js";import"./stage-Did8wWOf.js";import"./RoomEnvironment-0bV8Hjt7.js";import"./models-dkCJvpAv.js";import"./RoundedBoxGeometry-C0Bv52v9.js";import"./glb-Dbmnn8A5.js";import"./board3d-DfsA8OmC.js";function Oe(e){return{uniforms:{gap:{value:0},sunset:{value:+e}},sky:ke+`
      void main(){
        gl_FragColor=vec4(skyColor(normalize(wp-cameraPosition)),1.);
      }`}}const ke=`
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
      }`;function ie(e,t,f){const v=new U(t,f);return v.layers.set(G),v.frustumCulled=!1,e.add(v),v}function He(e,t){const f=ie(e,new Ie(.026,.05,3.54,10),new Me({color:1445156})),v=ie(e,new de(.062,12,8),new Me({color:16362582})),n=ie(e,new ue(1,1,55,18),new L({side:se,uniforms:t,vertexShader:`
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
    }`}));return s=>{const a=-E.smooth(q(s,.08,.57))*3.9;f.position.set(-2.87,1.57+a,-1.2),v.position.set(-2.87,3.35+a,-1.2),n.position.set(-2.87,2.48+a,-1.2)}}function Qe(e,t,f){const v={value:0},n={value:0},s=ie(e,new ue(1,1,f?96:186,f?38:76),new L({uniforms:{...t,height:v,fall:n},side:se,vertexShader:`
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
        z+=fall*(4.7*h+1.)+.33*height*sin(a+h*6.);
        st=vec2(x+.48*sin(h*4.+x*.43-t),h);
        gl_Position=projectionMatrix*viewMatrix*vec4(x,-.64+height*6.86*y,z,1.);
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
      }`}));return(a,l)=>{n.value=E.out2(q(l,0,.52)),v.value=a*(1-E.smooth(q(l,0,.85))),s.visible=v.value>.001}}function Xe(e,t,f){const v=ze(843),n=f?840:2250,s=new Float32Array(n*4);for(let c=0;c<n;c++)s.set([v()*10-5,v(),v()*6.2-2.7,.006+Math.pow(v(),5)*.043],4*c);const a=new de(1,f?5:9,f?4:6);a.setAttribute("seed",new Ne(s,4));const l={value:0},x={value:0},r=new L({uniforms:{...t,rise:l,release:x},vertexShader:`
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
    }`}),o=new Le(a,r,n);return o.layers.set(G),o.frustumCulled=!1,e.add(o),(c,d)=>{x.value=d,l.value=c*(1-E.smooth(q(d,.31,1.05))),o.visible=l.value>.01}}function Ze(e){const t=ze(512),f=[],v=[],n=[],s=[],a=[];function l(c,d,M,F){if(!F){c.push(M);return}const _=d.clone().lerp(M,.37+.26*t()),P=(t()-.5)*.37;_.x-=(M.y-d.y)*P,_.y+=(M.x-d.x)*P,_.z+=d.distanceTo(M)*.09*(t()-.5),l(c,d,_,F-1),l(c,_,M,F-1)}function x(c,d,M,F,_,P=[],W=!1){const i=[c[0]];for(let m=1;m<c.length;m++){const g=c[m-1],C=c[m];l(i,g,C,Math.max(1,Math.ceil(Math.log2(g.distanceTo(C)/.077))))}const p=[0];for(let m=1;m<i.length;m++)p.push(p[m-1]+i[m].distanceTo(i[m-1]));const h=m=>p[m]/p[p.length-1],w=f.length/3;for(let m=0;m<i.length;m++){const g=i[m],C=h(m),S=m?g.clone().sub(i[m-1]).normalize():new J,V=m<i.length-1?i[m+1].clone().sub(g).normalize():new J,k=S.add(V).normalize(),R=Math.pow(1-C,W?.85:.56),O=d*R*(.56+t()*.68);for(const u of[-1,1])f.push(g.x,g.y,g.z),v.push(k.x,k.y,k.z),n.push(u,O,C,+W),s.push(M+F*C,_,M);if(m){const u=w+m*2;a.push(u-2,u-1,u,u,u-1,u+1)}}for(const[m,g,C,S]of P){const V=p.findIndex((u,H)=>h(H)>=m),k=i[V],R=M+F*h(V),O=k.clone().add(new J(g,C,S));x([k,O],d*.43,R,F*.26,_,[],!0)}}const r=(c,...d)=>x(c.map(M=>new J(...M)),...d);if(r([[-1.53,.1,-.07],[-1.96,.29,-.19],[-2.08,.64,-.15],[-1.89,.94,-.13],[-1.97,1.32,-.21],[-2.4,1.64,-.32],[-2.54,2.01,-.4]],.023,3.04,.18,4.46,[[.28,-.45,.17,-.16],[.73,-.02,.52,-.19]]),r([[-1.51,.91,-.06],[-1.13,1.14,-.12],[-.99,1.41,-.19],[-.73,1.53,-.24],[-.64,1.79,-.26],[-.31,1.98,-.4]],.022,3.23,.125,4.46,[[.47,.62,.09,-.23]]),r([[-1.5,.18,-.04],[-1.04,.32,-.14],[-.88,.65,-.26],[-.47,.79,-.38],[-.18,.7,-.5]],.015,3.49,.14,4.19,[[.64,.37,.31,-.23]]),!e){const c=[.03,.026,.07];r([[-1.5,.94,-.05],[-1.12,.87,-.08],[-.81,1.01,-.045],[-.67,.82,0],[-.31,.69,.07],[-.37,.48,.12],[-.12,.29,.12],c],.032,4.01,.19,5.27,[[.41,.4,.18,-.09],[.66,.08,-.29,-.03]]),r([c,[.31,.22,.07],[.44,.55,.09],[.74,.81,.04],[.97,.78,0],[1.51,1.04,-.04]],.026,4.2,.12,4.98,[[.38,.36,.02,.1],[.6,.18,.36,-.09]]),r([c,[-.11,.8,-.21],[.11,1.31,-.3],[-.25,1.94,-.43],[-.15,2.43,-.51],[-.86,3.36,-.73],[-.67,3.83,-.82],[-1.55,5.1,-1.02],[-1.43,5.75,-1.19],[-2.24,7.27,-1.52],[-2.2,10.5,-1.82]],.049,4.94,.62,6.53,[[.08,-.51,.27,.11],[.14,.55,.68,-.46],[.28,-.79,.58,-.16],[.34,-.88,1.06,-.2],[.42,.59,1.02,-.52],[.56,-1.41,1.15,-.6],[.69,.55,1.32,.19]])}const o=new Ge;return o.setAttribute("position",new ae(f,3)),o.setAttribute("direction",new ae(v,3)),o.setAttribute("profile",new ae(n,4)),o.setAttribute("timing",new ae(s,3)),o.setIndex(a),o}function Ye(e,t,f){const v=Ze(f),n={value:0},s={value:0},a=[1,0].map(l=>{const x=new L({uniforms:{phase:n,power:s,halo:{value:l},resolution:e.U.uRes},transparent:!0,depthWrite:!1,side:se,forceSinglePass:!0,vertexShader:`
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
    }`}),r=new U(v,x);return r.layers.set(G),r.frustumCulled=!1,r.renderOrder=5-l,e.scene.add(r),r});return(l,x)=>{const r=t.t.value;n.value=x>0?3.78:f?r-1.95:r,s.value=x>0?x*x:l,t.flare.value=.89*x+l*(.82+.13*Math.sin(r*19));for(const o of a)o.visible=s.value>.01&&n.value<6.53}}function Je(e,t){const f=[],v={value:0};for(let n=0;n<3;n++){const s=new Ee(.73,1,128,3),a=new U(s,new L({uniforms:{phase:v},side:se,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
       varying vec2 p;
       void main(){
         p=position.xy;
         gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
       }`,fragmentShader:`
       varying vec2 p;
       uniform float phase;
       void main(){
         float a=atan(p.y,p.x);
         float v=sin(a*9.+phase*6.)+.54*sin(23.*a-phase*17.)+.32*sin(39.*a);
         float r=length(p)+.019*v;
         float ink=smoothstep(.8,.916,r)*smoothstep(-.52,.83,v);
         float line=1.-smoothstep(.006,.021,abs(r-.946));
         gl_FragColor=vec4(mix(vec3(.25,1.3,1.9),vec3(3.),line),
            max(ink,line)*(1.-smoothstep(.95,.991,r))*(1.-phase));
       }`}));a.layers.set(G),a.rotation.x=t?-1.35:-.2,a.rotation.y=t?.01:1.04,e.add(a),f.push(a)}return n=>{v.value=q(n,0,.91),f.forEach((s,a)=>{const l=n-a*.086;s.visible=l>0&&n<.91,s.position.set(t?1.5:-.47+l*7,t?.12+l*1.1:.82,0),s.rotation.z=l*1.6+a,s.scale.setScalar(.23+Math.max(0,l)*(t?8:5.7))})}}const D=11.68;function $e(e,t){const f=e.createBuffer(1,e.sampleRate*3,e.sampleRate),v=f.getChannelData(0);let n=7983;function s(){return n=Math.imul(1664525,n)+1013904223|0,(n>>>0)/4294967296}for(let i=0;i<v.length;i++)v[i]=s()*2-1;function a(i,p,h,w,m,g,C){const S=e.createGain(),V=S.gain;if(V.setValueAtTime(0,p),V.linearRampToValueAtTime(w,p+m),V.exponentialRampToValueAtTime(1e-5,p+h),C?i.connect(C).connect(S):i.connect(S),g&&e.createStereoPanner){const k=e.createStereoPanner();k.pan.value=g,S.connect(k).connect(t)}else S.connect(t);i.buffer?i.start(p,s()*2.9):i.start(p),i.stop(p+h+.01)}function l(i,p,h,w,m,g=.005,C=0,S=.85){const V=e.createBufferSource();V.buffer=f,V.loop=!0;const k=e.createBiquadFilter();k.type="bandpass",k.frequency.setValueAtTime(h,i),k.frequency.exponentialRampToValueAtTime(w,i+p),k.Q.value=S,a(V,i,p,m,g,C,k)}function x(i,p,h,w,m,g=.006,C=0,S="sine"){const V=e.createOscillator();V.type=S,V.frequency.setValueAtTime(h,i),V.frequency.exponentialRampToValueAtTime(w,i+p),a(V,i,p,m,g,C)}function r(i,p,h,w,m){for(const g of[-.54,.54]){const C=e.createOscillator();C.type="sawtooth",C.frequency.setValueAtTime(h+g*1.52,i),C.frequency.exponentialRampToValueAtTime(h*.93+g*.77,i+p);const S=e.createBiquadFilter();S.type="lowpass",S.Q.value=4.2,S.frequency.setValueAtTime(h*2.7,i),S.frequency.linearRampToValueAtTime(h*5.2,i+m),S.frequency.exponentialRampToValueAtTime(h*2.13,i+p),a(C,i,p,w,m,g,S)}}function o(i,p,h=.85){x(i,h*.42,131,43,.36*p,.007,0,"triangle"),x(i+.019,h,65,32,.59*p,.015),l(i,h*.61,298,80,1.35*p,.009),l(i,h*.2,1240,188,.42*p)}function c(i,p){o(i,p,.57),o(i+.185,p*.53,.41)}function d(i,p,h){for(let w=0;w<7;w++){const m=330+s()*710,g=i+.009*w*w;l(g,.13+s()*.16,m*2.7,m*.4,p*(.65-w*.075),.002,h,1.8),x(g,.12,m*.46,m*.29,p*(.09-w*.011),.002,h,"triangle")}l(i,.67,282,133,p,.01,h,4.2)}function M(i,p,h){for(const[w,m,g]of[[0,1,h],[.071,.4,-h],[.186,.27,h],[.37,.19,-h]])l(i+w,.48,3950,209,p*m*.86,.002,g),l(i+w,.93,670,111,p*m*1.13,.007,g);l(i+.056,1.86,163,57,p*1.92,.17,-h*.54),o(i+.036,p*.77,1.4)}function F(i,p,h){for(const[w,m]of[[-.62,-1.7],[.62,1.7]]){const g=p-.09;x(i,p,72+m,69+m*1.53,.084*h,g,w,"triangle"),x(i,p,143+m,139+m*2.1,.048*h,g,w,"triangle"),l(i,p,192,386+m*5,.75*h,g,w,7.2),l(i,p,430,1850+m*23,.185*h,g,w,2.4)}}function _(i,p,h){for(const w of[-.85,.85])l(i,p,380,117,1.28*h,p*.29,w),l(i+.08,p-.08,1650,426,.37*h,p*.36,w),l(i+.16,p-.2,4850,950,.095*h,p*.32,w)}function P(i){l(i,.15,5300,280,.95,.001),l(i,.29,1170,98,1.48,.004),o(i,.87,.44),l(i+.13,.31,223,2460,.56,.27,-.28),l(i+.16,.28,290,1530,.48,.245,.47)}function W(i,p){o(i,1.23,p);for(const h of[-.7,.7])l(i,p*.84,1880,134,1.25,.007,h),l(i+.014,p*.94,412,63,1.9,.05,h),x(i,p,90+h*3,45,.22,.022,h,"triangle")}return{band:l,drum:o,heart:c,timber:d,thunder:M,tension:F,breakers:_,fracture:P,crash:W,hull:r}}function Ue(e,t,f){let v;const n=(r,o,c)=>[r,()=>{I((d,M,F)=>{v??(v=$e(d,F)),o(v,M)}),c&&ve(c)}],s=[n(0,({band:r,breakers:o,drum:c,hull:d},M)=>{d(M,3.06,e?44:49,e?.067:.075,1.51),r(M,4.52,208,117,1.12,.36,-.45),r(M,4.28,477,164,.4,.72,.48,1.35),o(M,3.8,.34),c(M+.26,.36,1.84)}),n(1.33,({timber:r,heart:o},c)=>{r(c,.25,-.6),o(c+.42,.29)})],a=e?[n(2.23,({tension:r,breakers:o,hull:c},d)=>{c(d,3.52,41,.108,3.35),r(d,3.52,1.32),o(d,3.51,.85)}),n(3.64,({thunder:r,heart:o},c)=>{r(c,.51,.52),o(c+.6,.53)}),n(4.79,({band:r,drum:o},c)=>{o(c,.61),r(c,.96,230,1270,1.12,.914,-.69),r(c,.96,460,3100,.41,.92,.66)}),n(6.26,({heart:r},o)=>r(o,.44)),n(7.82,({heart:r},o)=>r(o,.55))]:[n(2.54,({band:r,tension:o},c)=>{r(c,.52,180,1900,.56,.47,-.5),o(c,4.38,1.26)}),n(3.07,({thunder:r},o)=>r(o,.76,-.63)),n(4.2,({timber:r,drum:o},c)=>{r(c,1.11,.22),o(c,.85)}),n(4.96,({thunder:r,hull:o},c)=>{r(c,1.02,.36),o(c,1.93,47,.125,1.72)}),n(5.78,({band:r,heart:o},c)=>{o(c,.58),r(c,1.14,174,876,.87,1.07,-.37),r(c,1.14,200,1370,.52,1.08,.42)}),n(8.15,({band:r},o)=>r(o,.15,764,182,.42,.004,0,2.3))],l=[n(t,({fracture:r},o)=>r(o),18),n(f,({crash:r},o)=>r(o,e?2.36:.58),[28,35,48])],x=e?[n(f+.08,({breakers:r,thunder:o},c)=>{r(c,2.63,1.36),o(c+.14,.63,.24)}),n(11.26,({drum:r,breakers:o,hull:c},d)=>{c(d,1.71,42,.088,.09),r(d,.52,1.67),o(d,1.62,.28)})]:[n(D-.54,({timber:r,band:o},c)=>{r(c,.38,.26),o(c,.526,233,910,.41,.49,.35)}),n(D,({crash:r,timber:o,breakers:c,hull:d},M)=>{d(M,2.52,41,.134,.09),r(M,2.43),o(M+.026,.86,.54),c(M+.1,2.45,.52)},36)];return[...s,...a,...l,...x]}const e0=10.48,me=9.24,$=12.32,ne=.264;function he(e,t){return e<0?1.664*Math.pow(q(e,-t,0),2.18):1.664-.135*Math.exp(-e*8)*Math.abs(Math.sin(e*21))}const Se=`
  uniform float age;
  float ripples(vec2 p) {
    float wave=length(p-vec2(3.21,0.))-age*3.4;
    return exp(-2.2*wave*wave)*sin(wave*18.)*step(0.,age);
  }
`;function o0(e,t){const{scene:f,king:v}=e,n={value:0},s={value:0},a={...t,age:n,reach:s},l=new U(new ue(72,72),new L({uniforms:a,vertexShader:`
    varying vec3 wp;
    void main(){
      wp=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,fragmentShader:be+ke+Se+`
    uniform float reach;
    void main(){
      vec2 p=wp.xz;
      vec2 q=vec2(2.8,35.)*p+vec2(.75,-.91)*t;
      float a=noise2(q),b=noise2(q*vec2(.47,.35)+a*.29);
      float ring=ripples(p);
      vec3 n=normalize(vec3(.016*(a-.5),1.,.026*(b-.5)+.028*ring));
      vec3 v=reflect(normalize(wp-cameraPosition),n);
      vec3 c=skyColor(v)*vec3(.39,.25,.5)+vec3(.003,.018,.052);
      float light=smoothstep(.775,.87,b+.075*a);
      c+=vec3(.07,.14,.27)*light;
      c*=.81+.22*step(.47,a);
      // Kontakt zum Wasser bleibt am Fuß. Wenn der König kippt,
      // legt sich der Schatten bis zur Krone über die Oberfläche.
      vec2 foot=p-vec2(1.5+.32*reach,0.);
      foot.x-=clamp(foot.x,0.,1.24*reach);
      float shadow=1.-smoothstep(.035,.48,length(foot*vec2(1.,.84)));
      c=mix(c,vec3(.011,.005,.041),shadow*.89);
      c+=vec3(.54,.87,1.19)*smoothstep(.6,.81,ring);
      float wake=length(p-vec2(1.5,0.));
      c+=vec3(.34,.15,.41)*exp(-abs(wake-.4-.015*b)*84.)*(1.-reach);
      c+=vec3(.9,.13,.17)*smoothstep(.84,.9,a)*smoothstep(.4,.7,b);
      gl_FragColor=vec4(c,1.);
    }`}));l.rotation.x=-Math.PI*.5,l.position.y=.008,l.layers.set(G),f.add(l);const x=v.clone(),r=new L({uniforms:a,side:De,vertexShader:`
     varying vec3 mirror,norm,point;
     uniform float t;
     void main(){
       vec3 p=(modelMatrix*vec4(position,1.)).xyz;
       mirror=vec3(p.x,-p.y,p.z);
       mirror.x+=p.y*(.009*sin(p.y*86.+t*6.4)+.012*sin(p.y*34.-t*3.5));
       norm=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
       norm.y=-norm.y;
       // Schnitt des gespiegelten Sehstrahls mit dem Wasserfilm.
       vec3 ray=mirror-cameraPosition;
       point=cameraPosition+ray*((.011-cameraPosition.y)/ray.y);
       gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
     }`,fragmentShader:be+Se+`
     varying vec3 mirror,norm,point;
     void main(){
       vec3 n=normalize(norm);
       vec3 v=normalize(cameraPosition-mirror);
       float rim=1.-abs(dot(n,v));
       float streak=noise2(point.xz*vec2(2.8,35.)+vec2(.75,-.91)*t);
       float r=ripples(point.xz);
       vec3 c=vec3(.008,.006,.031)+vec3(.035,.035,.092)*step(.27,-n.x);
       c+=vec3(.33,.021,.09)*smoothstep(.58,.8,rim);
       c+=vec3(.4,.63,1.09)*smoothstep(.83,.9,streak);
       c+=vec3(.46,.79,1.18)*smoothstep(.42,.64,r);
       gl_FragColor=vec4(c,1.);
     }`});return x.traverse(o=>{o.isMesh&&(o.layers.set(G),o.frustumCulled=!1,o.material=r)}),f.add(x),o=>{const c=o>=me&&o<$;if(l.visible=x.visible=c,!c)return;n.value=o-D,s.value=q(he(n.value,.82),0,1.664);const d=he(o-e0,1.02);x.rotation.set(0,0,-d),x.position.set(1.5+ne*(1-Math.cos(d)),ne*Math.sin(d),0)}}function t0(e,t){const f=he(e-D,.82);t(ne*(1-Math.cos(f)),ne*Math.sin(f),-f)}const b0=e=>re(e,!1,!1),w0=e=>re(e,!1,!0),M0=e=>re(e,!0,!1),S0=e=>re(e,!0,!0),b=(...e)=>new J(...e),T=(e,t,f)=>E.smooth(q(e,t,f)),N=5.75,Te=.45;function a0(e,t,f){let v;const n=()=>{v?.stop(.13)},s=(a,l)=>[a,()=>I(l)];return[[0,()=>{v=I("wind")}],s(.48,"surf"),s(2.4,e?"brush":"ink"),s(3.08,e?"ink":"crack"),s(e?N-2.45:6.91-2.45,"undertow"),...e?[s(5.15,"rewind"),[N,n],s(6.32,"droplet"),s(8.06,"tick")]:[s(4.21,"crack"),s(5.44,"swish"),[6.91,n],s(t-.12,"droplet")],[t,()=>{I("hit"),ve(18)}],s(t+.17,"swish"),[f,()=>{I("braam"),I("crash"),ve([28,35,48])}],s(f+.19,"surf"),s(f+(e?.84:1.55),e?"ring":"land"),s(11.26,"stone")]}function i0(e,t,f,v,n,s){const a=Math.min(8,Math.floor(t*9/Te));e.uImpact.value=[1,1,1,2,2,3,3,2,0][a],e.uLineK.value=a===0?0:1,e.uLineT.value=a===1?.49:1.06,e.uLineW.value=a===1?.68:1.76,e.uLineA.value.set(f?.62:.013,f?.96:.39),e.uLineB.value.set(f?.43:.987,f?.04:.61),e.uSpeed.value=a===8?1:0,a<4?v(b(0,.27,4.24),b(0,.66,0),41,-.059,n):a<6?v(b(1.71,.46,1.42),b(1.5,.92,0),44,.18,s):a===6?v(b(-1.04,.24,1.91),b(-1.5,.8,0),38,-.16,s):v(b(-.37,.68,3.8),b(.29,.64,0),48,-.12,n)}function n0(e,t,f,v,n,s){if(e<3.07){const a=T(e,-.6,4.1);f(b(1.79-2.37*a,.34+.21*a,6.17-1.83*a),b(0,.79,0),39,.037-.047*a,v)}else if(e<4.2){const a=q(e,3.07,4.2);f(b(-.25-a*.64,.22+.38*a,2.4-.58*a),b(-1.42,.84,0),42,-.13+.09*a,n)}else if(e<7.06){const a=T(e,4.26,5.08),l=T(e,4.87,6.51),x=b(.65-.77*a,.98-.82*a,3.29+.85*a),r=b(-.02-.89*l,.25+.54*a+2.81*l,-.17-.7*l);f(x,r,43+12*l,-.12+.18*a-.14*l,v)}else{const a=q(e,7.06,t),l=s.position.clone();f(l.clone().add(b(-.14+.24*a,.067,.88-.29*a)),l,34,-.03,n)}}function s0(e,t,f,v,n){if(e<2.23){const s=T(e,-.45,3.05);f(b(-.23-1.06*s,.37+.17*s,6.15-.89*s),b(-.37,1.34+.1*s,0),44,.022-.05*s,v)}else if(e<N){const s=q(e,2.23,N),a=T(e,2.71,5.98);f(b(.94-1.19*s,.13+.27*s,3.4+3.46*a),b(1.47-.95*s,.96+1.23*a,-.38),46+6*a,.048-.116*s,n)}else if(e<7.75){const s=q(e,N,7.75),a=T(s,-.23,1.24);f(b(2.43-2.99*a,2.34-1.58*a,3.67-2.15*a),b(1.43-2.83*a,1.14-.35*a,0),52-.8*s,-.08+.18*a,n)}else{const s=q(e,7.75,t);f(b(-.68-.24*s,.32,1.96-.19*s),b(-1.5,.86,0),45,-.08+.045*s,n)}}function re(e,t,f){const{scene:v,U:n,att:s,king:a,cine:l,camera:x,lite:r}=e;e.G.visible=!1,l.renderer.shadowMap.enabled=!1,l.bloom.threshold=1.68,l.bloom.strength=f?.22:.108,n.uVig.value=f?.61:.46,n.uFadeNear.value=10,n.uFadeFar.value=23;const{u:o,sea:c}=Ae(e,f,Oe(t));o.sun.value.set(t?.276:.038,t?.236:.237,-1).normalize();const d=Re(v,o),M=We(v,f),F=we(e,s,o,-1.5),_=we(e,a,o,1.5),P=f&&!t?o0(e,o):null,W=P?14.5:13,i=Ye(e,o,t),p=Je(v,t),h=Be(v,r,!0),w=je(v,f),m=t?Qe(v,o,r):null,g=t?Xe(v,o,r):null,C=t?He(v,o):null,S=t?null:new U(new de(.094,36,26),Ke(o));S&&v.add(S);const V=Fe(v,_e.star(),{scale:.36,additive:!0,color:f?16750738:16770730}),k=t?8.68:8.33,R=k+Te;function O(u,{still:H}){const ce=u-k,j=u-R,y=Math.max(0,j),ee=x.aspect,Q=Math.max(1,1.51/ee),X=Math.sqrt(Q),B=P&&u>=me&&u<$,Z=j<0?0:Math.exp(-y*3.6),oe=Math.min(u,t?N:7.06)+y,xe=t?T(oe,2.38,N):0,le=(t?T(u,4.43,5.63):T(u,2.96,3.35))*(1-T(u,t?R:6.68,t?R+.21:7.07)),ge=(t?T(u,7.83,8.52):T(u,6.17,7.07))*(1-T(y,.08,.75));if(o.t.value=oe,o.surge.value=Z+.074*le,o.front.value=j<0?-10:y*7.32,o.gap.value=t?0:T(u,5.14,6.95)*(1-.68*T(y,.62,3.86)),P&&(o.gap.value*=1-T(u,10.78,D+.07),c.visible=!B,P(u)),o.fracture.value=t?0:T(u,4.19,4.76)*(1-.72*T(y,.2,2.76)),o.backlight.value=(t?.95:.14)*(1-T(y,.11,1.48)),c.position.y=-.19,M(oe,B?-12:c.position.y,o.front.value),m?.(xe,y),g?.(xe,y),C?.(y),i(le,Z),p(B?-1:j),h(oe,B?0:Math.max(0,j),0),w(ee,u-(P?12.64:11.26)),S){S.visible=u>=7.06&&ce<0;const z=q(u,7.06,k);S.position.set(.03,1.58-1.482*z*z,.13),S.scale.set(1,1+.12*z,1)}const Ce=t?.78*y:4.7*y,fe=t?1.32*y-5.5*y*y:4.75*y-3.1*y*y,ye=t?1-T(y,.12,.48):1-T(y,1.44,1.71);P&&j>=0?t0(u,_):(_(Ce,fe,-5.51*y+.027*le,ye),t||(a.position.z=-1.24*y)),F(0,.034*ge,-.095*ge+.15*Z),B&&(s.visible=!1),P&&u>=$&&(a.visible=!1),d.foot.value.set(-1.5,a.position.x),d.elevation.value.set(0,P?a.visible?0:6:Math.max(0,fe)+1-ye),V.visible=!P&&!t&&y>1.41&&y<1.88,V.position.set(8.81,.12,-1.92),V.scale.setScalar(1.02*Math.sin(Math.PI*q(y,1.41,1.88)));function K(z,A,Pe,Ve=0,te=1){const qe=z.y,Y=z.sub(A).multiplyScalar(te).add(A);te>1&&!B&&(Y.y=Math.max(qe,.16+.52*Math.min(te-1,1.3)),!t&&u>=4.87&&u<7.06&&(A.y+=(te-1)*3.25*T(u,4.87,6.51))),H||(B?Y.add(pe(u,D,.089,9.3)):Y.add(pe(u,R,.13,5.8)),t||Y.add(pe(u,4.2,.045,5.5))),e.aim(Y,A,Pe),x.rotateZ(Ve),x.updateMatrixWorld()}if(n.uTime.value=u,n.uImpact.value=0,n.uSpeed.value=H?0:.91*Z,n.uCA.value=H?0:.009*Z,ce<0)t?s0(u,k,K,Q,X):n0(u,k,K,Q,X,S);else if(j<0)i0(n,ce,t,K,Q,X);else if(B){const z=T(u,me-.65,$+.6),A=Math.max(1,1.05/ee);K(b(2.42-1.09*z,.61-.2*z,4.98-.4*z),b(2.06+.16*z,.065,0),44,0,A)}else if(y<(t?1.45:.48)){const z=E.out2(q(y,0,t?1.44:.48));K(b(-.47+1.48*z,.25+z*1.41,4.17+2.35*z),b(.52+.28*z,1.07+.45*z,0),48,-.093+.11*z,Q)}else if(!P&&!t&&y<1.92){const z=q(y,.48,1.92),A=1.5+Math.min(y,1.55)*4.7;K(b(2.84+3.26*z,.85+1.25*z,2.76+z),b(A+.36,Math.max(.18,fe+.34),-1.24*y),45,.1-.14*z,X)}else{const z=q(u,P?$:t?10.58:10.7,W),A=ee<1.16;K(b(-2.01+1.69*z,1.83-.74*z,4.41-.75*z),b(A?-1.5:P?-.82:-.48,A?.91:.73,0),P?34:39,-.031*(1-z),X)}}return{duration:W,still:W-.57,apply:O,cues:f?Ue(t,k,R):a0(t,k,R),live:t?"Schachmatt! Eine Welle verschluckt die Sonne und den König.":P?"Schachmatt! Erst kippt das Spiegelbild, dann der König selbst.":"Schachmatt! Der Himmel reißt auf und der König fliegt über das Meer."}}export{b0 as rift,w0 as riftDark,M0 as sunset,S0 as sunsetDark};
