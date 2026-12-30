// Toys and posters for the home page desk: a GT-R R35 model car, chibi figures and three anime posters.
// Pradeep's favourites are drawn here from scratch as simple fan art (no official artwork, logos or titles).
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
  const cloak=style==='cloak',herb=style==='herb';
  if(cloak)g.add(C(.19,.37,.62,t,0,.52,0,20),C(.24,.17,.2,t,0,.87,-.01,20),C(.2,.16,.17,ac,0,.895,0,20));
  else g.add(C(.14,style==='cat'?.28:.2,.26,b,0,.52,0,16),C(.15,.18,.3,t,0,.73,0,16));
  if(!cloak)for(const s of[-1,1]){const a=C(.055,.065,.36,t,.23*s,.72,.03,10);a.rotation.z=s*(style==='cat'&&s>0?2.4:.6);if(style==='cat'&&s>0)a.position.y=.9;g.add(a);
    g.add(ball(.065,skin,style==='cat'&&s>0?.36:.33*s,style==='cat'&&s>0?1.04:.57,.04))}
  g.add(ball(.36,skin,0,1.2,0,1,.94,.95));
  for(const x of[-.14,.14])g.add(ball(.085,ink,x,1.17,.29,.85,1.25,.5),ball(.068,e,x,1.155,.315,.85,1.2,.5),ball(.026,w,x+.022,1.21,.35));
  g.add(ball(.4,h,0,1.27,-.07,1,.96,.95)); // hair cap
  for(let i=0;i<5;i++){if(cloak&&i>0&&i<4)continue;const a=(i-2)*(cloak?.44:.36),f=cone(.11,.3,h,Math.sin(a)*.31,1.38-Math.abs(i-2)*.03,Math.cos(a)*.3,6);f.rotation.set(Math.PI+.25,0,a*.5);g.add(f)} // fringe
  if(style==='cat'){ // cat-ear hairband, short bob
    for(const s of[-1,1]){const k=cone(.12,.26,h,.23*s,1.67,-.02,4);k.rotation.z=-.3*s;const n=cone(.065,.16,ac,.23*s,1.65,.05,4);n.rotation.z=-.3*s;g.add(k,n,ball(.16,h,.33*s,1.06,-.04,.7,1.3,1))}
    g.add(B(.2,.08,.05,ac,0,.84,.16));
  }else if(cloak){ // long dark cloak with red clouds, ponytail, two long front locks and a headband
    const cloud=(a,y,k)=>{const r=.2+(.83-y)*.27,n=new THREE.Group();n.position.set(Math.sin(a)*r,y,Math.cos(a)*r);n.rotation.y=a;
      for(const [m,e,z] of[[w,1.28,0],[ac,1,.016]])for(const [x,yy,q] of[[-.06,0,.045],[0,.022,.058],[.062,-.004,.044]])n.add(ball(q*e*k,m,x*k,yy*k,z,1.15,.85,.35));g.add(n)};
    cloud(-.45,.46,1.25);cloud(.55,.6,1);cloud(1.5,.42,1.2);cloud(-1.5,.55,1);cloud(.35,.32,.9);
    for(const s of[-1,1]){const l=cone(.085,.62,h,.27*s,1.09,.2,6);l.rotation.set(Math.PI,0,.1*s);g.add(l)}
    const tail=cone(.11,.85,h,0,.85,-.36,8);tail.rotation.x=Math.PI-.12;g.add(tail,ball(.06,ac,0,1.24,-.42));
    const band=new THREE.Mesh(new THREE.TorusGeometry(.385,.055,8,28),M(0x1c2338,.5));band.position.set(0,1.39,-.03);band.rotation.x=Math.PI/2+.1;g.add(band);
    g.add(B(.26,.105,.03,M(0xc9d0dc,.25),0,1.36,.4));const cut=B(.24,.012,.01,ink,0,1.36,.418);cut.rotation.z=.12;g.add(cut);
  }else if(herb){ // side buns, freckles, a wide sash and a mortar of herbs
    for(const s of[-1,1]){g.add(ball(.13,h,.3*s,1.52,-.12),ball(.05,ac,.27*s,1.42,-.02));const l=cone(.09,.6,h,.31*s,1.0,.02,7);l.rotation.set(Math.PI,0,.08*s);g.add(l)}
    g.add(ball(.24,h,0,.98,-.24,1,1.5,.6));
    for(const s of[-1,1])for(const [x,y] of[[.06,1.075],[.1,1.09],[.085,1.055]])g.add(ball(.011,M(0xb9714f,.6),x*s,y,.335));
    g.add(C(.172,.182,.1,ac,0,.62,0,18));
    g.add(C(.13,.085,.13,M(0x9aa3b2,.5),0,.6,.31,16),ball(.055,M(0x57b85a,.6),-.04,.68,.31),ball(.05,M(0x8bd450,.6),.045,.685,.32),ball(.032,M(0xff7eb6,.6),.01,.71,.35));
    const pestle=C(.02,.028,.26,M(0x8a5a33,.6),.08,.76,.28,8);pestle.rotation.z=-.45;g.add(pestle);
  }else{ // swept spikes and a scarf
    for(let i=0;i<8;i++){const a=i/8*Math.PI*2,k=cone(.13,.42,h,Math.cos(a)*.24,1.6,Math.sin(a)*.2-.08,6);k.rotation.set(Math.sin(a)*.8-.2,0,-Math.cos(a)*.8);g.add(k)}
    const sc=new THREE.Mesh(new THREE.TorusGeometry(.17,.07,8,18),ac);sc.position.set(0,.89,0);sc.rotation.x=Math.PI/2;sc.castShadow=true;g.add(sc);
    const tl=B(.13,.5,.05,ac,.26,.8,-.2);tl.rotation.z=.7;g.add(tl);
  }
  return g;
}
export const catGirl=()=>chibi({hair:0xff7eb6,eye:0x7c3aed,top:0xffffff,bottom:0x7c3aed,boots:0x5b2bbd,accent:0xffc83d,style:'cat'});
export const hero=()=>chibi({hair:0xbfd4ff,eye:0x06a6c9,top:0x2563eb,bottom:0xf4f1ea,boots:0xe0483e,accent:0xf0443c,style:'spiky'});
export const shinobi=()=>chibi({hair:0x1b1c26,eye:0xe11d2e,top:0x171822,bottom:0x171822,boots:0x2b3245,accent:0xe11d2e,style:'cloak'});
export const apothecary=()=>chibi({hair:0x2f5d50,eye:0x4c6fd8,top:0xbfe3c4,bottom:0xd9556b,boots:0x6b3a3a,accent:0xf2b84b,style:'herb'});

// ---- posters ----
const poly=(c,col,...p)=>{c.fillStyle=col;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fill()};
const sky=(c,w,h,...s)=>{const g=c.createLinearGradient(0,0,0,h);s.forEach((x,i)=>g.addColorStop(i/(s.length-1),x));c.fillStyle=g;c.fillRect(0,0,w,h)};
const oval=(c,col,x,y,a,b,r=0)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.fill()};
const line=(c,col,w,...p)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?(q.length>2?c.quadraticCurveTo(...q):c.lineTo(...q)):c.moveTo(...q));c.stroke()};
const eyes=(c,cx,cy,gap,a,b,col,lid)=>{for(const s of[-1,1]){const x=cx+gap*s;oval(c,'#fff',x,cy,a,b);oval(c,col,x+s*-2,cy+2,a*.68,b*.86);oval(c,'#15131f',x+s*-2,cy+3,a*.3,b*.45);oval(c,'#fff',x+a*.2,cy-b*.35,a*.24,b*.26);
  line(c,lid,5,[x-a*1.05*s,cy-b*.35],[x,cy-b*1.35,x+a*1.15*s,cy-b*.45])}};
const art=draw=>()=>canvasTex(576,816,c=>{c.scale(1.5,1.5);draw(c,384,544)});
export const posters={
  // the loud young ninja: spiky blond hair, whisker marks, orange jacket
  ninja:art((c,w,h)=>{
    sky(c,w,h,'#ffd34d','#ff8a1f','#e2401b');
    c.strokeStyle='#ffffff55';c.lineWidth=20;c.lineCap='round';c.beginPath();for(let a=0;a<22;a+=.1){const r=10+a*13;c.lineTo(192+Math.cos(a)*r,226+Math.sin(a)*r)}c.stroke();
    poly(c,'#f97316',[20,544],[44,440],[140,398],[244,398],[340,440],[364,544]);poly(c,'#1d2440',[20,544],[44,440],[104,415],[112,544]);poly(c,'#1d2440',[364,544],[340,440],[280,415],[272,544]);
    c.fillStyle='#f3b98d';c.fillRect(162,350,60,60);poly(c,'#1d2440',[126,404],[150,376],[192,424],[234,376],[258,404],[226,452],[192,438],[158,452]);
    poly(c,'#ffc928',[66,250],[22,214],[74,194],[26,130],[98,142],[84,64],[148,108],[178,28],[212,102],[278,52],[284,136],[356,118],[316,190],[366,212],[318,252],[300,300],[84,300]);
    oval(c,'#ffd2a8',192,274,102,108);oval(c,'#ffd2a8',88,282,16,24);oval(c,'#ffd2a8',296,282,16,24);
    poly(c,'#ffc928',[92,232],[104,176],[192,150],[280,176],[292,232],[262,206],[250,232],[222,200],[196,230],[168,200],[142,232],[126,204]);
    c.fillStyle='#1d2440';c.beginPath();c.moveTo(86,214);c.quadraticCurveTo(192,176,298,214);c.lineTo(296,250);c.quadraticCurveTo(192,212,88,250);c.fill();
    c.fillStyle='#d8dee9';c.beginPath();c.roundRect?c.roundRect(140,192,104,38,8):c.rect(140,192,104,38);c.fill();for(const x of[150,234])oval(c,'#7c879b',x,211,3.5,3.5);
    eyes(c,192,284,44,20,22,'#1e88e5','#7a4a12');
    for(const s of[-1,1])for(let i=0;i<3;i++)line(c,'#9c5a2e',4,[192+58*s,314+i*13],[192+90*s,308+i*15]);
    c.fillStyle='#7c1d1d';c.beginPath();c.moveTo(158,326);c.quadraticCurveTo(192,336,226,326);c.quadraticCurveTo(192,378,158,326);c.fill();line(c,'#fff',6,[166,331],[192,338,218,331]);
    poly(c,'#ffc928',[118,190],[92,232],[140,196]);poly(c,'#ffc928',[266,190],[292,232],[244,196])}),
  // the kind swordsman: checked coat, earrings and a ribbon of water
  slayer:art((c,w,h)=>{
    sky(c,w,h,'#0b1f3f','#134e6f','#0a2a3d');oval(c,'#f4e9c8',286,112,60,60);
    const wave=(r,col,lw)=>{c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.beginPath();c.arc(192,262,r,2.5,6.9);c.stroke()};
    wave(186,'#1d74c9',40);wave(186,'#e8f6ff',7);wave(166,'#5cc3f2',9);wave(206,'#8fd8fa',6);for(let i=0;i<7;i++){const a=2.6+i*.68;oval(c,'#e8f6ff',192+Math.cos(a)*214,262+Math.sin(a)*214,9,9);oval(c,'#8fd8fa',192+Math.cos(a+.16)*224,262+Math.sin(a+.16)*224,5,5)}
    c.save();c.beginPath();c.moveTo(24,544);c.lineTo(58,432);c.lineTo(150,392);c.lineTo(234,392);c.lineTo(326,432);c.lineTo(360,544);c.clip();
    for(let i=0;i<10;i++)for(let j=0;j<5;j++){c.fillStyle=(i+j)%2?'#12a07a':'#10191d';c.fillRect(12+i*36,388+j*36,36,36)}c.restore();
    c.fillStyle='#eebf9c';c.fillRect(164,350,56,54);poly(c,'#1c1f2b',[150,392],[164,386],[192,452],[220,386],[234,392],[212,544],[172,544]);line(c,'#f4f1ea',6,[162,388],[192,456],[222,388]);
    poly(c,'#4a1420',[76,262],[58,210],[88,196],[74,140],[122,140],[132,90],[176,112],[212,76],[238,116],[288,108],[284,156],[324,176],[302,214],[312,262],[296,310],[88,310]);
    oval(c,'#fbd3b4',192,272,98,106);oval(c,'#fbd3b4',92,284,15,22);oval(c,'#fbd3b4',292,284,15,22);
    poly(c,'#6d1c2c',[92,250],[96,176],[160,138],[236,138],[288,176],[292,250],[270,208],[252,218],[240,176],[206,196],[176,168],[158,206],[130,200],[116,222]);
    poly(c,'#b3323a',[222,190],[246,180],[258,206],[240,222],[228,212]);
    for(const s of[-1,1]){const x=192+102*s;c.fillStyle='#fffaf0';c.fillRect(x-10,306,20,44);oval(c,'#d6303a',x,319,7,7);line(c,'#2b2b33',2.5,[x-7,338],[x+7,338]);line(c,'#2b2b33',2.5,[x,328],[x,346])}
    eyes(c,192,284,42,19,21,'#8f2637','#3a0f18');line(c,'#4a1420',5,[132,250],[150,242,168,250]);line(c,'#4a1420',5,[216,250],[234,242,252,250]);
    line(c,'#a8503f',4,[176,342],[192,350,208,342]);
    line(c,'#10131c',13,[300,544],[330,470]);line(c,'#d9b45a',12,[314,462],[346,478]);line(c,'#1b2030',11,[334,458],[374,352]);line(c,'#9fb6d6',3,[338,458],[378,352])}),
  // the daydreaming schoolboy, drawn softer and closer to real proportions
  dreamer:art((c,w,h)=>{
    sky(c,w,h,'#8ecbff','#cfe6ff','#ffd9e6');
    const puff=(x,y,k,col)=>{for(const [a,b,r] of[[-40,6,26],[-12,-10,34],[24,-4,30],[48,10,20]])oval(c,col,x+a*k,y+b*k,r*k,r*k);c.fillStyle=col;c.fillRect(x-52*k,y+8*k,108*k,22*k)};
    puff(80,96,1,'#ffffffcc');puff(306,190,.9,'#ffffffaa');
    // the daydream
    oval(c,'#fff',284,82,74,50);oval(c,'#fff',228,140,11,9);oval(c,'#fff',212,160,6,5);
    c.fillStyle='#ff6b9a';c.beginPath();c.moveTo(284,112);c.bezierCurveTo(226,74,254,42,284,66);c.bezierCurveTo(314,42,342,74,284,112);c.fill();
    const coat=c.createLinearGradient(40,400,340,544);coat.addColorStop(0,'#2f3f6b');coat.addColorStop(1,'#1c2746');
    c.fillStyle=coat;c.beginPath();c.moveTo(24,544);c.quadraticCurveTo(38,444,128,420);c.lineTo(236,420);c.quadraticCurveTo(330,444,346,544);c.fill();
    const skin=c.createLinearGradient(110,200,260,380);skin.addColorStop(0,'#ffe2cb');skin.addColorStop(1,'#efb795');
    c.fillStyle='#e2a583';c.fillRect(156,350,56,76);poly(c,'#fff',[130,420],[154,392],[184,448],[214,392],[238,420],[204,486],[184,462],[164,486]);poly(c,'#c2334d',[174,450],[194,450],[200,464],[206,544],[162,544],[168,464]);
    poly(c,'#25335a',[126,420],[142,412],[176,540],[120,544]);poly(c,'#25335a',[242,420],[226,412],[192,540],[248,544]);
    c.save();c.translate(184,284);c.rotate(-.1);
    c.fillStyle='#6b4428';c.beginPath();c.ellipse(0,-34,96,98,0,0,7);c.fill();oval(c,'#efb795',-84,14,11,19);oval(c,'#efb795',84,14,11,19);
    c.fillStyle=skin;c.beginPath();c.moveTo(-82,-40);c.bezierCurveTo(-88,40,-56,98,0,112);c.bezierCurveTo(56,98,88,40,82,-40);c.closePath();c.fill();
    for(const s of[-1,1]){const x=36*s;c.fillStyle='#fff';c.beginPath();c.moveTo(x-19,14);c.quadraticCurveTo(x,-4,x+19,13);c.quadraticCurveTo(x,27,x-19,14);c.fill();oval(c,'#7a5230',x+4,9,9,10.5);oval(c,'#20160f',x+4,8,4.5,5.5);oval(c,'#fff',x+8,4,3,3);line(c,'#3b2416',3.6,[x-21,14],[x,-8,x+21,12]);line(c,'#5a3a22',4.5,[x-20,-17],[x,-29,x+20,-19]);oval(c,'#ff8f8f55',x+14*s,40,15,8)}
    line(c,'#c98a68',3,[2,14],[8,42],[-3,46]);line(c,'#a65a4c',3.6,[-16,72],[0,80,20,68]);
    const hair=c.createLinearGradient(-90,-130,90,0);hair.addColorStop(0,'#a8713f');hair.addColorStop(1,'#6b4428');c.fillStyle=hair;
    c.beginPath();c.moveTo(-94,14);c.bezierCurveTo(-116,-60,-84,-140,0,-140);c.bezierCurveTo(88,-140,116,-60,94,12);c.lineTo(80,-34);c.quadraticCurveTo(60,-44,50,-70);c.quadraticCurveTo(38,-40,10,-28);c.quadraticCurveTo(16,-48,8,-66);c.quadraticCurveTo(-20,-34,-54,-24);c.quadraticCurveTo(-46,-42,-50,-58);c.quadraticCurveTo(-74,-34,-94,14);c.fill();
    line(c,'#c98f56',4,[-58,-92],[-20,-122,30,-114]);c.restore();
    [[40,250,.5],[336,300,-.4],[60,400,.9],[330,392,.2],[120,40,-.6],[30,160,.3],[350,250,1]].forEach(([x,y,r],i)=>oval(c,i%2?'#ff9dbd':'#ffc2d6',x,y,11,6,r))})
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
