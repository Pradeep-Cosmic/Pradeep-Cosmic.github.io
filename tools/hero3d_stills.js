// Redraws the still images of the hero desk (img/hero/desk-light.webp and desk-dark.webp) from the live scene.
// Usage: python3 -m http.server 8000 & node tools/hero3d_stills.js   (needs Playwright and Python with Pillow)
const {chromium}=require('playwright'),{execFileSync}=require('child_process'),path=require('path'),fs=require('fs'),os=require('os');
(async()=>{
  const out=path.join(__dirname,'../img/hero');fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  await Promise.all(['light','dark'].map(async colorScheme=>{
    const p=await b.newPage({viewport:{width:1440,height:900},deviceScaleFactor:2,colorScheme});
    // software rendering is fine for a still
    await p.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,o){if(o)delete o.failIfMajorPerformanceCaveat;return g.call(this,t,o)}});
    await p.goto('http://localhost:8000/',{waitUntil:'domcontentloaded'});
    await p.waitForSelector('#hero3d.live',{timeout:20000});await p.waitForTimeout(1500);
    await p.addStyleTag({content:'html,body{background:transparent!important}body *{visibility:hidden!important}.hero3d::before{display:none}.hero3d{position:fixed!important;left:0;top:0;width:480px!important;margin:0!important}.hero3d canvas{visibility:visible!important}.aura{display:none!important}'});
    await p.waitForTimeout(1200);
    const png=path.join(os.tmpdir(),`desk-${colorScheme}.png`);
    await p.screenshot({path:png,omitBackground:true,clip:{x:0,y:0,width:480,height:360}});
    execFileSync('python3',['-c','import sys;from PIL import Image;Image.open(sys.argv[1]).save(sys.argv[2],quality=84,method=6)',png,path.join(out,`desk-${colorScheme}.webp`)]);
  }));
  await b.close();
})();
