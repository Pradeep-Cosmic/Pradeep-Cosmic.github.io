// Shared setup for the interactive 3D scenes (Three.js, bundled in ./vendor, works offline).
//
// The look is built to read like a Blender render rather than a real-time preview:
//  - a procedural photo-studio environment (softboxes + strip lights) for reflections and fill
//  - filmic tone mapping (Khronos PBR Neutral, AgX optional) with a light grade
//  - ground-truth ambient occlusion (GTAO), soft shadows and a subtle bloom on bright emitters
//  - small bevels on box edges so they catch highlights the way modelled objects do
//  - a lens finish: gentle vignette and fine film grain
//  - an optional "Render" mode that path traces the scene progressively (three-gpu-pathtracer),
//    like pressing F12 in Blender with Cycles
// Phones get a lighter version of the same pipeline (half-res AO, fewer samples, capped pixel ratio).
import * as THREE from 'three';
import {OrbitControls} from './vendor/OrbitControls.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {THREE};

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const qs=new URLSearchParams(location.search);
const coarse=matchMedia('(pointer: coarse)').matches;
const mobile=coarse||Math.min(screen.width,screen.height)<700;
// ?q=low|mid|high to force a level (handy for testing)
const QUALITY=qs.get('q')||(mobile?'mid':'high');

// ---------- studio environment ----------
// A big soft room lit by softboxes, rendered once into a cube map. Used for reflections and fill light
// (and handed to the path tracer in Render mode).
function studioScene(warm=0){
  const s=new THREE.Scene();
  const room=new THREE.Mesh(new THREE.SphereGeometry(50,48,24),new THREE.ShaderMaterial({
    side:THREE.BackSide,depthWrite:false,
    uniforms:{top:{value:new THREE.Color(.62,.62,.64)},mid:{value:new THREE.Color(.30,.30,.31)},bot:{value:new THREE.Color(.09,.085,.08)}},
    vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform vec3 top,mid,bot;varying vec3 vP;void main(){float y=vP.y;vec3 c=y>0.?mix(mid,top,smoothstep(0.,.9,y)):mix(mid,bot,smoothstep(0.,.35,-y));gl_FragColor=vec4(c,1.);}'
  }));
  s.add(room);
  const box=(w,h,i,col,pos,look)=>{
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(col).multiplyScalar(i),side:THREE.DoubleSide,toneMapped:false}));
    m.position.set(...pos);m.lookAt(...look);s.add(m);
  };
  const k=new THREE.Color().setHSL(.09,.35*warm,.5).getHex(); // slightly warm key when asked
  box(18,12,5.2,warm?k:0xffffff,[14,18,16],[0,0,0]);        // key softbox, high front-right
  box(10,16,1.8,0xf2f5ff,[-22,8,6],[0,2,0]);                // fill, left
  box(3,26,6.5,0xffffff,[-8,10,-24],[0,4,0]);               // rim strip, back-left
  box(3,26,5.0,0xffffff,[16,10,-20],[0,4,0]);               // rim strip, back-right
  box(26,26,2.6,0xffffff,[0,30,0],[0,0,0]);                 // overhead
  box(40,3,1.2,0xfff4e6,[0,1,30],[0,1,0]);                  // low bounce card, front
  return s;
}

export function stage(o={}){
  const view=document.getElementById('view');
  let renderer;
  try{
    renderer=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
  }catch(e){
    view.innerHTML='<p class="nogl">This scene needs WebGL, which this browser or device has switched off. Try another browser, or enable hardware acceleration.</p>';
    throw e;
  }
  const maxPR=QUALITY==='high'?2:QUALITY==='mid'?1.5:1;
  renderer.setPixelRatio(Math.min(devicePixelRatio,maxPR));
  // Khronos PBR Neutral: filmic highlight roll-off like Blender's AgX/Filmic, but it keeps brand colours true
  renderer.toneMapping=o.toneMapping==='agx'?THREE.AgXToneMapping:THREE.NeutralToneMapping;
  const EXPO=o.toneMapping==='agx'?1.25:.9; // keep each scene's own exposure values meaningful
  renderer.toneMappingExposure=(o.exposure??1)*EXPO;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
  view.appendChild(renderer.domElement);

  const scene=new THREE.Scene();
  scene.background=new THREE.Color(o.bg||'#0a0b0f');
  const cubeRT=new THREE.WebGLCubeRenderTarget(256,{type:THREE.HalfFloatType,generateMipmaps:false});
  new THREE.CubeCamera(.1,100,cubeRT).update(renderer,studioScene(o.warm||0));
  const pm=new THREE.PMREMGenerator(renderer);
  const envTex=pm.fromCubemap(cubeRT.texture).texture;
  scene.environment=envTex;
  scene.environmentIntensity=o.env??.6;

  const camera=new THREE.PerspectiveCamera(o.fov||38,1,.1,o.far||200);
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
  controls.addEventListener('end',()=>{if(!reduce&&o.autoRotate&&!rendering){resume=setTimeout(()=>controls.autoRotate=true,4000)}});

  // scene scale drives AO radius and bevel size
  const scale=camera.position.distanceTo(controls.target);

  // ---------- post-processing ----------
  const rt=new THREE.WebGLRenderTarget(1,1,{type:THREE.HalfFloatType,samples:QUALITY==='high'?4:2});
  const composer=new EffectComposer(renderer,rt);
  composer.addPass(new RenderPass(scene,camera));
  let ao=null;
  if(QUALITY!=='low'&&o.ao!==false){
    ao=new GTAOPass(scene,camera,1,1);
    ao.output=GTAOPass.OUTPUT.Default;
    ao.blendIntensity=o.aoIntensity??.85;
    ao.updateGtaoMaterial({radius:o.aoRadius??scale*.045,distanceExponent:1.6,thickness:1,scale:1,samples:QUALITY==='high'?16:8,distanceFallOff:1,screenSpaceRadius:false});
    ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:QUALITY==='high'?6:4,rings:2,samples:QUALITY==='high'?16:8});
    // keep see-through things (steam, glass, light rings) out of the occlusion pass
    const ov=ao._overrideVisibility.bind(ao);
    ao._overrideVisibility=function(){ov();this.scene.traverse(ob=>{
      if(!ob.isMesh||!ob.visible)return;const m=ob.material;if(Array.isArray(m))return;
      if(ob.userData.noAO||(m.transparent&&m.opacity<.95)||m.transmission>0||(!m.depthWrite)){ob.visible=false;this._visibilityCache.push(ob)}
    })};
    // AO at reduced resolution on phones: same look, far less work
    if(QUALITY!=='high'){const ss=ao.setSize.bind(ao);ao.setSize=(w,h)=>ss(Math.max(1,w*.5|0),Math.max(1,h*.5|0))}
    composer.addPass(ao);
  }
  const bloom=new UnrealBloomPass(new THREE.Vector2(256,256),o.bloom??.35,.5,o.bloomThreshold??2.4);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const lens=new ShaderPass({
    uniforms:{tDiffuse:{value:null},time:{value:0},vig:{value:o.vignette??.22},grain:{value:o.grain??.022},sat:{value:o.saturation??.9},contrast:{value:o.contrast??1.0}},
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`uniform sampler2D tDiffuse;uniform float time,vig,grain,sat,contrast;varying vec2 vUv;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec4 c=texture2D(tDiffuse,vUv);
        float l=dot(c.rgb,vec3(.2126,.7152,.0722));c.rgb=mix(vec3(l),c.rgb,sat);       // light grade
        c.rgb=(c.rgb-.5)*contrast+.5;
        vec2 d=vUv-.5;c.rgb*=1.-vig*smoothstep(.25,.85,dot(d,d)*2.2);                      // lens falloff
        c.rgb+=(h(vUv*vec2(1733.,977.)+time)-.5)*grain;                                    // film grain
        gl_FragColor=vec4(clamp(c.rgb,0.,1.),c.a);}`
  });
  composer.addPass(lens);

  function resize(){
    const w=view.clientWidth||innerWidth,h=view.clientHeight||innerHeight;
    renderer.setSize(w,h,false);renderer.domElement.style.width='100%';renderer.domElement.style.height='100%';
    composer.setPixelRatio(renderer.getPixelRatio());composer.setSize(w,h);
    bloom.setSize(w*.5,h*.5);
    camera.aspect=w/h;
    // keep the subject in frame on narrow (portrait) screens
    camera.fov=(o.fov||38)*(w/h<1?1.0+(1-w/h)*.9:1);
    camera.updateProjectionMatrix();
    if(rendering&&pt){pt.updateCamera()}
  }

  // ---------- light + material polish ----------
  // Runs over the scene after it is built (and again when scenes add objects later).
  const done=new WeakSet(),geoCache=new Map();
  const bevelMax=o.bevel??scale*.004;
  function polish(){
    scene.traverse(ob=>{
      if(done.has(ob))return;done.add(ob);
      if(ob.isLight&&ob.castShadow&&ob.shadow){
        const sh=ob.shadow;
        if(sh.radius<=1)sh.radius=o.shadowSoftness??(QUALITY==='high'?5:3.5);
        if(!sh.normalBias)sh.normalBias=scale*.0015;
        if(QUALITY!=='high'&&sh.mapSize.x>1024)sh.mapSize.set(1024,1024);
        return;
      }
      if(!ob.isMesh)return;
      const g=ob.geometry,m=ob.material;
      // bevel plain boxes so edges catch light like modelled objects do
      if(o.bevel!==0&&g&&g.type==='BoxGeometry'&&!Array.isArray(m)&&!(m&&m.map)&&!ob.userData.noBevel){
        const {width:w,height:h,depth:d}=g.parameters;
        const r=Math.min(bevelMax,Math.min(w,h,d)*.22);
        if(r>1e-4){
          const key=[w,h,d,r.toFixed(4)].join('|');
          let rg=geoCache.get(key);
          if(!rg){rg=new RoundedBoxGeometry(w,h,d,QUALITY==='high'?3:2,r);geoCache.set(key,rg)}
          ob.geometry=rg;
        }
      }
      if(m&&!Array.isArray(m)&&m.isMeshStandardMaterial&&!m.userData.polished){
        m.userData.polished=true;
        // a perfectly matte surface looks like CG; real paint and plastic keep a soft sheen
        if(m.roughness>.92)m.roughness=.88;
        m.envMapIntensity=m.envMapIntensity??1;
      }
    });
  }

  // ---------- path traced Render mode ----------
  let pt=null,rendering=false,ptLoading=false,swapped=[],savedEnv=null,savedEnvI=1,chip=null;
  async function startRender(){
    if(rendering||ptLoading)return;
    ptLoading=true;setChip('Loading the renderer…');
    try{
      await import('./vendor/pathtracer/compat.js');
      const {WebGLPathTracer}=await import('three-gpu-pathtracer');
      if(!pt){
        pt=new WebGLPathTracer(renderer);
        pt.renderScale=QUALITY==='high'?1:.6;
        pt.tiles.set(QUALITY==='high'?2:3,QUALITY==='high'?2:3);
        pt.minSamples=3;pt.fadeDuration=400;pt.renderDelay=60;
        pt.bounces=QUALITY==='high'?6:4;pt.transmissiveBounces=8;
        pt.filterGlossyFactor=.5;
        pt.dynamicLowRes=true;pt.lowResScale=.25;
        pt.rasterizeSceneCallback=()=>composer.render();
      }
      // screens and glowing bits use unlit materials; give the path tracer an emissive equivalent
      scene.traverse(ob=>{
        if(ob.isMesh&&ob.material&&ob.material.isMeshBasicMaterial&&ob.visible){
          const b=ob.material;
          const e=new THREE.MeshStandardMaterial({color:0x000000,emissive:b.color,emissiveMap:b.map||null,emissiveIntensity:b.toneMapped===false?1.4:1,transparent:b.transparent,opacity:b.opacity,side:b.side,depthWrite:b.depthWrite});
          swapped.push([ob,b]);ob.material=e;
          if(b.transparent&&b.opacity<.6)ob.visible=false,swapped[swapped.length-1].push('hid');
        }
      });
      // path tracing has no hemisphere lights: lean on the studio a little more instead
      savedEnv=scene.environment;savedEnvI=scene.environmentIntensity;
      let hemi=0;scene.traverse(ob=>{if(ob.isHemisphereLight&&ob.visible)hemi+=ob.intensity});
      scene.environment=cubeRT.texture;scene.environmentIntensity=savedEnvI+hemi*.45;
      rendering=true;controls.autoRotate=false;
      document.body.classList.add('rendering');
      // let the chip paint before the scene is packed for the GPU (takes a moment on big scenes)
      await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,30)));
      if(!rendering)return;
      pt.setScene(scene,camera);
      setChip('Rendering…');
    }catch(e){
      console.error(e);stopRender();setChip('Render mode is not supported on this device',2600);
    }finally{ptLoading=false}
    updateBtn();
  }
  function stopRender(){
    if(!rendering&&!swapped.length)return;
    rendering=false;
    for(const [ob,b,hid] of swapped){ob.material.dispose();ob.material=b;if(hid)ob.visible=true}
    swapped=[];
    if(savedEnv){scene.environment=savedEnv;scene.environmentIntensity=savedEnvI;savedEnv=null}
    document.body.classList.remove('rendering');
    setChip(null);updateBtn();
  }
  function setChip(txt,ttl){
    if(!chip){chip=document.createElement('div');chip.className='render-chip';document.body.appendChild(chip)}
    chip.textContent=txt||'';chip.classList.toggle('show',!!txt);
    if(ttl)setTimeout(()=>chip.classList.remove('show'),ttl);
  }
  let rbtn=null;
  function updateBtn(){if(rbtn){rbtn.classList.toggle('on',rendering);rbtn.textContent=rendering?'Exit render':'Render'}}
  const tr=document.querySelector('.top-right');
  if(tr&&o.render!==false){
    rbtn=document.createElement('button');rbtn.className='btn render-btn';rbtn.id='renderBtn';
    rbtn.title='Path trace this view, like a Blender Cycles render';
    rbtn.onclick=()=>rendering?stopRender():startRender();
    tr.insertBefore(rbtn,tr.querySelector('#shot')||null);updateBtn();
  }
  // changing the scene from its own controls goes back to the live view
  document.addEventListener('click',e=>{if(rendering&&e.target.closest('.panel,.labels,.info'))stopRender()},true);
  document.addEventListener('input',e=>{if(rendering&&e.target.closest('.panel'))stopRender()},true);
  addEventListener('keydown',e=>{if(e.key==='Escape'&&rendering)stopRender()});
  controls.addEventListener('change',()=>{if(rendering&&pt){pt.updateCamera()}});

  new ResizeObserver(resize).observe(view);resize();

  const frames=[];const timer=new THREE.Timer();timer.connect?.(document);
  let polishTick=0,last=performance.now();
  const api={THREE,renderer,scene,camera,controls,view,reduce,composer,quality:QUALITY,expo:EXPO,
    get rendering(){return rendering},get samples(){return pt&&rendering?pt.samples:0},
    startRender,stopRender,polish,
    onFrame:f=>frames.push(f),
    tick(dt=.016){
      if(polishTick++%45===0)polish();
      controls.update();
      if(rendering&&pt){
        pt.renderSample();
        const n=Math.floor(pt.samples);
        if(chip&&!ptLoading)chip.textContent=pt.isCompiling?'Preparing the render…':`Rendering · ${n} sample${n===1?'':'s'}${n>=(QUALITY==='high'?256:96)?' · done':''}`;
        if(pt.samples>=(QUALITY==='high'?256:96))pt.pausePathTracing=true;else pt.pausePathTracing=false;
        return;
      }
      const t=timer.getElapsed();for(const f of frames)f(dt,t);
      lens.uniforms.time.value=(t*7.13)%100;
      composer.render(dt);
    },
    shot(name){
      if(!rendering)composer.render();
      renderer.domElement.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=(name||'scene')+(rendering?'-render':'')+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)});
    }};
  renderer.setAnimationLoop(()=>{timer.update();const dt=Math.min(.05,timer.getDelta());api.tick(dt)});
  window.__stage=api;
  return api;
}

// Fade the edge of a round floor into the background, like a seamless studio sweep.
export function softFloor(mesh,inner=.55){
  const t=canvasTex(256,256,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'#fff');g.addColorStop(inner,'#fff');g.addColorStop(1,'#000');c.fillStyle=g;c.fillRect(0,0,w,h)},false);
  mesh.material.alphaMap=t;mesh.material.transparent=true;mesh.material.depthWrite=true;mesh.userData.noAO=false;mesh.material.needsUpdate=true;
  return mesh;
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
