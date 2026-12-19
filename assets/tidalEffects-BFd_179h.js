import{L as w,b as _,r as G,e as Z}from"./cine-B6KNwZvz.js";import{s as B,M as C,j as H,_ as M,d as D,P as F,i as A,B as V,V as T,C as Q,S as W,n as N,k as I,a3 as O,aa as R,o as j,p as E}from"./three.module-DAfjJb5G.js";const q=`
  uniform float t, night, surge, storm, backlight, flare, fracture, front;
  uniform vec3 sun;
  varying vec3 wp;
  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    q += dot(q, q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float noise2(vec2 p) {
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
               mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float brush(vec2 p) {
    mat2 m=mat2(1.63,1.21,-1.21,1.63);
    float v=.56*noise2(p); p=m*p;
    v+=.26*noise2(p); p=m*p;
    v+=.125*noise2(p);
    return v+.055*noise2(m*p);
  }
  vec3 lightColor(){
    vec3 base=mix(vec3(1.97,.50,.083),vec3(.08,.81,1.55),night);
    return mix(base,mix(vec3(2.,.65,.115),vec3(1.4,.069,.112),night),storm);
  }
`,U=`
  void main(){
    vec3 v=normalize(wp-cameraPosition);
    float h=max(v.y,0.);
    float d=distance(v,sun);
    vec3 horizon=mix(vec3(1.26,.237,.06),vec3(.021,.147,.31),night);
    vec3 high=mix(vec3(.045,.018,.118),vec3(.004,.008,.047),night);
    vec3 c=mix(horizon,high,1.-exp(-5.*h));
    c+=lightColor()*(.40*exp(-4.*d)+.1*exp(-24.*h));
    // Streifen am Horizont und hohe, von unten beleuchtete Wolkentürme.
    vec2 p=v.xz/(h+.13)*1.8;
    p.x+=t*.08;
    float n=brush(p+brush(p*1.6)*.52);
    float w=n+.10*noise2(p*9.)-.055*noise2(p*16.);
    float edge=.51+.08*exp(-h*12.)+.12*exp(-d*7.);
    vec3 shade=mix(vec3(.137,.038,.102),vec3(.015,.042,.118),night);
    vec3 cloud=mix(shade,high,smoothstep(.55,.78,w));
    cloud+=lightColor()*(.06+.36*exp(-d*4.))*(1.-smoothstep(edge+.014,edge+.035,w));
    cloud+=lightColor()*.13*(1.-smoothstep(.55,.59,w));
    c=mix(c,cloud,smoothstep(edge-.006,edge+.003,w)*smoothstep(.0,.08,h));
    c+=lightColor()*exp(-d*9.)*.65;
    float rad=mix(.098,.075,night);
    float disc=1.-smoothstep(rad-.002,rad,d);
    c=mix(c,mix(vec3(5.,3.55,1.35),vec3(1.1,2.4,3.8),night),disc);
    c+=lightColor()*.55*exp(-90.*abs(d-rad));
    // Lichtschächte und feine Sterne zwischen Wolken.
    float ray=noise2(vec2(atan(v.y-sun.y,v.x-sun.x)*12.,t*.11));
    c+=lightColor()*.091*smoothstep(.6,.9,ray)*exp(-d*2.);
    vec2 st=v.xz/(h+.68)*142.;
    c+=night*step(.986,hash(floor(st)))*(1.-smoothstep(0.,.17,length(fract(st)-.5)))*smoothstep(.04,.36,h);
    gl_FragColor=vec4(c,1.);
  }`,K=`
  varying float crest; varying vec2 slope;
  void main(){
    vec2 p=wp.xz;
    float dist=length(wp-cameraPosition);
    vec3 eye=normalize(cameraPosition-wp);
    vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
    vec2 flow=p*vec2(1.6,3.)+vec2(.4,-.54)*t;
    float a=brush(flow+vec2(crest*2.7,.3*t));
    float b=noise2(flow*vec2(1.6,4.)+a*3.);
    vec3 normal=normalize(n+vec3(a-.5,0.,b-.5)*.24);
    float tilt=dot(normal,normalize(vec3(-.25,.25,-1.)))+.17*a;
    vec3 deep=mix(vec3(.012,.019,.058),vec3(.003,.017,.065),night);
    vec3 teal=mix(vec3(.048,.167,.224),vec3(.006,.22,.33),night);
    vec3 c=mix(deep,teal,.2+.65*smoothstep(.19,.42,tilt));
    c+=teal*(.45*smoothstep(.48,.51,tilt)+.34*smoothstep(.54,.56,a));
    float fres=pow(1.-clamp(dot(eye,normal),0.,1.),3.);
    float aligned=dot(normalize(-eye.xz),normalize(sun.xz));
    float path=pow(max(0.,aligned),20.);
    float shine=dot(reflect(-eye,normal),sun);
    c+=lightColor()*path*fres*.38;
    c+=lightColor()*(.15*smoothstep(.88,.9,shine)+1.4*smoothstep(.976,.986,shine));
    // Zerrissene Gischt auf Kämmen und an der Kante des Decks.
    float shore=abs(max(abs(p.x)-3.65,abs(p.y)-1.48));
    float wake=(1.-smoothstep(.0,.48,shore))*smoothstep(-.55,-.02,wp.y);
    float thread=noise2(flow*vec2(1.,3.7)+vec2(3.*a,b)+t*.34);
    float foam=crest*1.5+.61*a+.23*b+.45*wake+.17*thread-.12;
    float ribbon=abs(.52-thread+.4*(a-.5));
    float filigree=(1.-smoothstep(.0,.034+fwidth(thread)*.3,ribbon))*smoothstep(.52,.73,foam);
    c+=teal*(.45*step(.6,thread)+.85*filigree);
    float aa=clamp(fwidth(foam)*.42,.006,.08);
    vec3 white=mix(vec3(1.25,.83,.5),vec3(.45,1.38,1.7),night);
    c=mix(c,white*.52,smoothstep(.69-aa,.69+aa,foam));
    c=mix(c,white,smoothstep(.78-aa,.78+aa,foam));
    c+=white*(.74*step(.87,b)*smoothstep(.39,.66,tilt)+.36*filigree);
    c=mix(c,mix(vec3(1.1,.23,.09),vec3(.02,.23,.4),night),smoothstep(12.,37.,dist)*.76);
    if(storm>.5){
      c*=mix(vec3(.86,1.32,1.44),vec3(.66,.30,.68),night);
      float rim=length(p-vec2(1.5,0.))-front;
      float ring=1.-smoothstep(.15,.64,abs(rim+.23*a));
      c+=mix(vec3(1.,2.,2.8),vec3(.29,.97,2.4),night)*ring*(.28+step(.42,b));
      c+=lightColor()*(path*.31*fres+flare*.12);
    }
    gl_FragColor=vec4(c,1.);
  }`;function te(h,i,r=null){const{scene:e,lite:s}=h,c={t:{value:0},night:{value:+i},surge:{value:0},storm:{value:r?1:0},backlight:{value:0},flare:{value:0},fracture:{value:0},front:{value:-10},...r?.uniforms,sun:{value:new B(i?.19:-.2,i?.265:.158,-1).normalize()}};e.fog=null;const l=new C(new H(47,32,20),new M({uniforms:c,side:D,depthWrite:!1,vertexShader:`varying vec3 wp; void main(){
      wp=position+cameraPosition;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,fragmentShader:q+(r?.sky??U)}));l.layers.set(w),l.renderOrder=-5,l.frustumCulled=!1,e.add(l);const v=s?100:200,a=new C(new F(2,2,v,v),new M({uniforms:c,side:A,vertexShader:`uniform float t,surge,front; varying vec3 wp; varying float crest; varying vec2 slope;
      void main(){
        vec2 p=position.xy*(9.+32.*position.xy*position.xy);
        float r=length(p-vec2(1.55,0.));
        vec2 dirA=vec2(1.6,2.85),dirB=vec2(-2.2,1.36),dirC=vec2(2.8,6.2);
        float ax=dot(p,dirA)-t*1.96,bx=dot(p,dirB)+t*1.56;
        float a=sin(ax),b=sin(bx);
        float cx=dot(p,dirC)+t*3.1+a;
        float c=sin(cx);
        // Analytische Steigung der Wellen. Kein sichtbares Dreiecksnetz
        // in der Spiegelung, auch bei gröberer Geometrie im Handymodus.
        vec2 da=cos(ax)*dirA;
        slope=(.13+.092*a)*da+.074*cos(bx)*dirB+.04*cos(cx)*(dirC+da);
        slope+=surge*1.22*cos(r*3.6-t*9.)*exp(-.15*r)*(p-vec2(1.55,0.))/max(r,.01);
        crest=.13*a+.074*b+.04*c+.046*a*a;
        crest+=surge*.34*sin(r*3.6-t*9.)*exp(-.15*r);
        float dr=r-front;
        float shock=exp(-2.2*dr*dr);
        crest+=.66*shock;
        slope-=2.90*shock*dr*(p-vec2(1.55,0.))/max(r,.01);
        wp=vec3(p.x,modelMatrix[3].y+crest*smoothstep(1.18,1.9,abs(p.y)),p.y);
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,fragmentShader:q+K}));return a.layers.set(w),a.frustumCulled=!1,e.add(a),{u:c,sea:a}}function X(h,i,r=!1){return new M({uniforms:{...h,dark:{value:+i},metal:{value:+r}},vertexShader:`
      varying vec3 wp, norm;
      void main(){
        norm=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
        wp=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,fragmentShader:q+`
      varying vec3 norm;
      uniform float dark, metal;
      void main(){
        vec3 n=normalize(norm), v=normalize(cameraPosition-wp);
        vec3 l=normalize(vec3(-.72,.8,.29));
        float a=dot(n,l);
        vec3 shadow=mix(vec3(.18,.067,.089),vec3(.033,.107,.177),night);
        vec3 mid=mix(vec3(.72,.305,.133),vec3(.145,.435,.566),night);
        vec3 top=mix(vec3(1.48,.97,.53),vec3(.59,1.14,1.27),night);
        shadow=mix(shadow,vec3(.009,.005,.021),dark);
        mid=mix(mid,vec3(.037,.029,.081),dark);
        top=mix(top,vec3(.126,.117,.20),dark);
        vec3 color=mix(shadow,mid,smoothstep(-.19,-.16,a));
        color=mix(color,top,smoothstep(.57,.60,a));
        float edge=1.-max(0.,dot(v,n));
        float back=dot(n,sun);
        float glint=dot(reflect(-l,n),v);
        color+=lightColor()*(.48*step(.78,edge)+.13*step(.6,edge)) * smoothstep(-.56,.36,back+.4*n.y);
        color+=lightColor()*(.08*step(.24,back)+.65*step(.55,back));
        color+=vec3(.55,.79,1.)*(step(.956,glint)*.45+step(.99,glint));
        color+=lightColor()*surge*(.035+.47*max(0.,n.y)+edge*.45);
        color+=vec3(.065,.108,.13)*smoothstep(.65,.81,-n.y);
        color=mix(color,vec3(.048,.019,.004)+lightColor()*(.13+.14*a+.38*step(.73,edge)+.57*step(.88,glint)),metal);
        if(storm>.5){
          vec3 rim=lightColor()*smoothstep(.53,.85,edge);
          color=mix(color,vec3(.006,.002,.013)+rim*.57+.018*color,backlight);
          color+=flare*vec3(2.4,.04,.019)*(.39*edge+.09)*max(0.,-sign(wp.x)*n.x);
        }
        gl_FragColor=vec4(color,1.);
      }`})}function oe(h,i,r,e){const s=X(r,i.userData.code[0]==="b");h.scene.attach(i),i.traverse(l=>{l.isMesh&&(l.material=s)}),i.position.set(e,0,0);const c=i.scale.clone();return(l,v,a,o=1)=>{i.visible=o>.002,i.position.set(e+l,v,0),i.quaternion.identity(),i.rotation.z=a,i.scale.copy(c).multiplyScalar(Math.max(o,.001))}}function ae(h,i){const r=new V(7.3,.42,2.96),e=new M({uniforms:{...i,foot:{value:new T(-1.5,1.5)},elevation:{value:new T}},vertexShader:"varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:q+`
      uniform vec2 foot,elevation;
      float shadow(vec2 p,float h){
        vec2 s=p-vec2(.09,.33);
        return (1.-smoothstep(.0,.45,length(p))*.65-.35*smoothstep(.0,.46,length(s*vec2(1.,.51))))*exp(-h*2.);
      }
      void main(){
        vec2 p=wp.xz;
        vec2 sq=floor(p+vec2(0.,.5));
        float black=mod(sq.x+sq.y,2.);
        vec2 g=p*vec2(1.45,30.);
        float grain=noise2(g+noise2(g*.26)*2.);
        vec2 uv=abs(fract(p+vec2(0.,.5))-.5);
        float seam=smoothstep(.485,.5,max(uv.x,uv.y));
        vec3 c=mix(vec3(.40,.135,.064),vec3(.07,.025,.038),black);
        c=mix(c,mix(vec3(.061,.18,.23),vec3(.024,.047,.09),black),night);
        c*=.68+.46*grain+.2*step(.75,grain);
        c+=lightColor()*.09*step(.90,grain);
        c*=1.-seam*.85;
        vec2 border=vec2(3.65,1.48)-abs(p);
        float e=min(border.x,border.y);
        if(e<.07||border.x<.61)c=vec3(.032,.014,.025)+lightColor()*(.24*step(.024,e)*step(e,.043)+.14*step(.55,border.x));
        if(wp.y<-.01)c=vec3(.018,.012,.02)+lightColor()*.29*step(abs(wp.y+.11),.014);
        c+=lightColor()*(.12+surge*.58)*exp(-abs(p.x)*1.25);
        c*=1.-.86*max(shadow(p-vec2(foot.x,0.),elevation.x),shadow(p-vec2(foot.y,0.),elevation.y));
        if(storm>.5){
          c*=1.-.78*backlight;
          float d=abs(p.x+.5*noise2(vec2(p.y*4.,1.))+.16*noise2(vec2(p.y*21.,3.))-.33);
          float cleft=fracture*smoothstep(0.,.26,fracture*1.86-abs(p.y));
          c+=vec3(1.6,.01,.015)*(.3*exp(-abs(p.x+1.5)*2.)*flare+cleft*exp(-d*11.));
          if(d<cleft*.049)c=vec3(.004,.001,.012);
        }
        gl_FragColor=vec4(c,1.);
      }`}),s=new C(r,e);return s.layers.set(w),s.position.y=-.21,h.add(s),e.uniforms}function ie(h,i){const r=document.createElement("canvas");r.width=1024,r.height=768;const e=r.getContext("2d"),s=i?"#091b38":"#311931";function c(a,o=s,n=0){const t=new Path2D(a);n?(e.strokeStyle=o,e.lineWidth=n,e.stroke(t)):(e.fillStyle=o,e.fill(t))}c("M46 531 L205 598 L249 621 L655 621 L721 560 L912 552 L890 690 L768 742 L300 742Z"),c("M18 484L430 675M144 566L421 162L845 599M260 598L584 61L909 581M555 615L760 230L965 608M255 248Q425 337 590 156M590 176Q674 295 795 238",s,5);for(const[a,o,n]of[[288,178,.76],[555,57,1],[780,229,.62]]){e.save(),e.translate(a,o),e.scale(n,n),c("M-6 8H5L13 606H-12Z M0 12Q-44 0 -80 18T-202 22Q-136 63 -79 46T0 55Z");for(let t=0;t<3;t++)e.save(),e.translate(0,84+t*158),e.scale(.6+t*.21,1),c("M-144 0H142V8H-144Z M-135 8Q-189 84 -130 154Q-4 106 133 151Q103 85 134 8Z"),c("M-130 154L-141 194M133 151L140 195",s,3),c("M-129 13Q-171 94 -127 143Q-147 69 -109 13Z",i?"#16537b":"#dc6538"),e.restore();e.restore()}c("M228 628Q525 699 903 590",i?"#126185":"#dd6942",8);for(let a=0;a<21;a++)e.fillStyle="#ffcb6b",e.fillRect(300+27*a,672-(a-7)**2*.24,10,9);const l=new Q(r);l.colorSpace=W;const v=[[-11.8,-12,5.9],[7,-10,4.7],[13,-16,3.8],[-17,-9,2.8]].map(([a,o,n])=>{const t=new C(new F(n,.75*n),new N({map:l,transparent:!0,side:A,depthWrite:!1}));return t.position.set(a,0,o),t.layers.set(w),h.add(t),t});return(a,o,n=-10)=>v.forEach((t,d)=>{const u=n-Math.hypot(t.position.x-1.5,t.position.z),g=Math.exp(-.2*u*u);t.position.y=o+g*1.15+.32*t.geometry.parameters.width+.14*Math.sin(a*2+d),t.rotation.z=g*u*.26+.043*Math.sin(a*1.95+d)+(i?.16*d:0)})}function se(h,i,r,e){const s=new I(1,1,1,e?48:96,e?22:56,!0);s.translate(0,.5,0);const c={value:0},l=new M({uniforms:{...i,phase:c},side:A,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float phase,night;
      varying vec3 wp,unit;
      void main(){
        unit=position;
        float h=position.y;
        float a=atan(position.z,position.x);
        float twist=a*5.-h*12.+phase*9.;
        float flare=.13*sin(twist)+.07*sin(13.*a+8.*h-phase*13.);
        float r=mix(.36+.51*sqrt(h)+.28*sin(h*3.14),.41+1.3*exp(-h*12.)+.56*h,night);
        r*=1.+flare;
        vec3 p=vec3(position.x*r,h*(.92+.08*sin(9.*a+phase*6.)+.038*sin(17.*a)),position.z*r);
        wp=(modelMatrix*vec4(p,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,fragmentShader:q+`
      uniform float phase;
      varying vec3 unit;
      void main(){
        float h=unit.y;
        float a=atan(unit.z,unit.x);
        vec2 st=vec2(a*4.-h*9.,h*3.-phase*7.);
        float foam=brush(vec2(unit.x*3.3+sin(st.x),st.y+unit.z*3.1));
        float vein=sin(st.x*2.+foam*4.+phase*7.)*.24+foam;
        float mask=vein+.53-h*.85;
        if(mask<.18)discard;
        vec3 c=mix(vec3(.005,.047,.176),vec3(.005,.145,.49),smoothstep(.21,.25,vein));
        c=mix(c,vec3(.07,.62,1.17),smoothstep(.48,.515,vein));
        c=mix(c,vec3(.49,1.55,2.),step(.74,vein));
        if(night<.5)c=mix(vec3(2.4,.061,.009),vec3(1.58,.26,.008),step(.29,vein))+vec3(1.6,1.27,.53)*step(.52,vein);
        if(mask<.23)c=vec3(1.7,2.,2.);
        gl_FragColor=vec4(c,clamp(.17+mask*.93,.25,1.));
      }`}),v=new C(s,l);return v.layers.set(w),v.frustumCulled=!1,h.add(v),r||(v.rotation.z=-Math.PI*.5),(a,o,n)=>{v.visible=o>.01&&n>.01,v.scale.set(o,n,o),v.position.set(r?1.5:-.68,r?-.12:.59,0),c.value=a}}function ne(h){return new M({uniforms:h,vertexShader:`
      varying vec3 eyeNormal;
      void main(){
        eyeNormal=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 eyeNormal;
      uniform float t;
      void main(){
        vec3 n=normalize(eyeNormal);
        vec2 p=n.xy;
        float r=length(p);
        vec3 col=mix(vec3(.006,.021,.088),vec3(.008,.44,.74),1.-smoothstep(-.8,.46,p.y));
        col=mix(col,vec3(.26,1.3,1.8),smoothstep(.72,.76,r)*.6);
        vec2 q=p*(1.+r*r*.6);
        q.x+=sin(11.*q.y+t*6.)*.02;
        q.y+=.045*sin(t*4.);
        float crossBar=min(max(abs(q.x)-.24,abs(q.y+.21)-.069),
                           max(abs(q.x)-.069,abs(q.y+.165)-.29));
        float crown=max(abs(q.x)-.22-q.y*.12,abs(q.y-.29)-.18);
        if(min(crossBar,crown)<0.)col=vec3(.004,.033,.071);
        float glint=length((p-vec2(-.37,.48))*vec2(.73,1.13));
        if(glint<.17||length(p-vec2(-.065,.51))<.055)col=vec3(3.);
        if(abs(r-.85)<.05&&p.y<-.31)col=vec3(.93,2.,2.);
        col+=vec3(.06,.48,.73)*pow(r,6.);
        gl_FragColor=vec4(col,1.);
      }`})}const Y=Math.PI*2,J=new B(0,1,0);function re(h,i,r){const e=i?100:270,s=G(206),c=Array.from({length:e},()=>({theta:s()*Y,r:.52+s()*3.5,speed:1.55+s()*5,seed:s(),size:.009+s()**3*.038})),l=new H(1,8,6),v=new M({uniforms:{night:{value:+r}},vertexShader:`
      varying vec3 N;
      void main(){
        N=normalize(mat3(viewMatrix)*mat3(instanceMatrix)*normal);
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform float night;
      varying vec3 N;
      void main(){
        vec3 n=normalize(N);
        vec3 tint=mix(vec3(1.7,.28,.036),vec3(.09,.64,1.34),night);
        vec3 col=mix(vec3(.015,.068,.12),tint,step(-.4,n.y));
        col=mix(col,vec3(2.),step(.44,n.y));
        if(n.z<.29)col=tint*1.6;
        gl_FragColor=vec4(col,1.);
      }`}),a=new O(l,v,e);a.frustumCulled=!1,a.layers.set(w),h.add(a);const o=new R,n=new B;return(t,d,u)=>{let g=0;for(const{theta:p,r:y,speed:P,seed:z,size:S}of c){let x=S,b=1;if(d<0)if(r){const m=_(t,.26+z*.96,2.36+z*.75),f=Z.inOut2(m),k=y*(1-f)+.2,L=p+f*3.1;o.position.set(1.5+k*Math.cos(L),-.23+f*2.22+Math.sin(Math.PI*f)*.28*P,k*Math.sin(L)),n.set(-Math.cos(L)*f,1,-Math.sin(L)*f),x*=Math.sin(Math.PI*m),b=1+1.6*(1-u)}else{const m=(z+t*.6)%1;o.position.set(-4+8*m,2.1-.29*y+.5*Math.sin(p+t*3),y*Math.sin(p)),n.set(1,.17*Math.cos(p+t*3),0),x*=.21,b=3}else{const m=d-z*.18;if(m<0)continue;const f=.15+P*(1-Math.exp(-m*1.79))*.88,k=(y+1)*1.78*m-4.8*m*m;r?(o.position.set(1.5+f*Math.cos(p),k,f*Math.sin(p)),n.set(Math.cos(p),y+1-5.3*m,Math.sin(p))):(o.position.set(-.22+f*1.72,.59+Math.cos(p)*f*.52+k*.37,Math.sin(p)*f*.72),n.set(1,Math.cos(p)*.31-.33*m,Math.sin(p)*.45)),x*=1-_(m,.3,1.63),b=1+7*Math.exp(-m*5)}x<.001||o.position.y<-.5||(o.quaternion.setFromUnitVectors(J,n.normalize()),o.scale.set(x,x*b,x),o.updateMatrix(),a.setMatrixAt(g++,o.matrix))}a.count=g,a.instanceMatrix.needsUpdate=!0}}function ce(h,i,r){const e=r?7:13,s=52,c=new j,l=new E(new Float32Array(e*(s+1)*6),3),v=[];for(let o=0;o<e;o++)for(let n=0;n<s;n++){const t=2*(o*(s+1)+n);v.push(t,t+1,t+2,t+1,t+2,t+3)}c.setIndex(v),c.setAttribute("position",l);const a=new C(c,new N({color:i?11729663:16770723,side:A,transparent:!0,depthWrite:!1}));return a.layers.set(w),a.frustumCulled=!1,a.renderOrder=3,h.add(a),o=>{if(a.visible=o>0&&o<1.46,!a.visible)return;const n=1-_(o,.44,1.46);a.material.opacity=.88*n;for(let t=0;t<e;t++)for(let d=0;d<=s;d++){const u=d/s,g=t*2.4+o*5+u*(2.2+t%4*.54),p=t*.47+u*2.34+o*1.7,y=i?.71+.065*p+.41*(t%3)+o*.48:.08+t%3*.035+o*3,P=i?p*Math.min(1,o*2.9):t*.16-.1+o*4,z=Math.pow(Math.sin(Math.PI*u),1.6)*(.05+.055*(t%3))*n;for(let S=0;S<2;S++){const x=P+S*z,b=Math.cos(g)*y,m=Math.sin(g)*y,f=2*(t*(s+1)+d)+S;i?l.setXYZ(f,1.5+b,x,m):l.setXYZ(f,x,.6+b,m)}}l.needsUpdate=!0}}function le(h,i){const r=document.createElement("canvas");r.width=1536,r.height=460;const e=r.getContext("2d"),s=G(56);e.translate(768,220),e.rotate(-.05);for(let o=0;o<80;o++){const n=-720+s()*134,t=s()*244-115;e.fillStyle="rgba(6,9,24,.82)",e.beginPath(),e.moveTo(n,t),e.lineTo(620+s()*120,t-6+s()*15),e.lineTo(n+170,t+8+s()*34),e.fill()}e.textAlign="center",e.font='italic 900 166px "Source Serif 4 Variable", Georgia, serif',e.lineWidth=18,e.strokeStyle="#060c1f",e.strokeText("SCHACHMATT",0,54,1250);const c=e.createLinearGradient(0,-62,0,66);c.addColorStop(0,"#ffffff"),c.addColorStop(.64,"#fffada"),c.addColorStop(1,i?"#62ceff":"#ffb252"),e.fillStyle=c,e.fillText("SCHACHMATT",0,54,1250),e.fillStyle=i?"#59e2ff":"#ffa927",e.beginPath(),e.moveTo(-697,97),e.lineTo(704,75),e.lineTo(-205,108),e.fill();const l=new Q(r);l.colorSpace=W;const v={map:{value:l},scale:{value:new T},anchor:{value:new T},alpha:{value:1}},a=new C(new F(2,2),new M({uniforms:v,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 v;uniform vec2 anchor,scale;
      void main(){v=uv;gl_Position=vec4(position.xy*scale+anchor,0.,1.);}`,fragmentShader:`varying vec2 v;uniform sampler2D map; uniform float alpha;
      void main(){vec4 c=texture2D(map,v); gl_FragColor=vec4(c.rgb*1.45,c.a*alpha);}`}));return a.layers.set(w),a.frustumCulled=!1,a.renderOrder=100,h.add(a),(o,n)=>{if(a.visible=n>=0,!a.visible)return;const t=o<1.16,d=(t?.84:Math.min(.5,.91/o))*(1+.33*Math.exp(-n*18));v.anchor.value.set(t?0:.39,t?.57:.13),v.scale.value.set(d,d*o*460/1536),v.alpha.value=_(n,0,.065)}}export{oe as a,se as b,q as c,ae as d,ce as e,ie as f,te as h,X as l,ne as p,re as s,le as v};
