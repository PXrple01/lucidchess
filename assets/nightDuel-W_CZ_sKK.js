import{e as H,s as j,L as oe,r as ve}from"./cine-WKQ2xH9b.js";import{shakeAt as J}from"./core-GILBrAs0.js";import{h as ye,f as be}from"./horizon-B48wg-QL.js";import{X as ee,i as ae,P as me,j as de,aq as Me,a6 as ze,n as pe,k as ke,M as ue,s as B,o as Se,_ as Q,V as Ce,t as Fe}from"./three.module-D-pc-FX9.js";import{s as _e,f as he}from"./stormSound-LvE7GfPP.js";import{m as Ve,c as Pe,t as Ne,k as Be}from"./mateBoard-Bxt8gi7Q.js";import"./index-BO37QpZY.js";import"./stage-B6b0phS7.js";import"./RoomEnvironment-DzQEa3Q2.js";import"./models-Dv4yBqKL.js";import"./RoundedBoxGeometry-C_Xeiu8J.js";import"./glb-DOrdugV-.js";import"./board3d-Pi935bQQ.js";import"./mateTitle-CyhbGao8.js";function je(n){return{uniforms:{gap:{value:0},sunset:{value:+n}},sky:Ke+`
      void main(){
        gl_FragColor=vec4(skyColor(normalize(wp-cameraPosition)),1.);
      }`}}const Ke=`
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
      }`;function $(n,e,f){const l=new ue(e,f);return l.layers.set(oe),l.frustumCulled=!1,n.add(l),l}function We(n,e){const f=$(n,new ke(.026,.05,3.54,10),new pe({color:1445156})),l=$(n,new de(.062,12,8),new pe({color:16362582})),d=$(n,new me(1,1,55,18),new ee({side:ae,uniforms:e,vertexShader:`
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
    }`}));return z=>{const m=-H.smooth(j(z,.08,.57))*3.9;f.position.set(-2.87,1.57+m,-1.2),l.position.set(-2.87,3.35+m,-1.2),d.position.set(-2.87,2.48+m,-1.2)}}function Ie(n,e,f,l=0){const d={value:0},z={value:0},m=$(n,new me(1,1,f?96:186,f?38:76),new ee({uniforms:{...e,height:d,fall:z},side:ae,vertexShader:`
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
      }`}));return m.position.x=l,(w,k)=>{z.value=H.out2(j(k,0,.47)),d.value=w*(1-H.smooth(j(k,0,.58))),m.visible=d.value>.001}}function Te(n,e,f){const l=ve(843),d=f?840:2250,z=new Float32Array(d*4);for(let c=0;c<d;c++)z.set([l()*10-5,l(),l()*6.2-2.7,.006+Math.pow(l(),5)*.043],4*c);const m=new de(1,f?5:9,f?4:6);m.setAttribute("seed",new Me(z,4));const w={value:0},k={value:0},s=new ee({uniforms:{...e,rise:w,release:k},vertexShader:`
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
    }`}),v=new ze(m,s,d);return v.layers.set(oe),v.frustumCulled=!1,n.add(v),(c,a)=>{k.value=a,w.value=c*(1-H.smooth(j(a,.31,1.05))),v.visible=w.value>.01}}function qe(n,e,f){const l=ve(512),d=[],z=[],m=[],w=[],k=[];function s(a,x,u,g){if(!g){a.push(u);return}const b=x.clone().lerp(u,.37+.26*l()),C=(l()-.5)*.37;b.x-=(u.y-x.y)*C,b.y+=(u.x-x.x)*C,b.z+=x.distanceTo(u)*.09*(l()-.5),s(a,x,b,g-1),s(a,b,u,g-1)}function v(a,x,u,g,b,C=[],G=!1){const F=[a[0]];for(let r=1;r<a.length;r++){const M=a[r-1],y=a[r];s(F,M,y,Math.max(1,Math.ceil(Math.log2(M.distanceTo(y)/.077))))}const T=[0];for(let r=1;r<F.length;r++)T.push(T[r-1]+F[r].distanceTo(F[r-1]));const R=r=>T[r]/T[T.length-1],I=d.length/3;for(let r=0;r<F.length;r++){const M=F[r],y=R(r),A=r?M.clone().sub(F[r-1]).normalize():new B,K=r<F.length-1?F[r+1].clone().sub(M).normalize():new B,_=A.add(K).normalize(),L=Math.pow(1-y,G?.85:.56),E=x*L*(.56+l()*.68);for(const V of[-1,1])d.push(M.x,M.y,M.z),z.push(_.x,_.y,_.z),m.push(V,E,y,+G),w.push(u+g*y,b,u);if(r){const V=I+r*2;k.push(V-2,V-1,V,V,V-1,V+1)}}for(const[r,M,y,A]of C){const K=T.findIndex((V,o)=>R(o)>=r),_=F[K],L=u+g*R(K),E=_.clone().add(new B(M,y,A));v([_,E],x*.43,L,g*.26,b,[],!0)}}if(f){const x=new B(e,1.41,0),u=[[0,0],[.13,.14],[.24,-.35],[.37,.32],[.55,.04],[.67,.43],[.78,-.11],[.87,.13],[.93,-.083],[1,0]].map(([g,b])=>new B(-2.04+(e- -2.04)*g+b,10.4-8.99*g,-1.7*(1-g)));u.push(x.clone().setY(.95)),v(u,.088,6.85,1.34,9.42,[[.24,1.17,-1.64,.34],[.39,-1.36,-1.19,.15],[.65,.83,-1.2,.03],[.79,-.67,-.51,0]]);for(const g of[-1,1])v([x,new B(e+g*.22,1.17,.06),new B(e+g*.16,.92,.17),new B(e+g*.12,.56,.11),new B(e+g*.36,.02,.17)],.027,8.15,.18,9.66,[],!0)}else{let a=!0;const x=(u,...g)=>v(u.map(([b,C,G])=>new B(a?b+1.5-e:b*(C>1.3?1:e/1.5),C,G)),...g);if(x([[-1.53,.1,-.07],[-1.96,.29,-.19],[-2.08,.64,-.15],[-1.89,.94,-.13],[-1.97,1.32,-.21],[-2.4,1.64,-.32],[-2.54,2.01,-.4]],.023,3.04,.18,4.46,[[.28,-.45,.17,-.16],[.73,-.02,.52,-.19]]),x([[-1.51,.91,-.06],[-1.13,1.14,-.12],[-.99,1.41,-.19],[-.73,1.53,-.24],[-.64,1.79,-.26],[-.31,1.98,-.4]],.022,3.23,.125,4.46,[[.47,.62,.09,-.23]]),x([[-1.5,.18,-.04],[-1.04,.32,-.14],[-.88,.65,-.26],[-.47,.79,-.38],[-.18,.7,-.5]],.015,3.49,.14,4.19,[[.64,.37,.31,-.23]]),!n){a=!1;const u=[.03,.026,.07];x([[-1.5,.94,-.05],[-1.12,.87,-.08],[-.81,1.01,-.045],[-.67,.82,0],[-.31,.69,.07],[-.37,.48,.12],[-.12,.29,.12],u],.032,4.01,.19,5.27,[[.41,.4,.18,-.09],[.66,.08,-.29,-.03]]),x([u,[-.11,.8,-.21],[.11,1.31,-.3],[-.25,1.94,-.43],[-.15,2.43,-.51],[-.86,3.36,-.73],[-.67,3.83,-.82],[-1.55,5.1,-1.02],[-1.43,5.75,-1.19],[-2.24,7.27,-1.52],[-2.2,10.5,-1.82]],.049,4.94,.62,6.53,[[.08,-.51,.27,.11],[.14,.55,.68,-.46],[.28,-.79,.58,-.16],[.34,-.88,1.06,-.2],[.42,.59,1.02,-.52],[.56,-1.41,1.15,-.6],[.69,.55,1.32,.19]])}}const c=new Se;return c.setAttribute("position",new Q(d,3)),c.setAttribute("direction",new Q(z,3)),c.setAttribute("profile",new Q(m,4)),c.setAttribute("timing",new Q(w,3)),c.setIndex(k),c}function fe(n,e,f,l=1.5,d=!1){const z=qe(f,l,d),m={value:0},w={value:0},k=[1,0].map(s=>{const v=new ee({uniforms:{phase:m,power:w,halo:{value:s},resolution:n.U.uRes},transparent:!0,depthWrite:!1,side:ae,forceSinglePass:!0,vertexShader:`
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
    }`}),c=new ue(z,v);return c.layers.set(oe),c.frustumCulled=!1,c.renderOrder=5-s,n.scene.add(c),c});return d?s=>{m.value=s,w.value=1.22;for(const v of k)v.visible=s>=6.8&&s<9.67}:(s,v)=>{const c=e.t.value;m.value=v>0?3.78:f?c-1.95:c,w.value=v>0?v*v:s,e.flare.value=.89*v+s*(.82+.13*Math.sin(c*19));for(const a of k)a.visible=w.value>.01&&m.value<6.53}}const e0=n=>ge(n,!1),t0=n=>ge(n,!0),h=(...n)=>new B(...n),p=(n,e,f)=>H.smooth(j(n,e,f));function ge(n,e){const{scene:f,U:l,att:d,king:z,cine:m,camera:w,lite:k}=n;m.renderer.shadowMap.enabled=!1,m.bloom.threshold=1.68,m.bloom.strength=.22,l.uVig.value=.53,l.uFadeNear.value=12,l.uFadeFar.value=32;const{u:s,sea:v}=ye(n,!0,je(e));s.sun.value.set(e?.276:.038,e?.236:.237,-1).normalize(),s.bolt={value:0},s.crown={value:new Ce(n.P.distanceTo(n.K)*.5,0)};const c=Ve(n,s),{half:a}=c,x=be(f,!0),u=fe(n,s,e,a),g=e?null:fe(n,s,!1,a,!0),b=e?null:Pe(n,c),C=e?Ne(z,c):null,G=e?Ie(f,s,k,a-1.5):null,F=e?Te(f,s,k):null,T=e?We(f,s):null,R=e?11.26:12.48,I=C?h(-C.dir.z,0,C.dir.x):null;I&&I.z+I.x*2.4<0&&I.negate();const r=I?Math.atan2(I.x,I.z):0,M=e?8.68:8.33,y=M+.45,A=e?13:14.5,K=e?11.06:12.27,_=e?5.75:7.06,L=Be(n,e),E=h(-a,.74,0);function V(o,{still:Y}){const ie=o-M,Z=o-y,U=L.pose(Z,Y),ne=U?.[0]??Z,S=Math.max(ne,0),se=w.aspect,q=Math.max(1,.97/se),ce=Math.max(1,(a+.56)/2.04)*Math.max(1,1.4/se),O=Z<0?0:Math.exp(-S*3.6),te=Math.min(o,_)+S,le=e?p(te,2.38,_):0,re=(e?p(o,4.43,5.63):p(o,2.96,3.35))*(1-p(o,e?y:6.68,e?y+.21:7.07));s.t.value=te,s.seaLight.value=.25+.53*p(o,1.72,2.85)*(1-p(o,K-.24,K+.28)),s.surge.value=e?O+.074*re:0,s.front.value=e&&Z>=0?S*7.32:-10,s.gap.value=e?0:p(o,5.14,6.95)*(1-p(o,10.63,he+.14)),s.backlight.value=(e?.43:.06)*(1-p(S,.11,1.48)),s.bolt.value=e?0:p(o,7.63,8.33)*(1-p(o,9.12,10.87)),v.position.y=-.43,x(te,v.position.y,s.front.value),G?.(le,S),F?.(le,S),T?.(S),u(re,e?O:0),g?.(o),b?.(ne,!!U),C?.apply(S);const xe=(e?p(o,7.83,8.52):p(o,6.17,7.07))*(1-p(S,.08,.75));d.rotation.z=-.089*xe+.12*O,d.position.y=Math.abs(Math.sin(d.rotation.z))*.28,l.uTime.value=o,l.uImpact.value=0,l.uSpeed.value=Y?0:.78*O,l.uCA.value=Y?0:.008*O;function P(t,i,N,W=0,D=1){const we=t.y,X=t.sub(i).multiplyScalar(D).add(i);D>1&&(X.y=Math.max(we,.52+.24*Math.min(D-1,2.2))),!Y&&!U&&(X.add(J(o,y,.084,6.9)),e?X.add(J(o,y+.905,.07,10)):X.add(J(o,4.2,.04,5.5)).add(J(o,he,.097,8.8))),n.aim(X,i,N),w.rotateZ(W),w.updateMatrixWorld()}if(o<(e?2.23:3.07)){const t=p(o,e?1.13:1.55,e?2.62:3.58),i=c.overview(.41-.07*o-.14*t,.54-.12*t),N=h(.65,.97,Math.max(6.6,4.85*ce)),W=h(0,.87,0);P(i.pos.lerp(N,t),i.look.lerp(W,t),i.fov+4*t)}else if(ie<0&&e)if(o<_){const t=j(o,2.23,_),i=p(o,2.71,5.98);P(h(a-.58-.99*t,.53+.26*t,3.4+3.46*i),h(a-.55*t,.96+1.23*i,-.38),46+6*i,.048-.116*t,q)}else if(o<7.75){const t=p(j(o,_,7.75),-.23,1.24),i=a*(1-2*t);P(h(i+.93,2.34-1.51*t,3.67-1.84*t),h(i,1.14-.35*t,0),52,-.08+.18*t,q)}else{const t=j(o,7.75,M);P(h(-a+.68-.28*t,.45,2.29-.22*t),E,44,-.08+.045*t,q)}else if(ie<0)if(o<4.2){const t=j(o,3.07,4.2);P(h(-a+.82-t*.49,.44+.38*t,2.84-.38*t),E,42,-.084+.068*t,q)}else if(o<6.88){const t=p(o,4.26,5.08),i=p(o,4.87,6.51),N=h(-.02-.89*i,.45+.37*t+2.81*i,-.17-.7*i),W=h(.65-.77*t,1.75-1.27*t,3.41+.84*t),D=Fe.lerp(ce,1,i);P(W,N,43+12*i,-.069+.11*t-.11*i,D)}else{const t=p(o,6.88,8.3),i=h(-.91,3.63,-.87).lerp(h(a,1.08,0),t),N=h(-.12,.48,4.25).lerp(h(a+.38,.87,2.71),t);P(N,i,55-14*t,-.069+.094*t,1+(q-1)*t)}else if(U?.length>3){const[,,,t,i,N,W,D]=U;P(h(a+i*Math.sin(W),D,i*Math.cos(W)),h(a,t,0),43,N,q)}else if(o<K)if(e){const t=H.out2(j(S,0,1.86)),i=r*(.32+.68*p(S,-.13,1.08)),N=h(a,.84-.52*p(S,.42,.89),0).addScaledVector(C.dir,.92*p(S,.32,.82)),W=h(Math.sin(i),0,Math.cos(i)).multiplyScalar(3.43-.75*t);P(W.add(h(a,.62+1.88*t,0)),N,44,-.055+.065*t,q)}else{const t=p(o,y-.35,K+.32),i=p(o,10.86,12.05);P(h(a-1.03+2.08*t,1.71+.78*t,2.71+.68*t+1.38*i),h(a,.88-.56*i,0),43+.86*t,.065-.1*t,q)}else{const t=j(o,K,A),i=c.overview(-.48+.165*t,.47+.09*t,!0);P(i.pos,i.look,i.fov)}c.focus(S)}return{duration:A,titleAt:R,still:A-.57,apply:V,dispose:L.dispose,cues:_e(e,M,y),live:e?"Schachmatt! Die Welle wirft den König auf dem Brett um.":"Schachmatt! Ein roter Blitz aus dem gespaltenen Himmel lässt den König zerbröseln."}}export{e0 as riftDark,t0 as sunsetDark};
