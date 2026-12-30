// The floating desk in the home page hero. Same desk model and studio lighting as designers-desk.html,
// drawn on a transparent canvas and only when something moves, so it costs nothing while it sits still.
// This is the source: tools/build_hero3d.sh bundles it with the parts of Three.js it needs into
// assets/js/hero3d.js, which app.js loads after the page has finished loading.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {studioScene,canvasTex} from './studio.js';
import {buildDesk} from './desk-model.js';
import {initCards} from './cards3d.js';
import {gtr,catGirl,hero,shinobi,apothecary,poster,note} from './desk-toys.js';

const host=document.getElementById('hero3d');
const phone=matchMedia('(pointer: coarse)').matches||Math.min(screen.width,screen.height)<700;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

// the monitor: far too many browser tabs, and a cheerful little window asking for one more
// (the intro says "My brain rarely sticks to one tab"). Personal and playful: no project or brand names on the desk.
const tabsScreen=()=>canvasTex(1024,600,(c,w,h)=>{
  const rr=(x,y,ww,hh,r,col)=>{c.fillStyle=col;c.beginPath();c.roundRect?c.roundRect(x,y,ww,hh,r):c.rect(x,y,ww,hh);c.fill()};
  const grad=(x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((x,i)=>g.addColorStop(i/(s.length-1),x));return g};
  c.fillStyle=grad(0,0,w,h,'#1a1442','#3b1a78','#7a1f7a');c.fillRect(0,0,w,h);
  c.fillStyle='#0f0d24';c.fillRect(0,0,w,74);
  const cols=['#2563EB','#7C3AED','#EC4899','#F97316','#FBBF24','#84CC16','#14B8A6','#06B6D4'];
  for(let i=0;i<13;i++)rr(14+i*77,16,69,80,14,cols[i%8]);
  c.fillStyle='#fff';c.fillRect(0,74,w,8);
  // a stack of windows, the front one smiling
  [[92,190,'#2563EB'],[66,222,'#EC4899'],[40,254,'#fff7ea']].forEach(([x,y,col])=>{rr(x-8,y-8,346,282,38,'#2a1660');rr(x,y,330,266,30,col)});
  rr(40,254,330,50,24,'#FBBF24');c.fillStyle='#FBBF24';c.fillRect(40,284,330,22);
  for(let i=0;i<3;i++){c.fillStyle='#7a3b00';c.beginPath();c.arc(72+i*32,280,9,0,7);c.fill()}
  c.fillStyle='#241a55';for(const x of[142,268]){c.beginPath();c.ellipse(x,384,20,30,0,0,7);c.fill()}
  c.fillStyle='#fff';for(const x of[149,275]){c.beginPath();c.arc(x,373,8,0,7);c.fill()}
  c.fillStyle='#ff9db1';for(const x of[98,312]){c.beginPath();c.ellipse(x,430,24,13,0,0,7);c.fill()}
  c.fillStyle='#241a55';c.beginPath();c.arc(205,418,30,0,Math.PI);c.fill();
  c.font='700 132px Geist,system-ui,sans-serif';c.fillStyle='#fff';c.fillText('just one',466,318,520);
  c.fillStyle=grad(466,0,960,0,'#FFC83D','#FF7EB6');c.fillText('more tab',466,464,520);
});

function start(){
  // a slow software renderer counts as "no WebGL": the still image is the better experience there
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,failIfMajorPerformanceCaveat:true});
  const canvas=renderer.domElement;canvas.setAttribute('aria-hidden','true');
  renderer.setPixelRatio(Math.min(devicePixelRatio,phone?1.5:2));
  renderer.toneMapping=THREE.NeutralToneMapping;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.shadowMap.autoUpdate=false;

  const scene=new THREE.Scene();
  const cubeRT=new THREE.WebGLCubeRenderTarget(phone?128:256,{type:THREE.HalfFloatType,generateMipmaps:false});
  new THREE.CubeCamera(.1,100,cubeRT).update(renderer,studioScene());
  const pm=new THREE.PMREMGenerator(renderer);
  scene.environment=pm.fromCubemap(cubeRT.texture).texture;
  pm.dispose();cubeRT.dispose();

  const camera=new THREE.PerspectiveCamera(22,4/3,1,60);
  camera.position.set(9.6,8.4,19.6);camera.lookAt(0,-.02,0);

  // ---- desk on a small floating base, pivoting around its own centre ----
  const root=new THREE.Group();scene.add(root);
  const set=new THREE.Group();set.position.set(0,-2.2,3.9);root.add(set);
  const {parts,gLid,gGps,steam,fig,mug,bulb}=buildDesk(set,tabsScreen);
  set.remove(fig);mug.position.set(.85,2.31,-2.85);for(const s of steam)s.removeFromParent();
  const baseMat=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.7});
  const base=new THREE.Mesh(new RoundedBoxGeometry(8.4,.34,4.1,phone?3:5,.16),baseMat);
  base.position.set(0,-.17,-4.05);base.receiveShadow=true;set.add(base);
  // back wall with the posters
  const wall=new THREE.Mesh(new RoundedBoxGeometry(8.4,5.9,.2,phone?3:5,.09),baseMat);wall.position.set(0,2.75,-6);wall.receiveShadow=true;set.add(wall);
  set.add(poster('ninja',-3.0,4.6,-5.86),poster('dreamer',1.55,4.68,-5.86),poster('slayer',3.1,4.68,-5.86));
  set.add(note(['take it','apart'],'#ffd84d',-1.2,5.02,-5.88,.06),note(['now','fix it'],'#8fe3c8',-.1,5.06,-5.88,-.05));
  // toys
  const put=(o,x,y,z,k,r)=>{o.position.set(x,y,z);o.scale.setScalar(k);o.rotation.y=r;set.add(o)};
  put(gtr(),-2.55,2.31,-3.35,.4,-.7);put(hero(),-3.17,2.31,-4.9,.66,.3);put(shinobi(),-2.47,2.31,-4.72,.8,.35);put(apothecary(),-1.76,2.31,-4.55,.74,.3);put(catGirl(),3.1,2.31,-3.72,.56,.2);
  // small bevels so edges catch the light, as in the full scenes
  const cache=new Map();
  set.traverse(o=>{
    if(!o.isMesh||o.geometry.type!=='BoxGeometry')return;
    const {width:w,height:h,depth:d}=o.geometry.parameters,r=Math.min(.05,Math.min(w,h,d)*.22),k=[w,h,d].join();
    if(!cache.has(k))cache.set(k,new RoundedBoxGeometry(w,h,d,2,r));
    o.geometry=cache.get(k);
  });

  // Everything that never moves on its own becomes a few big meshes: far fewer draw calls, which phones like.
  root.updateMatrixWorld(true);
  const movers=new Set(parts.map(p=>p[0])),groups=new Map(),inv=root.matrixWorld.clone().invert();
  const moves=o=>{for(;o;o=o.parent)if(movers.has(o))return true;return false};
  const old=[];
  set.traverse(o=>{
    const m=o.material;
    if(!o.isMesh||moves(o)||m===baseMat||!m.isMeshStandardMaterial||m.map||m.transparent||m.side!==THREE.FrontSide||m.emissive.getHex())return;
    const r=m.roughness<.35?.25:m.roughness<.55?.45:.65,k=r+'|'+o.castShadow;
    if(!groups.has(k))groups.set(k,{r,cast:o.castShadow,p:[],n:[],c:[]});
    const q=groups.get(k),g=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(inv.clone().multiply(o.matrixWorld));
    q.p.push(g.attributes.position.array);q.n.push(g.attributes.normal.array);
    const col=new Float32Array(g.attributes.position.count*3);for(let i=0;i<col.length;i+=3)m.color.toArray(col,i);
    q.c.push(col);old.push(o);
  });
  for(const o of old)o.removeFromParent();
  const join=a=>{const out=new Float32Array(a.reduce((n,x)=>n+x.length,0));let i=0;for(const x of a){out.set(x,i);i+=x.length}return new THREE.BufferAttribute(out,3)};
  for(const {r,cast,p,n,c} of groups.values()){
    const g=new THREE.BufferGeometry();g.setAttribute('position',join(p));g.setAttribute('normal',join(n));g.setAttribute('color',join(c));
    const o=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:r}));o.castShadow=cast;o.receiveShadow=true;root.add(o);
  }

  // ---- light ----
  const sun=new THREE.DirectionalLight(0xfff0d6,2.4);sun.position.set(5,12,8);sun.castShadow=true;
  sun.shadow.mapSize.setScalar(phone?1024:2048);sun.shadow.radius=4;sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;
  Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:28});scene.add(sun);
  const hemi=new THREE.HemisphereLight(0xfff8ee,0xb9a9c9,.9);scene.add(hemi);
  const lampLight=new THREE.SpotLight(0xffd9a0,0,9,Math.PI/3.2,.7,1.2);lampLight.position.set(2.2,3.7,-4.4);
  lampLight.target.position.set(1.2,2.3,-3.3);set.add(lampLight,lampLight.target);
  const screenLight=new THREE.PointLight(0x9fd0ff,0,6);screenLight.position.set(0,3.4,-3.8);set.add(screenLight);
  const isDark=()=>getComputedStyle(document.documentElement).colorScheme==='dark'||
    (getComputedStyle(document.documentElement).colorScheme!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);
  function applyTheme(){
    const n=isDark();
    renderer.toneMappingExposure=n?1:.92;scene.environmentIntensity=n?.32:.55;
    sun.intensity=n?.7:2.4;sun.color.set(n?0xb9c4ff:0xfff0d6);hemi.intensity=n?.3:.9;
    lampLight.intensity=n?34:0;screenLight.intensity=n?9:0;
    bulb.material.color.set(n?0xfff1c0:0x8a8478);baseMat.color.set(n?0x3a3d50:0xffffff);
    wake();
  }

  // ---- motion: ease towards the pointer, then stop drawing ----
  const cur={y:0,x:0,ex:.35},to={y:0,x:0,ex:.35};
  let raf=0,last=0,visible=true;
  function pose(){
    root.rotation.set(cur.x,cur.y,0);
    for(const [m,a,b] of parts)m.position.y=a+(b-a)*cur.ex;
    gLid.rotation.z=cur.ex*.1;gGps.rotation.y=cur.ex*.3;
  }
  function draw(){pose();renderer.shadowMap.needsUpdate=true;renderer.render(scene,camera)}
  function frame(t){
    raf=0;const k=1-Math.exp(-Math.min(.05,(t-last)/1000||.016)*5);last=t;
    let moving=false;
    for(const p in cur){const d=to[p]-cur[p];if(Math.abs(d)>.0006){cur[p]+=d*k;moving=true}else cur[p]=to[p]}
    draw();
    if(moving&&visible)raf=requestAnimationFrame(frame);
  }
  function wake(){if(!raf&&visible){last=performance.now();raf=requestAnimationFrame(frame)}}

  const on=(t,e,f)=>t.addEventListener(e,f,{passive:true});
  on(window,'pointermove',e=>{
    if(e.pointerType==='touch'||!visible)return;
    const r=host.getBoundingClientRect();
    to.y=clamp((e.clientX-r.left-r.width/2)/innerWidth,-.6,.6)*.48;
    to.x=clamp((e.clientY-r.top-r.height/2)/innerHeight,-.6,.6)*.14;
    to.ex=e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom?1:.35;
    wake();
  });
  on(document.documentElement,'pointerleave',()=>{to.y=to.x=0;to.ex=.35;wake()});
  // touch: drag sideways to turn it (up and down still scrolls the page), tap to open or close the gadget
  let drag=null;
  on(canvas,'pointerdown',e=>{if(e.pointerType==='touch')drag={x:e.clientX,y:to.y,far:0}});
  on(canvas,'pointermove',e=>{
    if(!drag||e.pointerType!=='touch')return;
    const d=e.clientX-drag.x;drag.far=Math.max(drag.far,Math.abs(d));to.y=clamp(drag.y+d*.006,-.3,.7);wake();
  });
  on(canvas,'pointerup',()=>{if(drag&&drag.far<8)to.ex=to.ex>.6?.35:1;drag=null;to.y=0;wake()});
  on(canvas,'pointercancel',()=>{drag=null;to.y=0;wake()});

  new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)wake();else if(raf){cancelAnimationFrame(raf);raf=0}}).observe(host);
  new MutationObserver(applyTheme).observe(document.documentElement,{attributes:true,attributeFilter:['data-mode']});
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyTheme);
  canvas.addEventListener('webglcontextlost',()=>{host.classList.remove('live');canvas.remove()});

  new ResizeObserver(()=>{
    const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
    renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();draw();
  }).observe(host);

  applyTheme();
  renderer.compileAsync(scene,camera).then(()=>{
    host.appendChild(canvas);draw();
    requestAnimationFrame(()=>host.classList.add('live')); // cross-fade from the still image
  });
}

try{start()}catch(e){/* no WebGL: the still image stays */}
const strip=document.getElementById('track');
if(strip)initCards(strip); // the category cards below the hero share this bundle
