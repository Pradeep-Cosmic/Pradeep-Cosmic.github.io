// Home page category cards: on hover (or a first tap on touch) a card turns into a solid 3D block and its
// drawing rises out of it. Every category has its own model below, laid out on the same 400 x 400 grid as the
// flat drawing in assets/js/art.js so the change reads as one move.
// One small WebGL renderer is shared by all cards and copied into the active card's own 2D canvas, so moving
// from card to card lets one settle while the next one opens. Nothing is drawn once a card has settled.
import * as THREE from 'three';
import {studioScene} from './studio.js';

const PAD=20;           // room around the card for the turned block, in CSS pixels (the strip has 20px above it)
const X=x=>(x-200)/100,Y=y=>(200-y)/100;
const PAIRS={1:['#7C3AED','#EC4899'],2:['#2563EB','#06B6D4'],3:['#F97316','#EC4899'],4:['#14B8A6','#84CC16']}; // as #g1 to #g4

// ---------- modelling kit (positions in drawing units, z and depth in block units) ----------
function kit(col){
  const g=new THREE.Group(),mats=new Map();
  const mat=(c,r=.45)=>{const k=c+r;if(!mats.has(k))mats.set(k,new THREE.MeshStandardMaterial({color:c,roughness:r}));return mats.get(k)};
  const gm=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.35}),A=new THREE.Color(col.a),B=new THREE.Color(col.b);
  // 'grad' paints a piece with the category's two colours, corner to corner
  const add=(geo,c,x=0,y=0,z=0)=>{
    if(c==='grad'){
      geo.computeBoundingBox();const b=geo.boundingBox,p=geo.attributes.position,out=new Float32Array(p.count*3),t=new THREE.Color();
      for(let i=0;i<p.count;i++){t.lerpColors(A,B,((p.getX(i)-b.min.x)/(b.max.x-b.min.x||1)+(b.max.y-p.getY(i))/(b.max.y-b.min.y||1))/2).toArray(out,i*3)}
      geo.setAttribute('color',new THREE.BufferAttribute(out,3));
    }
    const m=new THREE.Mesh(geo,c==='grad'?gm:c.isMaterial?c:mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m;
  };
  const ext=(shape,d,c,z=0,bev=.025)=>add(new THREE.ExtrudeGeometry(shape,{depth:Math.max(.01,d-bev*2),bevelEnabled:true,bevelSize:bev,bevelOffset:-bev,bevelThickness:bev,bevelSegments:2,curveSegments:10}).translate(0,0,bev),c,0,0,z);
  const rr=(x,y,w,h,r)=>{ // rounded rectangle, drawing units
    const s=new THREE.Shape(),l=X(x),t=Y(y),R=X(x+w),b=Y(y+h);r=Math.min(r,w/2-.01,h/2-.01)/100;
    s.moveTo(l+r,b);s.lineTo(R-r,b);s.absarc(R-r,b+r,r,-Math.PI/2,0);s.lineTo(R,t-r);s.absarc(R-r,t-r,r,0,Math.PI/2);
    s.lineTo(l+r,t);s.absarc(l+r,t-r,r,Math.PI/2,Math.PI);s.lineTo(l,b+r);s.absarc(l+r,b+r,r,Math.PI,Math.PI*1.5);return s};
  return {g,add,ext,rr,mat,col,
    box:(x,y,w,h,r,z,d,c)=>ext(rr(x,y,w,h,r),d,c,z,Math.min(.025,d*.3,h/500)),
    poly:(pts,z,d,c)=>{const s=new THREE.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(X(x),Y(y)):s.moveTo(X(x),Y(y)));return ext(s,d,c,z)},
    disc:(x,y,r,z,d,c)=>add(new THREE.CylinderGeometry(r/100,r/100,d,36).rotateX(Math.PI/2),c,X(x),Y(y),z+d/2),
    ball:(x,y,r,z,c)=>add(new THREE.SphereGeometry(r/100,28,20),c,X(x),Y(y),z),
    ring:(x,y,r,t,z,c)=>add(new THREE.TorusGeometry(r/100,t/100,10,64),c,X(x),Y(y),z),
    tube:(pts,t,c)=>add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x,y,z])=>new THREE.Vector3(X(x),Y(y),z))),64,t/100,10),c)};
}

// ---------- one illustration per category ----------
const MODELS={
  brand(k){ // a solid monogram on its construction lines
    const {mute,ink,tile2}=k.col;
    k.ring(200,180,130,.9,.02,mute);k.ring(200,180,90,.9,.02,mute);k.box(40,179,320,1.6,0,0,.02,mute);k.box(199,20,1.6,300,0,0,.02,mute);
    const s=new THREE.Shape();s.moveTo(X(140),Y(278));s.lineTo(X(140),Y(82));s.lineTo(X(214),Y(82));s.absarc(X(214),Y(148),.66,Math.PI/2,-Math.PI/2,true);s.lineTo(X(186),Y(214));s.lineTo(X(186),Y(278));s.closePath();
    const h=new THREE.Path();h.absarc(X(214),Y(148),.25,0,Math.PI*2);s.holes.push(h);k.ext(s,.75,'grad',.12,.05);
    k.tube([[280,148,.35],[310,110,.5],[318,70,.5]],1.6,ink);
    for(const [x,y,z] of[[280,148,.35],[140,82,.95],[140,278,.95]])k.box(x-7,y-7,14,14,2,z,.14,'#ffffff');
    k.ball(318,66,9,.5,ink);k.ball(290,270,17,.35,'#FBBF24');k.box(76,60,30,30,6,.08,.26,'#14B8A6');k.disc(88,262,13,.05,.2,tile2);
  },
  app(k){ // a phone with its screens lifting off
    const {ink,surface,tile2,mute}=k.col;
    k.box(132,24,136,284,26,.14,.26,ink);k.box(140,32,120,268,20,.38,.04,surface);k.box(180,40,40,10,5,.42,.03,ink);
    k.box(148,58,104,130,12,.42,.05,tile2);
    for(const y of[98,146])k.box(148,y,104,4,0,.46,.02,surface);for(const x of[182,220])k.box(x,58,4,130,0,.46,.02,surface);
    k.tube([[164,172,.52],[184,140,.56],[214,132,.56],[234,92,.54]],2.6,'grad');k.ball(164,172,7,.54,'#ffffff');
    k.ball(234,78,11,.86,'#EC4899');k.add(new THREE.ConeGeometry(.095,.24,20).rotateX(Math.PI),'#EC4899',X(234),Y(94),.86);
    k.box(116,200,150,44,12,.66,.1,surface);k.disc(138,222,12,.76,.05,'grad');k.box(158,212,66,7,3,.76,.03,ink);k.box(158,226,88,5,2,.76,.03,mute);
    k.box(152,258,96,28,14,.5,.14,'grad');k.box(178,269,44,6,3,.64,.02,'#ffffff');
    k.box(276,96,52,52,14,.42,.18,'#F97316');k.ring(302,122,12,3,.62,'#ffffff');
    k.box(72,64,48,48,13,.34,.18,'#7C3AED');k.poly([[90,76],[90,100],[108,88]],.52,.05,'#ffffff');
    k.box(286,186,48,26,13,.36,.12,'#84CC16');k.ball(320,199,10,.5,'#ffffff');
  },
  web(k){ // a browser window coming apart into layers
    const {ink,surface,tile2,mute}=k.col;
    k.box(54,64,292,226,14,.1,.14,surface);k.box(54,64,292,30,13,.22,.05,tile2);
    ['#EC4899','#FBBF24','#14B8A6'].forEach((c,i)=>k.ball(74+i*17,79,5.5,.28,c));k.box(136,72,150,14,7,.27,.03,surface);
    k.box(70,104,260,84,8,.42,.1,'grad');k.box(86,122,112,13,4,.56,.07,'#ffffff');k.box(86,143,74,8,3,.56,.05,'#ffffff');k.box(86,160,54,16,8,.56,.08,ink);
    k.disc(284,146,27,.52,.12,'#FBBF24');k.ring(284,146,33,2,.6,'#ffffff');
    [[70,'#2563EB',.3],[160,'#EC4899',.5],[250,'#F97316',.38]].forEach(([x,c,z])=>{k.box(x,200,80,78,8,z,.09,tile2);k.box(x+9,209,62,34,5,z+.09,.08,c);k.box(x+9,252,46,6,3,z+.09,.03,ink);k.box(x+9,264,32,5,2,z+.09,.03,mute)});
    k.poly([[226,166],[226,222],[240,210],[250,232],[261,227],[251,206],[269,204]],.98,.12,ink);
  },
  software(k){ // a chip on its board with a live signal
    const {ink,surface,tile2,mute}=k.col;
    for(let i=0;i<7;i++)for(let j=0;j<7;j++)k.ball(56+i*48,34+j*44,2.4,.02,mute);
    for(const s of[0,1])for(let i=0;i<5;i++)k.box(158+i*18,s?166:52,8,30,2,.16,.07,'#c9ced9');
    for(const s of[0,1])for(let i=0;i<4;i++)k.box(s?252:118,82+i*20,30,8,2,.16,.07,'#c9ced9');
    k.box(140,70,120,108,12,.12,.4,ink);k.box(160,90,80,68,8,.5,.07,'grad');k.disc(200,124,15,.57,.12,'#ffffff');k.ball(200,124,7,.72,ink);
    k.tube([[84,96,.06],[104,96,.1],[118,96,.18]],2,'#F97316');k.tube([[280,136,.18],[306,136,.1],[320,166,.06]],2,'#EC4899');k.ball(80,96,7,.1,'#F97316');k.ball(322,170,7,.1,'#EC4899');
    const p=[];for(let x=56;x<=344;x+=12)p.push([x,246-26*Math.sin(x/26)-10*Math.sin(x/9),.42]);k.tube(p,3.4,'grad');k.ball(344,p.at(-1)[1],9,.42,'#ffffff');
    k.box(276,276,62,24,12,.1,.14,surface);k.ball(326,288,8,.28,'#84CC16');
  },
  game(k){ // a pixel creature above a chunky controller
    const {ink,tile2}=k.col,px=['00111100','01111110','11211211','11111111','11111111','10100101'];
    px.forEach((r,y)=>[...r].forEach((v,x)=>{if(v!=='0')k.box(140+x*15,36+y*15,14.4,14.4,1.5,v==='2'?.5:.2,v==='2'?.3:.3+((x*7+y*5)%4)*.07,v==='2'?ink:['#7C3AED','#9333EA','#C026D3','#EC4899'][Math.min(3,(x+y)/3|0)])}));
    const s=new THREE.Shape();const P=(x,y)=>[X(x),Y(y)];
    s.moveTo(...P(150,168));s.lineTo(...P(250,168));s.bezierCurveTo(...P(290,168),...P(300,190),...P(306,216));s.lineTo(...P(320,276));s.bezierCurveTo(...P(324,300),...P(294,308),...P(280,288));s.lineTo(...P(256,258));s.lineTo(...P(144,258));s.lineTo(...P(120,288));s.bezierCurveTo(...P(106,308),...P(76,300),...P(80,276));s.lineTo(...P(94,216));s.bezierCurveTo(...P(100,190),...P(110,168),...P(150,168));
    k.ext(s,.42,ink,.14,.08);
    k.box(122,206,46,15,4,.56,.1,tile2);k.box(137.5,190.5,15,46,4,.56,.1,tile2);
    [[254,196,'#7C3AED'],[272,213,'#FBBF24'],[236,213,'#14B8A6'],[254,230,'#EC4899']].forEach(([x,y,c])=>k.disc(x,y,8.5,.54,.16,c));
    for(const x of[178,222]){k.disc(x,240,13,.54,.08,tile2);k.disc(x,240,9,.6,.16,'grad')}
    k.box(190,194,20,7,3,.55,.05,'#EC4899');k.box(306,70,20,20,3,.12,.3,'#FBBF24');k.box(74,104,16,16,3,.12,.24,'#14B8A6');
  },
  video(k){ // clapperboard, play button and a timeline
    const {ink,tile2}=k.col;
    k.box(62,92,276,150,14,.12,.2,ink);k.box(72,102,256,130,8,.32,.04,'grad');
    const c=new THREE.Group();const keep=k.g.children.length;
    k.box(62,62,276,26,5,.12,.24,'#1b1d26');for(let i=0;i<6;i++)k.poly([[74+i*46,86],[90+i*46,64],[108+i*46,64],[92+i*46,86]],.34,.04,'#ffffff');
    const bar=k.g.children.splice(keep);bar.forEach(m=>c.add(m));c.position.set(X(62),Y(88),0);bar.forEach(m=>{m.position.x-=X(62);m.position.y-=Y(88)});c.rotation.z=.13;k.g.add(c);
    k.disc(200,167,37,.4,.2,'#ffffff');k.poly([[188,146],[188,188],[222,167]],.62,.14,'#F97316');
    k.box(62,258,276,9,4,.08,.1,tile2);k.box(62,258,166,9,4,.1,.14,'grad');k.ball(228,262.5,12,.26,'#ffffff');
    ['#7C3AED','#2563EB','#06B6D4','#84CC16','#FBBF24','#EC4899'].forEach((q,i)=>k.box(62+i*47,280,41,26,5,.06,.12+(i%3)*.09,q));
  },
  '3d'(k){ // primitives: a cube, a ball, a cone and a ring
    const {ink,mute}=k.col;
    for(let i=0;i<6;i++){k.box(60+i*56,30,1.4,276,0,0,.02,mute);k.box(50,36+i*54,300,1.4,0,0,.02,mute)}
    const cube=k.ext(k.rr(140,100,120,120,8),1.2,'grad',0,.06);cube.geometry.translate(0,-Y(160),-.6);cube.position.set(0,Y(160),.75);cube.rotation.set(.5,.72,0);
    k.ball(302,82,27,.42,'#F97316');k.add(new THREE.ConeGeometry(.3,.62,36),'#7C3AED',X(96),Y(250),.36);
    const t=k.ring(296,256,25,10,.4,'#EC4899');t.rotation.set(.7,.5,0);k.ball(92,82,14,.3,'#FBBF24');
    [['#EC4899',[1,0,0]],['#84CC16',[0,1,0]],['#2563EB',[0,0,1]]].forEach(([c,d])=>{const v=new THREE.Vector3(...d).applyEuler(cube.rotation);const o=k.add(new THREE.CylinderGeometry(.022,.022,.5,10),c);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v);o.position.copy(cube.position).addScaledVector(v,.95)});
  },
  packaging(k){ // a carton, a can and a pouch
    const {surface,ink,tile2}=k.col;
    const box=new THREE.Group();const n=k.g.children.length;
    k.ext(k.rr(-1e-3+136,104,112,176,4),.8,'grad',0,.03);k.box(150,132,84,84,42,.8,.05,'#ffffff');k.disc(192,174,20,.85,.05,'#F97316');k.box(162,232,60,8,4,.8,.04,'#ffffff');k.box(172,247,40,6,3,.8,.04,'#ffffff');
    const flap=(x,w,rx)=>{const f=k.add(new THREE.BoxGeometry(w,.5,.03).translate(0,.25,0),'#FDBA74',x,Y(104),rx>0?.79:.02);f.rotation.x=rx;return f};flap(X(192),1.08,.75);flap(X(192),1.08,-.45);
    k.g.children.splice(n).forEach(m=>box.add(m));box.position.z=.1;box.rotation.y=.12;k.g.add(box);
    const y=Y(236);k.add(new THREE.CylinderGeometry(.27,.27,.92,40),'#14B8A6',X(294),y,.62);k.add(new THREE.CylinderGeometry(.275,.275,.34,40),'#ffffff',X(294),y,.62);
    for(const s of[-1,1])k.add(new THREE.CylinderGeometry(s>0?.21:.27,s>0?.27:.21,.08,40),'#d5dae3',X(294),y+s*.5,.62);k.add(new THREE.CylinderGeometry(.21,.21,.02,40),'#aeb6c4',X(294),y+.545,.62);k.disc(294,236,9,.87,.05,'#F97316');
    k.poly([[62,176],[122,176],[128,284],[56,284]],.2,.24,'#7C3AED');k.box(62,166,60,14,3,.26,.1,'#5B21B6');k.disc(92,232,17,.44,.04,'#FBBF24');k.box(74,262,36,6,3,.44,.03,'#ffffff');
    k.box(270,70,46,30,5,.06,.14,surface);for(let i=0;i<6;i++)k.box(276+i*6,76,i%2?2:3.6,18,0,.2,.03,ink);k.disc(88,98,18,.05,.14,tile2);
  },
  print(k){ // poster, folded leaflet and a stack of cards
    const {ink,surface,mute}=k.col;
    k.box(130,30,142,214,5,.3,.07,surface);k.box(138,38,126,128,4,.37,.05,'grad');k.disc(201,102,36,.42,.12,'#FBBF24');k.poly([[138,166],[138,140],[172,112],[206,146],[232,124],[264,152],[264,166]],.46,.12,'#4C1D95');
    k.box(144,180,88,12,3,.37,.06,ink);k.box(144,200,108,6,3,.37,.03,mute);k.box(144,212,82,6,3,.37,.03,mute);k.box(144,225,46,12,6,.37,.05,'#EC4899');
    [['#06B6D4',0],['#ffffff',1],['#2563EB',2]].forEach(([c,i])=>{const p=k.add(new THREE.BoxGeometry(.38,1.06,.03),c,X(74+i*33),Y(238),.42+(i%2?.0:.0));p.rotation.y=i%2?-.6:.6;p.position.z=.55});
    for(let i=0;i<3;i++){const c=k.box(250+i*7,232+i*13,84,50,6,.52+i*.13,.06,['#F97316','#EC4899','#ffffff'][i]);c.rotation.z=0}
    k.box(276,272,34,7,3,.84,.03,ink);k.box(276,284,50,5,2,.84,.03,mute);k.ball(334,274,7,.88,'#F97316');
    k.box(60,60,46,74,5,.1,.08,'#14B8A6');k.disc(83,88,13,.18,.05,'#ffffff');k.box(68,112,30,6,3,.18,.03,'#ffffff');
    k.box(292,64,48,48,6,.1,.1,'#7C3AED');k.ring(316,88,13,3.4,.24,'#ffffff');
  },
  decks(k){ // slide with rising bars, a donut and a trend line
    const {ink,surface,tile2,mute}=k.col;
    k.box(54,52,292,216,10,.1,.1,surface);k.box(72,68,112,12,3,.2,.05,ink);k.box(72,88,76,6,3,.2,.03,mute);
    const h=[44,72,58,96,84,124];h.forEach((v,i)=>k.box(76+i*30,244-v,20,v,3,.2,.18+v/190,i===5?'grad':['#2563EB','#06B6D4','#7C3AED','#EC4899','#F97316'][i]));
    k.box(68,245,196,4,1,.2,.06,ink);
    k.tube([[86,186,.62],[116,160,.76],[146,168,.72],[176,130,.9],[206,138,.86],[248,92,1.0]],2.2,ink);k.poly([[240,82],[262,76],[256,99]],.94,.1,ink);
    [[0,.44,'grad'],[.46,.3,'#FBBF24'],[.78,.2,'#EC4899']].forEach(([a,l,c],i)=>{const s=new THREE.Shape(),t0=Math.PI/2-a*Math.PI*2,t1=t0-l*Math.PI*2;s.absarc(0,0,.34,t0,t1,true);s.absarc(0,0,.18,t1,t0,false);s.closePath();const m=k.ext(s,.2+i*.09,c,.2,.02);m.position.x=X(300);m.position.y=Y(150)});
    k.box(272,204,56,7,3,.2,.04,ink);k.box(272,218,40,5,2,.2,.03,mute);k.box(272,230,48,5,2,.2,.03,mute);
    k.box(196,268,8,30,2,.08,.1,ink);k.box(160,294,80,8,4,.08,.14,ink);k.ball(316,40,10,.3,'#84CC16');
  }
};

// ---------- the effect ----------
export function initCards(strip){
  const root=document.documentElement,coarse=matchMedia('(pointer: coarse)').matches;
  let gl=null,failed=false,raf=0,last=0,themeKey='';
  const models=new Map(),open=new Map(); // category -> model, tile -> state

  function setup(){
    const r=new THREE.WebGLRenderer({antialias:true,alpha:true,failIfMajorPerformanceCaveat:true});
    r.setPixelRatio(Math.min(devicePixelRatio,coarse?1.75:2));
    r.toneMapping=THREE.NeutralToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFShadowMap;
    const scene=new THREE.Scene(),rt=new THREE.WebGLCubeRenderTarget(128,{type:THREE.HalfFloatType,generateMipmaps:false});
    new THREE.CubeCamera(.1,100,rt).update(r,studioScene());
    const pm=new THREE.PMREMGenerator(r);scene.environment=pm.fromCubemap(rt.texture).texture;scene.environmentIntensity=.6;pm.dispose();rt.dispose();
    const sun=new THREE.DirectionalLight(0xffffff,2.2);sun.position.set(-3.5,5,8);sun.castShadow=true;sun.shadow.mapSize.setScalar(coarse?512:1024);
    sun.shadow.radius=3;sun.shadow.normalBias=.015;sun.shadow.bias=-.0006;Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:18});
    scene.add(sun,new THREE.HemisphereLight(0xffffff,0xb8b0c8,.8));
    const camera=new THREE.PerspectiveCamera(20,1,1,40);camera.position.z=13;
    const turn=new THREE.Group();scene.add(turn);
    r.domElement.addEventListener('webglcontextlost',()=>{failed=true;for(const t of [...open.keys()])shut(t)});
    return {r,scene,camera,turn,w:0,h:0};
  }
  // colours come from the page, so the block matches light, dark and any accent
  function palette(g){
    const probe=document.createElement('i');strip.appendChild(probe);
    const v=n=>{probe.style.color=`var(${n})`;return getComputedStyle(probe).color};
    const c={ink:v('--ink'),surface:v('--surface'),tile:v('--tile'),tile2:v('--tile2'),mute:v('--mute')},one=!root.classList.contains('blend')&&v('--a');
    probe.remove();
    // near-black surfaces lose their shape under studio light, so dark mode lifts them a little
    for(const n of['tile','tile2','surface']){const q=new THREE.Color(c[n]),l=Math.max(q.r,q.g,q.b);if(l<.06)c[n]='#'+q.multiplyScalar(2.6).getHexString()}
    [c.a,c.b]=one?[one,one]:PAIRS[g];return c;
  }
  function model(tile){
    const key=palette(1),now=JSON.stringify(key);
    if(now!==themeKey){themeKey=now;for(const m of models.values())m.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});models.clear()}
    const cat=tile.dataset.k;
    if(!models.has(cat)){
      const k=kit(palette(tile.dataset.g)),g=new THREE.Group();
      // the block itself: same size and corner radius as the card, thickness behind the picture plane
      const r=22/tile.offsetWidth*320;k.ext(k.rr(40,0,320,400,r),.62,k.col.tile,-.62,.05);
      MODELS[cat](k);g.add(k.g);models.set(cat,g);
    }
    return models.get(cat);
  }
  function size(tile){
    const w=tile.offsetWidth+PAD*2,h=tile.offsetHeight+PAD*2;
    if(gl.w!==w||gl.h!==h){gl.w=w;gl.h=h;gl.r.setSize(w,h,false);
      gl.camera.aspect=w/h;gl.camera.fov=2*Math.atan(4*h/tile.offsetHeight/2/13)*180/Math.PI;gl.camera.updateProjectionMatrix()}
  }
  function draw(tile,s){
    size(tile);const src=gl.r.domElement,m=s.model=model(tile);
    if(s.cv.width!==src.width||s.cv.height!==src.height){s.cv.width=src.width;s.cv.height=src.height}
    const p=s.p,e=p*p*(3-2*p);
    gl.turn.clear();gl.turn.add(m);
    gl.turn.rotation.set(.2*e+s.rx*e,-.56*e+s.ry*e,0);gl.turn.scale.setScalar(1-.17*e);gl.turn.position.set(0,.06*e,0);
    m.scale.z=Math.max(.004,e);
    gl.r.render(gl.scene,gl.camera);
    s.cx.clearRect(0,0,s.cv.width,s.cv.height);s.cx.drawImage(src,0,0);
  }
  function frame(t){
    raf=0;const dt=Math.min(.05,(t-last)/1000||.016);last=t;let busy=false;
    for(const [tile,s] of open){
      const goal=s.on?1:0,step=dt/(s.on?1.1:.55),d=goal-s.p; // about a second to turn, half that to settle back
      if(d)s.p+=Math.sign(d)*Math.min(Math.abs(d),step);
      const k=1-Math.exp(-dt*5);s.rx+=(s.tx-s.rx)*k;s.ry+=(s.ty-s.ry)*k;
      const moving=s.p!==goal||Math.abs(s.tx-s.rx)+Math.abs(s.ty-s.ry)>.002;
      draw(tile,s);
      if(!s.shown){s.shown=true;tile.classList.add('d3')}
      if(!s.on&&s.p===0){tile.classList.remove('d3','tap');s.cv.remove();open.delete(tile);continue}
      busy=busy||moving;
    }
    if(busy)wake();
  }
  function wake(){if(!raf){raf=requestAnimationFrame(frame)}}
  function show(tile,tap){
    if(failed)return false;
    if(!gl){try{gl=setup()}catch(e){failed=true;return false}}
    let s=open.get(tile);
    if(!s){const cv=document.createElement('canvas');cv.className='d3-cv';cv.setAttribute('aria-hidden','true');tile.prepend(cv);s={cv,cx:cv.getContext('2d'),p:0,rx:0,ry:0,tx:0,ty:0};open.set(tile,s)}
    s.on=true;tile.classList.toggle('tap',!!tap);
    for(const [t,o] of open)if(t!==tile)shut(t,o);
    last=performance.now();wake();return true;
  }
  function shut(tile){const s=open.get(tile);if(!s)return;s.on=false;s.tx=s.ty=0;
    if(failed){tile.classList.remove('d3','tap');s.cv.remove();open.delete(tile);return}
    wake()}

  const tileOf=e=>e.target.closest&&e.target.closest('.tile');
  let wait=0;
  strip.addEventListener('pointerover',e=>{
    if(e.pointerType==='touch')return;const t=tileOf(e);if(!t||(open.get(t)||{}).on)return;
    clearTimeout(wait);wait=setTimeout(()=>show(t),70); // ignore cards the pointer only passes over
  });
  strip.addEventListener('pointerout',e=>{
    if(e.pointerType==='touch')return;const t=tileOf(e);if(!t||(e.relatedTarget&&t.contains(e.relatedTarget)))return;
    clearTimeout(wait);shut(t);
  });
  strip.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;const t=tileOf(e),s=t&&open.get(t);if(!s||!s.on)return;
    const r=t.getBoundingClientRect();s.ty=((e.clientX-r.left)/r.width-.5)*.36;s.tx=((e.clientY-r.top)/r.height-.5)*.16;wake();
  },{passive:true});
  strip.addEventListener('focusin',e=>{const t=tileOf(e);if(t&&t.matches(':focus-visible'))show(t)});
  strip.addEventListener('focusout',e=>{const t=tileOf(e);if(t)shut(t)});
  // touch: the first tap turns the card, the second opens the page
  strip.addEventListener('click',e=>{
    if(e.pointerType!=='touch'||e.defaultPrevented)return;const t=tileOf(e);if(!t||(open.get(t)||{}).on)return;
    if(show(t,true))e.preventDefault();
  });
  document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!(e.target.closest&&e.target.closest('.tile')))for(const t of open.keys())shut(t)},{passive:true});
  new IntersectionObserver(([e])=>{if(!e.isIntersecting)for(const t of open.keys())shut(t)}).observe(strip);
  new MutationObserver(()=>{if(open.size)wake()}).observe(root,{attributes:true,attributeFilter:['data-mode','class','style']});
}
