import {concept,$,$$} from './page.js';
const root=document.documentElement;
let world=null;

// ---- a small tabla, synthesised: tuned partials for the treble drum, a gliding sine for the bass ----
let ac,out;
function audio(){
  if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();out=ac.createDynamicsCompressor();const g=ac.createGain();g.gain.value=.8;out.connect(g).connect(ac.destination)}
  if(ac.state==='suspended')ac.resume();return ac;
}
function partial(f,g,d,t,glide){
  const o=ac.createOscillator(),a=ac.createGain();o.frequency.setValueAtTime(f,t);if(glide)o.frequency.exponentialRampToValueAtTime(glide,t+.16);
  a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.003);a.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(a).connect(out);o.start(t);o.stop(t+d+.02);
}
function click(g,t,f=2400){
  const n=ac.createBufferSource(),b=ac.createBuffer(1,ac.sampleRate*.03,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**3;
  n.buffer=b;const q=ac.createBiquadFilter(),a=ac.createGain();q.type='bandpass';q.frequency.value=f;a.gain.value=g;n.connect(q).connect(a).connect(out);n.start(t);
}
const SA=294;
const STROKE={
  na(t){click(.7,t,3200);partial(SA*2,.26,.5,t);partial(SA*3,.2,.32,t);partial(SA*4,.08,.2,t)},
  tin(t){click(.35,t,1800);partial(SA,.36,1.1,t);partial(SA*2,.1,.6,t);partial(SA*3,.05,.3,t)},
  ge(t){click(.3,t,400);partial(86,.8,.75,t,118);partial(172,.12,.3,t,230)},
  dha(t){STROKE.ge(t);STROKE.na(t)},
  dhin(t){STROKE.ge(t);STROKE.tin(t)}
};
const SPOT={na:[.62,.3],tin:[.3,.1],ge:[-.2,-.1],dha:[.45,.2],dhin:[.2,0]};
function flash(k){
  const p=$(`[data-pad="${k}"]`);if(p){p.classList.remove('hit');void p.offsetWidth;p.classList.add('hit')}
}
function show(k){world?.hit(...SPOT[k],k==='dha'||k==='dhin'?1.2:.9);flash(k)}
// the speaker already moves where it was tapped, so a tap only adds sound
function tapped(k){audio();STROKE[k](ac.currentTime+.005);flash(k)}
function play(k){audio();STROKE[k](ac.currentTime+.005);show(k)}
$$('[data-pad]').forEach(b=>{b.addEventListener('pointerdown',()=>play(b.dataset.pad));b.addEventListener('click',e=>{if(!e.detail)play(b.dataset.pad)})});
addEventListener('keydown',e=>{
  if(e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;
  const b=$(`[data-key="${e.key.toLowerCase()}"]`);if(b)play(b.dataset.pad);
});

// ---- teentaal: sixteen beats in four groups ----
const BEATS='dha dhin dhin dha dha dhin dhin dha dha tin tin na na dhin dhin dha'.split(' '),cells=$$('#beats li'),btn=$('#loop');
let timer=0,next=0,i=0;
function tick(){
  while(next<ac.currentTime+.12){
    const n=i++%16,k=BEATS[n],t=next;STROKE[k](t);next+=60/132;
    setTimeout(()=>{if(!timer)return;cells.forEach((c,j)=>c.classList.toggle('on',j===n));show(k)},Math.max(0,(t-ac.currentTime)*1000));
  }
}
const stop=()=>{clearInterval(timer);timer=0;cells.forEach(c=>c.classList.remove('on'));btn.textContent='Play teentaal';btn.setAttribute('aria-pressed',false)};
btn.addEventListener('click',()=>{
  if(timer)return stop();
  audio();i=0;next=ac.currentTime+.06;timer=setInterval(tick,40);tick();btn.textContent='Stop';btn.setAttribute('aria-pressed',true);
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer)stop()});

// ---- finishes ----
let fin='bone';
$$('[name=finish]').forEach(r=>r.addEventListener('change',()=>{fin=r.value;$('#finishes').dataset.f=fin;$('#finish-still').src=`../img/taal-${fin}.webp`;world?.finish(fin)}));

concept(()=>import('./taal-scene.js'),w=>{world=w;w.finish(fin,true);w.onTap=tapped});
