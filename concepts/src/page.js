// What every concept page needs before (and without) the 3D: the motion switch and the lazy scene loader.
const root=document.documentElement;
export const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
export function concept(load,ready){
  const btn=$('#motion'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData;
  let api=null,on=false;
  const label=()=>{btn.setAttribute('aria-pressed',on);btn.textContent=on?'Pause motion':api?'Resume motion':'Play in 3D'};
  async function boot(){
    btn.disabled=true;
    try{
      const m=await load();api=m.default($('#stage'));api.start();
      on=true;window.__stage=api;ready?.(api.world);
      requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.add('live')));
      btn.disabled=false;btn.hidden=false;label();
    }catch(e){btn.hidden=true;console.info('3D is off here, showing still images.',e.message)}
  }
  btn.addEventListener('click',()=>{
    if(!api)return boot();
    on=!on;root.classList.toggle('paused',!on);api.pause(!on);label();
  });
  if(calm){btn.hidden=false;label()}
  else if(document.readyState==='complete')boot();else addEventListener('load',boot);
}
