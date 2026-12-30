import {concept,$,$$} from './page.js';
let world=null,count=0;
// ---- hold to ride: button, or the right arrow key ----
const rides=$$('.ride'),set=v=>{if(world)world.ride=v;rides.forEach(b=>b.classList.toggle('on',v))};
rides.forEach(b=>{
  b.addEventListener('pointerdown',e=>{if(!e.button){b.setPointerCapture(e.pointerId);set(true)}});
  for(const n of['pointerup','pointercancel','lostpointercapture','blur'])b.addEventListener(n,()=>set(false));
  b.addEventListener('contextmenu',e=>e.preventDefault());
  b.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();set(true)}});
  b.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')set(false)});
});
addEventListener('keydown',e=>{if(e.key==='ArrowRight'&&!e.repeat)set(true)});addEventListener('keyup',e=>{if(e.key==='ArrowRight')set(false)});

// ---- the four letters ----
const LETTER=[
  ['For the lighthouse','“The bulb is fine. I just like it when somebody checks.”'],
  ['For the pink house','“Your sister has moved again. Same hill, other side.”'],
  ['For the tea stall','“We owe you for eleven cups. Please find enclosed: a drawing of a goat.”'],
  ['For the tree house','“Come down for dinner. This is the third letter.”']
];
const tabs=$$('[data-stop]');
function read(i){tabs.forEach((t,j)=>t.setAttribute('aria-pressed',j===i));$('#to').textContent=LETTER[i][0];$('#letter').textContent=LETTER[i][1];$('#stamp').src=`../img/dakiya-stop-${i+1}.webp`}
tabs.forEach((t,i)=>t.addEventListener('click',()=>{read(i);world?.goto(i)}));

concept(()=>import('./dakiya-scene.js'),w=>{world=w;w.onStop=()=>{count++;$$('.count').forEach(e=>e.textContent=count)}});
