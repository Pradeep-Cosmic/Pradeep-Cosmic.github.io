// Redraws the still images in concepts/img from the live 3D scenes. Used when 3D is off (reduced motion, data saver, no WebGL).
// Usage: python3 -m http.server 8000 & node tools/concept_stills.js [taal|dakiya|chuski]   (needs Playwright, and Python with Pillow)
const {chromium}=require('playwright'),{execFileSync}=require('child_process'),path=require('path'),fs=require('fs'),os=require('os');
const JOBS={
  taal:[['taal-1',0],['taal-2',1],['taal-3',2],...['bone','ink','leaf'].map(f=>[`taal-${f}`,3,`w.finish('${f}',true)`])],
  dakiya:[['dakiya-1',0],['dakiya-2',1,'w.goto(0)'],['dakiya-3',2],...[0,1,2,3].map(i=>[`dakiya-stop-${i+1}`,1,`w.goto(${i})`,1])],
  chuski:[...['mango','kala','rose','lime'].map(f=>[`chuski-${f}`,0,`w.flavour('${f}')`]),['chuski-2',1,"w.flavour('mango')"],['chuski-3',2],['chuski-4',3],['chuski-5',4]]
};
(async()=>{
  const out=path.join(__dirname,'../concepts/img');fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  for(const [name,jobs] of Object.entries(JOBS)){
    if(process.argv[2]&&process.argv[2]!==name)continue;
    const p=await b.newPage({viewport:{width:1000,height:1000}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>/error|3D is off/i.test(m.type()+m.text())&&console.log(m.text()));
    // software rendering is fine for a still
    await p.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,o){if(o)delete o.failIfMajorPerformanceCaveat;return g.call(this,t,o)}});
    await p.goto(`http://localhost:8000/concepts/${name}/`);await p.waitForFunction(()=>window.__stage,null,{timeout:60000});
    for(const [file,pose,code,stamp] of jobs){
      const url=await p.evaluate(([i,c])=>{const w=window.__stage.world;if(c)new Function('w',c)(w);return window.__stage.still(i,1400)},[pose,code]);
      const png=path.join(os.tmpdir(),file+'.png');fs.writeFileSync(png,Buffer.from(url.split(',')[1],'base64'));
      execFileSync('python3',['-c',`import sys
from PIL import Image
i=Image.open(sys.argv[1])
i=i.crop((480,150,480+400,150+488)).resize((240,293)) if sys.argv[3]=='1' else i.resize((1000,1000),Image.LANCZOS)
i.save(sys.argv[2],quality=82,method=6)`,png,path.join(out,file+'.webp'),stamp?'1':'0']);
      console.log(file,Math.round(fs.statSync(path.join(out,file+'.webp')).size/1024)+' KB');
    }
    await p.close();
  }
  await b.close();
})();
