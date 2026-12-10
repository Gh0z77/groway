// 3D greenhouse. Built from code (no model files) and tuned for budget phones:
// no realtime shadows, instancing, GPU-animated snow, adaptive resolution.
import * as THREE from 'three';
import { cl, ss, sg, lerp, RM, LOW } from './util.js';

export function createScene(cv, live) {
 let R;
 try{R=new THREE.WebGLRenderer({canvas:cv,antialias:!LOW&&devicePixelRatio<2,powerPreference:'high-performance'})}catch(e){return null}
 const coarse=matchMedia('(pointer:coarse)').matches;
 const cap=LOW?1:Math.min(devicePixelRatio,coarse?1.5:2);
 let dpr=cap,lastDown=0;R.setPixelRatio(dpr);
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(42,1,.1,900);
 const col=h=>new THREE.Color(h);
 const P={dTop:col(0x243a5c),dHor:col(0xd68159),nTop:col(0x03070f),nHor:col(0x0c1e24),dHemi:col(0xffe2c4),nHemi:col(0x7c95d8),gDay:col(0xf4efe8),gNight:col(0x9fb6c8),orange:col(0xff9a4a),off:col(0x262c29),hot:col(0xff8a3c)};
 sc.fog=new THREE.Fog(P.dHor.clone(),40,300);
 const CS='\n#include <colorspace_fragment>\n}';
 const INST='mat4 m=modelMatrix;\n#ifdef USE_INSTANCING\nm=m*instanceMatrix;\n#endif\n';

 // sky
 const skyU={uTop:{value:P.dTop.clone()},uHor:{value:P.dHor.clone()},uSun:{value:1}};
 const sky=new THREE.Mesh(new THREE.SphereGeometry(400,24,12),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:skyU,
  vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 uTop,uHor;uniform float uSun;varying vec3 v;void main(){float h=clamp(v.y,0.,1.);vec3 c=mix(uHor,uTop,pow(h,.45));float s=max(dot(v,normalize(vec3(-.55,.06,-1.))),0.);c+=vec3(1.,.55,.25)*(pow(s,60.)*1.6+pow(s,8.)*.25)*uSun;gl_FragColor=vec4(c,1.);'+CS}));
 sky.renderOrder=-2;sc.add(sky);
 const stars=(()=>{const n=LOW?250:500,a=new Float32Array(n*3);for(let i=0;i<n;i++){const t=Math.random()*6.283,y=.12+Math.random()*.88,r=Math.sqrt(1-y*y)*350;a[i*3]=Math.cos(t)*r;a[i*3+1]=y*350;a[i*3+2]=Math.sin(t)*r}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));
  const p=new THREE.Points(g,new THREE.PointsMaterial({size:1.6,sizeAttenuation:false,transparent:true,opacity:0,fog:false,depthWrite:false}));sc.add(p);return p})();
 {const n=72,pos=[],idx=[];for(let i=0;i<=n;i++){const a=i/n*6.283,r=230,h=12+Math.sin(a*3)*7+Math.sin(a*7+1)*5+Math.sin(a*13)*2.5;pos.push(Math.cos(a)*r,-2,Math.sin(a)*r,Math.cos(a)*r,h,Math.sin(a)*r)}
  for(let i=0;i<n;i++){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);
  sc.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0x1a2a2c,side:THREE.DoubleSide})))}

 // lights (no realtime shadows: too heavy for budget phones)
 const hemi=new THREE.HemisphereLight(P.dHemi,0x26301f,1.5);sc.add(hemi);
 const sun=new THREE.DirectionalLight(0xffa46b,2.4);sun.position.set(-40,14,-60);sc.add(sun);
 const fill=new THREE.DirectionalLight(0x8fb4ff,.35);fill.position.set(30,20,40);sc.add(fill);
 const warm=new THREE.PointLight(0xffa255,0,30,1.5);warm.position.set(0,3.6,0);sc.add(warm);

 const canvasTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
 const radTex=stops=>canvasTex(64,64,x=>{const g=x.createRadialGradient(32,32,0,32,32,32);stops.forEach(s=>g.addColorStop(s[0],s[1]));x.fillStyle=g;x.fillRect(0,0,64,64)});
 const flat=(w,d)=>new THREE.PlaneGeometry(w,d).rotateX(-Math.PI/2);
 sc.add(new THREE.Mesh(new THREE.CircleGeometry(400,40).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({color:0x2a3a22})));

 // ---------- greenhouse ----------
 const R0=4,H0=2.2,HH=H0/2,SEG=2,MAXS=25,NR=MAXS+1,HID=1e-4,PI=Math.PI;
 const gh=new THREE.Group(),gFrame=new THREE.Group(),gCover=new THREE.Group(),gEq=new THREE.Group(),gBase=new THREE.Group();
 gh.add(gFrame,gCover,gEq,gBase);sc.add(gh);
 const IMS=[];
 const IM=(geo,mat,n,parent)=>{const m=new THREE.InstancedMesh(geo,mat,n);m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.frustumCulled=false;parent.add(m);IMS.push(m);return m};
 const m4=new THREE.Matrix4(),qt=new THREE.Quaternion(),pv=new THREE.Vector3(),sv=new THREE.Vector3(),eu=new THREE.Euler();
 const setI=(m,i,x,y,z,sx,sy,sz,rz=0,ry=0)=>{pv.set(x,y,z);eu.set(0,ry,rz);qt.setFromEuler(eu);sv.set(sx||HID,sy||HID,sz||HID);m.setMatrixAt(i,m4.compose(pv,qt,sv))};
 const lam=c=>new THREE.MeshLambertMaterial({color:c});

 const pad=new THREE.Mesh(flat(1,1),lam(0x7a746a));pad.position.y=.01;gBase.add(pad);
 const shadow=new THREE.Mesh(flat(1,1),new THREE.MeshBasicMaterial({map:radTex([[0,'rgba(0,0,0,.6)'],[1,'rgba(0,0,0,0)']]),transparent:true,depthWrite:false}));shadow.position.y=.02;gBase.add(shadow);
 const heatMat=new THREE.MeshBasicMaterial({map:radTex([[0,'rgba(255,150,70,1)'],[1,'rgba(255,120,40,0)']]),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
 const heatG=new THREE.Mesh(flat(1,1),heatMat);heatG.position.y=.03;gBase.add(heatG);

 const steel=lam(0xd7dedb);
 const ribs=IM(new THREE.TorusGeometry(R0,.07,4,LOW?14:22,PI),steel,NR,gFrame);
 const posts=IM(new THREE.BoxGeometry(.12,H0,.12),steel,NR*2,gFrame);
 const PA=[0,.38,.8,1.2,PI/2,PI-1.2,PI-.8,PI-.38,PI];
 const purl=IM(new THREE.BoxGeometry(.08,.08,1),steel,PA.length+2,gFrame);// +2: rails between window levels

 // milky polyethylene film: fresnel shader, cheap and reads as film from any angle
 const filmU={uTint:{value:P.gDay.clone()},uGlow:{value:0}};
 const film=new THREE.ShaderMaterial({uniforms:filmU,transparent:true,depthWrite:false,side:THREE.DoubleSide,
  vertexShader:'varying vec3 vN,vW;void main(){'+INST+'vec4 w=m*vec4(position,1.);vW=w.xyz;vN=mat3(m)*normal;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'uniform vec3 uTint;uniform float uGlow;varying vec3 vN,vW;void main(){vec3 v=normalize(cameraPosition-vW);float f=1.-abs(dot(v,normalize(vN)));f=f*f;vec3 c=mix(uTint*.7,uTint,f)+vec3(1.,.55,.25)*uGlow*.5;gl_FragColor=vec4(c,.14+f*.5+uGlow*.12);'+CS});
 const cg=new THREE.CylinderGeometry(R0+.03,R0+.03,SEG,LOW?12:20,1,true,PI/2,PI).rotateX(PI/2);
 const cover=IM(cg,film,MAXS,gCover);
 const sideG=new THREE.PlaneGeometry(SEG,HH).rotateY(PI/2);
 const side1=IM(sideG,film,MAXS*2,gCover),side2=IM(sideG,film,MAXS*2,gCover);
 const rolls=IM(new THREE.CylinderGeometry(.07,.07,1,6).rotateX(PI/2),lam(0xf2f2ee),4,gCover);
 const shp=new THREE.Shape();shp.moveTo(-R0,0);shp.lineTo(-R0,H0);shp.absarc(0,H0,R0,PI,0,true);shp.lineTo(R0,0);shp.lineTo(-R0,0);
 const endG=new THREE.ShapeGeometry(shp,LOW?10:16),edgeG=new THREE.EdgesGeometry(endG),lineM=new THREE.LineBasicMaterial({color:0xd7dedb});
 const doorG=new THREE.EdgesGeometry(new THREE.PlaneGeometry(1.4,2.1).translate(0,1.05,0));
 const ends=[0,1].map(i=>{const g=new THREE.Group();g.add(new THREE.Mesh(endG,film),new THREE.LineSegments(edgeG,lineM));if(!i)g.add(new THREE.LineSegments(doorG,lineM));gCover.add(g);return g});

 // thermal fabric layer ("mato qavati"): closed by default; opening gathers it up toward the ridge
 const blU={uC:{value:0},uGlow:{value:0}};
 const blanket=IM(new THREE.CylinderGeometry(R0-.18,R0-.18,SEG,LOW?12:20,1,true,PI/2,PI).rotateX(PI/2),new THREE.ShaderMaterial({uniforms:blU,side:THREE.DoubleSide,
  vertexShader:'varying vec3 vP,vW,vN;void main(){'+INST+'vP=position;vec4 w=m*vec4(position,1.);vW=w.xyz;vN=mat3(m)*normal;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'uniform float uC,uGlow;varying vec3 vP,vW,vN;void main(){float a=atan(vP.y,vP.x);float e=min(a,3.14159-a)/1.5708;if(e<1.-uC)discard;float s=a*3.8;float q=sin((s+vW.z)*3.)*sin((s-vW.z)*3.);vec3 c=vec3(.86,.87,.85)*(.78+.22*smoothstep(-.4,.6,q));c*=.6+.4*abs(normalize(vN).y);c+=vec3(.35,.18,.06)*uGlow;if(e<1.-uC+.035)c*=.72;gl_FragColor=vec4(c,1.);'+CS}),MAXS,gCover);

 // crops
 const ROWX=[-2.6,0,2.6];
 const beds=IM(new THREE.BoxGeometry(1.3,.25,1),lam(0x4a3022),3,gBase);
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const SP=LOW?.9:.6,LINES=LOW?[0]:[-.3,.3],NZ=Math.floor(48/SP)+1,FPER=LOW?2:3;
 const slots=[];for(const rx of ROWX)for(const lx of LINES)for(let j=0;j<NZ;j++)slots.push({x:rx+lx+(rnd()-.5)*.08,j,jit:(rnd()-.5)*.12,r:.85+rnd()*.3,f:[...Array(FPER)].map(()=>[(rnd()-.5)*.5,.2+rnd()*.7,(rnd()-.5)*.5])});
 const plants=IM(new THREE.IcosahedronGeometry(.32,LOW?0:1),new THREE.MeshLambertMaterial({flatShading:true}),slots.length,gBase);
 {const c=new THREE.Color();slots.forEach((s,i)=>plants.setColorAt(i,c.setHSL(.27+rnd()*.07,.55+rnd()*.2,.3+rnd()*.12)))}
 const fm=lam(0xff4a2a);
 const fruits=IM(new THREE.SphereGeometry(.085,LOW?5:7,LOW?4:5),fm,slots.length*FPER,gBase);
 const CROP={tomato:{s:[1,1.35,1],f:0xff4a2a,fs:[1,1,1]},cucumber:{s:[.9,1.6,.9],f:0x9bd35f,fs:[.75,2.1,.75]},straw:{s:[1.15,.45,1.15],f:0xff2244,fs:[.85,.85,.85]},greens:{s:[.8,.55,.8],f:0}};

 // equipment, as seen in the real greenhouse
 const grey=lam(0x9aa3a0),dark=lam(0x1c2220);
 const mkFan=x=>{const g=new THREE.Group(),bl=new THREE.Group();
  g.add(new THREE.Mesh(new THREE.BoxGeometry(1.4,1.4,.32),grey));
  const d=new THREE.Mesh(new THREE.CircleGeometry(.62,20),dark);d.position.z=-.17;d.rotation.y=PI;g.add(d);
  for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(1.1,.2,.02),steel);b.rotation.z=i*PI/3;bl.add(b)}
  bl.position.z=-.2;g.add(bl);g.position.set(x,1.2,0);g.userData.bl=bl;gEq.add(g);return g};
 const fans=[mkFan(-2.5),mkFan(2.5)];
 const ctrl=new THREE.Mesh(new THREE.BoxGeometry(.6,.8,.22),lam(0xf4f4f0));gEq.add(ctrl);
 const padTex=canvasTex(64,8,x=>{for(let i=0;i<64;i+=4){x.fillStyle=i%8?'#7a4a26':'#9a6436';x.fillRect(i,0,4,8)}});padTex.wrapS=THREE.RepeatWrapping;padTex.repeat.set(10,1);
 const coolPad=new THREE.Mesh(new THREE.BoxGeometry(6.4,1.5,.15),new THREE.MeshLambertMaterial({map:padTex}));gEq.add(coolPad);
 const NH=12;
 const heaters=IM(new THREE.BoxGeometry(.28,.75,.85),grey,NH,gEq);
 const hMat=new THREE.MeshBasicMaterial({color:P.off.clone()});
 const hFace=IM(new THREE.CylinderGeometry(.3,.3,.04,14).rotateZ(PI/2),hMat,NH,gEq);
 const circ=IM(new THREE.CylinderGeometry(.3,.3,.45,12).rotateX(PI/2),dark,6,gEq);
 const dome=new THREE.Mesh(new THREE.SphereGeometry(.14,10,8),dark);gEq.add(dome);
 // weather station on the roof
 const station=new THREE.Group(),hub=new THREE.Group();
 {const p=new THREE.Mesh(new THREE.BoxGeometry(.07,1.8,.07),steel);p.position.y=.9;const bar=new THREE.Mesh(new THREE.BoxGeometry(1.3,.05,.05),steel);bar.position.y=1.75;
  for(let i=0;i<3;i++){const a=new THREE.Mesh(new THREE.BoxGeometry(.32,.025,.025),steel),c=new THREE.Mesh(new THREE.SphereGeometry(.07,6,4),grey);a.position.x=.16;c.position.x=.32;const g=new THREE.Group();g.add(a,c);g.rotation.y=i*2.094;hub.add(g)}
  hub.position.set(-.62,1.85,0);const vane=new THREE.Mesh(new THREE.BoxGeometry(.5,.18,.02),grey);vane.position.set(.62,1.88,0);station.add(p,bar,hub,vane);gCover.add(station)}
 // soil sensors
 const sensM=new THREE.MeshBasicMaterial({color:0x7ff5ff});
 const sensors=[0,1,2].map(i=>{const g=new THREE.Group(),b=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6),sensM),p=new THREE.Mesh(new THREE.BoxGeometry(.035,1.2,.035),steel);p.position.y=.6;b.position.y=1.22;g.add(p,b);g.userData.b=b;g.position.x=i==1?1.3:-1.3;gBase.add(g);return g});

 // snow, animated on the GPU
 const SN=LOW?700:2000;
 const snow=(()=>{const a=new Float32Array(SN*3),s=new Float32Array(SN);for(let i=0;i<SN;i++){a[i*3]=(Math.random()-.5)*90;a[i*3+1]=Math.random()*40;a[i*3+2]=(Math.random()-.5)*90;s[i]=Math.random()}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));g.setAttribute('aS',new THREE.BufferAttribute(s,1));
  const p=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:{uT:{value:0},uA:{value:0},uLen:{value:30},uPx:{value:500}},transparent:true,depthWrite:false,
   vertexShader:'uniform float uT,uA,uLen,uPx;attribute float aS;varying float vA;void main(){vec3 p=position;p.y=mod(p.y-uT*(1.+aS),40.);p.x+=sin(uT*.5+aS*30.)*1.2;p.z+=cos(uT*.4+aS*20.);float ins=step(abs(p.x),4.3)*step(abs(p.z),uLen*.5+.1)*step(p.y,2.2+sqrt(max(0.,16.-p.x*p.x)));vA=uA*(1.-ins)*(.5+aS*.5);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=min(40.,.12*uPx/-mv.z);gl_Position=projectionMatrix*mv;}',
   fragmentShader:'varying float vA;void main(){float d=length(gl_PointCoord-.5);if(d>.5||vA<.01)discard;gl_FragColor=vec4(vec3(1.),vA*(1.-d*2.));'+CS}));
  p.frustumCulled=false;sc.add(p);return p})();

 // ---------- layout: rebuilt only when build progress, size or crop changes ----------
 let LB=-1,LL=-1,LC='',LW='';
 const segK=(b,i,n)=>i<n?sg(b,.42+i/n*.24,.5+i/n*.24):0;
 function layout(b){
  const L=live.C.len,n=L/SEG,z0=-L/2,crop=live.C.crop!==LC;
  if(Math.abs(b-LB)<.0004&&L===LL&&!crop)return false;
  LB=b;LL=L;
  if(crop){LC=live.C.crop;const c=CROP[LC];fruits.visible=!!c.f;if(c.f)fm.color.setHex(c.f)}
  for(let i=0;i<NR;i++){const k=i<=n?sg(b,i/NR*.25,i/NR*.25+.12):0,yo=(1-k)*14,z=z0+i*SEG,v=k>0?1:0;
   setI(ribs,i,0,H0+yo,z,v,v,v);setI(posts,i*2,R0,HH+yo,z,v,v,v);setI(posts,i*2+1,-R0,HH+yo,z,v,v,v)}
  {const k=sg(b,.28,.42);PA.forEach((a,j)=>setI(purl,j,R0*Math.cos(a),H0+R0*Math.sin(a),0,1,1,L*k,a));setI(purl,PA.length,R0,HH,0,1,1,L*k);setI(purl,PA.length+1,-R0,HH,0,1,1,L*k)}
  {const k=sg(b,.22,.38);ROWX.forEach((x,r)=>setI(beds,r,x,.125,0,1,1,(L-1.6)*k))}
  for(let i=0;i<MAXS;i++){const k=segK(b,i,n),v=k>0?1:0;setI(cover,i,0,H0+(1-k)*9,z0+SEG*(i+.5),v,v,v);setI(blanket,i,0,H0+(1-k)*9,z0+SEG*(i+.5),v,v,v)}
  {const k=sg(b,.7,.8)||HID;ends[0].position.z=L/2;ends[1].position.z=-L/2;ends.forEach(e=>e.scale.setScalar(k))}
  // equipment
  {const k=sg(b,.76,.84)||HID;
   fans.forEach(f=>{f.position.z=L/2-.3;f.scale.setScalar(k)});
   ctrl.position.set(3.4,1.5,L/2-.2);ctrl.scale.setScalar(k);coolPad.position.set(0,2,-L/2+.2);coolPad.scale.setScalar(k);
   dome.position.set(R0-.45,H0+1.5,L/2-1);dome.scale.setScalar(k);
   for(let j=0;j<NH;j++){const z=z0+4+(j>>1)*8,on=z<L/2-3&&k>.01,x=j%2?R0-.3:-(R0-.3);setI(heaters,j,x,.6,z,on?k:0,on?k:0,on?k:0);setI(hFace,j,x*(R0-.46)/(R0-.3),.6,z,on?k:0,on?k:0,on?k:0)}
   for(let j=0;j<6;j++){const z=z0+6+j*8,on=z<L/2-4&&k>.01;setI(circ,j,0,H0+R0-1.1,z,on?k:0,on?k:0,on?k:0)}
   const sx=1.4;station.position.set(sx,H0+Math.sqrt(R0*R0-sx*sx)-.05,L/2-3);station.scale.setScalar(sg(b,.8,.88)||HID)}
  const c=CROP[LC];
  slots.forEach((s,i)=>{const z=z0+1.4+s.j*SP+s.jit,on=z<=L/2-1.4,fr=s.j/NZ;
   const k=on?sg(b,.8+fr*.12,.9+fr*.1)*s.r:0,sy=c.s[1]*k,py=.25+.32*sy;
   setI(plants,i,s.x,py,z,c.s[0]*k,sy,c.s[2]*k,s.jit*9);
   const kf=on?sg(b,.93+fr*.05,1):0;
   s.f.forEach((o,m)=>setI(fruits,i*FPER+m,s.x+o[0]*c.s[0]*k,.25+o[1]*.64*sy,z+o[2]*c.s[2]*k,c.fs[0]*kf,c.fs[1]*kf,c.fs[2]*kf))});
  pad.scale.set(9.6,1,L+1.6);shadow.scale.set(16,1,L+10);heatG.scale.set(9,1,L+2);
  sensors.forEach((g,i)=>g.position.z=(i-1)*L/4);
  IMS.forEach(m=>m.instanceMatrix.needsUpdate=true);
  snow.material.uniforms.uLen.value=L;
  LW='';return true;
 }
 // side windows roll up from the bottom of each level, like the real motorised curtains
 function sides(b){
  const n=LL/SEG,z0=-LL/2,o=[live.S.w1,live.S.w2],kr=sg(b,.66,.74);
  for(let i=0;i<MAXS;i++){const k=segK(b,i,n),yo=(1-k)*9,z=z0+SEG*(i+.5),v=k>0?1:0;
   [side1,side2].forEach((m,l)=>{const h=1-o[l],y=l*HH+o[l]*HH+h*HH/2+yo;setI(m,i*2,R0+.03,y,z,v,v*h,v);setI(m,i*2+1,-R0-.03,y,z,v,v*h,v)})}
  [0,1].forEach(l=>{const y=l*HH+o[l]*HH+.05;setI(rolls,l*2,R0+.1,y,0,1,1,LL*kr);setI(rolls,l*2+1,-R0-.1,y,0,1,1,LL*kr)});
  side1.instanceMatrix.needsUpdate=side2.instanceMatrix.needsUpdate=rolls.instanceMatrix.needsUpdate=true;
 }

 // ---------- camera keys: [pos, target, frame offset x, y] per section ----------
 const KEYS=[
  L=>[22,7,27, 0,2.8,0, .17,.1],
  L=>[30,16,22, 0,6,0, .2,.04],
  L=>[2.1,2.4,L/2-2.2, -.4,2.2,-L/3, -.17,0],
  L=>[-25,6.5,22, 0,3,0, .12,.06],
  L=>[-12,30,14, 0,0,0, 0,0],
  L=>[L*1.2+10,10+L*.35,L*.5, 0,0,0, -.2,0],
  L=>[28,5,-30, 0,3,0, 0,.22]];
 const pos=new THREE.Vector3(),tgt=new THREE.Vector3(),cp=new THREE.Vector3(),ct=new THREE.Vector3();
 let mx=0,my=0;const onMove=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};if(!coarse)addEventListener('pointermove',onMove,{passive:true});

 let W=0,H=0;
 function size(){const w=cv.clientWidth,h=cv.clientHeight;if(w===W&&h===H)return;W=w;H=h;
  R.setPixelRatio(dpr);R.setSize(w,h,false);cam.aspect=w/h;
  snow.material.uniforms.uPx.value=h*dpr/(2*Math.tan((w<h?58:42)*PI/360))}
 size();addEventListener('resize',size);

 let b=RM?1:0,t0=-1,acc=0,fr=0,clock=0,snowCut=false;
 return{dispose(){removeEventListener('pointermove',onMove);removeEventListener('resize',size);R.dispose()},frame(dt,t,tc,q,N){
  size();
  if(b<1){if(t0<0)t0=t+1.2;b=cl((t-t0)/5.5)}
  layout(b);
  const wk=live.S.w1.toFixed(3)+live.S.w2.toFixed(3);if(wk!==LW){LW=wk;sides(b)}
  const e=b>=1?Math.sin(cl(q/.72)*PI):0;
  gFrame.position.y=e*2.2;gCover.position.y=e*6.8;gEq.position.y=e*4.4;
  // camera
  const i0=Math.min(KEYS.length-1,Math.floor(tc)),i1=Math.min(KEYS.length-1,i0+1),f=ss(tc-i0);
  const A=KEYS[i0](live.C.len),Bk=KEYS[i1](live.C.len);
  pos.set(lerp(A[0],Bk[0],f),lerp(A[1],Bk[1],f),lerp(A[2],Bk[2],f));
  tgt.set(lerp(A[3],Bk[3],f),lerp(A[4],Bk[4],f),lerp(A[5],Bk[5],f));
  const asp=W/H,cm=live.S.cam;
  let ox=lerp(A[6],Bk[6],f),oy=lerp(A[7],Bk[7],f);
  if(asp<1){pos.sub(tgt).multiplyScalar(1+(1-asp)*.95).add(tgt);ox=0;oy=.2}
  if(!RM){pos.x+=(Math.sin(t*.13)*1.2+mx*2.2)*(1-cm);pos.y+=(Math.sin(t*.21)*.4-my*1.2)*(1-cm)}
  if(cm>.001){cp.set(R0-.7,H0+1.3,live.C.len/2-1.2);ct.set(-.8,.6,-live.C.len/4);pos.lerp(cp,cm);tgt.lerp(ct,cm);ox*=1-cm;oy*=1-cm}
  cam.fov=lerp(asp<1?58:42,asp<1?80:68,cm);
  cam.position.copy(pos);cam.lookAt(tgt);cam.setViewOffset(W,H,-ox*W,oy*H,W,H);
  // light & mood
  skyU.uTop.value.lerpColors(P.dTop,P.nTop,N);skyU.uHor.value.lerpColors(P.dHor,P.nHor,N);skyU.uSun.value=1-N;sc.fog.color.copy(skyU.uHor.value);
  hemi.color.lerpColors(P.dHemi,P.nHemi,N);hemi.intensity=lerp(1.5,.45,N);sun.intensity=lerp(2.4,.04,N);fill.intensity=lerp(.35,.55,N);
  stars.material.opacity=sg(N,.5,1);
  filmU.uTint.value.lerpColors(P.gDay,P.gNight,N);filmU.uGlow.value=N*.45+live.S.heat*.4;
  blU.uC.value=1-live.S.mato;blanket.visible=live.S.mato<.995;blU.uGlow.value=live.S.heat*.5+N*.2;
  warm.intensity=(N*.5+live.S.heat*.9)*45;
  hMat.color.lerpColors(P.off,P.hot,live.S.heat);heatMat.opacity=live.S.heat*.5+N*.12;
  const spin=dt*(2+live.S.fan*16);fans.forEach(f=>f.userData.bl.rotation.z+=spin);
  hub.rotation.y+=dt*(N>.6?5:3);
  const su=snow.material.uniforms;su.uT.value=t;su.uA.value=sg(N,.6,.95)*.9;snow.visible=su.uA.value>.01;
  sensors.forEach((g,i)=>g.userData.b.scale.setScalar(1+Math.sin(t*3+i*2)*.3));
  R.render(sc,cam);
  // adaptive quality: drop resolution if the phone struggles, raise it back if it is easy
  acc+=dt;fr++;clock+=dt;
  if(acc>2){const avg=acc/fr;acc=0;fr=0;
   if(avg>1/42&&dpr>.6){dpr=Math.max(.6,dpr-.25);lastDown=clock;W=0}
   else if(avg>1/30&&!snowCut){snowCut=true;snow.geometry.setDrawRange(0,SN/2)}
   else if(avg<1/57&&dpr<cap&&clock-lastDown>12){dpr=Math.min(cap,dpr+.25);W=0}}
 }};
}
