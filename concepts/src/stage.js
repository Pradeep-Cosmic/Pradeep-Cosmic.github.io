// Shared 3D stage for the concept landing pages.
// One transparent canvas is fixed over the page. Each [data-slot] in the markup says where the object should
// be and which pose it takes; between slots the object travels (wide screens) or tucks away and returns (phones).
// The object is drawn in a square viewport, so a slot, its still image and the live scene always line up.
import * as THREE from 'three';
import {studioScene} from '../../play/3d/studio.js';

const BLEED=1.5;                       // the drawn square is 1.5 x the slot, so parts can fly past its edges
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);

export function createStage({canvas,poses,span=3,fov=22,cam=[0,.28,1],exposure=1,env=.6,warm=0,build}){
  const phone=()=>innerWidth<=760;
  const small=matchMedia('(pointer: coarse)').matches||Math.min(screen.width,screen.height)<700;
  // a slow software renderer counts as "no WebGL": the still images are the better experience there
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance',failIfMajorPerformanceCaveat:true});
  let dpr=Math.min(devicePixelRatio,small?1.5:1.75);
  renderer.toneMapping=THREE.NeutralToneMapping;renderer.toneMappingExposure=exposure;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.autoClear=false;

  const scene=new THREE.Scene();
  const rt=new THREE.WebGLCubeRenderTarget(small?128:256,{type:THREE.HalfFloatType,generateMipmaps:false});
  new THREE.CubeCamera(.1,100,rt).update(renderer,studioScene(warm));
  const pm=new THREE.PMREMGenerator(renderer);scene.environment=pm.fromCubemap(rt.texture).texture;scene.environmentIntensity=env;
  pm.dispose();rt.dispose();

  const camera=new THREE.PerspectiveCamera(fov,1,.1,100);
  const dist=span*BLEED/2/Math.tan(fov*Math.PI/360);
  const dir=new THREE.Vector3(...cam).normalize();
  const root=new THREE.Group();scene.add(root);
  const world=build({THREE,scene,root,renderer,small});

  const slots=[...document.querySelectorAll('[data-slot]')];
  const st={t:0,dt:0,mix:0,a:0,b:0,px:0,py:0,spin:0,vspin:0,intro:0,v:k=>lerp(poses[st.a][k]??0,poses[st.b][k]??0,st.mix)};
  let W=0,H=0,tx=0,ty=0,paused=false,raf=0,last=0,slow=0,frames=0;

  function size(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(w!==W||h!==H){W=w;H=h;renderer.setPixelRatio(dpr);renderer.setSize(W,H,false)}
  }
  function shot(cx,cy,s){            // draw the scene centred on a screen point
    const z=st.v('zoom')||1;
    camera.position.copy(dir).multiplyScalar(dist/z);camera.lookAt(0,0,0);
    const q=s*BLEED;
    renderer.setViewport(cx-q/2,H-cy-q/2,q,q);renderer.render(scene,camera);
  }
  function frame(now){
    raf=0;const dt=Math.min(.05,(now-last)/1000||.016);last=now;
    size();
    // where are we between slots?
    const r=slots.map(s=>s.getBoundingClientRect()),mid=innerHeight*(phone()?.36:.5),c=r.map(q=>q.top+q.height/2);
    let a=0;while(a<slots.length-1&&c[a+1]<=mid)a++;
    const b=Math.min(a+1,slots.length-1),raw=b===a?0:clamp((mid-c[a])/(c[b]-c[a]),0,1);
    let cx,cy,s,pop=1;
    if(phone()){
      const n=raw<.5?a:b;st.a=st.b=n;st.mix=0;cx=r[n].left+r[n].width/2;cy=c[n];s=r[n].width;
      pop=n===0&&raw===0?1:ease(clamp((Math.abs(raw-.5)-.02)/.16,0,1));
      if(slots.length===1)pop=1;
    }else{
      const m=ease(clamp((raw-.22)/.56,0,1));st.a=a;st.b=b;st.mix=m;
      cx=lerp(r[a].left+r[a].width/2,r[b].left+r[b].width/2,m);cy=lerp(c[a],c[b],m);s=lerp(r[a].width,r[b].width,m);
    }
    st.dt=dt;st.t+=dt;st.intro=Math.min(1,st.intro+dt*1.1);
    const k=1-Math.exp(-dt*5);st.px+=(tx-st.px)*k;st.py+=(ty-st.py)*k;
    if(!grab)st.spin+=st.vspin*dt;st.vspin*=Math.exp(-dt*2.2);
    root.scale.setScalar(Math.max(.0001,pop*(1-Math.pow(1-st.intro,4)*.35)));
    renderer.setViewport(0,0,W,H);renderer.clear();
    const q=s*BLEED/2,seen=pop>.001&&cy+q>0&&cy-q<H;
    world.update(st);
    if(seen)shot(cx,cy,s);
    // keep it smooth: drop the resolution on machines that struggle
    if(++frames>20&&dt>.03)slow++;else slow=Math.max(0,slow-.5);
    if(slow>24&&dpr>1){dpr=1;W=0;slow=0}
    if(!paused&&!document.hidden)raf=requestAnimationFrame(frame);
  }
  const wake=()=>{if(!raf&&!paused){last=performance.now();raf=requestAnimationFrame(frame)}};

  // ---- pointer: lean towards the cursor, drag sideways to spin, tap to poke ----
  let grab=null;const ray=new THREE.Raycaster();
  addEventListener('pointermove',e=>{
    if(e.pointerType!=='touch'){tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1}
    if(!grab)return;
    const dx=e.clientX-grab.x;grab.x=e.clientX;grab.far+=Math.abs(dx);
    st.spin+=dx*.008;st.vspin=st.vspin*.6+dx*.008/.016*.4;
  },{passive:true});
  for(const s of slots){
    s.addEventListener('pointerdown',e=>{if(e.button)return;grab={x:e.clientX,far:0,s};st.vspin=0});
    s.addEventListener('dragstart',e=>e.preventDefault());
  }
  addEventListener('pointerup',e=>{
    if(!grab)return;const g=grab;grab=null;
    if(g.far>6||!world.tap)return;
    const q=g.s.getBoundingClientRect(),n=q.width*BLEED/2;
    ray.setFromCamera(new THREE.Vector2((e.clientX-q.left-q.width/2)/n,-(e.clientY-q.top-q.height/2)/n),camera);
    world.tap(ray);
  });
  addEventListener('pointercancel',()=>{grab=null});
  document.addEventListener('visibilitychange',wake);
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();paused=true;document.documentElement.classList.remove('live')});
  addEventListener('resize',()=>{if(paused){paused=false;wake();paused=true}});
  addEventListener('scroll',()=>{if(paused){paused=false;wake();paused=true}},{passive:true});

  return {
    world,start(){wake()},
    pause(v){paused=v;wake()},
    // one square picture of a pose, used by tools/concept_stills.js to make the fallback images
    still(i,px,time=1.2){
      paused=true;cancelAnimationFrame(raf);raf=0;renderer.setPixelRatio(1);renderer.setSize(px,px,false);W=H=px;
      Object.assign(st,{a:i,b:i,mix:0,px:0,py:0,spin:0,vspin:0,intro:1,dt:.016});root.scale.setScalar(1);
      for(let n=0;n<240;n++){st.t=time;world.update(st)}
      renderer.setViewport(0,0,px,px);renderer.clear();shot(px/2,px/2,px/BLEED);
      return canvas.toDataURL('image/png');
    }
  };
}

// Many small coloured parts baked into one mesh: a single draw call instead of hundreds.
export class Kit{
  constructor(){this.p=[];this.n=[];this.c=[];this.m=new THREE.Matrix4();this.stack=[]}
  push(m){this.stack.push(this.m.clone());this.m.multiply(m);return this}
  pop(){this.m=this.stack.pop();return this}
  at(x,y,z,s=1,ry=0,rx=0,rz=0){
    const k=Array.isArray(s)?new THREE.Vector3(...s):new THREE.Vector3(s,s,s);
    return new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),k);
  }
  add(geo,color,x=0,y=0,z=0,s=1,ry=0,rx=0,rz=0){
    const g=(geo.index?geo.toNonIndexed():geo.clone()).applyMatrix4(this.m.clone().multiply(this.at(x,y,z,s,ry,rx,rz)));
    const col=new THREE.Color(color),k=g.attributes.position.count,a=new Float32Array(k*3);
    for(let i=0;i<k;i++)col.toArray(a,i*3);
    this.p.push(g.attributes.position.array);this.n.push(g.attributes.normal.array);this.c.push(a);return this;
  }
  mesh(opt={}){
    const join=a=>{const o=new Float32Array(a.reduce((n,x)=>n+x.length,0));let i=0;for(const x of a){o.set(x,i);i+=x.length}return new THREE.BufferAttribute(o,3)};
    const g=new THREE.BufferGeometry();g.setAttribute('position',join(this.p));g.setAttribute('normal',join(this.n));g.setAttribute('color',join(this.c));
    const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7,...opt}));m.castShadow=m.receiveShadow=true;return m;
  }
}
export {THREE,clamp,lerp,ease};
