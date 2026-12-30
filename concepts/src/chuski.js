import {concept,$,$$} from './page.js';
const root=document.documentElement,still=$('#hero-still');
let world=null,f='mango';
const NAME={mango:'Mango chilli',kala:'Kala khatta',rose:'Rose',lime:'Lime mint'};
function pick(k){
  f=k;root.dataset.f=k;$('meta[name=theme-color]').content=getComputedStyle(root).getPropertyValue('--bg').trim();
  $$('[data-pick]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pick===k));$$('.fname').forEach(e=>e.textContent=NAME[k]);
  still.src=`../img/chuski-${k}.webp`;world?.flavour(k);
}
$$('[data-pick]').forEach(b=>b.addEventListener('click',()=>pick(b.dataset.pick)));

// ---- hold to slurp ----
let ac,noise,gain,filt;
function slurpSound(on){
  if(!ac){
    if(!on)return;
    ac=new (window.AudioContext||window.webkitAudioContext)();const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);
    for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(.55+.45*Math.sin(i/ac.sampleRate*2*Math.PI*17));   // a bubbly wobble, 17 times a second
    noise=ac.createBufferSource();noise.buffer=b;noise.loop=true;filt=ac.createBiquadFilter();filt.type='bandpass';filt.Q.value=3.5;gain=ac.createGain();gain.gain.value=0;noise.connect(filt).connect(gain).connect(ac.destination);noise.start();
  }
  if(ac.state==='suspended')ac.resume();const t=ac.currentTime;
  gain.gain.cancelScheduledValues(t);gain.gain.setTargetAtTime(on?.4:0,t,on?.05:.04);
  if(on){filt.frequency.cancelScheduledValues(t);filt.frequency.setValueAtTime(500,t);filt.frequency.linearRampToValueAtTime(2300,t+2.4)}
}
const sip=$('#sip'),dip=$('#dip'),bar=$('#level'),say=$('#say');let empty=false;
const hold=v=>{if(!world||(v&&empty))return;world.sip=v;slurpSound(v)};
sip.addEventListener('pointerdown',e=>{if(!e.button){sip.setPointerCapture(e.pointerId);hold(true)}});
for(const n of['pointerup','pointercancel','lostpointercapture','blur'])sip.addEventListener(n,()=>hold(false));
sip.addEventListener('contextmenu',e=>e.preventDefault());
sip.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();hold(true)}});
sip.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')hold(false)});
dip.addEventListener('click',()=>{world?.dip();empty=false;sip.disabled=false;say.textContent='Dipped again. Go on.'});

concept(()=>import('./chuski-scene.js'),w=>{
  world=w;if(f!=='mango')w.flavour(f);
  w.onLevel=l=>{bar.style.transform=`scaleX(${l})`;if(l===0&&!empty){empty=true;hold(false);sip.disabled=true;say.textContent='All gone. Just ice now.'}};
});
