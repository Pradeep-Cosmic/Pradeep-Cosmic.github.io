// Taal: a speaker shaped like a tabla. Comes apart in layers, and its head ripples when you play it.
import {THREE,createStage,Kit,lerp} from './stage.js';
import {canvasTex} from '../../play/3d/studio.js';

export const FINISH={bone:{shell:0xf1e7d6,strap:0x1d1a22,dowel:0xd9401f},ink:{shell:0x23202b,strap:0xe9dcc6,dowel:0xe8b04a},leaf:{shell:0x2f6b52,strap:0xf1e7d6,dowel:0xf0a3b0}};
const PROFILE=[[.80,-.86],[.93,-.72],[1.0,-.42],[1.005,-.1],[.97,.25],[.9,.58],[.84,.8]];
const curve=new THREE.CatmullRomCurve3(PROFILE.map(([r,y])=>new THREE.Vector3(r,y,0)));

export default canvas=>createStage({canvas,span:2.75,cam:[0,.42,1],env:.62,warm:.4,poses:[
  {tilt:.1,roll:-.16,ex:0,rate:.25,zoom:1},
  {tilt:.62,roll:0,ex:0,rate:0,zoom:1.06},
  {tilt:-.1,roll:-.12,ex:1,rate:.16,zoom:.5},
  {tilt:.06,roll:.12,ex:0,rate:.4,zoom:1.08}
],build({scene,root,small}){
  const seg=small?64:112,std=(color,roughness=.5,metalness=0,x={})=>new THREE.MeshStandardMaterial({color,roughness,metalness,...x});
  const mShell=new THREE.MeshPhysicalMaterial({color:0xf1e7d6,roughness:.32,clearcoat:1,clearcoatRoughness:.12}),mStrap=std(0x1d1a22,.6),mDowel=new THREE.MeshPhysicalMaterial({color:0xd9401f,roughness:.35,clearcoat:.8});
  const mBrass=std(0xd9a441,.24,1),mInk=std(0x17151b,.55),mSteel=std(0xb9bcc2,.3,1);
  const G=()=>{const g=new THREE.Group();root.add(g);return g};
  const add=(g,geo,mat,x=0,y=0,z=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m};
  const turned=new THREE.Group();root.add(turned);
  const layer=()=>{const g=new THREE.Group();turned.add(g);return g};
  const lathe=pts=>new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),seg);

  // shell: outside wall, lip and a visible inside
  const shell=layer(),outer=curve.getPoints(40).map(p=>[p.x-.035,p.y]);
  const sm=add(shell,lathe([...outer,[.78,.82],[.74,.8],[.78,.55],[.86,.1],[.88,-.4],[.72,-.84],[.80-.035,-.86]]),mShell);sm.material.side=THREE.DoubleSide;
  // leather lacing, tucked under wooden dowels that work as the volume ring
  const N=16,laces=[];
  for(let i=0;i<N*2;i++){
    const a0=(i/2+ (i%2?.5:0))/N*Math.PI*2,a1=a0+(i%2?-1:1)*Math.PI/N*.9,pts=[];
    for(let k=0;k<=9;k++){const t=k/9,p=curve.getPoint(t),a=lerp(a0,a1,t),bump=.012+.03*Math.exp(-Math.pow((t-.62)/.09,2));pts.push(new THREE.Vector3(Math.cos(a)*(p.x+bump),p.y,Math.sin(a)*(p.x+bump)))}
    laces.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),20,.021,6));
  }
  const kit=new Kit();for(const g of laces)kit.add(g,0xffffff);const lm=kit.mesh({roughness:.6});lm.material.vertexColors=false;lm.material=mStrap;shell.add(lm);
  const ring=new THREE.Group();shell.add(ring);
  const dg=new THREE.CapsuleGeometry(.058,.15,6,16);
  for(let i=0;i<8;i++){const a=(i+.5)/8*Math.PI*2,p=curve.getPoint(.62),m=add(ring,dg,mDowel);m.position.set(Math.cos(a)*(p.x+.02),p.y,Math.sin(a)*(p.x+.02));m.rotation.set(0,-a,0);m.rotateX(Math.PI/2)}

  // head: woven cover with the dark tuning spot, a braided rim and a brass hoop
  const head=layer(),R=.86;
  const tex=canvasTex(1024,1024,(c,w)=>{
    c.fillStyle='#f4ead9';c.fillRect(0,0,w,w);c.globalAlpha=.10;c.strokeStyle='#8a6a44';c.lineWidth=1.4;
    for(let i=0;i<w;i+=7){c.beginPath();c.moveTo(i,0);c.lineTo(i,w);c.moveTo(0,i);c.lineTo(w,i);c.stroke()}
    c.globalAlpha=1;const o=w/2,circle=(r,f)=>{c.fillStyle=f;c.beginPath();c.arc(o,o,r,0,7);c.fill()};
    c.strokeStyle='#d8c3a0';c.lineWidth=74;c.beginPath();c.arc(o,o,o-30,0,7);c.stroke();
    circle(o*.44,'#17151b');for(let r=6;r<o*.44;r+=9){c.strokeStyle=`rgba(255,255,255,${.05+.05*(r%2)})`;c.lineWidth=1.6;c.beginPath();c.arc(o,o,r,0,7);c.stroke()}
  });
  const hg=new THREE.CircleGeometry(R,small?48:72);
  { // rebuild as rings so it can ripple
    const rings=small?22:34,sg=small?48:80,pos=[0,0,0],uv=[.5,.5],idx=[];
    for(let r=1;r<=rings;r++)for(let s=0;s<sg;s++){const q=r/rings*R,a=s/sg*Math.PI*2;pos.push(Math.cos(a)*q,0,Math.sin(a)*q);uv.push(.5+Math.cos(a)*r/rings/2,.5-Math.sin(a)*r/rings/2)}
    for(let s=0;s<sg;s++)idx.push(0,1+(s+1)%sg,1+s);
    for(let r=0;r<rings-1;r++)for(let s=0;s<sg;s++){const a=1+r*sg+s,b=1+r*sg+(s+1)%sg,c=a+sg,d=b+sg;idx.push(a,b,c,b,d,c)}
    hg.setIndex(idx);hg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));hg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));hg.computeVertexNormals();
  }
  const skin=add(head,hg,std(0xffffff,.72,0,{map:tex}),0,.885);
  const kb=new Kit(),bead=new THREE.CapsuleGeometry(.036,.075,4,8),nb=small?46:64;
  for(let i=0;i<nb;i++){const a=i/nb*Math.PI*2;for(const s of[-1,1]){kb.push(new THREE.Matrix4().makeRotationY(-a));kb.add(bead,0xe5cfaa,.872+(s>0?.018:0),.858+s*.03,0,1,0,s*.95,0);kb.pop()}}
  head.add(kb.mesh({roughness:.65}));
  add(head,new THREE.TorusGeometry(.9,.022,12,seg),mBrass,0,.79).rotation.x=Math.PI/2;

  // driver
  const drv=layer();
  add(drv,lathe([[.0,.2],[.17,.2],[.2,.24],[.58,.42],[.66,.45],[.72,.4],[.74,.38],[.74,.33],[.6,.33],[.34,.02],[.0,.02]]),mInk);
  add(drv,new THREE.TorusGeometry(.645,.05,12,seg),std(0xd9401f,.6),0,.44).rotation.x=Math.PI/2;
  add(drv,new THREE.SphereGeometry(.17,32,16,0,7,0,Math.PI/2),mBrass,0,.22);
  add(drv,new THREE.CylinderGeometry(.3,.3,.2,48),mSteel,0,-.06);add(drv,new THREE.CylinderGeometry(.34,.34,.05,48),mInk,0,.06);
  drv.scale.setScalar(.96);

  // amplifier and battery
  const amp=layer();
  add(amp,new THREE.CylinderGeometry(.64,.64,.04,64),std(0x1f5a45,.5));
  const ka=new Kit(),bx=new THREE.BoxGeometry(1,1,1),cy=new THREE.CylinderGeometry(1,1,1,20);
  [[0,0,.26,.05,.26,0x17151b],[.32,.1,.12,.05,.16,0x17151b],[-.3,-.22,.16,.04,.1,0x17151b],[.12,-.4,.1,.04,.07,0xb9bcc2]].forEach(([x,z,a,b,c,k])=>ka.add(bx,k,x,.045,z,[a,b,c]));
  for(let i=0;i<9;i++){const a=i*.7+.3;ka.add(cy,i%3?0xd9a441:0xd9401f,Math.cos(a)*.5,.07,Math.sin(a)*.5,[.035,.1,.035])}
  amp.add(ka.mesh({roughness:.4}));
  const bat=layer();for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const m=add(bat,new THREE.CapsuleGeometry(.13,.2,6,20),i%2?mDowel:std(0xf1e7d6,.4),Math.cos(a)*.38,0,Math.sin(a)*.38)}
  add(bat,new THREE.CylinderGeometry(.6,.6,.03,64),mInk,0,-.24);

  // foot
  const foot=layer();
  add(foot,new THREE.TorusGeometry(.74,.075,18,seg),mStrap,0,-.9).rotation.x=Math.PI/2;
  add(foot,new THREE.CylinderGeometry(.72,.72,.05,64),mBrass,0,-.9);

  const sun=new THREE.DirectionalLight(0xfff1dc,2.3);sun.position.set(3.4,6,4.2);sun.castShadow=true;sun.shadow.mapSize.setScalar(small?1024:2048);
  sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;sun.shadow.radius=4;Object.assign(sun.shadow.camera,{left:-2.6,right:2.6,top:2.9,bottom:-2.9,near:1,far:14});scene.add(sun);

  let yaw=.4,hits=[],kick=0,ringing=false,vol=0,volTo=0;const want={shell:new THREE.Color(),strap:new THREE.Color(),dowel:new THREE.Color()};
  const api={
    onTap:null,
    finish(k,now){for(const n in want)want[n].set(FINISH[k][n]);if(now)tint(1)},
    hit(x=0,z=0,p=1){hits.push({x,z,p,t:0});if(hits.length>5)hits.shift();kick=Math.min(1,kick+.5*p);volTo+=Math.PI/16*p},
    tap(ray){
      const h=ray.intersectObject(turned,true)[0];if(!h)return;
      const l=skin.worldToLocal(h.point.clone()),d=Math.hypot(l.x,l.z),onSkin=h.object===skin;
      api.hit(onSkin?l.x:0,onSkin?l.z:0);api.onTap?.(!onSkin?'ge':d<.42?'tin':d<.62?'dha':'na');
    },
    update(s){
      yaw+=s.v('rate')*s.dt;tint(1-Math.exp(-s.dt*7));
      const e=s.v('ex'),bob=Math.sin(s.t*1.1)*.02*(1-e);
      turned.rotation.set(s.v('tilt')+s.py*.1,yaw+s.spin+s.px*.25,s.v('roll'),'ZXY');turned.position.y=bob+kick*-.03;
      head.position.y=e*1.62;drv.position.y=e*.86+(1-e)*.2;shell.position.y=e*-.12;amp.position.y=lerp(-.35,-1.42,e);bat.position.y=lerp(-.55,-1.95,e);foot.position.y=e*-1.75;
      drv.visible=amp.visible=bat.visible=e>.01;
      vol+=(volTo-vol)*(1-Math.exp(-s.dt*8));ring.rotation.y=vol;ring.visible=true;
      kick*=Math.exp(-s.dt*9);turned.scale.set(1+kick*.02,1-kick*.03,1+kick*.02);
      if(hits.length||ringing){
        const p=hg.attributes.position,a=p.array;for(const h of hits)h.t+=s.dt;hits=hits.filter(h=>h.t<1.1);ringing=hits.length>0;
        for(let i=0;i<a.length;i+=3){let y=0;const rr=Math.hypot(a[i],a[i+2])/R,edge=1-rr*rr*rr;
          for(const h of hits){const d=Math.hypot(a[i]-h.x,a[i+2]-h.z);y+=Math.sin(d*17-h.t*26)*Math.exp(-h.t*4.2-d*1.1)*.055*h.p*Math.min(1,h.t*14)}
          a[i+1]=y*edge}
        p.needsUpdate=true;hg.computeVertexNormals();
      }
    }
  };
  function tint(k){mShell.color.lerp(want.shell,k);mStrap.color.lerp(want.strap,k);mDowel.color.lerp(want.dowel,k)}
  api.finish('bone',true);return api;
}});
