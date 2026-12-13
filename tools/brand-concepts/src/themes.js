/* each brand's own website-style hero */
const NAV=b=>`<header class="bnav"><a class="lg" href="${L(b.id)}">${svg(b)}<b>${b.name}</b></a><nav>${b.web.nav.map(n=>`<span>${n}</span>`).join("")}</nav><span class="cta">${b.web.cta}</span></header>`;
const wave=(c,w=6)=>`<path d="M0 20q25-16 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const H={
"tamarind-tide":b=>{const p=hx(b);return `<section class="hx">${NAV(b)}<div class="hx-in">
 <div><h2 class="mega">${b.web.h}</h2><p class="lead">${b.web.s}</p><span class="go">${b.web.cta}</span>
  <div class="stk"><span>Bombil fry ₹180</span><span>Sol kadhi ₹60</span><span>Prawn koliwada ₹240</span></div></div>
 <div class="scene"><div class="cube"><div class="f fr"><div style="width:46%">${svg(b)}</div><b>${b.name}</b></div><div class="f bk"><b>Hot. Crisp. Loud.</b></div><div class="f lf"></div><div class="f rt"><div style="width:40%">${mk(b,monoL(b))}</div></div><div class="f tp"></div><div class="f bt"></div></div><div class="shd"></div><span class="steam s1"></span><span class="steam s2"></span><span class="steam s3"></span></div>
</div><div class="wv"><svg viewBox="0 0 800 40" preserveAspectRatio="none">${wave(p[3])}</svg><svg viewBox="0 0 800 40" preserveAspectRatio="none">${wave(p[0])}</svg></div></section>`},

kosh:b=>{const p=hx(b);return `<section class="hx">${NAV(b)}<div class="hx-in">
 <div><p class="kick">Saved by Kosh users this month, in sample data</p><p class="count" data-to="4820">₹0</p><h2 class="mega">${b.web.h}</h2><p class="lead">${b.web.s}</p><span class="go">${b.web.cta}</span></div>
 <div class="scene"><div class="vault"><div class="coins"><i></i><i></i><i></i><i></i></div>${svg(b)}</div><div class="ph3">${phone(b)}</div></div>
</div></section>`},

nadi:b=>{const p=hx(b);return `<section class="hx">${NAV(b)}
 <svg class="ecg" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M0 110H300l20-40 30 90 25-120 25 110 15-40h120l15-20 20 40 15-20H760l20-40 30 90 25-120 25 110 15-40H1200" fill="none" stroke="${p[2]}" stroke-width="3" stroke-linejoin="round"/></svg>
 <div class="hx-in"><div><h2 class="mega">${b.web.h}</h2><p class="lead">${b.web.s}</p><span class="go">${b.web.cta}</span></div>
 <div class="scene"><div class="orb">${svg(b)}</div><div class="glass g1"><small>Next check-in</small><b>Tue, 10:30</b><span>Dr. Sethi · Bandra clinic</span></div><div class="glass g2"><small>Blood panel</small><b>All clear</b><span>Explained in plain words</span></div></div></div></section>`},

chalkbird:b=>{const p=hx(b);return `<section class="hx">${NAV(b)}<div class="hx-in">
 <div><h2 class="mega">${b.web.h}</h2><p class="lead">${b.web.s}</p><span class="go">${b.web.cta}</span></div>
 <div class="scene"><svg class="chalk" viewBox="0 0 400 300" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
  <path pathLength="1" d="M40 60l8 18 20 2-15 13 5 20-18-10-18 10 5-20-15-13 20-2z"/><path pathLength="1" d="M300 40l6 13 14 1-11 9 4 14-13-7-13 7 4-14-11-9 14-1z" stroke="${p[2]}"/>
  <path pathLength="1" d="M60 220h40m-20-20v40M130 220h30m10-10h30m-30 20h30m20-10h40"/><path pathLength="1" d="M250 120c20-30 60-30 80 0" stroke="${p[3]}"/><path pathLength="1" d="M320 112l10 8-12 4"  stroke="${p[3]}"/>
  <path pathLength="1" d="M300 200l20-30 20 30m-34-10h28"/><path pathLength="1" d="M350 200v-30h12c10 0 10 14 0 14h-12m12 0c12 0 12 16 0 16h-12"/>
 </g><text x="78" y="160" fill="#fff" font-size="40" font-family="Baloo 2,sans-serif" font-weight="800" opacity=".9">½</text></svg>
 <div class="pip">${svg(b)}</div></div></div></section>`},

taana:b=>{const p=hx(b);let warp="",weft="";for(let x=10;x<400;x+=22)warp+=`<line x1="${x}" y1="0" x2="${x}" y2="300"/>`;[40,80,120,160,200,240].forEach((y,i)=>weft+=`<rect class="th" style="animation-delay:${i*.35}s" x="0" y="${y}" width="400" height="12" fill="${i%3==2?p[3]:p[2]}"/>`);
 return `<section class="hx">${NAV(b)}<div class="hx-in">
 <div class="ed"><p class="kick">Collection one · Chanderi and Pochampally</p><h2 class="mega">${b.web.h}</h2><p class="lead">${b.web.s}</p><span class="go">${b.web.cta}</span></div>
 <div class="scene"><svg class="loom" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${weft}<g stroke="${p[1]}" stroke-width="3" opacity=".85">${warp}</g></svg><p class="cred">Woven by Lakshmi's family, 11 days on the loom</p></div></div></section>`},

ghumo:b=>{const p=hx(b);const scene=(sky,hill,sun)=>`<svg viewBox="0 0 160 120"><rect width="160" height="120" fill="${sky}"/><circle cx="118" cy="40" r="16" fill="${sun}"/><path d="M0 120V80l30-30 25 22 35-40 40 45 30-20v63z" fill="${hill}"/><path d="M50 50l5-6 8 9" stroke="#fff" stroke-width="3" fill="none"/></svg>`;
 return `<section class="hx">${NAV(b)}<div class="hx-in">
 <div><h2 class="mega">${b.web.h}</h2><p class="lead">${b.web.s}</p><span class="go">${b.web.cta}</span>
  <svg class="route" viewBox="0 0 420 120" aria-hidden="true"><path id="rt-${b.id}" d="M20 90C90 20 150 110 220 60s140-40 180-20" fill="none" stroke="${p[0]}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>${[[20,90,"Mumbai"],[220,60,"Manali"],[400,40,"Leh"]].map(([x,y,n])=>`<circle cx="${x}" cy="${y}" r="6" fill="${p[0]}"/><text x="${x}" y="${y+24}" text-anchor="middle" font-size="13" fill="${b.bi}" font-family="Manrope,sans-serif" font-weight="600">${n}</text>`).join("")}<g><animateMotion dur="7s" repeatCount="indefinite" rotate="0"><mpath href="#rt-${b.id}"/></animateMotion><g transform="translate(-14 -34) scale(.28)">${b.logo(p)}</g></g></svg></div>
 <div class="scene"><div class="pol p1">${scene(p[3],p[0],p[1])}<span>Manali, day 1</span></div><div class="pol p2">${scene("#f7c59f",p[0],p[2])}<span>Spiti, 5 am</span></div><div class="pol p3">${scene(p[3],"#4b6b8a",p[1])}<span>Leh, day 4</span></div></div></div></section>`},

bitbrawl:b=>{const p=hx(b);return `<section class="hx">${NAV(b)}<div class="hx-in">
 <div><h2 class="mega gl" data-t="${b.web.h}">${b.web.h}</h2><p class="lead">${b.web.s}</p><span class="go">${b.web.cta}</span></div>
 <div class="scene"><div class="crt"><div class="hud"><span>P1 0420</span><span>ROUND 3</span><span>P2 0390</span></div>
  <svg viewBox="0 0 240 150" class="arena" aria-hidden="true"><rect width="240" height="150" fill="#0e0f14"/>${[30,90,150,200].map((x,i)=>`<rect x="${x}" y="${40+i%2*20}" width="34" height="${80-i%2*20}" fill="#1c1d24"/>`).join("")}<rect y="118" width="240" height="32" fill="#22242c"/><rect y="116" width="240" height="3" fill="${p[1]}" opacity=".6"/>
   <g class="f1">${fighter(70,84,p[2],p[0],0)}</g><g class="f2">${fighter(150,84,p[3],p[0],1)}</g><g class="zap"><path d="M112 92l8-8 4 6 8-10" stroke="${p[1]}" stroke-width="3" fill="none"/></g></svg>
  <p class="press">PRESS START</p><div class="scan"></div></div></div></div></section>`},

mulch:b=>{const p=hx(b);return `<section class="hx">${NAV(b)}<div class="hx-in">
 <div><h2 class="mega">${b.web.h}</h2><p class="lead">${b.web.s}</p><span class="go">${b.web.cta}</span></div>
 <div class="scene"><div class="obox"><div class="f fr"><div style="width:34%">${mk(b,mono(b))}</div><b>${b.name}</b><small>Home-compostable · 12 weeks</small></div><div class="f bk"></div><div class="f lf"></div><div class="f rt"><small>Tear · soak · compost</small></div><div class="f bt"></div><div class="flap fl1"></div><div class="flap fl2"></div>
  <svg class="sprout" viewBox="0 0 100 120" aria-hidden="true"><path d="M50 120V50" stroke="${p[0]}" stroke-width="5" stroke-linecap="round"/><path class="lf1" d="M50 70C50 46 66 36 84 36c0 22-16 34-34 34z" fill="${p[0]}"/><path class="lf2" d="M50 82C50 64 36 56 20 56c0 18 14 26 30 26z" fill="#5b7f43"/></svg></div>
  <svg class="badge" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="bc-${b.id}" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"/></defs><circle cx="60" cy="60" r="58" fill="${p[2]}"/><text font-size="11.5" font-weight="600" fill="${p[1]}" font-family="Work Sans,sans-serif" letter-spacing="1.5"><textPath href="#bc-${b.id}">BACK TO SOIL IN ABOUT 12 WEEKS · NO PLASTIC · </textPath></text><text x="60" y="68" text-anchor="middle" font-size="22" fill="${p[1]}" font-family="Fraunces,serif" font-weight="700">12w</text></svg></div></div></section>`},

aangan:b=>{const p=hx(b);return `<section class="hx">${NAV(b)}<div class="hx-in">
 <div><p class="kick">Baner, Pune · Possession 2028</p><h2 class="mega">${b.web.h}</h2><p class="lead">${b.web.s}</p><span class="go">${b.web.cta}</span></div>
 <div class="scene"><div class="arch" id="arch"><div class="sky"></div><div class="sun"></div>
  <svg class="ly l1" viewBox="0 0 300 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 300V170h60v-30h60v30h60v-50h60v50h60v130z" fill="#cfc6b6"/>${[70,130,190,250].map(x=>`<rect x="${x-14}" y="200" width="18" height="26" rx="9" fill="${p[0]}" opacity=".35"/>`).join("")}</svg>
  <svg class="ly l2" viewBox="0 0 300 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><ellipse cx="150" cy="300" rx="170" ry="40" fill="${p[3]}"/><path d="M150 290v-70" stroke="#5a4a3a" stroke-width="8"/><circle cx="150" cy="200" r="42" fill="#6f8569"/><circle cx="120" cy="215" r="28" fill="#7f9479"/><circle cx="182" cy="212" r="30" fill="#5f775a"/></svg>
 </div><div class="cap2">Every home faces the courtyard</div></div></div></section>`},

plotline:b=>{const p=hx(b);const rows=[["Research","done",4,22],["Design review","done",18,30],["Beta invites","now",40,26],["Ship v2","next",64,24],["Launch post","",80,16]];
 return `<section class="hx">${NAV(b)}<div class="hx-in">
 <div><h2 class="mega">${b.web.h}</h2><p class="lead">${b.web.s}</p><span class="go">${b.web.cta}</span></div>
 <div class="scene"><div class="ui"><div class="uih"><b>Launch v2</b><span>12 of 18 done</span></div><div class="tl"><div class="today"><span>Today</span></div>
  ${rows.map(([n,s,x,w],i)=>`<div class="row"><span class="nm">${n}</span><div class="trk"><i class="bar ${s}" style="left:${x}%;width:${w}%;animation-delay:${i*.15}s"></i>${s=="next"?`<i class="dot" style="left:${x+w}%"></i>`:""}</div></div>`).join("")}
  <div class="cur"><svg viewBox="0 0 16 16"><path d="M1 1l14 5-6 2-2 6z" fill="${p[2]}"/></svg><span>Sara</span></div></div></div></div></div></section>`}
};
const fighter=(x,y,c,e,flip)=>`<g transform="translate(${x} ${y})${flip?" scale(-1 1)":""}"><rect x="-8" y="-4" width="16" height="16" fill="${c}"/><rect x="-6" y="12" width="12" height="16" fill="${c}"/><rect x="6" y="14" width="12" height="5" fill="${c}"/><rect x="-4" y="0" width="3" height="3" fill="${e}"/><rect x="2" y="0" width="3" height="3" fill="${e}"/><rect x="-6" y="28" width="5" height="6" fill="${c}"/><rect x="1" y="28" width="5" height="6" fill="${c}"/></g>`;
function heroFx(root){const c=root.querySelector(".count");if(c){const to=+c.dataset.to,t0=performance.now(),rm=matchMedia("(prefers-reduced-motion:reduce)").matches;const f=t=>{const k=rm?1:Math.min(1,(t-t0)/1600),v=Math.round(to*(1-(1-k)**3));c.textContent="₹"+v.toLocaleString("en-IN");if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
 const a=root.querySelector("#arch");if(a&&matchMedia("(pointer:fine)").matches){a.addEventListener("pointermove",e=>{const r=a.getBoundingClientRect();a.style.setProperty("--mx",((e.clientX-r.left)/r.width-.5).toFixed(3));a.style.setProperty("--my",((e.clientY-r.top)/r.height-.5).toFixed(3))});a.addEventListener("pointerleave",()=>{a.style.setProperty("--mx",0);a.style.setProperty("--my",0)})}}
