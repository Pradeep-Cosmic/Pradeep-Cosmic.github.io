{
const $=s=>document.querySelector(s);
const hx=b=>b.pal.map(c=>c[1]);
const C1={"tamarind-tide":1,kosh:2,nadi:1,chalkbird:2,taana:3,ghumo:1,bitbrawl:1,mulch:1,aangan:1,plotline:1};
const mk=(b,p,cls="",lab="")=>`<svg viewBox="0 0 100 100" class="${cls}" ${lab?`role="img" aria-label="${lab}"`:'aria-hidden="true"'}>${b.logo(p||hx(b))}</svg>`;
const svg=(b,cls="")=>mk(b,null,cls);
const rev=b=>{const p=hx(b);return [p[1],p[0],p[2],p[3]]};
const mono=b=>{const p=hx(b);return [p[0],p[1],p[0],p[0]]};
const monoL=b=>{const p=hx(b);return [p[1],p[0],p[1],p[1]]};
function lum(h){const n=parseInt(h.slice(1),16),c=[n>>16,n>>8&255,n&255].map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
const con=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const rgb=h=>{const n=parseInt(h.slice(1),16);return [n>>16,n>>8&255,n&255]};
const cmyk=h=>{const [r,g,b]=rgb(h).map(v=>v/255),k=1-Math.max(r,g,b);if(k>=1)return [0,0,0,100];return [r,g,b].map(v=>Math.round((1-v-k)/(1-k)*100)).concat(Math.round(k*100))};
const vars=b=>{const p=hx(b);return `--bb:${b.bb};--bi:${b.bi};--fd:${b.fd};--fw:${b.fw};--fb:${b.fb};--ls:${b.ls||0};--p0:${p[0]};--p1:${p[1]};--p2:${p[2]};--p3:${p[3]}`};
const ini=s=>s.split(/[ ,]/)[0].slice(0,1);
const FIX=window.FIX||"";const L=id=>FIX?`/case-studies/${id}/`:`#${id}`;const HOME=FIX?"/work/brand/":"#";

/* animation: pop filled shapes, draw stroked lines */
function animate(root){root.querySelectorAll("svg.al").forEach(s=>{const k=[...s.children];const n=k.length,step=Math.min(.16,1.4/n);
 k.forEach((el,i)=>{const stroked=el.getAttribute("stroke")&&(el.getAttribute("fill")==="none"||el.tagName==="path"&&!el.getAttribute("fill"));
  el.classList.remove("pp","dr");
  if(stroked){el.setAttribute("pathLength","1");el.style.strokeDasharray=el.getAttribute("stroke-dasharray")?"":"1";if(!el.getAttribute("stroke-dasharray"))el.classList.add("dr");else el.classList.add("pp")}else el.classList.add("pp");
  el.style.animationDelay=(i*step+.15).toFixed(2)+"s"})})}
function replay(s){const c=s.cloneNode(true);s.replaceWith(c);animate(c.parentNode)}

/* mock-ups */
const box=b=>{const p=hx(b),a=b.app;return `<svg class="mock" viewBox="0 0 300 240" role="img" aria-label="${a.title} box">
<ellipse cx="150" cy="222" rx="120" ry="10" fill="rgba(0,0,0,.25)"/><path d="M40 70 100 40h160l-60 30z" fill="${p[2]}"/>
<path d="M200 70l60-30v140l-60 40z" fill="${p[3]}"/><path d="M200 70l60-30v140l-60 40z" fill="rgba(0,0,0,.18)"/>
<rect x="40" y="70" width="160" height="150" fill="${p[0]}"/><rect x="40" y="70" width="160" height="10" fill="rgba(255,255,255,.12)"/>
<g transform="translate(92 92) scale(.56)"><rect x="4" y="4" width="92" height="92" rx="20" fill="${p[1]}"/>${b.logo(p)}</g>
<text x="120" y="178" text-anchor="middle" fill="${p[1]}" style="font-family:${b.fd};font-weight:${b.fw};font-size:17px">${a.title}</text>
<text x="120" y="198" text-anchor="middle" fill="${p[1]}" opacity=".85" style="font-family:${b.fb};font-size:11px">${a.sub}</text></svg>`};
const phone=b=>{const a=b.app;return `<div class="phone"><div class="scr" style="${a.ctaInk?`--cta:${a.ctaInk}`:""}">
<div class="sb"><span>9:41</span><span>●●● ▮</span></div><div class="hd">${svg(b)}<b>${b.name}</b></div>
<div class="bg"><small>${a.bl}</small><strong>${a.bv}</strong>${a.pct?`<div class="meter"><i style="width:${a.pct}%"></i></div>`:""}</div>
<ul>${a.rows.map(r=>`<li><span>${r[0]}</span><b>${r[1]}</b></li>`).join("")}</ul><div class="cta">${a.cta}</div></div></div>`};
const tag=b=>{const a=b.app;return `<div class="htag">${svg(b)}<b>${b.name}</b><p>${a.title}<br>${a.sub}</p><div class="pr">${a.price}</div></div>`};
const ticket=b=>{const a=b.app;return `<div class="ticket"><div class="m"><div class="r">${a.from}<svg viewBox="0 0 28 16"><path d="M2 8h22m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>${a.to}</div>
<div class="c">${a.city}</div><dl>${a.d.map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join("")}</dl></div><div class="s">${svg(b)}<span>${b.name}</span></div></div>`};
const cover=b=>{const p=hx(b);let city="",win="";[90,130,70,150,110,80,140,100].forEach((h,i)=>{const x=i*30;city+=`<rect x="${x}" y="${300-h}" width="30" height="${h}" fill="${i%2?"#22242b":"#1c1d22"}"/>`;for(let y=300-h+14;y<290;y+=18){if((x+y)%3)win+=`<rect x="${x+8}" y="${y}" width="6" height="6" fill="${(x+y)%7?p[3]:p[2]}" opacity=".9"/>`}});
const fx=[[70,158,p[2]],[150,170,p[3]]];
return `<svg class="mock" viewBox="0 0 240 320" role="img" aria-label="Rooftop Rumble game cover"><rect width="240" height="320" rx="10" fill="${p[0]}"/><circle cx="180" cy="70" r="34" fill="${p[2]}"/>${city}${win}
<rect x="0" y="210" width="240" height="110" fill="#0e0f12"/><rect x="0" y="206" width="240" height="6" fill="${p[1]}" opacity=".85"/>
${fx.map(([x,y,c],i)=>`<g transform="translate(${x} ${y})"><rect width="16" height="16" fill="${c}"/><rect x="2" y="16" width="12" height="18" fill="${c}"/><rect x="${i?-8:14}" y="18" width="10" height="6" fill="${c}"/><rect x="4" y="4" width="3" height="3" fill="${p[0]}"/><rect x="9" y="4" width="3" height="3" fill="${p[0]}"/><rect x="2" y="34" width="5" height="8" fill="${c}"/><rect x="9" y="34" width="5" height="8" fill="${c}"/></g>`).join("")}
<path d="M112 168l6-8 4 6 6-10" stroke="${p[1]}" stroke-width="3" fill="none"/>
<text x="20" y="250" fill="${p[1]}" style="font-family:${b.fd};font-weight:700;font-size:28px">ROOFTOP</text><text x="20" y="280" fill="${p[2]}" style="font-family:${b.fd};font-weight:700;font-size:28px">RUMBLE</text>
<g transform="translate(192 268) scale(.32)">${b.logo(p)}</g><text x="20" y="302" fill="${p[1]}" opacity=".7" style="font-family:${b.fb};font-size:10px">1 to 4 players · same couch</text></svg>`};
const board=b=>{const p=hx(b),a=b.app;return `<svg class="mock" viewBox="0 0 300 230" role="img" aria-label="${a.title} hoarding">
<defs><linearGradient id="sky-${b.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd9cc"/><stop offset="1" stop-color="${p[1]}"/></linearGradient></defs>
<rect width="300" height="230" rx="10" fill="url(#sky-${b.id})"/><path d="M0 190q60-30 120-8t180-12v60H0z" fill="${p[3]}" opacity=".7"/>
<rect x="88" y="150" width="8" height="60" fill="#55504a"/><rect x="204" y="150" width="8" height="60" fill="#55504a"/>
<rect x="30" y="34" width="240" height="122" rx="4" fill="${p[0]}"/><rect x="30" y="148" width="240" height="8" fill="${p[2]}"/>
<g transform="translate(46 52) scale(.62)"><rect x="4" y="4" width="92" height="92" rx="14" fill="${p[1]}"/>${b.logo(p)}</g>
<text x="122" y="80" fill="${p[1]}" style="font-family:${b.fd};font-size:17px">${a.title}</text>
<text x="124" y="102" fill="${p[1]}" opacity=".85" style="font-family:${b.fb};font-size:11px">${a.sub}</text>
<text x="124" y="128" fill="${p[2]}" style="font-family:${b.fb};font-size:11px;font-weight:600">Show homes open daily</text>
<path d="M0 210h300v20H0z" fill="#6f6a62" opacity=".5"/></svg>`};
const R={box,phone,tag,ticket,cover,board};
/*THEMES*/
const tel=b=>`+91 555 010 ${1000+B.indexOf(b)*37}`;
const card=b=>`<div class="card"><div class="t">${svg(b)}<b>${b.name}</b></div><div class="ln"></div><div class="p"><strong>${b.person[0]}</strong>${b.person[1]}<br>${tel(b)}</div></div>`;
const cardBack=b=>`<div class="card back">${svg(b)}<span>${b.tagline}</span></div>`;
const post=(b,i)=>{const q=i==0?b.post[0]:b.heads[i];return `<div class="post${i?" v"+(i+1):""}"><p class="q">${q}</p><div class="f"><span>${svg(b)}${b.name}</span><span>${b.post[1]}</span></div></div>`};
const letter=b=>`<div class="letter"><div class="lh"><div>${svg(b)}<b>${b.name}</b></div><span>${b.field}</span></div><p>13 December 2026</p>${[90,100,96,100,70,0,100,94,100,60].map(w=>w?`<i style="width:${w}%"></i>`:"<br>").join("")}<p style="margin-top:8px"><b>${b.person[0]}</b><br>${b.person[1]}</p><div class="ft"></div></div>`;
const pattern=(b,id,op=.22)=>{const p=hx(b);return `<svg class="pt" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="pt-${id}" width="60" height="60" patternUnits="userSpaceOnUse"><g transform="translate(4 4) scale(.3)">${b.logo(monoL(b))}</g><g transform="translate(36 36) scale(.2) rotate(15 50 50)">${b.logo(monoL(b))}</g></pattern></defs><rect width="400" height="300" fill="${p[0]}"/><rect width="400" height="300" fill="url(#pt-${id})" opacity="${op*3}"/></svg>`};
const tote=b=>{const p=hx(b);return `<svg class="mock" viewBox="0 0 260 300" role="img" aria-label="${b.name} tote bag"><ellipse cx="130" cy="290" rx="100" ry="8" fill="rgba(0,0,0,.22)"/><path d="M85 95V60a45 45 0 0 1 90 0v35" fill="none" stroke="${p[0]}" stroke-width="9" stroke-linecap="round"/><path d="M40 90h180l-10 195H50z" fill="${p[1]}"/><path d="M40 90h180l-2 20H42z" fill="rgba(0,0,0,.06)"/><g transform="translate(90 130) scale(.8)">${b.logo(hx(b))}</g><text x="130" y="246" text-anchor="middle" fill="${p[0]}" style="font-family:${b.fd};font-weight:${b.fw};font-size:19px">${b.name}</text></svg>`};
const web=b=>`<div class="browser" style="${b.app.ctaInk?`--cta:${b.app.ctaInk}`:""}"><div class="chrome"><i></i><i></i><i></i></div><nav><div class="lg">${svg(b)}<b>${b.name}</b></div><span class="navl">${b.web.nav.map(n=>`<span>${n}</span>`).join("")}</span><span class="btn">${b.web.cta}</span></nav><div class="hero"><div><h4>${b.web.h}</h4><p>${b.web.s}</p><span class="go">${b.web.cta}</span></div><div class="art">${pattern(b,"w"+b.id)}<div class="lgw">${svg(b)}</div></div></div></div>`;

/* guideline parts */
const guides=`<g class="gd">${[10,20,30,40,50,60,70,80,90].map(v=>`<line x1="${v}" y1="0" x2="${v}" y2="100"/><line x1="0" y1="${v}" x2="100" y2="${v}"/>`).join("")}<circle cx="50" cy="50" r="36"/><circle cx="50" cy="50" r="18"/></g>`;
const partial=(b,n,cls)=>{const tmp=document.createElement("div");tmp.innerHTML=mk(b);const s=tmp.firstChild;[...s.children].slice(n).forEach(e=>e.remove());s.setAttribute("class",cls);s.insertAdjacentHTML("afterbegin",guides);return s.outerHTML};
const buildSteps=b=>{const n=C1[b.id]||1;return `<div class="three keep3">${[partial(b,n,"sk"),partial(b,99,"sk"),mk(b)].map((s,i)=>`<figure style="margin:0"><div class="lgt on-l" style="color:var(--p0)">${s}</div><figcaption class="cap">${b.build[i]}</figcaption></figure>`).join("")}</div>`};
const clear=b=>`<div class="lgt on-l" style="aspect-ratio:auto;padding:40px 24px;color:var(--p0)"><div class="csw"><span class="x" style="top:4%;left:50%;transform:translateX(-50%)">x</span><span class="x" style="left:5%;top:50%;transform:translateY(-50%)">x</span>${svg(b)}</div></div>`;
const mins=b=>`<div class="mins">${[96,48,24].map(s=>`<figure><div style="width:${s}px;height:${s}px">${svg(b)}</div><span>${s} px</span></figure>`).join("")}</div>`;
const variants=b=>`<div class="four">${[["on-l",mk(b),"Primary"],["on-d",mk(b,rev(b)),"Reversed"],["on-l",mk(b,mono(b)),"One colour"],["on-b",`<div style="width:100%;aspect-ratio:1;border-radius:22%;background:var(--p0);padding:16%;box-shadow:0 10px 20px -10px rgba(0,0,0,.5)">${mk(b,rev(b))}</div>`,"App icon"]].map(([c,s,l])=>`<figure style="margin:0"><div class="lgt ${c}">${s}</div><figcaption class="cap">${l}</figcaption></figure>`).join("")}</div>`;
const misuse=b=>`<div class="four mis">${[["transform:scale(1.35,.75)","Don't stretch it"],["filter:hue-rotate(140deg)","Don't recolour it"],["transform:rotate(-18deg)","Don't rotate it"],["","Don't place it on busy patterns","busy"]].map(([st,l,x])=>`<figure style="margin:0"><div class="lgt ${x||"on-l"}"><div style="${st};width:100%">${svg(b)}</div></div><figcaption class="cap">${l}</figcaption></figure>`).join("")}</div>`;
const swatches=b=>{const w=[40,30,10,20];return `<div class="four">${b.pal.map((c,i)=>{const r=rgb(c[1]),k=cmyk(c[1]),ink=con(c[1],hx(b)[0])>con(c[1],hx(b)[1])?hx(b)[0]:hx(b)[1];return `<div class="sw"><button type="button" data-hex="${c[1]}" aria-label="Copy ${c[0]} ${c[1]}"><div class="c" style="background:${c[1]};color:${ink};${i==1?`box-shadow:inset 0 0 0 1px ${hx(b)[0]}33`:""}">${c[0]}</div></button><div class="m"><code>HEX ${c[1].toUpperCase()}</code><br><code>RGB ${r.join(" ")}</code><br><code>CMYK ${k.join(" ")}</code><br>${c[2]}</div></div>`}).join("")}</div>
<div class="ratio" aria-label="Colour use ratio">${b.pal.map((c,i)=>`<i style="flex:${w[i]};background:${c[1]}"></i>`).join("")}</div><p class="note" style="margin-top:8px">Rough share of each colour across a typical layout: ${b.pal.map((c,i)=>`${c[0]} ${w[i]}%`).join(", ")}. CMYK values are converted from screen colour; check them against a printed proof.</p>`};
const pairs=b=>{const p=hx(b),combos=[[0,1],[1,0],[2,0],[3,0],[0,2],[1,3],[0,3],[2,1]];const seen=new Set();const out=[];combos.forEach(([f,g])=>{const k=f+"-"+g;if(seen.has(k)||p[f]===p[g])return;seen.add(k);out.push([f,g,con(p[f],p[g])])});
 return `<div class="pairs">${out.slice(0,8).map(([f,g,r])=>`<div class="pair" style="background:${p[g]};color:${p[f]};${lum(p[g])>.8?`box-shadow:inset 0 0 0 1px ${p[0]}33`:""}"><span class="t">Aa</span><span>${b.pal[f][0]} on ${b.pal[g][0]}</span><span class="r">${r.toFixed(1)}:1 · ${r>=7?"AAA text":r>=4.5?"AA text":r>=3?"Large text only":"Decoration only"}</span></div>`).join("")}</div>`};
const typeScale=b=>{const rows=[["Display","56 / 1.05",b.fd,b.fw,56,b.tagline],["Heading","32 / 1.1",b.fd,b.fw,32,b.heads[1].replace(/<[^>]+>/g,"")],["Subhead","22 / 1.3",b.fb,600,22,b.web.s.split(".")[0]+"."],["Body","17 / 1.55",b.fb,400,17,b.story],["Caption","13 / 1.4",b.fb,400,13,`${b.person[0]}, ${b.person[1]}`]];
 return `<div class="scale">${rows.map(r=>`<div><span>${r[0]}<br>${r[1]}</span><p style="font-family:${r[2]};font-weight:${r[3]};font-size:min(${r[4]}px,${(r[4]/4).toFixed(1)}vw + ${(r[4]*.55).toFixed(0)}px);line-height:${r[1].split("/ ")[1]};letter-spacing:${r[2]===b.fd?b.ls||0:0}">${r[5]}</p></div>`).join("")}</div>`};

const PROC=[["Research","Audience, rivals and the gap"],["Position","One line the brand stands on"],["Sketch","Marks drawn on a grid"],["System","Colour, type and voice"],["Apply","Real things people touch"]];

function book(b){const i=B.indexOf(b),pv=B[(i+B.length-1)%B.length],nx=B[(i+1)%B.length],c=b.cs;
return `<div class="bk t-${b.id}" style="${vars(b)}">
<div class="s-bb band bar" style="padding-block:12px"><a href="${HOME}">← ${FIX?"All brand identity work":"All brands"}</a><div class="pn"><a href="${L(pv.id)}" aria-label="Previous: ${pv.name}">← ${pv.name}</a><a href="${L(nx.id)}" aria-label="Next: ${nx.name}">${nx.name} →</a></div></div>
${H[b.id](b)}
<section class="s-bb intro" style="padding-bottom:clamp(28px,4vw,48px)">
 <div class="band cover" style="padding-block:clamp(36px,5vw,64px) clamp(12px,2vw,24px)"><div class="wrap">
  <div><span class="fld">${b.field} · Brand identity case study</span><h1>${b.name}</h1><p class="tg">${b.tagline}</p><p class="st">${b.story}</p></div>
  <div class="hero-mk"><div class="idle" style="width:100%">${mk(b,null,"al",b.name+" logo")}</div><button class="replay" type="button" id="replay">Replay logo animation</button></div>
 </div></div>
 <div class="band" style="padding-block:0"><div class="wrap"><nav class="secnav" aria-label="Sections">${[["case","Case study"],["research","Research"],["logo","Logo"],["colour","Colour"],["type","Typography"],["voice","Voice"],["creations","Design creations"]].map(([k,l])=>`<button type="button" data-go="${k}">${l}</button>`).join("")}</nav></div></div>
</section>

<section class="band s-l" id="s-case"><div class="wrap">
 <div class="sh"><h2>Case study</h2><p>${b.name} is a concept identity. The brief, audience and research below set the problem the identity solves.</p></div>
 <div class="two"><div><p class="k">The brief</p><p class="big">${c.brief}</p></div><div class="pnl"><h3>What the identity must do</h3><ul class="goals">${c.goals.map(g=>`<li>${g}</li>`).join("")}</ul></div></div>
 <div class="blk"><p class="k">How I approached it</p><div class="steps">${PROC.map(s=>`<div><b>${s[0]}</b>${s[1]}</div>`).join("")}</div></div>
</div></section>

<section class="band s-l" id="s-research" style="padding-top:0"><div class="wrap">
 <div class="sh"><h2>Research</h2><p class="note" style="font-size:14px">Concept-stage desk research and assumptions, not survey data.</p></div>
 <div class="two">
  <div style="display:grid;gap:16px;align-content:start">
   <p class="k">Who it is for</p>
   ${c.aud.map(a=>`<div class="pnl per"><span class="av" aria-hidden="true">${ini(a[0])}</span><div><b>${a[0]}</b>${a[1]}</div></div>`).join("")}
   <p class="k" style="margin-top:12px">What we learned</p>
   <ol class="ins">${c.ins.map(x=>`<li>${x}</li>`).join("")}</ol>
  </div>
  <div><p class="k">Where it sits</p><div class="mapw"><div class="map" role="img" aria-label="Positioning map: ${b.name} sits at ${c.ax[1]} and ${c.ax[3]}">
   ${c.comp.map(d=>`<div class="d" style="left:${d[1]}%;bottom:${d[2]}%"><i></i>${d[0]}</div>`).join("")}
   <div class="d me" style="left:${c.me[0]}%;bottom:${c.me[1]}%"><i></i>${b.name}</div>
   <span class="ax" style="left:0;bottom:-30px">← ${c.ax[0]}</span><span class="ax" style="right:0;bottom:-30px">${c.ax[1]} →</span>
   <span class="ax" style="left:8px;bottom:6px">↓ ${c.ax[2]}</span><span class="ax" style="left:8px;top:-26px">↑ ${c.ax[3]}</span>
  </div></div></div>
 </div>
 <div class="blk"><p class="k">Positioning</p><p class="pos">${c.pos}</p></div>
 <div class="blk"><p class="k">Brand pillars</p><div class="three pil">${c.pil.map(x=>`<div class="pnl"><b>${x[0]}</b>${x[1]}</div>`).join("")}</div></div>
</div></section>

<section class="band s-d" id="s-logo"><div class="wrap">
 <div class="sh"><h2>Logo</h2><p>How the mark is built, how much room it needs, and the versions to use.</p></div>
 <div class="blk" style="margin-top:0"><h3>Construction</h3><p class="note">Drawn on a 10 by 10 grid with two guide circles.</p>${buildSteps(b)}</div>
 <div class="blk"><div class="two"><div><h3>Clear space</h3><p class="note">Keep at least x clear on every side, where x is a quarter of the mark's height.</p>${clear(b)}</div>
  <div><h3>Minimum size</h3><p class="note">Use the mark at 24 px or larger on screen and 10 mm or larger in print.</p><div class="lgt on-l" style="aspect-ratio:auto;padding:32px;color:var(--p0)">${mins(b)}</div>
  <h3 style="margin-top:28px">Lock-up</h3><div class="lgt on-l" style="aspect-ratio:auto;padding:28px;display:flex;align-items:center;gap:16px;justify-content:center;color:var(--p0)"><div style="width:64px;flex:none">${svg(b)}</div><span class="disp" style="font-size:clamp(28px,3.4vw,44px)">${b.name}</span></div></div></div></div>
 <div class="blk"><h3>Versions</h3><p class="note">Primary on light grounds, reversed on dark, one colour for stamps and embossing.</p>${variants(b)}</div>
 <div class="blk"><h3>Misuse</h3><p class="note">Four things that break the mark.</p>${misuse(b)}</div>
</div></section>

<section class="band s-l" id="s-colour"><div class="wrap">
 <div class="sh"><h2>Colour</h2><p>One dominant, one light ground, one sharp accent and one support colour. Tap a swatch to copy its hex.</p></div>
 ${swatches(b)}
 <div class="blk"><h3>Accessible pairs</h3><p class="note">Contrast ratios worked out from the hex values against WCAG 2.1.</p>${pairs(b)}</div>
</div></section>

<section class="band s-d" id="s-type"><div class="wrap">
 <div class="sh"><h2>Typography</h2><p>${b.fdn} for headlines and ${b.fbn} for everything you read. Both are free Google Fonts.</p></div>
 <div class="two"><div><div class="aa">Aa</div><p class="glyph disp">ABCDEFGHIJKLM<br>abcdefghijklm 0123456789</p></div><div><p class="k">${b.fdn}</p><p class="disp" style="font-size:28px">${b.tagline}</p><p class="k" style="margin-top:20px">${b.fbn}</p><p style="font-size:17px">${b.story}</p></div></div>
 <div class="blk"><h3>Type scale</h3>${typeScale(b)}</div>
</div></section>

<section class="band s-bb" id="s-voice"><div class="wrap">
 <div class="sh"><h2>Voice</h2><p>How ${b.name} sounds, on a sign, a screen or a message.</p></div>
 <div class="two"><div><div class="traits">${b.voice.map(v=>`<span>${v}</span>`).join("")}</div>
  <div class="sa"><div class="pnl"><b>We say</b><p>“${b.say}”</p></div><div class="pnl no"><b>We avoid</b><p>${b.avoid}</p></div></div>
  <div class="hl">${b.heads.map(h=>`<p>${h}</p>`).join("")}</div></div>
  <div><p class="k">Brand pattern</p><div class="pat">${pattern(b,"v"+b.id)}</div><p class="note" style="margin-top:8px">Built from the mark, for packaging, backgrounds and wrapping.</p></div></div>
</div></section>

<section class="band s-l" id="s-creations"><div class="wrap">
 <div class="sh"><h2>Design creations</h2><p>The first places people meet ${b.name}.</p></div>
 <div class="cr">
  <figure class="w6"><div class="stage">${web(b)}</div><figcaption>Website home page</figcaption></figure>
  <figure class="w3"><div class="stage"><div class="cards">${card(b)}${cardBack(b)}</div></div><figcaption>Business card, front and back</figcaption></figure>
  <figure class="w3"><div class="stage alt">${R[b.app.k](b)}</div><figcaption>${b.app.cap}</figcaption></figure>
  <figure class="w6"><div class="stage alt"><div class="posts">${[0,1,2].map(i=>post(b,i)).join("")}</div></div><figcaption>Social posts</figcaption></figure>
  <figure class="w3"><div class="stage alt">${letter(b)}</div><figcaption>Letterhead</figcaption></figure>
  <figure class="w3"><div class="stage">${tote(b)}</div><figcaption>Tote bag</figcaption></figure>
 </div>
</div></section>

<section class="band s-d"><div class="wrap"><a class="next" href="${L(nx.id)}"><span>Next brand</span><b>${nx.name} →</b></a></div></section>
</div>`}

/* screenshot frames, used to make images for the portfolio site */
function shot(b,k){const p=hx(b);const F=(cls,inner,st="")=>`<div class="bk shot ${cls}" style="${vars(b)};${st}">${inner}</div>`;
 const center=(inner,bg)=>F("",`<div style="position:absolute;inset:0;display:grid;place-items:center;padding:90px 200px;background:${bg}">${inner}</div>`);
 if(k=="hero")return F("hero",`<div style="position:absolute;inset:0;background:${b.bb};color:${b.bi}"></div><div style="position:absolute;right:0;top:0;bottom:0;width:38%">${pattern(b,"h"+b.id,.3)}</div>
  <div style="position:absolute;left:470px;top:0;bottom:0;width:640px;display:flex;flex-direction:column;justify-content:center;color:${b.bi}"><span class="fld" style="align-self:flex-start;border:2px solid currentColor;border-radius:99px;padding:6px 18px;font:600 22px Inter,sans-serif;margin-bottom:28px">${b.field}</span><h1 style="font-size:100px;line-height:.98">${b.name}</h1><p class="disp" style="font-size:40px;margin-top:22px;line-height:1.12">${b.tagline}</p></div>
  <div style="position:absolute;left:1150px;top:190px;width:520px;height:520px;background:${p[1]};border-radius:48px;padding:96px;box-shadow:0 40px 80px -30px rgba(0,0,0,.5)">${svg(b)}</div>`);
 if(k=="research")return F("",`<div class="band s-l" style="height:769px;width:1231px;zoom:1.3;padding:50px 60px;font-size:17px"><div class="two" style="gap:70px;height:100%;align-items:center"><div style="display:grid;gap:22px"><h2 style="font-size:60px">Who it's for</h2>${c3(b)}</div><div class="mapw" style="padding:20px 30px 60px 60px"><div class="map" style="max-width:none;font-size:18px">${b.cs.comp.map(d=>`<div class="d" style="left:${d[1]}%;bottom:${d[2]}%;width:170px;font-size:18px"><i></i>${d[0]}</div>`).join("")}<div class="d me" style="left:${b.cs.me[0]}%;bottom:${b.cs.me[1]}%;font-size:22px;width:180px"><i></i>${b.name}</div><span class="ax" style="left:0;bottom:-40px;font-size:18px">${b.cs.ax[0]}</span><span class="ax" style="right:0;bottom:-40px;font-size:18px">${b.cs.ax[1]} →</span><span class="ax" style="left:10px;top:-34px;font-size:18px">↑ ${b.cs.ax[3]}</span><span class="ax" style="left:10px;bottom:8px;font-size:18px">↓ ${b.cs.ax[2]}</span></div></div></div></div>`);
 if(k=="mark")return F("",`<div class="s-d" style="position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);gap:40px;padding:150px 110px;align-items:center">${[partial(b,C1[b.id]||1,"sk"),partial(b,99,"sk"),mk(b)].map((s,i)=>`<div><div class="lgt on-l" style="color:${p[0]}">${s}</div><p style="font-size:26px;margin-top:18px">${b.build[i]}</p></div>`).join("")}</div>`);
 if(k=="system")return F("",`<div class="s-l" style="position:absolute;inset:0;padding:90px 110px;display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center"><div><div class="aa" style="font-size:260px">Aa</div><p style="font-size:30px;margin-top:20px"><b>${b.fdn}</b> + ${b.fbn}</p><p class="disp" style="font-size:44px;margin-top:20px;line-height:1.1">${b.tagline}</p></div><div style="display:grid;gap:16px">${b.pal.map(c=>`<div style="background:${c[1]};border-radius:22px;height:170px;padding:22px 28px;display:flex;justify-content:space-between;align-items:flex-end;font:600 26px Inter,sans-serif;color:${con(c[1],p[0])>con(c[1],p[1])?p[0]:p[1]};box-shadow:inset 0 0 0 2px ${p[0]}22"><span>${c[0]}</span><code style="font:500 24px 'JetBrains Mono',monospace">${c[1].toUpperCase()}</code></div>`).join("")}</div></div>`);
 if(k=="web")return F("",`<div style="position:absolute;inset:0;background:${b.bb};padding:90px 130px;display:grid;place-items:center;font-size:150%"><div style="width:1030px;zoom:1.3">${web(b)}</div></div>`);
 if(k=="card")return center(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:60px;width:100%;zoom:1.9">${card(b)}${cardBack(b)}</div>`,b.bb);
 if(k=="posts")return center(`<div class="posts" style="gap:40px;zoom:1.55;width:100%">${[0,1,2].map(i=>post(b,i)).join("")}</div>`,`color-mix(in srgb,${p[0]} 8%,${p[1]})`);
 if(k=="app")return center(`<div style="zoom:${{phone:1.55,tag:1.9,ticket:2.2,box:2.1,cover:1.75,board:2.2}[b.app.k]}">${R[b.app.k](b)}</div>`,b.bb);
 if(k=="print")return center(`<div style="display:flex;gap:70px;align-items:center;zoom:1.6">${letter(b)}<div>${tote(b).replace('class="mock"','class="mock" style="width:300px"')}</div></div>`,`color-mix(in srgb,${p[0]} 8%,${p[1]})`);
 return ""}
const c3=b=>b.cs.aud.map(a=>`<div class="pnl per" style="font-size:22px"><span class="av" style="width:70px;height:70px;font-size:28px">${ini(a[0])}</span><div><b style="font-size:26px">${a[0]}</b>${a[1]}</div></div>`).join("")+`<ol class="ins" style="margin-top:10px">${b.cs.ins.slice(0,2).map(x=>`<li>${x}</li>`).join("")}</ol>`;

/* home */
function home(){return `<header class="band home"><div class="wrap">
 <div class="top"><div><h1>Ten brand identities, ten different fields</h1></div><div><p class="lede">Original concepts from food to software. Open a brand for its full book: case study, research, logo guidelines, colour, type, voice and design creations.</p><p class="note">All names, people, prices and contact details are made up for these concepts.</p></div></div>
 <nav class="grid" aria-label="Brands">${B.map(b=>`<a class="tile" href="#${b.id}" style="background:${b.pal[1][1]};color:${b.pal[0][1]}"><div class="mk">${mk(b,null,"al")}</div><div class="lb" style="background:${b.bb};color:${b.bi}"><b>${b.name}</b><span>${b.field}</span></div></a>`).join("")}</nav>
 <div class="inside">${[["Case study","Brief, goals and process"],["Research","Audience, rivals, insights"],["Logo","Construction, clear space, misuse"],["Colour","Hex, RGB, CMYK, contrast"],["Type and voice","Scale, tone, headlines"],["Creations","Web, print, social, product"]].map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div>
</div></header>`}

const view=$("#view"),toast=$("#toast");let tt;
function route(){const id=FIX||location.hash.slice(1),b=B.find(x=>x.id===id);
 view.innerHTML=b?book(b):home();if(!FIX)document.title=b?`${b.name} brand book`:"Ten brand identities";
 animate(view);if(b)heroFx(view);window.scrollTo(0,0)}
const q=new URLSearchParams(location.search);
if(q.get("shot")){const b=B.find(x=>x.id===q.get("shot"));document.body.style.margin="0";view.innerHTML=shot(b,q.get("k"));$("footer")?.remove()}
else{route();if(!FIX)addEventListener("hashchange",route)}
document.addEventListener("click",e=>{
 const r=e.target.closest("#replay");if(r){replay(r.parentNode.querySelector("svg.al"));return}
 const g=e.target.closest("[data-go]");if(g){document.getElementById("s-"+g.dataset.go)?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});return}
 const t=e.target.closest(".tile");if(t&&e.type==="click"){}
 const btn=e.target.closest("[data-hex]");if(!btn)return;const h=btn.dataset.hex;
 const done=m=>{toast.textContent=m;toast.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove("on"),1600)};
 try{navigator.clipboard.writeText(h).then(()=>done(h+" copied"),()=>done(h))}catch(err){done(h)}});
document.addEventListener("mouseover",e=>{const t=e.target.closest(".tile");if(t&&!t.dataset.p){t.dataset.p=1;replay(t.querySelector("svg.al"));setTimeout(()=>delete t.dataset.p,1800)}});
}
