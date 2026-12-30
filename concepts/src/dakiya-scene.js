// Dakiya: a very small planet with one road round it, four letterboxes and a postman who never quite stops.
import {THREE,createStage,Kit,lerp,clamp,ease} from './stage.js';
import {SimplexNoise} from 'three/addons/math/SimplexNoise.js';

const TAU=Math.PI*2;
export default canvas=>createStage({canvas,span:3.1,cam:[0,.2,1],env:.42,exposure:1.02,poses:[
  {night:0,zoom:1},{night:.12,zoom:1.2},{night:1,zoom:1.2}
],build({scene,root,small}){
  let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,noise=new SimplexNoise({random:rnd});
  const lean=new THREE.Group();lean.rotation.x=.2;root.add(lean);const planet=new THREE.Group();lean.add(planet);
  const ss=(a,b,x)=>ease(clamp((x-a)/(b-a),0,1));
  // ---- land ----
  const height=(x,y,z)=>{
    const n=noise.noise3d(x*1.5+3,y*1.5,z*1.5)*.6+noise.noise3d(x*3.4,y*3.4+5,z*3.4)*.28,off=ss(.13,.42,Math.abs(z));
    let h=off*(n*.13+.01);const m=ss(.45,.8,n)*off;return h+m*.13;
  };
  const g=new THREE.IcosahedronGeometry(1,small?22:34),p=g.attributes.position,col=new Float32Array(p.count*3),c=new THREE.Color(),v=new THREE.Vector3();
  for(let i=0;i<p.count;i+=3){
    let h=0,az=0;
    for(let k=0;k<3;k++){v.fromBufferAttribute(p,i+k).normalize();const q=height(v.x,v.y,v.z);h+=q/3;az+=Math.abs(v.z)/3;v.multiplyScalar(1+q);p.setXYZ(i+k,v.x,v.y,v.z)}
    const j=(rnd()-.5)*.05;
    if(az<.052)c.set(0xe9cf9b);else if(h<-.012)c.set(0xf0d9a4);else if(h>.15)c.set(0xfdfdf8);else if(h>.105)c.set(0xa98b74);else c.set(h>.05?0x4fa05a:0x7cc263);
    c.offsetHSL(0,0,j);for(let k=0;k<3;k++)c.toArray(col,(i+k)*3);
  }
  g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();
  const land=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.85}));land.castShadow=land.receiveShadow=true;planet.add(land);
  const sea=new THREE.Mesh(new THREE.IcosahedronGeometry(.984,small?12:20),new THREE.MeshPhysicalMaterial({color:0x2f9fd6,roughness:.18,flatShading:true,clearcoat:.6}));sea.receiveShadow=true;planet.add(sea);

  // ---- everything standing on it ----
  const kit=new Kit(),glow=new Kit(),Y=new THREE.Vector3(0,1,0);
  // a frame on the surface: a = angle along the road (0 is the top), z = distance off the road
  const spot=(a,z,s=1,turn=0,sink=.004)=>{
    const r=Math.sqrt(1-z*z),d=new THREE.Vector3(Math.sin(a)*r,Math.cos(a)*r,z),h=1+height(d.x,d.y,d.z)-sink;
    const q=new THREE.Quaternion().setFromUnitVectors(Y,d).multiply(new THREE.Quaternion().setFromAxisAngle(Y,turn));
    return new THREE.Matrix4().compose(d.multiplyScalar(h),q,new THREE.Vector3(s,s,s));
  };
  const box=new THREE.BoxGeometry(1,1,1),cyl=new THREE.CylinderGeometry(1,1,1,14),cone=new THREE.ConeGeometry(1,1,7),ball=new THREE.IcosahedronGeometry(1,1),roof=(()=>{const g=new THREE.CylinderGeometry(.001,.7071,1,4,1);g.rotateY(Math.PI/4);return g})(),dome=new THREE.SphereGeometry(1,14,8,0,TAU,0,Math.PI/2);
  const window_=(x,y,z,w=.03,h=.035,r=0)=>glow.add(box,0xffffff,x,y,z,[w,h,.006],r);
  const both=(m,f)=>{kit.push(m);glow.push(m);f();kit.pop();glow.pop()};
  const letterbox=(x,z)=>{kit.add(cyl,0xc8211b,x,.062,z,[.026,.1,.026]).add(dome,0xc8211b,x,.112,z,[.031,.02,.031]).add(cyl,0x1c1a22,x,.008,z,[.029,.018,.029]).add(box,0x1c1a22,x,.092,z+.025,[.028,.006,.006]).add(box,0xfdf6e3,x,.066,z+.0255,[.022,.024,.004])};
  const STOPS=[0,TAU/4,TAU/2,TAU*3/4].map(a=>a+.42);
  // 1. lighthouse
  both(spot(STOPS[0],-.27,1.1),()=>{for(let i=0;i<5;i++)kit.add(new THREE.CylinderGeometry(.052-i*.005,.057-i*.005,.075,16),i%2?0xe2452f:0xfdf6e3,0,.037+i*.075,0);
    kit.add(cyl,0x2b2733,0,.38,0,[.05,.012,.05]).add(cone,0xe2452f,0,.468,0,[.046,.05,.046]);glow.add(cyl,0xffffff,0,.415,0,[.028,.055,.028]);kit.add(box,0xfdf6e3,.13,.045,.01,[.13,.09,.1]).add(roof,0x3d6fb4,.13,.115,.01,[.17,.06,.14]);window_(.11,.05,.063);window_(.155,.05,.063)});
  // 2. hill house with a dome
  both(spot(STOPS[1],-.27,1.12),()=>{kit.add(box,0xf7b7a3,0,.07,0,[.2,.14,.14]).add(box,0xf4e1c1,0,.146,0,[.22,.014,.16]).add(box,0xf7b7a3,.03,.19,0,[.11,.08,.1]).add(dome,0xf5c33b,.03,.23,0,[.05,.055,.05]).add(cyl,0xf5c33b,.03,.3,0,[.004,.05,.004]).add(box,0x7a4a2b,-.05,.045,.072,[.035,.09,.006]);window_(.02,.08,.073);window_(.07,.08,.073);window_(.03,.19,.053);
    for(let i=0;i<5;i++)kit.add(box,[0xe2452f,0xf5c33b,0x3d6fb4,0xffffff,0x4fa05a][i],-.16-.03*i,.2-.012*Math.sin(i/4*Math.PI),.04,[.02,.026,.003],0,0,.1)});
  // 3. tea stall
  both(spot(STOPS[2],-.25,1.15),()=>{kit.add(box,0x3f8f86,0,.05,0,[.2,.1,.09]).add(box,0xfdf6e3,0,.104,.01,[.22,.012,.12]);for(const x of[-.1,.1])kit.add(cyl,0x7a4a2b,x,.11,.055,[.005,.22,.005]);
    for(let i=0;i<6;i++)kit.add(box,i%2?0xfdf6e3:0xe2452f,-.105+i*.042,.22,.02,[.042,.01,.17],0,.24);kit.add(cyl,0xc9ccd2,-.04,.13,.01,[.025,.04,.025]).add(cone,0xc9ccd2,-.04,.157,.01,[.02,.016,.02]);for(let i=0;i<4;i++)kit.add(cyl,0xb8652e,.02+i*.022,.119,.03,[.007,.018,.007]);glow.add(ball,0xffffff,.07,.19,.05,.013);
    kit.add(box,0x9a6236,.02,.03,.13,[.17,.01,.04]);for(const x of[-.05,.09])kit.add(box,0x7a4a2b,x,.014,.13,[.01,.028,.035])});
  // 4. banyan with a house up in it
  both(spot(STOPS[3],-.28,1.2),()=>{kit.add(cyl,0x8a5a35,0,.1,0,[.036,.2,.036]);for(let i=0;i<6;i++){const a=i*1.05;kit.add(cyl,0x9a6a42,Math.cos(a)*.085,.08,Math.sin(a)*.085,[.008,.17,.008])}
    [[0,.29,-.02,.12],[.11,.25,.01,.085],[-.11,.25,.01,.09],[.05,.25,.08,.07],[-.05,.24,-.09,.08]].forEach(([x,y,z,s],i)=>kit.add(ball,i%2?0x3e8f4e:0x55aa5c,x,y,z,[s,s*.8,s]));
    kit.add(box,0xf5c33b,-.02,.2,.11,[.1,.075,.07]).add(roof,0xe2452f,-.02,.262,.11,[.14,.05,.11]).add(box,0x7a4a2b,-.02,.158,.11,[.13,.01,.1]);window_(-.02,.2,.147)});
  STOPS.forEach(a=>both(spot(a-.13,-.085,1.05),()=>letterbox(0,0)));
  // trees, palms, rocks: kept off the road and out of the sea
  const near=(a,z)=>STOPS.some(s=>Math.abs(((a-s+Math.PI)%TAU+TAU)%TAU-Math.PI)<.32&&z<0&&z>-.5);
  for(let i=0,n=0;n<(small?95:150)&&i<2500;i++){
    const a=rnd()*TAU,z=(rnd()*2-1)*.93;if(Math.abs(z)<.12||near(a,z)||(z>0&&z<.2&&rnd()<.6))continue;
    const r=Math.sqrt(1-z*z),h=height(Math.sin(a)*r,Math.cos(a)*r,z);if(h<-.004||h>.12)continue;n++;
    kit.push(spot(a,z,.7+rnd()*.7,rnd()*6));const t=rnd();
    if(h<.02&&t<.45){for(let k=0;k<4;k++)kit.add(cyl,0xa87a4a,.004*k*k,.02+k*.036,0,[.009-.001*k,.04,.009-.001*k],0,0,-.06*k);for(let k=0;k<6;k++)kit.add(ball,0x3f9e53,.036+Math.cos(k*1.05)*.04,.155,Math.sin(k*1.05)*.04,[.045,.006,.014],-k*1.05,0,-.35)}
    else if(t<.72){kit.add(cyl,0x8a5a35,0,.02,0,[.009,.05,.009]);kit.add(cone,0x2f7d4a,0,.075,0,[.045,.085,.045]).add(cone,0x3e9457,0,.118,0,[.034,.07,.034])}
    else if(t<.93){kit.add(cyl,0x8a5a35,0,.025,0,[.009,.06,.009]).add(ball,rnd()<.22?0xf28aa5:0x58ad5b,0,.08,0,[.043,.047,.043])}
    else kit.add(ball,0xb5a99b,0,.01,0,[.03,.022,.026]);kit.pop();
  }
  // road dashes
  for(let i=0;i<60;i++){kit.push(spot(i/60*TAU,0,1,0,0));kit.add(box,0xfff3d2,0,.0015,0,[.03,.002,.006]);kit.pop()}
  const things=kit.mesh({flatShading:true,roughness:.7});planet.add(things);
  const lit=glow.mesh({roughness:.4});lit.material.vertexColors=false;lit.material.color.set(0x5b7f95);lit.material.emissive.set(0xffb84a);lit.castShadow=false;planet.add(lit);

  // ---- clouds and stars ----
  const kc=new Kit();for(let i=0;i<9;i++){const a=i/9*TAU+rnd()*.4,z=i%4===3?.6+rnd()*.15:-.28-rnd()*.5,r=Math.sqrt(1-Math.min(.9,z*z)),R=1.5+rnd()*.16;kc.push(kc.at(Math.sin(a)*r*R,Math.cos(a)*r*R,z*.9,.7+rnd()*.5));for(let k=0;k<4;k++)kc.add(ball,0xffffff,(k-1.5)*.075,Math.sin(k*2)*.018,(rnd()-.5)*.05,[.07+.02*(k%3),.05,.055]);kc.pop()}
  const clouds=kc.mesh({roughness:1});clouds.castShadow=false;clouds.receiveShadow=false;lean.add(clouds);
  const sg=new THREE.BufferGeometry(),sp=[];for(let i=0;i<240;i++){v.set(rnd()-.5,rnd()-.5,rnd()-.5).normalize().multiplyScalar(2+rnd()*1.1);if(v.z<.5)sp.push(v.x,v.y,v.z-1.2)}
  sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));const starM=new THREE.PointsMaterial({color:0xfff6dc,size:small?2.4:3,sizeAttenuation:false,transparent:true,opacity:0}),stars=new THREE.Points(sg,starM);root.add(stars);

  // ---- the postman ----
  const rider=new THREE.Group();lean.add(rider);const S=.27,bike=new THREE.Group();bike.scale.setScalar(S);bike.position.set(0,1.0,.0);rider.add(bike);
  const kr=new Kit(),RED=0xd02a20,KHAKI=0xc79a5b,SKIN=0x9a5f3c,DK=0x2a2430,W=.24;
  const bar=(a,b,r,col,k=kr)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),L=A.distanceTo(B),q=new THREE.Quaternion().setFromUnitVectors(Y,B.clone().sub(A).normalize());k.push(new THREE.Matrix4().compose(A.add(B).multiplyScalar(.5),q,new THREE.Vector3(1,1,1))).add(cyl,col,0,0,0,[r,L,r]).pop()};
  // frame, facing +x
  bar([-.4,W,0],[-.05,W+.02,0],.022,RED);bar([-.4,W,0],[-.14,.62,0],.018,RED);bar([-.05,W+.02,0],[-.16,.7,0],.024,RED);bar([-.05,W+.02,0],[.3,.62,0],.024,RED);bar([-.14,.62,0],[.29,.66,0],.022,RED);bar([.42,W,0],[.28,.76,0],.022,RED);bar([.28,.78,-.17],[.28,.78,.17],.018,DK);
  kr.add(ball,DK,-.17,.73,0,[.13,.04,.07]);kr.add(box,0x8a5a35,-.44,.6,0,[.3,.03,.24]);kr.add(box,0xb8743a,-.46,.72,0,[.28,.22,.26]).add(box,0xfdf6e3,-.44,.85,.02,[.2,.05,.16],.2);kr.add(box,0xfdf6e3,.47,.74,0,[.2,.17,.24]);kr.add(ball,0xfff0b0,.42,.6,0,.045);
  // body
  kr.push(kr.at(-.14,.78,0,1,0,0,-.22));kr.add(new THREE.CapsuleGeometry(.125,.26,4,12),KHAKI,0,.22,0,[1,1,1.12]).add(box,0x7a4a2b,0,.07,0,[.27,.045,.29]).add(sphereish(),SKIN,.05,.6,0,[.125,.14,.12]).add(cyl,SKIN,.02,.45,0,[.05,.08,.05]);
  kr.add(cyl,0xb0854a,.04,.72,0,[.135,.075,.135]).add(cyl,RED,.04,.69,0,[.138,.025,.138]).add(cyl,DK,.13,.685,0,[.1,.014,.1]).add(ball,DK,.16,.57,0,[.022,.016,.075]).add(ball,SKIN,.175,.605,0,[.03,.026,.024]).add(ball,DK,.155,.635,.045,.013).add(ball,DK,.155,.635,-.045,.013).pop();
  for(const s of[-1,1]){bar([-.02,1.13,s*.14],[.14,.96,s*.2],.042,KHAKI);bar([.14,.96,s*.2],[.29,.8,s*.15],.034,SKIN)}
  bar([-.02,1.17,.12],[-.18,.82,-.15],.018,0x7a4a2b);
  function sphereish(){return new THREE.SphereGeometry(1,16,12)}
  bike.add(kr.mesh({roughness:.6}));
  const wheels=[-.4,.42].map(x=>{const k=new Kit();k.add(new THREE.TorusGeometry(W-.02,.026,8,28),DK);for(let i=0;i<4;i++)k.add(cyl,0xd8d8dc,0,0,0,[.007,W*1.8,.007],0,0,i*Math.PI/4);const m=k.mesh({roughness:.5});m.position.set(x,W,0);bike.add(m);return m});
  const limb=(r,c)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r*.85,1,10),new THREE.MeshStandardMaterial({color:c,roughness:.7}));m.castShadow=true;bike.add(m);return m};
  const legs=[1,-1].map(s=>({s,a:limb(.068,KHAKI),b:limb(.052,KHAKI),f:limb(.05,DK)}));
  const A=new THREE.Vector3(),B=new THREE.Vector3(),K=new THREE.Vector3();
  const put=(m,a,b)=>{const L=a.distanceTo(b);m.position.copy(a).add(b).multiplyScalar(.5);m.scale.y=L;m.quaternion.setFromUnitVectors(Y,b.clone().sub(a).divideScalar(L))};
  const pedal=ph=>legs.forEach(l=>{const t=ph+(l.s>0?0:Math.PI);A.set(-.15,.8,l.s*.08);B.set(-.05+Math.cos(t)*.11,W+.05-Math.sin(t)*.11,l.s*.1);const d=A.distanceTo(B),h=Math.sqrt(Math.max(.002,.31*.31-d*d/4));K.copy(A).add(B).multiplyScalar(.5);K.x+=h*(A.y-B.y)/d;K.y+=h*(B.x-A.x)/d;put(l.a,A,K);put(l.b,K,B);A.set(B.x-.05,B.y-.02,B.z);K.set(B.x+.1,B.y-.01,B.z);put(l.f,A,K)});
  // a letter that hops into the box
  const mail=new THREE.Mesh(box,new THREE.MeshStandardMaterial({color:0xffffff,roughness:.6}));mail.scale.set(.06,.042,.004);mail.visible=false;lean.add(mail);

  const sun=new THREE.DirectionalLight(0xfff0d2,2.6);sun.position.set(-3,5,4.4);sun.castShadow=true;sun.shadow.mapSize.setScalar(small?1024:2048);sun.shadow.bias=-.0005;sun.shadow.normalBias=.015;sun.shadow.radius=3;
  Object.assign(sun.shadow.camera,{left:-1.7,right:1.7,top:1.7,bottom:-1.7,near:1,far:12});scene.add(sun);
  const hemi=new THREE.HemisphereLight(0xdff1ff,0x8fae7a,.9);scene.add(hemi);
  const lamp=new THREE.PointLight(0xffc766,0,.9,1.6);lamp.position.set(.17,1.16,.1);rider.add(lamp);
  const DAY=new THREE.Color(0xfff0d2),NIGHT=new THREE.Color(0x9db4ff),SEA=new THREE.Color(0x2f9fd6),SEAN=new THREE.Color(0x1b4f94);

  let ang=-.12,spd=.1,wheel=0,goal=null,mt=9,shown=-1,park=0;
  const api={
    ride:false,onStop:null,still:false,
    goto(i){const to=STOPS[i]-.13-.09;goal=ang+((to-ang)%TAU+TAU)%TAU;if(goal-ang<.02)goal=ang},
    tap(ray){if(ray.intersectObjects([land,sea,things],false)[0])spd=Math.min(1.8,spd+.7)},
    update(s){
      const dt=s.dt,n=s.v('night');
      if(api.ride){goal=null;park=0}
      let to=api.ride?1.05:park>0?0:.1;
      if(goal!==null){const d=goal-ang;to=clamp(d*1.7,.02,2.4);if(d<.006){goal=null;to=0;spd=0;park=7}}
      park=Math.max(0,park-dt);spd+=(to-spd)*(1-Math.exp(-dt*(api.ride?3:4)));
      const drag=s.spin;s.spin=0;const old=ang;ang+=spd*dt-drag;wheel+=ang-old;
      planet.rotation.z=ang;clouds.rotation.z=ang*.55+s.t*.02;
      wheels.forEach(w=>w.rotation.z=-wheel/(S*W));pedal(wheel/(S*W)*.42);
      bike.rotation.z=clamp(spd-.1,0,1)*.03+Math.sin(wheel*60)*.006*Math.min(1,spd*3);bike.position.y=1.002+Math.abs(Math.sin(wheel*34))*.004;
      lean.rotation.set(.2+s.py*.05,s.px*.12,0);
      // passing a letterbox delivers a letter
      STOPS.forEach((a,i)=>{const x=a-.13,k0=Math.floor((old-x+.07)/TAU),k1=Math.floor((ang-x+.07)/TAU);if(k1>k0){mt=0;mail.userData.i=i;api.onStop?.(i)}});
      if(mt<.8){mt+=dt;const t=clamp(mt/.7,0,1);const a=ang-(STOPS[mail.userData.i]-.13);mail.visible=t<1;const bx=Math.sin(-a)*1.09,by=Math.cos(a)*1.09;mail.position.set(lerp(-.09,bx,t),lerp(1.2,by,t)+Math.sin(t*Math.PI)*.16,lerp(.02,-.085,t));mail.rotation.set(t*5,t*4,0)}else mail.visible=false;
      // time of day
      if(Math.abs(n-shown)>.001){shown=n;sun.intensity=lerp(2.6,1.15,n);sun.color.copy(DAY).lerp(NIGHT,n);hemi.intensity=lerp(.9,.35,n);scene.environmentIntensity=lerp(.42,.22,n);
        lit.material.emissiveIntensity=ss(.3,.8,n)*3.2;lamp.intensity=ss(.3,.8,n)*1.5;starM.opacity=ss(.45,1,n);stars.visible=n>.4;clouds.material.color.setScalar(lerp(1,.45,n));sea.material.color.copy(SEA).lerp(SEAN,n)}
      stars.rotation.z=ang*.12;
    }
  };
  return api;
}});
