// Toys and posters for the home page desk: a GT-R R35 model car, two chibi figures, a little robot and
// three anime-style posters. The characters and poster art are original, drawn here in code.
import * as THREE from 'three';
import {canvasTex} from './studio.js';
import {M,B,C} from './desk-model.js';

const cone=(r,h,m,x,y,z,seg=8)=>{const o=new THREE.Mesh(new THREE.ConeGeometry(r,h,seg),m);o.position.set(x,y,z);o.castShadow=true;return o};
const ball=(r,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;return o};

// ---- Nissan GT-R R35, in metres, nose towards +x (blue with white stripes, like the 50th Anniversary car) ----
export function gtr(){
  const g=new THREE.Group();
  const paint=M(0x1f5fe0,.25),glass=M(0x10131c,.12),black=M(0x15171d,.5),tyre=M(0x1a1b20,.75),rim=M(0xd5dae3,.25),
    white=M(0xffffff,.3),lamp=M(0xf4f8ff,.15,{emissive:0xffffff,emissiveIntensity:.35}),tail=M(0xff2a2a,.3,{emissive:0xff1a1a,emissiveIntensity:.7});
  const mesh=(geo,m)=>{const o=new THREE.Mesh(geo,m);o.castShadow=o.receiveShadow=true;return o};
  // body side profile with wheel arches
  const s=new THREE.Shape();
  s.moveTo(-2.18,.24);s.lineTo(-1.82,.24);s.absarc(-1.38,.34,.43,Math.PI*1.07,-.07*Math.PI,true);
  s.lineTo(.97,.24);s.absarc(1.4,.34,.43,Math.PI*1.07,-.07*Math.PI,true);s.lineTo(2.2,.24);
  s.lineTo(2.3,.5);s.quadraticCurveTo(2.28,.72,2.02,.78);s.quadraticCurveTo(1.5,.92,.95,.96);
  s.lineTo(-1.6,1.06);s.lineTo(-2.2,1.04);s.lineTo(-2.28,.8);s.closePath();
  const bg=new THREE.ExtrudeGeometry(s,{depth:1.66,bevelEnabled:true,bevelSize:.05,bevelThickness:.12,bevelSegments:3,curveSegments:8});
  bg.translate(0,0,-.83);g.add(mesh(bg,paint));
  // cabin: glass wedge that narrows to the roof, with a painted roof panel
  const wedge=(x0,x1,w0,y0,x2,x3,w1,y1)=>{
    const p=[[x0,y0,w0],[x1,y0,w0],[x1,y0,-w0],[x0,y0,-w0],[x2,y1,w1],[x3,y1,w1],[x3,y1,-w1],[x2,y1,-w1]].map(([x,y,z])=>[x,y,z]);
    const f=[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]],v=[];
    for(const [a,b,c,d] of f)v.push(...p[a],...p[b],...p[c],...p[a],...p[c],...p[d]);
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(new Array(v.length/3*2).fill(0),2));geo.computeVertexNormals();return geo};
  g.add(mesh(wedge(-1.85,1.0,.8,.95,-.95,.2,.6,1.36),glass));
  g.add(mesh(wedge(-1.05,.28,.63,1.335,-.92,.14,.57,1.4),paint));
  const bar=(m,a,b,h,w)=>{const p=new THREE.Vector3(...a),q=new THREE.Vector3(...b),o=B(p.distanceTo(q),h,w,m,0,0,0);
    o.position.copy(p).lerp(q,.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(1,0,0),q.sub(p).normalize());g.add(o)};
  for(const z of[-1,1]){bar(paint,[1.0,.96,.79*z],[.2,1.36,.6*z],.05,.06);bar(paint,[-1.85,.98,.78*z],[-.95,1.37,.59*z],.05,.12)} // pillars
  for(const z of[-.2,.2]){ // twin stripes: bonnet (follows its curve), roof, boot
    const at=t=>[(1-t)*(1-t)*.95+2*t*(1-t)*1.5+t*t*2.02,(1-t)*(1-t)*.96+2*t*(1-t)*.92+t*t*.78+.052,z];
    for(let k=0;k<4;k++)bar(white,at(k/4),at((k+1)/4+.01),.02,.22);
    g.add(B(1.02,.02,.22,white,-.39,1.402,z),B(.5,.02,.22,white,-1.94,1.105,z));
  }
  // wheels
  for(const x of[1.4,-1.38])for(const z of[-1,1]){
    const t=C(.36,.36,.3,tyre,x,.36,.82*z,24);t.rotation.x=Math.PI/2;g.add(t);
    const d=C(.26,.26,.02,black,x,.36,.975*z,20);d.rotation.x=Math.PI/2;g.add(d);
    for(let i=0;i<3;i++){const k=B(.5,.06,.03,rim,x,.36,.99*z);k.rotation.z=i*Math.PI/3;g.add(k)}
  }
  // face: big dark grille, swept lamps, splitter
  g.add(B(.08,.34,1.0,black,2.31,.52,0),B(.3,.05,1.8,black,2.2,.2,0),B(.05,.06,1.04,paint,2.33,.6,0));
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(.52,.15),new THREE.MeshStandardMaterial({roughness:.4,map:canvasTex(208,60,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#14161f';c.font='700 40px Geist,system-ui,sans-serif';c.textAlign='center';c.fillText('VROOM',w/2,44,196)})}));
  pl.position.set(2.375,.45,0);pl.rotation.y=Math.PI/2;g.add(pl);
  for(const z of[-1,1]){const l=B(.5,.13,.17,lamp,2.02,.79,.74*z);l.rotation.z=-.3;l.rotation.y=.28*z;g.add(l);g.add(B(.16,.14,.1,paint,.72,1.05,.98*z))}
  // tail: four round lamps and the wing
  for(const z of[-.72,-.42,.42,.72]){const l=C(.125,.125,.05,tail,-2.33,.84,z,18);l.rotation.z=Math.PI/2;g.add(l)}
  g.add(B(.34,.05,1.72,paint,-2.08,1.36,0));for(const z of[-.6,.6])g.add(B(.14,.3,.06,paint,-2.05,1.2,z));
  g.add(B(.2,.16,1.5,black,-2.26,.3,0));
  return g;
}

// ---- chibi figures ----
function chibi({hair,eye,top,bottom,boots,accent,style}){
  const g=new THREE.Group(),skin=M(0xffd9c2,.6),h=M(hair,.45),t=M(top,.55),b=M(bottom,.55),bt=M(boots,.5),ac=M(accent,.45),w=M(0xffffff,.3),e=M(eye,.25),ink=M(0x2a2140,.4);
  g.add(C(.44,.48,.09,M(0xf4f1ea,.4),0,.045,0),C(.445,.445,.02,ac,0,.095,0));
  for(const x of[-.12,.12])g.add(C(.075,.085,.3,skin,x,.3,0,12),C(.1,.11,.17,bt,x,.18,.01,12));
  g.add(C(.14,style==='cat'?.28:.2,.26,b,0,.52,0,16),C(.15,.18,.3,t,0,.73,0,16));
  for(const s of[-1,1]){const a=C(.055,.065,.36,t,.23*s,.72,.03,10);a.rotation.z=s*(style==='cat'&&s>0?2.4:.6);if(style==='cat'&&s>0)a.position.y=.9;g.add(a);
    g.add(ball(.065,skin,style==='cat'&&s>0?.36:.33*s,style==='cat'&&s>0?1.04:.57,.04))}
  g.add(ball(.36,skin,0,1.2,0,1,.94,.95));
  for(const x of[-.14,.14])g.add(ball(.085,ink,x,1.17,.29,.85,1.25,.5),ball(.068,e,x,1.155,.315,.85,1.2,.5),ball(.026,w,x+.022,1.21,.35));
  g.add(ball(.4,h,0,1.27,-.07,1,.96,.95)); // hair cap
  for(let i=0;i<5;i++){const a=(i-2)*.36,f=cone(.11,.3,h,Math.sin(a)*.31,1.38-Math.abs(i-2)*.03,Math.cos(a)*.3,6);f.rotation.set(Math.PI+.25,0,a*.5);g.add(f)} // fringe
  if(style==='cat'){ // cat-ear hairband, short bob
    for(const s of[-1,1]){const k=cone(.12,.26,h,.23*s,1.67,-.02,4);k.rotation.z=-.3*s;const n=cone(.065,.16,ac,.23*s,1.65,.05,4);n.rotation.z=-.3*s;g.add(k,n,ball(.16,h,.33*s,1.06,-.04,.7,1.3,1))}
    g.add(B(.2,.08,.05,ac,0,.84,.16));
  }else{ // swept spikes and a scarf
    for(let i=0;i<8;i++){const a=i/8*Math.PI*2,k=cone(.13,.42,h,Math.cos(a)*.24,1.6,Math.sin(a)*.2-.08,6);k.rotation.set(Math.sin(a)*.8-.2,0,-Math.cos(a)*.8);g.add(k)}
    const sc=new THREE.Mesh(new THREE.TorusGeometry(.17,.07,8,18),ac);sc.position.set(0,.89,0);sc.rotation.x=Math.PI/2;sc.castShadow=true;g.add(sc);
    const tl=B(.13,.5,.05,ac,.26,.8,-.2);tl.rotation.z=.7;g.add(tl);
  }
  return g;
}
export const catGirl=()=>chibi({hair:0xff7eb6,eye:0x7c3aed,top:0xffffff,bottom:0x7c3aed,boots:0x5b2bbd,accent:0xffc83d,style:'cat'});
export const hero=()=>chibi({hair:0xbfd4ff,eye:0x06a6c9,top:0x2563eb,bottom:0xf4f1ea,boots:0xe0483e,accent:0xf0443c,style:'spiky'});
export function robot(){
  const g=new THREE.Group(),a=M(0x2fc4a0,.35),w=M(0xfbf6e9,.4),d=M(0x222838,.35),y=M(0xffb52e,.4),eye=M(0x7ff5ff,.3,{emissive:0x35e0ff,emissiveIntensity:.8});
  for(const s of[-1,1])g.add(B(.2,.16,.3,d,.17*s,.08,.02),B(.13,.2,.14,w,.17*s,.25,0),ball(.12,a,.36*s,.72,0),B(.12,.3,.14,w,.4*s,.5,.02),ball(.09,y,.4*s,.32,.04));
  g.add(B(.5,.46,.36,a,0,.57,0),B(.24,.2,.04,w,0,.6,.19),ball(.05,y,0,.6,.215),ball(.27,w,0,1.0,0,1.15,.85,1),B(.44,.14,.12,d,0,1.0,.22));
  for(const x of[-.1,.1])g.add(ball(.04,eye,x,1.0,.285));
  g.add(C(.015,.015,.2,d,0,1.3,0,6),ball(.045,y,0,1.42,0));
  return g;
}

// ---- posters ----
const poly=(c,col,...p)=>{c.fillStyle=col;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fill()};
const sky=(c,w,h,...s)=>{const g=c.createLinearGradient(0,0,0,h);s.forEach((x,i)=>g.addColorStop(i/(s.length-1),x));c.fillStyle=g;c.fillRect(0,0,w,h)};
const word=(c,t,x,y,size,col)=>{c.fillStyle=col;c.font=`italic 700 ${size}px Geist,system-ui,sans-serif`;c.textAlign='center';c.fillText(t,x,y,340)};
const oval=(c,col,x,y,a,b,r=0)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.fill()};
export const posters={
  // close-up of an original heroine
  star:()=>canvasTex(384,544,(c,w,h)=>{
    sky(c,w,h,'#ffd36b','#ff7eb6','#7c3aed');
    for(let i=0;i<18;i++){const a=i/18*Math.PI*2;poly(c,'#ffffff30',[192,250],[192+Math.cos(a)*500,250+Math.sin(a)*500],[192+Math.cos(a+.16)*500,250+Math.sin(a+.16)*500])}
    oval(c,'#3a1d7a',192,250,152,160);poly(c,'#3a1d7a',[48,230],[28,440],[130,390],[254,390],[356,440],[336,230]);
    poly(c,'#ffffff',[110,470],[150,392],[234,392],[274,470]);c.fillStyle='#ffd9c2';c.fillRect(166,350,52,56);
    oval(c,'#ffe3d1',192,270,108,116);
    for(const s of[-1,1]){const x=192+52*s;oval(c,'#2a2140',x,282,30,42);oval(c,'#06b6d4',x,290,24,32);oval(c,'#a5f3fc',x,306,15,13);oval(c,'#fff',x+8,264,10,13);oval(c,'#ff9db1',192+78*s,330,17,8)}
    c.strokeStyle='#b4455f';c.lineWidth=5;c.lineCap='round';c.beginPath();c.arc(192,338,15,.3,2.84);c.stroke();
    poly(c,'#4c2a9c',[74,250],[96,130],[192,92],[288,130],[310,250],[268,196],[244,250],[214,180],[182,252],[156,182],[120,250],[112,196]);
    word(c,'STARLIGHT',192,520,54,'#fff')}),
  // lone swordsman under a red moon
  blade:()=>canvasTex(384,544,(c,w,h)=>{
    sky(c,w,h,'#101a4a','#3b2a86','#f0564a');oval(c,'#ffe2a8',210,210,128,128);
    poly(c,'#241a55',[0,430],[90,330],[170,410],[270,310],[384,420],[384,544],[0,544]);
    poly(c,'#0e0f24',[0,470],[384,430],[384,544],[0,544]);
    poly(c,'#0e0f24',[170,450],[182,290],[166,250],[214,250],[226,300],[240,446],[214,446],[204,360],[194,450]);oval(c,'#0e0f24',192,226,25,28);
    poly(c,'#0e0f24',[164,222],[158,186],[180,200],[190,176],[202,198],[226,184],[218,224]);
    poly(c,'#f0443c',[176,250],[212,250],[320,226],[300,258],[340,268],[214,272]);
    c.strokeStyle='#e9f1ff';c.lineWidth=7;c.beginPath();c.moveTo(172,306);c.lineTo(62,420);c.stroke();
    word(c,'MOON BLADE',192,518,50,'#ffe2a8')}),
  // night drive
  drift:()=>canvasTex(384,544,(c,w,h)=>{
    sky(c,w,h,'#1b1464','#a21caf','#ff8a3d');
    const g=c.createLinearGradient(0,120,0,350);g.addColorStop(0,'#ffe45c');g.addColorStop(1,'#ff3d81');c.fillStyle=g;c.beginPath();c.arc(192,240,112,0,7);c.fill();
    c.fillStyle='#8f1c9e';for(let i=0;i<5;i++)c.fillRect(70,250+i*21,244,4+i*2);
    poly(c,'#160f3d',[0,330],[384,330],[384,544],[0,544]);poly(c,'#2563eb',[186,330],[198,330],[300,544],[84,544]);poly(c,'#160f3d',[188,330],[196,330],[286,544],[98,544]);
    poly(c,'#f4f6ff',[82,420],[96,384],[128,376],[150,340],[234,340],[256,376],[288,384],[302,420],[298,452],[86,452]);
    poly(c,'#1a2036',[140,374],[158,348],[226,348],[244,374]);c.fillStyle='#1a2036';c.fillRect(84,392,216,24);c.fillRect(94,446,40,20);c.fillRect(250,446,40,20);
    for(const x of[106,136,248,278])oval(c,'#ff2a4a',x,404,11,11);c.fillStyle='#1a2036';c.fillRect(100,322,184,9);c.fillRect(124,326,8,46);c.fillRect(252,326,8,46);
    word(c,'NIGHT DRIFT',192,518,50,'#fff')})
};
export function poster(name,x,y,z,w=1.2){
  const g=new THREE.Group(),h=w*544/384;g.position.set(x,y,z);
  g.add(B(w+.1,h+.1,.05,M(0x23263a,.5),0,0,0));
  const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:posters[name](),roughness:.55}));p.position.z=.031;p.receiveShadow=true;g.add(p);
  return g;
}
// a sticky note for the wall
export function note(lines,col,x,y,z,tilt){
  const map=canvasTex(256,256,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.fillStyle='#0000001a';c.fillRect(0,0,w,34);
    c.fillStyle='#2a2140';c.font='700 74px Geist,system-ui,sans-serif';c.textAlign='center';lines.forEach((t,i)=>c.fillText(t,w/2,128+i*80,226))});
  const o=new THREE.Mesh(new THREE.PlaneGeometry(.86,.86),new THREE.MeshStandardMaterial({map,roughness:.8}));
  o.position.set(x,y,z);o.rotation.z=tilt;o.receiveShadow=true;return o;
}
