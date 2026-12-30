// Studio lighting and texture helper shared by the 3D scenes and the home page hero.
import * as THREE from 'three';

// ---------- studio environment ----------
// A big soft room lit by softboxes, rendered once into a cube map. Used for reflections and fill light
// (and handed to the path tracer in Render mode).
export function studioScene(warm=0){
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

export function canvasTex(w,h,draw,srgb=true){
  const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;
}
