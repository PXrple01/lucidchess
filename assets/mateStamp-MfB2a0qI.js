import{S as v,b as d}from"./cine-Qwp2UoOv.js";import{ab as u,J as h,_ as m,C as b,t as g}from"./three.module-B8YuKwmy.js";const x=""+new URL("krone-CpjV7PAh.png",import.meta.url).href,k=` uniform sampler2D label;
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
`,c={samurai:{ink:"#ff4934"},will:{ink:"#ff8425",sub:"Niemand bleibt stehen"},shadow:{ink:"#c4afff",sub:"Er hat es nicht kommen sehen"},seal:{ink:"#ff4737",sub:"Versiegelt"},broadside:{ink:"#ffb53b"},ebb:{ink:"#74caff"},riftDark:{ink:"#ff3947"},sunsetDark:{ink:"#61edff"}},q=`
 varying vec2 p;
 void main(){p=position.xy;gl_Position=vec4(p,0.,1.);}`,y=`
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
   #elif defined(SAMURAI)
     pattern=step(abs(r-.61),.086+.06*sin(a)+.082*grit);
     shape=step(abs(q.y-.49*q.x),.014);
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
`;function w(r){const a=document.createElement("canvas");a.width=2048,a.height=192;const e=a.getContext("2d");e.font='900 110px "DejaVu Sans", sans-serif',e.textAlign="center";const n=r.toLocaleUpperCase("de"),t=Math.min(2020,e.measureText(n).width+100);return e.fillStyle="#08060d",e.fillRect(1024-t/2,12,t,168),e.fillStyle="#fff5de",e.fillText(n,1024,135,t-85),new b(a)}async function A(r,a,e=c[a].sub){const n=await new u().loadAsync(x);n.flipY=!1;const t={tDiffuse:{value:null},map:{value:n},label:{value:e?w(e):null},accent:{value:new h(c[a].ink).convertLinearToSRGB()},anchor:{value:0},aspect:{value:1},force:{value:0},second:{value:0},caption:{value:0},time:{value:0}},i=new v(new m({uniforms:t,defines:{[a.toUpperCase()]:1},depthTest:!1,depthWrite:!1,vertexShader:q,fragmentShader:y+k}));r.addPass(i),i.enabled=!1;const o=(f,s,l,p=!0)=>{i.enabled=s>=0,i.enabled&&(l&&(s=1),t.anchor.value=a==="samurai"?p?.45:e?-.36:-.45:.512,t.force.value=1-g.smootherstep(s,.48,.74),t.second.value=+(s>=.166),t.caption.value=e?d(s,.72,.83):0,t.aspect.value=f,t.time.value=Math.min(1,s))};return o.dispose=()=>{n.dispose(),t.label.value?.dispose(),i.dispose()},o}export{A as m};
