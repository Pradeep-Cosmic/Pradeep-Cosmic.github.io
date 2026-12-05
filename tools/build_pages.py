"""Generates the static HTML pages from shared page parts.

Run from the repository root:  python3 tools/build_pages.py
Content (projects, categories, tools) lives in assets/js/data.js, so most
edits never need this script. Re-run it only when the page layout, header,
dock or footer markup changes, or when a category is added or removed.
"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
data_js = (ROOT / 'assets/js/data.js').read_text()
CATS = re.findall(r"\{ k: '([^']+)', t: '([^']+)', s: '([^']+)'.*?intro: '([^']+)'", data_js, re.S)

SITE = 'Pradeep | Visual Designer'
HYDRATE = """<script>
/* apply saved theme and accent before first paint */
try{var r=document.documentElement,m=localStorage.getItem('pk-mode'),v=JSON.parse(localStorage.getItem('pk-accent-vars')||'null');
if(m&&m!=='system'){r.setAttribute('data-mode',m);r.setAttribute('data-theme',m);r.style.setProperty('color-scheme',m,'important')}
if(!v||v[4])r.classList.add('blend');if(v){r.style.setProperty('--al',v[0]);r.style.setProperty('--ad',v[1]);r.style.setProperty('--on-a','light-dark('+v[2]+','+v[3]+')')}}
catch(e){document.documentElement.classList.add('blend')}
</script>"""

GRADS = """<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7C3AED"/><stop offset="1" stop-color="#EC4899"/></linearGradient>
<linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2563EB"/><stop offset="1" stop-color="#06B6D4"/></linearGradient>
<linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F97316"/><stop offset="1" stop-color="#EC4899"/></linearGradient>
<linearGradient id="g4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14B8A6"/><stop offset="1" stop-color="#84CC16"/></linearGradient>
</defs></svg>"""

def ic(path): return f'<svg viewBox="0 0 24 24">{path}</svg>'

DOCK = f"""<nav class="dock" id="dock" aria-label="Main">
 <a class="di" href="/" data-k="home">{ic('<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>')}<span class="tip">Home</span></a>
 <a class="di" href="/case-studies/paramantra/" data-k="case">{ic('<path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/>')}<span class="tip">Case studies</span></a>
 <button class="di" id="workBtn" type="button" data-k="work" aria-expanded="false" aria-label="Work categories">{ic('<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>')}<span class="tip">Work categories</span></button>
 <a class="di" href="/#about" data-k="about">{ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>')}<span class="tip">About</span></a>
 <a class="di" href="/#contact" data-k="contact">{ic('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>')}<span class="tip">Contact</span></a>
 <span class="sep"></span>
 <button class="di k" type="button" data-k-open aria-label="Search">{ic('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>')}<span class="tip">Search ⌘K</span></button>
 <button class="di" id="setBtn" type="button" aria-label="Appearance" aria-expanded="false">{ic('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/>')}<span class="tip">Appearance</span></button>
</nav>
<div class="pop menu" id="menu" hidden></div>
<div class="pop" id="pop" hidden>
 <h4>Appearance</h4>
 <div class="seg" id="seg"><button data-m="system">System</button><button data-m="light">Light</button><button data-m="dark">Dark</button></div>
 <h4>Accent</h4>
 <div class="dots" id="dots"></div>
 <p class="aname" id="aname"></p>
</div>
<div class="cmdk" id="cmdk" hidden><div class="panel" role="dialog" aria-label="Command palette"><input id="kIn" placeholder="Jump to a category, project, theme or colour" autocomplete="off"><ul id="kList" role="listbox"></ul></div></div>
<div class="toast" id="toast" role="status"></div>"""

TOP = """<header class="band top"><div class="wrap"><button class="kbtn" type="button" data-k-open>Search <kbd>⌘K</kbd></button></div></header>"""

def page(title, desc, body_attrs, main, path):
    html = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<meta name="color-scheme" content="light dark">
{HYDRATE}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@300..700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/site.css">
</head>
<body {body_attrs}>
<div class="prog" id="prog"></div><div class="trail" id="trail"></div><div class="cur" id="cur"></div>
{GRADS}
{TOP}
{main}
{DOCK}
<script src="/assets/js/art.js"></script>
<script src="/assets/js/data.js"></script>
<script src="/assets/js/app.js"></script>
</body>
</html>
"""
    out = ROOT / path
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html)

HOME = """<main>
<section class="band hero" id="signal" data-cursor="ring"><i class="blob b1"></i><i class="blob b2"></i><i class="blob b3"></i><i class="blob b4"></i>
 <div class="wrap">
  <h1 class="display"><span class="ln"><span>Visual design people remember.</span></span><span class="ln"><span class="gtext">Interfaces that feel easy.</span></span></h1>
  <div class="hero-row"><div class="lede intro"><p>Hey, I'm Pradeep. My brain rarely sticks to one tab.</p><p>I love cracking puzzles, chasing random ideas, experimenting, and learning things just because they catch my curiosity. I'm always up for a new challenge, whether it's figuring out how something works or exploring something I've never tried before.</p><p>Away from the screen, you'll find me watching anime, taking gadgets apart (and hopefully putting them back together), or going down a rabbit hole of random interests.</p><p>Always curious. Always tinkering. Never running out of things to explore.</p></div><p class="ticker"><i></i>Currently: <b id="role">Brand identity</b></p></div>
 </div>
 <div class="drift" aria-label="What I design"><div class="track" id="track"></div></div>
 <div class="marq" aria-hidden="true"><div class="marq-in" id="marq"></div></div>
</section>

<section class="band" id="featured"><div class="wrap">
 <div class="sec-head"><h2>Featured projects</h2><p>A handpicked few from different disciplines. Every category has its own page with the full collection.</p></div>
 <div class="grid" id="grid"></div>
</div></section>

<section class="band" id="about"><div class="wrap traj">
 <div><h2>About me</h2><p class="lede" style="margin-top:14px">This portfolio spans different points in my growth. Some pieces are recent, others are earlier work. I keep that range visible on purpose, because progress is part of the craft.</p>
  <div class="tools" id="tools"></div></div>
 <ol class="tl">
  <li><b>Brand identity and visual systems</b><span>Designing identities and brand guidelines for B2B and B2C clients</span></li>
  <li><b>UI/UX and data visualisation</b><span>Apps, landing pages, UX audits, infographics and decks</span></li>
  <li><b>Nine years around IT hardware and software</b><span>Freelance work and part-time service centre repairs</span></li>
  <li><b>Next: international brand and product design</b><span>Working with teams across cultures and time zones</span></li>
 </ol>
</div></section>

<section class="band" id="contact"><div class="wrap foot">
 <h2>Liked what you saw? Let's talk.</h2>
 <div class="links"><a class="btn mag" href="mailto:pradeepadam055@gmail.com">Start a conversation →</a><a class="mail" href="mailto:pradeepadam055@gmail.com">pradeepadam055@gmail.com</a><a class="ghost" href="https://www.linkedin.com/in/pradeep-krishnamoorthy-5a0544168/" target="_blank" rel="noopener">LinkedIn ↗</a></div>
 <p class="thanks">Thank you · நன்றி · ありがとう · 谢谢 · 감사합니다 · Danke · Gracias · Merci</p>
</div></section>
</main>"""

CASE = """<main>
<section class="band page-head"><div class="wrap">
 <nav class="crumbs"><a href="/">Home</a><span>/</span><a href="/work/brand/">Brand identity</a></nav>
 <p class="kick">Brand identity case study</p>
 <h1 class="display sm">Paramantra brand system</h1>
 <p class="lede" style="margin-top:16px">A complete brand system for a global CRM company, from logo construction to tone of voice, so every touchpoint speaks with one voice.</p>
 <dl class="metrics">
  <div><dt>Client</dt><dd>Paramantra, CRM</dd></div>
  <div><dt>Scope</dt><dd>Logo to tone of voice</dd></div>
  <div><dt>Mark colours</dt><dd class="big" data-n="6">6</dd></div>
  <div><dt>Lumen Band colours</dt><dd class="big" data-n="9">9</dd></div>
 </dl>
 <div class="art case-art wipe" id="caseArt" data-cursor="cross"></div>
</div></section>

<section class="band"><div class="wrap story">
 <div class="row"><div><p class="kick">The brief</p><h2>One brand for every team</h2><p>Paramantra needed a single identity that works everywhere, from business cards to social media, across sales, marketing, HR and every other team.</p></div><div class="art" id="a1"></div></div>
 <div class="row"><div><p class="kick">The idea</p><h2>Six colours, one hexagon</h2><p>The hexagon mark is built from six interlocking colours, standing for connected, intelligent systems. The nine-colour Lumen Band gives each business function its own colour.</p><div class="band9" id="band9"></div></div><div class="art" id="a2"></div></div>
 <div class="row"><div><p class="kick">The system</p><h2>Rules that keep it consistent</h2><p>The guide covers typography, photography style, iconography and messaging pillars, and a master slide template gives the marketing team ready-made decks.</p></div><div class="art" id="a3"></div></div>
</div></section>

<section class="band"><div class="wrap">
 <h2>Construction to final</h2>
 <div class="ba" id="ba" data-cursor="drag">
  <div id="baBefore"></div><div class="after" id="baAfter"></div>
  <span class="tag" style="left:14px">Construction</span><span class="tag" style="right:14px">Final mark</span>
  <input type="range" id="baRange" min="0" max="100" value="50" aria-label="Compare construction and final mark">
  <span class="bar"></span>
 </div>
</div></section>

<section class="band"><div class="wrap">
 <h2>The brand in action</h2>
 <p class="sub">Pages from the brand guide: stationery, social, web, photography and the tools the team uses every day.</p>
 <div class="pm-gal" id="pmGal"></div>
</div></section>

<section class="band"><div class="wrap"><a class="next" href="/work/app/"><span>Next up</span><b>App design →</b></a></div></section>
</main>"""

def cat_main(k, t, s, intro):
    return f"""<main>
<section class="band page-head"><div class="wrap">
 <nav class="crumbs"><a href="/">Home</a><span>/</span><span>Work</span></nav>
 <div class="cat-hero"><div><h1 class="display sm">{t}</h1><p class="lede" style="margin-top:16px">{intro}</p></div><div class="art" id="catArt" data-cursor="ring"></div></div>
 <div class="grid" id="grid"></div>
</div></section>
<section class="band"><div class="wrap"><div class="sec-head"><h2>More work</h2></div><div class="others" id="others"></div></div></section>
</main>"""

page(SITE, "Pradeep is a visual designer from Chennai working across brand identity, UI/UX, packaging and print.", 'data-page="home" data-nav="home"', HOME, 'index.html')
page(f'Paramantra brand system | {SITE}', 'A complete brand system for a global CRM company, from logo construction to tone of voice.', 'data-page="case" data-nav="case"', CASE, 'case-studies/paramantra/index.html')
for k, t, s, intro in CATS:
    page(f'{t} | {SITE}', intro, f'data-page="category" data-cat="{k}" data-nav="work"', cat_main(k, t, s, intro), f'work/{k}/index.html')
print('built', 2 + len(CATS), 'pages')
