import{L as f}from"./cine-WKQ2xH9b.js";import{s as k,M as d,j as z,X as h,d as C,P as M,i as y,B as S,V as b,C as q,S as L,n as P,k as _}from"./three.module-D-pc-FX9.js";const x=`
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
`,R=`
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
  }`,B=`
  varying float crest; varying vec2 slope;
  uniform float seaLight;
  uniform vec3 deckRect;
  uniform float deckCut;
  void main(){
    vec2 p=wp.xz;
    // unter dem ganzen Brett kein Wasser, sonst stechen Wellenkämme durch die Felder
    if(deckCut>.5&&abs(p.x)<deckRect.x-.03&&abs(p.y-deckRect.z)<deckRect.y-.03)discard;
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
    float shore=abs(max(abs(p.x)-deckRect.x,abs(p.y-deckRect.z)-deckRect.y));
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
    gl_FragColor=vec4(c*seaLight,1.);
  }`;function G(v,t,a=null){const{scene:e,lite:r}=v,s={t:{value:0},night:{value:+t},surge:{value:0},storm:{value:a?1:0},backlight:{value:0},flare:{value:0},fracture:{value:0},front:{value:-10},seaLight:{value:1},deckRect:{value:new k(3.65,1.48,0)},deckCut:{value:0},...a?.uniforms,sun:{value:new k(t?.19:-.2,t?.265:.158,-1).normalize()}};e.fog=null;const n=new d(new z(47,32,20),new h({uniforms:s,side:C,depthWrite:!1,vertexShader:`varying vec3 wp; void main(){
      wp=position+cameraPosition;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,fragmentShader:x+(a?.sky??R)}));n.layers.set(f),n.renderOrder=-5,n.frustumCulled=!1,e.add(n);const l=r?100:200,o=new d(new M(2,2,l,l),new h({uniforms:s,side:y,vertexShader:`uniform float t,surge,front; varying vec3 wp; varying float crest; varying vec2 slope;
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
      }`,fragmentShader:x+B}));return o.layers.set(f),o.frustumCulled=!1,e.add(o),{u:s,sea:o}}function Q(v,t,a=!1){return new h({uniforms:{...v,dark:{value:+t},metal:{value:+a}},vertexShader:`
      varying vec3 wp, norm;
      void main(){
        norm=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
        wp=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,fragmentShader:x+`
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
      }`})}function Z(v,t,a,e){const r=Q(a,t.userData.code[0]==="b");v.scene.attach(t),t.traverse(n=>{n.isMesh&&(n.material=r)}),t.position.set(e,0,0);const s=t.scale.clone();return(n,l,o,c=1)=>{t.visible=c>.002,t.position.set(e+n,l,0),t.quaternion.identity(),t.rotation.z=o,t.scale.copy(s).multiplyScalar(Math.max(c,.001))}}const p={half:4.55,z:-.5};function D(v,t){t.deckRect.value.set(p.half,p.half,p.z),t.deckCut.value=1;const a=new S(p.half*2,.42,p.half*2),e=new h({uniforms:{...t,foot:{value:new b(-1.5,1.5)},elevation:{value:new b}},vertexShader:"varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:x+`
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
        vec2 border=vec2(4.55)-abs(p-vec2(0.,-.5));
        float e=min(border.x,border.y);
        if(e<.55)c=vec3(.032,.014,.025)+lightColor()*(.24*step(.024,e)*step(e,.043)+.14*step(.49,e));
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
      }`}),r=new d(a,e);return r.layers.set(f),r.position.set(0,-.21,p.z),v.add(r),e.uniforms}function H(v,t){const a=document.createElement("canvas");a.width=1024,a.height=768;const e=a.getContext("2d"),r=t?"#091b38":"#311931";function s(o,c=r,m=0){const i=new Path2D(o);m?(e.strokeStyle=c,e.lineWidth=m,e.stroke(i)):(e.fillStyle=c,e.fill(i))}s("M46 531 L205 598 L249 621 L655 621 L721 560 L912 552 L890 690 L768 742 L300 742Z"),s("M18 484L430 675M144 566L421 162L845 599M260 598L584 61L909 581M555 615L760 230L965 608M255 248Q425 337 590 156M590 176Q674 295 795 238",r,5);for(const[o,c,m]of[[288,178,.76],[555,57,1],[780,229,.62]]){e.save(),e.translate(o,c),e.scale(m,m),s("M-6 8H5L13 606H-12Z M0 12Q-44 0 -80 18T-202 22Q-136 63 -79 46T0 55Z");for(let i=0;i<3;i++)e.save(),e.translate(0,84+i*158),e.scale(.6+i*.21,1),s("M-144 0H142V8H-144Z M-135 8Q-189 84 -130 154Q-4 106 133 151Q103 85 134 8Z"),s("M-130 154L-141 194M133 151L140 195",r,3),s("M-129 13Q-171 94 -127 143Q-147 69 -109 13Z",t?"#16537b":"#dc6538"),e.restore();e.restore()}s("M228 628Q525 699 903 590",t?"#126185":"#dd6942",8);for(let o=0;o<21;o++)e.fillStyle="#ffcb6b",e.fillRect(300+27*o,672-(o-7)**2*.24,10,9);const n=new q(a);n.colorSpace=L;const l=[[-11.8,-12,5.9],[7,-10,4.7],[13,-16,3.8],[-17,-9,2.8]].map(([o,c,m])=>{const i=new d(new M(m,.75*m),new P({map:n,transparent:!0,side:y,depthWrite:!1}));return i.position.set(o,0,c),i.layers.set(f),v.add(i),i});return(o,c,m=-10)=>l.forEach((i,g)=>{const u=m-Math.hypot(i.position.x-1.5,i.position.z),w=Math.exp(-.2*u*u);i.position.y=c+w*1.15+.32*i.geometry.parameters.width+.14*Math.sin(o*2+g),i.rotation.z=w*u*.26+.043*Math.sin(o*1.95+g)+(t?.16*g:0)})}function A(v,t,a,e){const r=new _(1,1,1,e?48:96,e?22:56,!0);r.translate(0,.5,0);const s={value:0},n=new h({uniforms:{...t,phase:s},side:y,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`,fragmentShader:x+`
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
      }`}),l=new d(r,n);return l.layers.set(f),l.frustumCulled=!1,v.add(l),a||(l.rotation.z=-Math.PI*.5),(o,c,m)=>{l.visible=c>.01&&m>.01,l.scale.set(c,m,c),l.position.set(a?1.5:-.68,a?-.12:.59,0),s.value=o}}function N(v){return new h({uniforms:v,vertexShader:`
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
      }`})}export{Z as a,N as b,D as d,H as f,G as h,Q as l,A as p};
