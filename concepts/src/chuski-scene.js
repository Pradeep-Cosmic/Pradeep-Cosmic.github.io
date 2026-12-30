// Chuski: a dome of shaved ice on a stick. It scatters into chips, packs together, takes on syrup, and can be slurped white again.
import {THREE,createStage,Kit,lerp,clamp} from './stage.js';
import {canvasTex} from '../../play/3d/studio.js';

export const FLAVOUR={mango:{a:0xffa300,b:0xe2330b},kala:{a:0xb3267f,b:0x3c1163},rose:{a:0xff5c93,b:0xcf0f4c},lime:{a:0x9bdc2a,b:0x0b7a3f}};
export default canvas=>createStage({canvas,span:3.1,cam:[0,.16,1],env:.5,exposure:1,poses:[
  {burst:0,wet:1,fruit:1,rate:.35,tilt:.2,zoom:1},
  {burst:1,wet:0,fruit:0,rate:.5,tilt:0,zoom:.8},
  {burst:0,wet:0,fruit:0,rate:.3,tilt:-.14,zoom:1},
  {burst:0,wet:1,fruit:.0,rate:.3,tilt:.16,zoom:1},
  {burst:0,wet:1,fruit:0,rate:.12,tilt:-.1,zoom:1.12},
],build({scene,root,small}){
  const body=new THREE.Group();root.add(body);const ice=new THREE.Group();ice.position.y=.32;body.add(ice);
  // dome profile: radius at height u (0 bottom, 1 top)
  const H=1.72,rad=u=>.86*Math.pow(Math.max(0,1-Math.pow(u,2.7)),.5)*(1-.16*Math.pow(1-u,2.2));
  const pts=[];for(let i=0;i<=30;i++){const u=i/30;pts.push(new THREE.Vector2(rad(u)*.95,u*H-H/2))}pts.unshift(new THREE.Vector2(0,-H/2));
  const wetCol=new THREE.Color(),A=new THREE.Color(FLAVOUR.mango.a),B=new THREE.Color(FLAVOUR.mango.b),A2=A.clone(),B2=B.clone(),WHITE=new THREE.Color(0xf4faff),c=new THREE.Color();
  const core=new THREE.Mesh(new THREE.LatheGeometry(pts,48),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.5}));core.castShadow=core.receiveShadow=true;ice.add(core);
  const N=small?1300:2300,chip=new THREE.IcosahedronGeometry(1,0);
  const mesh=new THREE.InstancedMesh(chip,new THREE.MeshPhysicalMaterial({roughness:.34,clearcoat:.35,clearcoatRoughness:.15,flatShading:true}),N);
  mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;ice.add(mesh);
  // even spread over the dome, with a seeded random so stills match the live scene
  let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const P=[];const table=[];let sum=0;for(let i=0;i<200;i++){const u=i/199,r=rad(u);sum+=r+.06;table.push(sum)}
  for(let i=0;i<N;i++){
    let u;
    if(i<N*.1){u=0}else{const q=(i-N*.1)/(N*.9)*sum;u=table.findIndex(x=>x>=q)/199}
    const a=i*2.399963,r=i<N*.1?rad(0)*Math.sqrt(rnd()):rad(u),s=(small?.066:.052)*(.65+rnd()*.95);
    const p=new THREE.Vector3(Math.cos(a)*r,u*H-H/2,Math.sin(a)*r),d=new THREE.Vector3(p.x+(rnd()-.5)*.5,p.y*.85+(rnd()-.5)*.9,p.z+(rnd()-.5)*.5).normalize();
    P.push({p,d,s,k:.35+rnd()*1.05,u,e:new THREE.Euler(rnd()*6,rnd()*6,rnd()*6),w:rnd()-.5,ph:rnd()*6,sq:.6+rnd()*.7});
  }
  const stickKit=new Kit();stickKit.add(new THREE.CapsuleGeometry(.105,1.5,6,16),0xe2b57e,0,-1.0,0,[1,1,.55]);
  const stick=stickKit.mesh({roughness:.75});body.add(stick);

  // syrup drops
  const dropG=new THREE.LatheGeometry([[0,-.09],[.05,-.075],[.066,-.03],[.045,.03],[.015,.09],[0,.13]].map(p=>new THREE.Vector2(...p)),20),dropM=new THREE.MeshPhysicalMaterial({roughness:.05,clearcoat:1});
  const drops=[0,1,2].map(i=>{const m=new THREE.Mesh(dropG,dropM);ice.add(m);return m});

  // fruit that circles the ice, one set for each flavour
  const orbit=new THREE.Group();root.add(orbit);
  const F={};
  const sphere=new THREE.SphereGeometry(1,28,20),leafG=(()=>{const g=new THREE.SphereGeometry(1,14,10);g.scale(.5,.05,1);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+p.getZ(i)**2*.22);g.computeVertexNormals();return g})();
  const chilli=(()=>{const cv=new THREE.CatmullRomCurve3([[0,0,0],[.04,-.25,0],[.02,-.52,0],[-.12,-.78,0]].map(p=>new THREE.Vector3(...p))),g=new THREE.TubeGeometry(cv,24,.09,12),p=g.attributes.position;
    for(let i=0;i<p.count;i++){const t=Math.floor(i/13)/24,q=cv.getPoint(t),k=Math.sqrt(1-t*t)*(t<.06?t/.06*.4+.6:1);p.setXYZ(i,q.x+(p.getX(i)-q.x)*k,q.y+(p.getY(i)-q.y)*k,p.getZ(i)*k)}g.computeVertexNormals();return g})();
  const mango=(()=>{const g=sphere.clone(),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setXYZ(i,p.getX(i)*(.72-.1*y)+.16*y*y,y,p.getZ(i)*(.62-.06*y))}g.computeVertexNormals();return g})();
  const petal=(()=>{const g=new THREE.SphereGeometry(1,20,14,0,Math.PI*2,0,1.05),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setXYZ(i,x*(1+z*.3),(p.getY(i)-.75)*.75+z*z*.18,z*1.12)}g.computeVertexNormals();return g})();
  const make={
    mango(i){const k=new Kit();if(i%2)k.add(chilli,0xd9170b,0,.35,0,1.05).add(new THREE.CylinderGeometry(.022,.03,.2,8),0x3d8b2c,-.0,.44,0,1,0,0,.25).add(sphere,0x3d8b2c,0,.34,0,[.095,.045,.095]);
      else k.add(mango,0xffb01f,0,0,0,.36).add(mango,0xf2682a,.045,.05,.02,.335).add(new THREE.CylinderGeometry(.015,.02,.12,8),0x6b4a22,.05,.4,0).add(leafG,0x3d8b2c,.2,.42,0,.19,1.57,.2,0);return k.mesh({roughness:.35})},
    kala(i){const k=new Kit();if(i%3===2){k.add(new THREE.BoxGeometry(1,1,1),0x54324f,0,0,0,.13,.4,.5).add(new THREE.BoxGeometry(1,1,1),0x7a4a70,.12,.09,.03,.08,.2,.9)}
      else k.add(sphere,0x35114f,0,0,0,[.17,.25,.17]).add(sphere,0x6b8f3a,0,.235,0,[.045,.03,.045]).add(leafG,0x4f8f3a,.13,.29,0,.17,1.57,.1);return k.mesh({roughness:.22})},
    rose(i){const k=new Kit();k.add(petal,i%2?0xff7fa8:0xe8245f,0,0,0,.27);const m=k.mesh({roughness:.45});m.material.side=THREE.DoubleSide;return m},
    lime(i){if(i%3===2){const k=new Kit();k.add(leafG,0x1f9a4a,0,0,0,.3).add(leafG,0x35b45c,.12,.05,.12,.24,1.2,.3);return k.mesh({roughness:.5})}
      const t=limeTex;const m=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.08,40),[new THREE.MeshStandardMaterial({color:0x4aa51e,roughness:.4}),t,t]);m.castShadow=true;return m}
  };
  const limeTex=new THREE.MeshStandardMaterial({roughness:.25,map:canvasTex(256,256,(c,w)=>{const o=w/2;c.fillStyle='#4aa51e';c.fillRect(0,0,w,w);const d=(r,f)=>{c.fillStyle=f;c.beginPath();c.arc(o,o,r,0,7);c.fill()};d(118,'#f2fbd2');for(let i=0;i<9;i++){c.save();c.translate(o,o);c.rotate(i/9*Math.PI*2);c.fillStyle='#b4e04a';c.beginPath();c.moveTo(0,-14);c.lineTo(34,-92);c.quadraticCurveTo(0,-122,-34,-92);c.closePath();c.fill();c.restore()}})});
  for(const f in make){F[f]=new THREE.Group();orbit.add(F[f]);
    for(let i=0;i<7;i++){const h=new THREE.Group(),m=make[f](i);h.add(m);const a=i/7*Math.PI*2+.4,r=1.42+(i%2)*.16;h.position.set(Math.cos(a)*r,[.75,-.55,.15,1.0,-.8,.42,-.2][i],Math.sin(a)*r);h.userData={i,r:new THREE.Euler(i*1.3,i*2.1,i*.7-.5)};m.rotation.copy(h.userData.r);F[f].add(h)}
    F[f].userData.k=f==='mango'?1:0;F[f].scale.setScalar(F[f].userData.k||.0001)}

  const sun=new THREE.DirectionalLight(0xfff4e2,2.2);sun.position.set(3,6,5);sun.castShadow=true;sun.shadow.mapSize.setScalar(small?1024:2048);sun.shadow.bias=-.0005;sun.shadow.normalBias=.025;sun.shadow.radius=4;
  Object.assign(sun.shadow.camera,{left:-2.4,right:2.4,top:2.4,bottom:-2.4,near:1,far:14});scene.add(sun);scene.add(new THREE.HemisphereLight(0xffffff,0xffe9d8,.85));

  let cur='mango',yaw=.3,level=1,slurp=1,poke=0,lastB=-1,lastL=-1,lastMix=1,mixC=1;const mtx=new THREE.Matrix4(),q=new THREE.Quaternion(),v=new THREE.Vector3(),sc=new THREE.Vector3(),eu=new THREE.Euler();
  const api={
    onTap:null,sip:false,onLevel:null,
    get left(){return slurp},
    flavour(k){cur=k;A2.setHex(FLAVOUR[k].a);B2.setHex(FLAVOUR[k].b);mixC=0;poke=1},
    dip(){slurp=1;poke=.7},
    tap(ray){if(ray.intersectObject(core)[0]){poke=1;api.onTap?.()}},
    update(s){
      const dt=s.dt;yaw+=s.v('rate')*dt;
      if(api.sip)slurp=Math.max(0,slurp-dt*.42);api.onLevel?.(slurp);
      const wantL=s.v('wet')*slurp;level+=(wantL-level)*(1-Math.exp(-dt*6));if(Math.abs(wantL-level)<.002)level=wantL;
      poke*=Math.exp(-dt*3.4);if(poke<.002)poke=0;
      const e=s.v('burst'),burst=e+poke*.13,shake=api.sip&&slurp>0?.02:0;
      body.rotation.set(s.py*.1,0,s.v('tilt')+Math.sin(s.t*40)*shake*.4,'ZXY');ice.rotation.y=yaw+s.spin+s.px*.3;body.position.y=Math.sin(s.t*1.3)*.03+.02;
      core.scale.setScalar(lerp(1,.001,clamp(burst*3,0,1)));stick.position.y=-e*.5;stick.scale.setScalar(lerp(1,.0001,clamp(e*1.4,0,1)));
      // chips
      if(burst!==lastB||burst>.001){lastB=burst;
        for(let i=0;i<N;i++){const o=P[i],g=burst*o.k*1.05;v.copy(o.p).addScaledVector(o.d,g);v.y+=Math.sin(s.t*.8+o.ph)*.07*e;
          eu.set(o.e.x+s.t*o.w*2*e,o.e.y+s.t*o.w*1.6*e,o.e.z);q.setFromEuler(eu);const z=o.s*(1+e*.35);sc.set(z,z*o.sq,z);mesh.setMatrixAt(i,mtx.compose(v,q,sc))}
        mesh.instanceMatrix.needsUpdate=true}
      // syrup soaks from the top; slurping empties it from the bottom up
      if(mixC<1){mixC=Math.min(1,mixC+dt*2);A.lerp(A2,1-Math.exp(-dt*7));B.lerp(B2,1-Math.exp(-dt*7));if(mixC===1){A.copy(A2);B.copy(B2)}}
      if(level!==lastL||mixC!==lastMix){lastL=level;lastMix=mixC;
        for(let i=0;i<N;i++){const o=P[i],line=1.12-level*1.32,w=clamp((o.u+o.w*.16-line)/.2,0,1);
          wetCol.copy(A).lerp(B,clamp(o.u*1.15-.12+o.w*.35,0,1));c.copy(WHITE).lerp(wetCol,w*(.95+o.w*.1));mesh.setColorAt(i,c)}
        mesh.instanceColor.needsUpdate=true;core.material.color.copy(WHITE).lerp(A,level*.7);dropM.color.copy(A).lerp(B,.45)}
      drops.forEach((m,i)=>{const t=((s.t*.42+i*.37)%1),a=i*2.2+.5,grow=clamp(t*4,0,1),fall=Math.max(0,t-.45);m.visible=level>.5&&e<.05;m.position.set(Math.cos(a)*.66,-H/2-.04-fall*fall*5,Math.sin(a)*.66);m.scale.setScalar(grow*(1-clamp((t-.85)/.15,0,1))*.9+.0001)});
      // fruit
      const fr=s.v('fruit');orbit.rotation.set(.12,-s.t*.16+s.spin*.6,-.1);
      for(const f in F){const g=F[f],to=f===cur?fr:0;g.userData.k+=(to-g.userData.k)*(1-Math.exp(-dt*(to?4:9)));const k=g.userData.k;g.visible=k>.01;if(!g.visible)continue;
        g.scale.setScalar(.45+.55*k);g.children.forEach(h=>{const {i,r}=h.userData;h.scale.setScalar(k);h.children[0].rotation.set(r.x+s.t*.35,r.y+s.t*.28,r.z)})}
    }
  };
  return api;
}});
