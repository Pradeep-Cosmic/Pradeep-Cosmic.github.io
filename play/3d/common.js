// Shared setup for the interactive 3D scenes (Three.js, bundled in ./vendor, works offline).
import * as THREE from 'three';
import {OrbitControls} from './vendor/OrbitControls.js';
import {RoomEnvironment} from './vendor/RoomEnvironment.js';
export {THREE};

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

export function stage(o={}){
  const view=document.getElementById('view');
  let renderer;
  try{
    renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
  }catch(e){
    view.innerHTML='<p class="nogl">This scene needs WebGL, which this browser or device has switched off. Try another browser, or enable hardware acceleration.</p>';
    throw e;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=o.exposure??1;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  view.appendChild(renderer.domElement);

  const scene=new THREE.Scene();
  scene.background=new THREE.Color(o.bg||'#0a0b0f');
  const pm=new THREE.PMREMGenerator(renderer);
  scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
  scene.environmentIntensity=o.env??.6;

  const camera=new THREE.PerspectiveCamera(o.fov||38,1,.1,200);
  camera.position.set(...(o.pos||[5,4,7]));
  const controls=new OrbitControls(camera,renderer.domElement);
  controls.target.set(...(o.target||[0,0,0]));
  controls.enableDamping=true;controls.dampingFactor=.07;
  controls.minDistance=o.minD||3;controls.maxDistance=o.maxD||20;
  controls.maxPolarAngle=o.maxPolar??Math.PI*.52;
  controls.autoRotate=!reduce&&!!o.autoRotate;controls.autoRotateSpeed=o.autoRotate||0;
  controls.update();
  // stop auto-rotate while the user drags, resume after a pause
  let resume;
  controls.addEventListener('start',()=>{controls.autoRotate=false;clearTimeout(resume)});
  controls.addEventListener('end',()=>{if(!reduce&&o.autoRotate){resume=setTimeout(()=>controls.autoRotate=true,4000)}});

  function resize(){
    const w=view.clientWidth||innerWidth,h=view.clientHeight||innerHeight;
    renderer.setSize(w,h,false);renderer.domElement.style.width='100%';renderer.domElement.style.height='100%';
    camera.aspect=w/h;
    // keep the subject in frame on narrow (portrait) screens
    camera.fov=(o.fov||38)*(w/h<1?1.0+(1-w/h)*.9:1);
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(view);resize();

  const frames=[];const clock=new THREE.Clock();
  const api={THREE,renderer,scene,camera,controls,view,reduce,
    onFrame:f=>frames.push(f),
    tick(dt=.016){controls.update();const t=clock.elapsedTime;for(const f of frames)f(dt,t);renderer.render(scene,camera)},
    shot(name){
      renderer.render(scene,camera);
      renderer.domElement.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=(name||'scene')+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)});
    }};
  renderer.setAnimationLoop(()=>{const dt=Math.min(.05,clock.getDelta());clock.elapsedTime;api.tick(dt)});
  window.__stage=api;
  return api;
}

// Floating HTML labels pinned to 3D points
export class Labels{
  constructor(api,host){this.api=api;this.host=host;this.items=[];api.onFrame(()=>this.update())}
  add(anchor,html,onClick){
    const el=document.createElement('button');el.className='label';el.innerHTML=html;
    if(onClick)el.onclick=onClick;this.host.appendChild(el);
    const it={anchor,el,on:1};this.items.push(it);return it;
  }
  update(){
    const {camera}=this.api,w=this.api.view.clientWidth,h=this.api.view.clientHeight,v=new THREE.Vector3();
    for(const it of this.items){
      it.anchor.getWorldPosition(v);v.project(camera);
      const x=(v.x*.5+.5)*w,y=(-v.y*.5+.5)*h;
      it.el.style.transform=`translate(${x}px,${y}px) translate(8px,-50%)`;
      it.el.style.opacity=v.z>1?0:it.on;
      it.el.style.pointerEvents=it.on>.5?'auto':'none';
    }
  }
}

// ---- small geometry helpers ----
export function rrShape(w,d,r){
  const s=new THREE.Shape(),x=-w/2,y=-d/2;
  s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);
  s.lineTo(x+w,y+d-r);s.absarc(x+w-r,y+d-r,r,0,Math.PI/2);
  s.lineTo(x+r,y+d);s.absarc(x+r,y+d-r,r,Math.PI/2,Math.PI);
  s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);
  return s;
}
// rounded-rectangle slab lying flat, centred on origin, height h, optional hole
export function slab(w,d,h,r,{hole=null,bevel=0}={}){
  const s=rrShape(w,d,r);
  if(hole){const p=rrShape(hole.w,hole.d,hole.r);s.holes.push(p)}
  const g=new THREE.ExtrudeGeometry(s,{depth:h-bevel*2,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3,curveSegments:10});
  g.rotateX(-Math.PI/2);g.translate(0,bevel,0);g.translate(0,-h/2,0);
  return g;
}
export function canvasTex(w,h,draw,srgb=true){
  const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;
}
