// The designer's desk: desk, monitor, half-open gadget, figure, sketchbook, mug and lamp.
// Used by designers-desk.html (inside its room) and by hero-desk.js (floating in the home page hero).
import * as THREE from 'three';
import {canvasTex} from './studio.js';

// ---- helpers ----
export const M=(c,r=.75,extra={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,...extra});
export const B=(w,h,d,m,x,y,z,sh=true)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=sh;o.receiveShadow=true;return o};
export const C=(rt,rb,h,m,x,y,z,seg=24)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;return o};
const Sp=(r,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,24,18),m);o.position.set(x,y,z);o.castShadow=true;return o};
const BR=['#8a61a8','#7bb6df','#a3ca49','#eacc39','#f7902e','#da434b'];

// ---- textures ----
export function hexMark(c,cx0,cy0,R,r){const v=(RR,k)=>{const a=(-90+60*k)*Math.PI/180;return [cx0+RR*Math.cos(a),cy0+RR*Math.sin(a)]};
  const cols=['#8a61a8','#da434b','#f7902e','#eacc39','#a3ca49','#7bb6df'];
  cols.forEach((col,k)=>{const q=[v(R,k),v(R,(k+1)%6),v(r,(k+1)%6),v(r,k)];c.beginPath();c.moveTo(...q[0]);q.slice(1).forEach(p=>c.lineTo(...p));c.closePath();c.fillStyle=col;c.fill()})}
// what the monitor shows by default; pass another texture maker to buildDesk to change it
const brandScreen=()=>canvasTex(1024,600,(c,w,h)=>{
  c.fillStyle='#14161f';c.fillRect(0,0,w,h);
  c.fillStyle='#1d2030';c.fillRect(0,0,w,46);c.fillStyle='#ff5f57';c.beginPath();c.arc(24,23,8,0,7);c.fill();c.fillStyle='#febc2e';c.beginPath();c.arc(50,23,8,0,7);c.fill();c.fillStyle='#28c840';c.beginPath();c.arc(76,23,8,0,7);c.fill();
  c.fillStyle='#8b90a0';c.font='600 18px system-ui,sans-serif';c.fillText('Brand board · Paramantra',130,30);
  c.fillStyle='#fff';hexMark(c,230,300,120,72);
  c.fillStyle='#e8e9ee';c.font='300 64px system-ui,sans-serif';c.fillText('PARAMANTRA',380,300);
  c.fillStyle='#8b90a0';c.font='600 20px system-ui,sans-serif';c.fillText('Colour system  ·  Logo  ·  Type',384,345);
  BR.forEach((col,i)=>{c.fillStyle=col;c.beginPath();c.roundRect?c.roundRect(384+i*96,390,84,84,14):c.rect(384+i*96,390,84,84);c.fill()});
  c.fillStyle='#8b90a0';c.font='600 15px ui-monospace,Consolas,monospace';BR.forEach((col,i)=>c.fillText(col,388+i*96,498));
  const g=c.createLinearGradient(40,0,w-40,0);BR.forEach((col,i)=>g.addColorStop(i/5,col));c.fillStyle=g;c.fillRect(40,540,w-80,10);
});
const sketchTex=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#fffdf6';c.fillRect(0,0,w,h);c.strokeStyle='#2b2f4a';c.lineWidth=3;c.lineCap='round';
  // gadget thumbnails
  const box=(x,y,ww,hh)=>{c.strokeRect(x,y,ww,hh)};box(40,50,150,100);box(60,70,40,30);c.beginPath();c.arc(150,100,14,0,7);c.stroke();
  c.beginPath();c.moveTo(220,70);c.lineTo(330,70);c.lineTo(350,150);c.lineTo(200,150);c.closePath();c.stroke();
  for(let i=0;i<6;i++){c.beginPath();c.moveTo(60+i*70,230);c.lineTo(100+i*70,200);c.lineTo(140+i*70,230);c.stroke()}
  c.strokeStyle='#f7902e';c.beginPath();c.moveTo(40,300);c.bezierCurveTo(120,250,200,380,300,300);c.stroke();
  c.strokeStyle='#7bb6df';c.beginPath();c.moveTo(40,340);c.bezierCurveTo(120,290,200,420,300,340);c.stroke();
  c.fillStyle='#8a61a8';c.font='italic 22px Georgia,serif';c.fillText('exploded view?',60,430);c.fillText('hex + gradient',300,470)});

export function buildDesk(root,screen=brandScreen){
// ---- desk ----
const wood=M(0xd9a05f,.6),legM=M(0x2b3245,.5);
root.add(B(7,.22,2.8,wood,0,2.2,-3.9));
for(const [x,z] of[[-3.3,-2.7],[3.3,-2.7],[-3.3,-5.1],[3.3,-5.1]])root.add(B(.2,2.1,.2,legM,x,1.05,z));
root.add(B(6.6,.12,2.4,M(0xb9814c,.7),0,1.5,-3.9));
root.add(B(1.4,.7,.9,M(0x7bb6df),-2.3,1.0,-4.4));
// monitor
const mon=new THREE.Group();root.add(mon);
mon.add(B(2.9,1.75,.14,M(0x1b1d28,.4),0,3.55,-4.7),C(.1,.18,.9,M(0x2b3245,.4),0,2.7,-4.75),B(1,.06,.5,M(0x2b3245,.4),0,2.34,-4.7));
const scr=new THREE.Mesh(new THREE.PlaneGeometry(2.68,1.57),new THREE.MeshBasicMaterial({map:screen(),toneMapped:false}));scr.position.set(0,3.55,-4.62);mon.add(scr);
// keyboard + mouse
root.add(B(1.7,.07,.55,M(0xf4f1ea,.6),-.1,2.35,-3.5),B(.3,.06,.45,M(0xf4f1ea,.6),1.2,2.35,-3.5));
for(let i=0;i<5;i++)for(let j=0;j<12;j++)root.add(B(.11,.025,.075,M(0xd7d2c4,.6),-.8+j*.135,2.4,-3.65+i*.1,false));

// ---- gadget: GPS tracker mid-teardown ----
const gad=new THREE.Group();gad.position.set(2.2,2.31,-3.3);gad.rotation.y=-.35;root.add(gad);
const gBase=B(1.5,.14,1.0,M(0xd9dee8,.5),0,.07,0);gad.add(gBase);
const gBoard=B(1.2,.05,.8,M(0x3ddc84,.5),0,.2,0);gad.add(gBoard);
for(let i=0;i<3;i++)gBoard.add(B(.2,.05,.14,M(0xfff4d6,.5),-.35+i*.35,.05,-.12));
const gGps=B(.4,.08,.4,M(0x2b2f4a,.4),-.3,.3,.05);gGps.add(B(.24,.03,.24,M(0xfff4d6,.4),0,.05,0));gad.add(gGps);
const gBatt=B(.7,.1,.34,M(0x3a86ff,.4),.3,.32,.18);gBatt.add(B(.06,.06,.14,M(0xffd23f,.4),.38,0,0));gad.add(gBatt);
const gLid=B(1.5,.14,1.0,new THREE.MeshStandardMaterial({color:0x7bb6df,roughness:.2,transparent:true,opacity:.78}),0,.5,0);gad.add(gLid);
const parts=[[gBoard,.2,.55],[gGps,.3,1.05],[gBatt,.32,1.0],[gLid,.5,1.75]];
// screws + screwdriver on desk
for(const [x,z] of[[3.0,-2.9],[3.2,-3.1],[2.9,-2.7]])root.add(C(.06,.06,.03,M(0xc9ced9,.3),x,2.325,z,12));
const sd=new THREE.Group();sd.position.set(1.4,2.37,-2.7);sd.rotation.y=.8;sd.add(C(.07,.07,.5,M(0xda434b,.5),0,0,0));sd.children[0].rotation.z=Math.PI/2;const sh=C(.025,.025,.5,M(0xc9ced9,.3),.5,0,0);sh.rotation.z=Math.PI/2;sd.add(sh);root.add(sd);

// ---- figure (original dark-fantasy hero, chibi) ----
const fig=new THREE.Group();fig.position.set(-2.7,2.31,-3.5);fig.scale.setScalar(.8);root.add(fig);
const skin=M(0xf1d6c4,.6),coat=M(0x1b1d2e,.5),hair=M(0x0e0f18,.5);
fig.add(C(.5,.55,.1,M(0x2b3245,.4),0,.05,0));
const body=C(.34,.42,.9,coat,0,.62,0);fig.add(body);
fig.add(Sp(.38,skin,0,1.4,0));
for(let i=0;i<7;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(.12,.38,6),hair);const a=-1.2+i*.4;h.position.set(Math.sin(a)*.3,1.72,Math.cos(a)*.1-.05);h.rotation.set(-.3,0,-a*.5);h.castShadow=true;fig.add(h)}
fig.add(Sp(.36,hair,0,1.52,-.08));
const eyeM=new THREE.MeshBasicMaterial({color:0xb36cff});for(const x of[-.14,.14]){const e=new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),eyeM);e.position.set(x,1.4,.33);fig.add(e)}
const blade=B(.06,.9,.03,M(0xdfe6f5,.2),.42,.7,.1);blade.rotation.z=-.5;fig.add(blade);
const aura=new THREE.PointLight(0xb36cff,0,3);aura.position.set(0,1,0);fig.add(aura);
// ---- sketchbook + pencil ----
const sk=new THREE.Group();sk.position.set(-.9,2.33,-2.9);sk.rotation.y=.25;root.add(sk);
sk.add(B(1.1,.04,1.0,M(0xf7902e,.6),-.57,0,0),B(1.1,.04,1.0,M(0xf7902e,.6),.57,0,0));
const pageM=new THREE.MeshStandardMaterial({map:sketchTex,roughness:.9});
const pg=new THREE.Mesh(new THREE.PlaneGeometry(1.0,.92),pageM);pg.rotation.x=-Math.PI/2;pg.position.set(-.55,.025,0);pg.receiveShadow=true;sk.add(pg);
sk.add(B(1.0,.015,.92,M(0xfffdf6,.9),.55,.025,0));
const pen=C(.03,.03,.8,M(0xeacc39,.5),.2,.05,.7);pen.rotation.z=Math.PI/2;pen.rotation.y=.4;sk.add(pen);
// ---- mug + steam ----
const mug=new THREE.Group();mug.position.set(-1.9,2.31,-2.7);root.add(mug);
mug.add(C(.28,.25,.42,M(0xffffff,.3),0,.21,0),C(.24,.24,.02,M(0x4a2b18,.3),0,.416,0));
const handle=new THREE.Mesh(new THREE.TorusGeometry(.12,.035,8,16,Math.PI),M(0xffffff,.3));handle.position.set(.3,.22,0);handle.rotation.z=-Math.PI/2;mug.add(handle);
const steam=[];for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.4,depthWrite:false}));m.userData={p:i/9};mug.add(m);steam.push(m)}
// ---- desk lamp ----
const lamp=new THREE.Group();lamp.position.set(2.9,2.31,-4.5);root.add(lamp);
lamp.add(C(.3,.34,.1,M(0x2b3245,.4),0,.05,0));const a1=C(.04,.04,1.3,M(0x2b3245,.4),0,.7,0);lamp.add(a1);
const a2=C(.04,.04,1.1,M(0x2b3245,.4),-.35,1.28,0);a2.rotation.z=.9;lamp.add(a2);
const head=new THREE.Mesh(new THREE.ConeGeometry(.3,.5,20,1,true),new THREE.MeshStandardMaterial({color:0xf7902e,roughness:.4,side:THREE.DoubleSide}));head.position.set(-.8,1.45,0);head.rotation.z=1.0;head.castShadow=true;lamp.add(head);
const bulb=new THREE.Mesh(new THREE.SphereGeometry(.12,12,10),new THREE.MeshBasicMaterial({color:0x555555}));bulb.position.set(-.72,1.35,0);lamp.add(bulb);
return {scr,gad,gLid,gGps,parts,fig,aura,sk,mug,steam,lamp,bulb};
}
