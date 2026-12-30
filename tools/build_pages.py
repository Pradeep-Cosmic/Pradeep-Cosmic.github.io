"""Generates the static HTML pages from shared page parts.

Run from the repository root:  python3 tools/build_pages.py
Content (projects, categories, tools) lives in assets/js/data.js, so most
edits never need this script. Re-run it only when the page layout, header,
dock or footer markup changes, or when a category is added or removed.
"""
import json, re, pathlib, html

ROOT = pathlib.Path(__file__).resolve().parent.parent
data_js = (ROOT / 'assets/js/data.js').read_text()
import hashlib, datetime
COPY_YEAR = datetime.date.today().year  # copyright line in every page footer
def ver(rel):  # short content hash, so browsers fetch a changed file instead of a cached one
    return hashlib.md5((ROOT / rel).read_bytes()).hexdigest()[:8]
V = {k: ver(f'assets/{k}') for k in ('css/site.css', 'js/art.js', 'js/data.js', 'js/app.js', 'js/stats.js', 'js/tool-icons.js', 'js/hero3d.js')}
CATS = re.findall(r"\{ k: '([^']+)', t: '([^']+)', s: '([^']+)'.*?intro: '([^']+)'", data_js, re.S)
# category cover used on its link preview card (the Pulse cover is too dark to read at preview size)
COVERS = {**dict(re.findall(r"\{ k: '([^']+)', t: '[^']+'.*?cover: '([^']+)'", data_js, re.S)), 'game': '/img/game/overload-1.webp'}

TOOLJS = f'\n<script src="/assets/js/tool-icons.js?v={V["js/tool-icons.js"]}"></script>'  # About me tool badges, home only
SITE = 'Pradeep | Visual Designer'
OG_HOME = 'Pradeep | Designer'  # Pradeep's own share title for the home page
TAB_HOME = OG_HOME  # Pradeep's browser-tab title for the home page; inner pages read "<Page> | Pradeep"
def tab_title(title, path): return TAB_HOME if path == 'index.html' else title.split(' | ')[0] + ' | Pradeep'
# tab icon ("my brain never sticks to one tab": three stacked tabs) on every page, /play/ included
ICONS = """<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/icons/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">"""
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
 <a class="di" href="/case-studies/" data-k="case">{ic('<path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/>')}<span class="tip">Case studies</span></a>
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

URL = 'https://pradeep-cosmic.github.io'
CARDS = []  # link preview images to render with tools/og/render.js

def share_tags(title, desc, path, slug, kick, imgs, pos='center', card_title=None, grad=None):
    """Open Graph and Twitter card tags, plus a cards.json entry for the 1200 x 630 preview image."""
    CARDS.append(dict(slug=slug, kick=kick, title=card_title or title.split(' | ')[0], titleGrad=grad, desc=desc, imgs=imgs, pos=pos))
    url = URL + '/' + re.sub(r'index\.html$', '', path)
    e = lambda x: html.escape(x, quote=True)
    img = f'{URL}/assets/og/{slug}.jpg'
    return f"""<link rel="canonical" href="{url}">
<meta property="og:site_name" content="Pradeep">
<meta property="og:type" content="website">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:image" content="{img}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{e(title)}: link preview card">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{e(title)}">
<meta name="twitter:description" content="{e(desc)}">
<meta name="twitter:image" content="{img}">"""

STATS = f'<script src="/assets/js/stats.js?v={V["js/stats.js"]}" defer></script>'

def page(title, desc, body_attrs, main, path, og):
    html = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{tab_title(title, path)}</title>
<meta name="description" content="{desc}">
{share_tags(OG_HOME if path == 'index.html' else title, desc, path, **og)}
<meta name="color-scheme" content="light dark">
{ICONS}
{HYDRATE}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@300..700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/site.css?v={V['css/site.css']}">
</head>
<body {body_attrs}>
<div class="prog" id="prog"></div>
{GRADS}
{TOP}
{main}
<footer class="copy"><p>© <span id="copyYear">{COPY_YEAR}</span> Pradeep. All rights reserved.</p></footer>
{DOCK}
<script src="/assets/js/art.js?v={V['js/art.js']}"></script>
<script src="/assets/js/data.js?v={V['js/data.js']}"></script>{TOOLJS if path == 'index.html' else ''}
<script src="/assets/js/app.js?v={V['js/app.js']}"></script>
{STATS}
</body>
</html>
"""
    out = ROOT / path
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html)


# "How I work" section on the home page (Paramantra as the worked example)
PROCESS = [
  ('01', 'Listen first', "I start with questions, not pixels. Who is this for, what needs to change, and what would make the client proud to show it off?",
   '/img/case/paramantra/business-areas.webp', 'Paramantra guide page mapping business areas to customer journeys with coloured hexagons', 'Paramantra: mapping every team to a customer journey before drawing anything.'),
  ('02', 'Dig around', "Competitors, references, old files, the corners nobody asked me to look at. I collect far more than I use, because the odd find is usually the useful one.",
   '/img/case/paramantra/photography.webp', 'Hexagon-cropped photography mood board: textures, an eye, a shell and a nebula', 'Building the photography mood: texture, light and cosmic detail.'),
  ('03', 'Sketch wide', "Lots of rough directions, fast and a little ugly on purpose. Grids, shapes and half ideas, so the good one has some competition.",
   '/img/process/sketch.webp', 'Pencil sketchbook page of Paramantra mark explorations: a circle and a triangle crossed out, a hexagon cluster marked too busy, and the six-colour hexagon circled as the one', 'Sketchbook: rough marks crossed out until the six-piece hexagon stuck.'),
  ('04', 'Refine', "Fewer options, sharper details. Spacing, colour, type and the small rules that make everything hold together.",
   '/img/case/paramantra/lumen-band.webp', 'The nine-colour Lumen Band with colour codes for each business function', 'The Lumen Band: one colour for every business function.'),
  ('05', 'Hand it over', "Final files plus a guide anyone can follow, so the work still looks right long after it leaves my desk.",
   '/img/case/paramantra/stationery.webp', 'Paramantra stationery set: letterhead, business cards and envelopes', 'Stationery, social and web, all from one system.'),
]
def _pmedia(n, img, alt):
    tag = f'<img src="{img}" alt="{alt}" loading="lazy" decoding="async">'
    # the sketch redraws itself (stroke by stroke) from img/process/sketch.svg, see app.js
    return f'<div class="sk-box">{tag}</div>' if img.endswith('sketch.webp') else tag
PROCESS_HTML = """<section class="band" id="process"><div class="wrap">
 <div class="sec-head"><h2>How I work</h2><p>Every project starts messy and gets clearer one step at a time. Here is the path, with the Paramantra brand system as the example.</p></div>
 <div class="proc" id="proc">
  <ol class="pr-steps">""" + ''.join(
    f'\n   <li class="pr-step{" on" if i == 0 else ""}" data-i="{i}"><button type="button" aria-controls="pr-f{i}" aria-pressed="{"true" if i == 0 else "false"}"><span class="pr-n">{n}</span><span class="pr-t"><b>{t}</b><span class="pr-d"><span>{d}</span></span></span></button><figure class="pr-inline">{_pmedia(n, img, alt)}<figcaption>{cap}</figcaption></figure></li>'
    for i, (n, t, d, img, alt, cap) in enumerate(PROCESS)) + """
  </ol>
  <div class="pr-stage" aria-live="polite">""" + ''.join(
    f'<figure id="pr-f{i}" class="pr-frame{" on" if i == 0 else ""}">{_pmedia(n, img, alt)}<figcaption><span class="pr-n">{n}</span>{cap}</figcaption></figure>'
    for i, (n, t, d, img, alt, cap) in enumerate(PROCESS)) + """</div>
 </div>
 <a class="pr-more" href="/case-studies/paramantra/">See the full Paramantra case study →</a>
</div></section>
"""

HOME = """<main>
<section class="band hero" id="signal"><i class="blob b1"></i><i class="blob b2"></i><i class="blob b3"></i><i class="blob b4"></i>
 <div class="wrap">
  <h1 class="display"><span class="ln"><span>Visual design people remember.</span></span><span class="ln"><span class="gtext">Interfaces that feel easy.</span></span></h1>
  <div class="hero-row"><div class="hero3d" id="hero3d" data-src="/assets/js/hero3d.js?v=""" + V['js/hero3d.js'] + """"><img class="h3-l" src="/img/hero/desk-light.webp" alt="A designer's desk in 3D: a screen full of browser tabs saying just one more tab, a blue GT-R R35 model car, anime figures and fan art posters, a gadget half taken apart and a coffee" width="960" height="720" decoding="async" loading="lazy"><img class="h3-d" src="/img/hero/desk-dark.webp" alt="A designer's desk in 3D at night, lit by its lamp and screen" width="960" height="720" decoding="async" loading="lazy"></div>
  <div class="lede intro"><p>Hey, I'm Pradeep. My brain rarely sticks to one tab.</p><p>I love cracking puzzles, chasing random ideas, experimenting, and learning things just because they catch my curiosity. I'm always up for a new challenge, whether it's figuring out how something works or exploring something I've never tried before.</p><p>Away from the screen, you'll find me watching anime, taking gadgets apart and hopefully putting them back together, or going down a rabbit hole of random interests.</p><p>Always curious. Always tinkering. Never running out of things to explore.</p></div></div>
 </div>
 <div class="drift" aria-label="What I design"><div class="track" id="track"></div></div>
</section>

<section class="band" id="start"><div class="wrap">
 <div class="sec-head"><h2>Start here</h2><p>Short on time? These three show how I work: a brand system, a working product and a packaging range.</p></div>
 <div class="starts" id="starts"></div>
 <a class="pr-more" href="/case-studies/">See all case studies →</a>
</div></section>

<section class="band" id="play"><div class="wrap">
 <h2 class="play-h"><button class="play-btn" id="playBtn" type="button" aria-expanded="false" aria-controls="playPanel"><span id="playLbl">Let's try it out</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button></h2>
 <div class="play-panel" id="playPanel" hidden>
 <div class="sec-head"><p>Small games I designed and built. They run right here in the browser, on a phone too. Sound on. <a class="more" href="/case-studies/browser-games/">How I designed them →</a></p></div>
 <div class="games" id="games"></div>
 </div>
</div></section>

""" + PROCESS_HTML + """
<section class="band" id="about"><div class="wrap traj">
 <div><h2>About me</h2><p class="lede" style="margin-top:14px">This portfolio spans different points in my growth. Some pieces are recent, others are earlier work. I keep that range visible on purpose, because progress is part of the craft.</p></div>
 <ol class="tl">
  <li><i class="tl-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l6 7-6 11-6-11z"/><circle cx="12" cy="11" r="1.6"/></svg></i><b>Brand identity and visual systems</b><span>Designing identities and brand guidelines for B2B and B2C clients</span></li>
  <li><i class="tl-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M9 9v11"/></svg></i><b>UI/UX and data visualisation</b><span>Apps, landing pages, UX audits, infographics and decks</span></li>
  <li><i class="tl-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/></svg></i><b>Nine years around IT hardware and software</b><span>Freelance work and part-time service centre repairs</span></li>
  <li><i class="tl-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg></i><b>Next: international brand and product design</b><span>Working with teams across cultures and time zones</span></li>
 </ol>
</div>
<div class="wrap toolbox"><h3>Tools I use</h3><div class="tools" id="tools"></div></div>
</section>

<section class="band" id="contact"><div class="wrap foot">
 <h2>Liked what you saw? Let's talk.</h2>
 <div class="links"><a class="btn mag" href="mailto:pradeepadam055@gmail.com">Start a conversation →</a><a class="mail" href="mailto:pradeepadam055@gmail.com">pradeepadam055@gmail.com</a><a class="ghost" href="https://www.linkedin.com/in/pradeep-krishnamoorthy-5a0544168/" target="_blank" rel="noopener">LinkedIn ↗</a></div>
 <p class="thanks">Thank you · நன்றி · ありがとう · 谢谢 · 감사합니다 · Danke · Gracias · Merci</p>
</div></section>
</main>"""

CASE = """<main>
<section class="band page-head"><div class="wrap">
 <nav class="crumbs"><a href="/">Home</a><span>/</span><a href="/case-studies/">Case studies</a><span>/</span><a href="/work/brand/">Brand identity</a></nav>
 <p class="kick">Brand identity case study</p>
 <h1 class="display sm">Paramantra brand system</h1>
 <p class="lede" style="margin-top:16px">A complete brand system for a global CRM company, from logo construction to tone of voice, so every touchpoint speaks with one voice.</p>
 <dl class="metrics">
  <div><dt>Client</dt><dd>Paramantra, CRM</dd></div>
  <div><dt>Scope</dt><dd>Logo to tone of voice</dd></div>
  <div><dt>Mark colours</dt><dd class="big" data-n="6">6</dd></div>
  <div><dt>Lumen Band colours</dt><dd class="big" data-n="9">9</dd></div>
 </dl>
 <div class="art case-art wipe" id="caseArt"></div>
</div></section>

<section class="band"><div class="wrap story">
 <div class="row"><div><p class="kick">The brief</p><h2>One brand for every team</h2><p>Paramantra needed a single identity that works everywhere, from business cards to social media, across sales, marketing, HR and every other team.</p></div><div class="art" id="a1"></div></div>
 <div class="row"><div><p class="kick">The idea</p><h2>Six colours, one hexagon</h2><p>The hexagon mark is built from six interlocking colours, standing for connected, intelligent systems. The nine-colour Lumen Band gives each business function its own colour.</p><div class="band9" id="band9"></div></div><div class="art" id="a2"></div></div>
 <div class="row"><div><p class="kick">The system</p><h2>Rules that keep it consistent</h2><p>Metropolis sets the headlines and Helvetica carries body text and screens. Photography is mostly black and white, with colour used only on purpose. The voice is written down too: intelligent, customisable and human, with clear lists of what the brand says and what it never says. A master slide template gives the marketing team ready-made decks.</p></div><div class="art" id="a3"></div></div>
</div></section>

<section class="band"><div class="wrap">
 <div class="challenge">
  <div><p class="kick">The challenge</p><h2>One CRM, many teams, seven countries</h2><p class="sub">Paramantra serves more than 6,500 users in over 30 industries, from real estate to healthcare. The brand had to look the same in every team and country, and still feel intelligent and human rather than like generic enterprise software.</p></div>
  <dl class="stats">
   <div><dt>Users</dt><dd>6,500+</dd></div>
   <div><dt>Industries</dt><dd>30+</dd></div>
   <div><dt>Countries</dt><dd>7</dd></div>
  </dl>
 </div>
</div></section>

<section class="band"><div class="wrap">
 <p class="kick">The Lumen Band</p>
 <h2>A colour for every team</h2>
 <p class="sub">Most brand guides stop at a logo and a palette. Here each colour has a job: it belongs to one part of the business, so a sales deck and an HR letter both feel like Paramantra, and you can still tell them apart at a glance.</p>
 <ul class="teams">
  <li style="--c:#494444"><i></i><b>Core Grey</b><span>Legal, admin and operations</span><p>Neutral and precise. Quiet, but it signals trust in contracts and compliance.</p><code>#494444</code></li>
  <li style="--c:#8b60a8"><i></i><b>Pivotal Purple</b><span>Marketing</span><p>Creative strategy and storytelling. Bold, but refined.</p><code>#8B60A8</code></li>
  <li style="--c:#f7902f"><i></i><b>Touchpoint Orange</b><span>Customer experience</span><p>Friendly and responsive, warm at every step of the customer journey.</p><code>#F7902F</code></li>
  <li style="--c:#f0cb32"><i></i><b>Culture Yellow</b><span>Human resources</span><p>Optimism and belonging, from onboarding to growth.</p><code>#F0CB32</code></li>
  <li style="--c:#da424b"><i></i><b>Signal Red</b><span>Sales</span><p>Momentum and urgency. Assertive and built to convert.</p><code>#DA424B</code></li>
 </ul>
 <p class="sub teams-note">Five of the nine colours. The others cover functions such as finance, in green.</p>
</div></section>

<section class="band"><div class="wrap">
 <p class="kick">Behind the work</p>
 <h2>My role and process</h2>
 <div class="bw"><dl class="bw-role"><div><dt>Project type</dt><dd>Team collaboration</dd></div><div><dt>Worked with</dt><dd>The Paramantra team</dd></div><div><dt>Covered</dt><dd>Mark, colour, type, icons, voice, stationery, web and social</dd></div></dl><ol class="bw-steps"><li><b>The mark</b><span>A hexagon built on a strict construction grid, with clear space, minimum sizes, colour and one-colour versions, and do and don't rules.</span></li><li><b>The Lumen Band</b><span>Nine colours, each tied to a business function and written up with its HEX, CMYK and RGB codes and the reason behind it.</span></li><li><b>Type, icons, photos and voice</b><span>Metropolis and Helvetica, three icon styles built on the hexagon, black and white photography, and a written tone of voice.</span></li><li><b>Applications</b><span>Letterheads, cards and notebooks in each team's colour, plus the website, social posts, ads and a master slide template.</span></li></ol></div>
 <h3 class="sk-h">How the mark is built</h3>
 <div class="sks"><figure class="sk rv"><svg viewBox="0 0 200 210" role="img" aria-label="A hexagon for structure"><defs><filter id="rough21" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="21"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter></defs><g filter="url(#rough21)"><circle class="cons" cx="100" cy="100" r="70"/><path class="cons" d="M100 18v164M22 100h156"/><polygon class="ink" points="100.0,30.0 160.6,65.0 160.6,135.0 100.0,170.0 39.4,135.0 39.4,65.0"/></g><text x="100" y="204" text-anchor="middle">six sides, one circle</text></svg><figcaption><span>01</span>A hexagon for structure</figcaption></figure><figure class="sk rv"><svg viewBox="0 0 200 210" role="img" aria-label="Split it into six segments"><defs><filter id="rough22" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="22"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter></defs><g filter="url(#rough22)"><polygon class="ink" points="100.0,30.0 160.6,65.0 160.6,135.0 100.0,170.0 39.4,135.0 39.4,65.0"/><polygon class="ink" points="100.0,61.5 133.3,80.8 133.3,119.2 100.0,138.5 66.7,119.2 66.7,80.8"/><path class="cons" d="M100.0 61.5L100.0 30.0"/><path class="cons" d="M133.3 80.8L160.6 65.0"/><path class="cons" d="M133.3 119.2L160.6 135.0"/><path class="cons" d="M100.0 138.5L100.0 170.0"/><path class="cons" d="M66.7 119.2L39.4 135.0"/><path class="cons" d="M66.7 80.8L39.4 65.0"/></g><text x="100" y="204" text-anchor="middle">six interlocking parts</text></svg><figcaption><span>02</span>Split it into six segments</figcaption></figure><figure class="sk rv"><svg viewBox="0 0 200 210" role="img" aria-label="Give each segment a colour"><defs><filter id="rough23" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="23"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter></defs><g filter="url(#rough23)"><g class="fillseg"><polygon points="100.0,30.0 160.6,65.0 133.3,80.8 100.0,61.5" style="fill:#7C3AED"/><polygon points="160.6,65.0 160.6,135.0 133.3,119.2 133.3,80.8" style="fill:#EC4899"/><polygon points="160.6,135.0 100.0,170.0 100.0,138.5 133.3,119.2" style="fill:#F97316"/><polygon points="100.0,170.0 39.4,135.0 66.7,119.2 100.0,138.5" style="fill:#FBBF24"/><polygon points="39.4,135.0 39.4,65.0 66.7,80.8 66.7,119.2" style="fill:#84CC16"/><polygon points="39.4,65.0 100.0,30.0 100.0,61.5 66.7,80.8" style="fill:#06B6D4"/></g></g><text x="100" y="204" text-anchor="middle">one colour per segment</text></svg><figcaption><span>03</span>Give each segment a colour</figcaption></figure></div>
</div></section>

<section class="band"><div class="wrap">
 <h2>Construction to final</h2>
 <div class="ba" id="ba">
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

<section class="band"><div class="wrap"><a class="next" href="/case-studies/92-coffee/"><span>Next case study</span><b>92° Coffee packaging →</b></a></div></section>
</main>"""


# Short case studies: one dict each, rendered to case-studies/<slug>/
DIAL = """<svg class="sig dial" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="78" pathLength="100" class="trk"/><circle cx="100" cy="100" r="78" pathLength="100" class="val" style="--v:92"/><text x="100" y="112" text-anchor="middle">92°</text></svg>"""
LOOP = """<svg class="sig loop" viewBox="0 0 240 120" aria-hidden="true"><path class="trk" d="M120 60C100 30 80 18 60 18a42 42 0 0 0 0 84c20 0 40-12 60-42s40-42 60-42a42 42 0 0 1 0 84c-20 0-40-12-60-42z"/><path pathLength="100" d="M120 60C100 30 80 18 60 18a42 42 0 0 0 0 84c20 0 40-12 60-42s40-42 60-42a42 42 0 0 1 0 84c-20 0-40-12-60-42z"/></svg>"""
OGMARK = """<svg class="sig loop og" viewBox="0 0 240 120" aria-hidden="true"><path class="trk" d="M55 70a35 35 0 0 1 35-35h60a35 35 0 0 1 0 70h-10l-20 20-20-20h-10a35 35 0 0 1-35-35z"/><path pathLength="100" d="M55 70a35 35 0 0 1 35-35h60a35 35 0 0 1 0 70h-10l-20 20-20-20h-10a35 35 0 0 1-35-35z"/><circle class="dot" cx="150" cy="55" r="6"/><circle class="dot" cx="168" cy="70" r="6"/></svg>"""
PMARK = """<svg class="sig dial pep" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="78" pathLength="100" class="trk"/><circle cx="100" cy="100" r="78" pathLength="100" class="val" style="--v:78"/><text x="100" y="118" text-anchor="middle">P</text></svg>"""
# Behind the work for the Link case study: role, steps and mark sketches
LINK_BEHIND = '<section class="band"><div class="wrap">\n <p class="kick">Behind the work</p>\n <h2>My role and process</h2>\n <div class="bw"><dl class="bw-role"><div><dt>Project type</dt><dd>Personal concept</dd></div><div><dt>My role</dt><dd>Everything, from idea to screens</dd></div><div><dt>Covered</dt><dd>Logo, brand, type and colour, app UI</dd></div></dl><ol class="bw-steps"><li><b>The idea</b><span>A messaging app where language is not a barrier, with an AI assistant built into the chat.</span></li><li><b>The mark</b><span>An infinity loop for a connection that never ends, opened up on one side into a speech bubble.</span></li><li><b>The system</b><span>Inter for the interface, Roboto for messages, and four bright accents on dark backgrounds.</span></li><li><b>The app</b><span>Five tabs, Linky inside every chat and the search bar, and a welcome screen that leads with privacy.</span></li></ol></div>\n <h3 class="sk-h">How the mark came together</h3>\n <div class="sks"><figure class="sk rv"><svg viewBox="0 0 240 130" role="img" aria-label="Start with an infinity loop"><defs><filter id="rough11" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="11"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter></defs><g filter="url(#rough11)"><circle class="cons" cx="60" cy="60" r="42"/><circle class="cons" cx="180" cy="60" r="42"/><path class="ink" d="M120 60C100 30 80 18 60 18a42 42 0 0 0 0 84c20 0 40-12 60-42s40-42 60-42a42 42 0 0 1 0 84c-20 0-40-12-60-42z"/></g><text x="120" y="124" text-anchor="middle">a loop that never ends</text></svg><figcaption><span>01</span>Start with an infinity loop</figcaption></figure><figure class="sk rv"><svg viewBox="0 0 240 130" role="img" aria-label="Open one side"><defs><filter id="rough12" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="12"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter></defs><g filter="url(#rough12)"><path class="ink" d="M120 60C100 30 80 18 60 18a42 42 0 0 0 0 84c20 0 40-12 60-42s40-42 60-42a42 42 0 0 1 0 84c-20 0-40-12-60-42z" pathLength="100" stroke-dasharray="83 9 100"/><path class="mark" d="M206 98l12 10"/></g><text x="120" y="124" text-anchor="middle">open the right side</text></svg><figcaption><span>02</span>Open one side</figcaption></figure><figure class="sk rv"><svg viewBox="0 0 240 130" role="img" aria-label="Turn it into a speech bubble"><defs><filter id="rough13" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="13"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter></defs><g filter="url(#rough13)"><path class="ink" d="M120 60C100 30 80 18 60 18a42 42 0 0 0 0 84c20 0 40-12 60-42s40-42 60-42a42 42 0 0 1 0 84c-20 0-40-12-60-42z" pathLength="100" stroke-dasharray="83 9 100"/><path class="ink tail" d="M203 95l20 24l-6-27"/></g><text x="112" y="124" text-anchor="middle">add a tail: now it talks</text></svg><figcaption><span>03</span>Turn it into a speech bubble</figcaption></figure></div>\n</div></section>\n'

MINI = [
  dict(slug='overload', cat='game', catt='Game design', t='Overload',
    desc='Survive a workday in three minutes: an arcade roguelite where notification bells, emails and meetings swarm in, and every run ends with a creative prompt.',
    lede='Survive a workday in three minutes. An arcade roguelite where notification bells, email chains and meetings swarm your desktop, and every run ends with a small creative prompt to take back to real work.',
    metrics=[('Genre', 'Arcade roguelite'), ('Built with', 'Plain HTML canvas'), ('Minutes per run', '3', 3), ('Design doc sections', '21', 21)],
    hero=('/img/game/overload-1.webp', 'Overload mid-run: a designer in pink headphones clearing notification bells, emails and a video meeting on a mint office floor', 'center'),
    rows=[('The idea', 'The workday as an arcade game', 'You are a tired designer in pink headphones on an overloaded desktop. Every enemy is a real thing from a busy day: ringing red notification bells, spam envelopes, email chains that split when hit, calendar deadlines that count down and explode, chat bubbles that fire back, a video-call meeting at noon and a Quarterly Review chart as the boss. The shift clock runs from 09:00 to 17:00, and every hour brings a new one, with a line on screen that says what it does. Finished tasks, drawn as yellow sticky notes with a green tick, fill your level bar and let you pick an upgrade. Composure is your health bar, and running out means you simply clock out.', '/img/game/overload-2.webp', 'Overload title screen with mode picker', '<p style="margin-top:20px"><a class="btn" href="/play/overload/">Play Overload</a></p>'),
          ('The feel', 'Satisfying in the first ten seconds', 'There is no menu between you and the first pop. Every click, hit and kill answers within a frame, combos climb a musical scale, strong hits pause for a beat, and Deep Work muffles the whole soundtrack while you hold it. All sound is synthesised in the browser, so there are no audio files at all. A new enemy, upgrade or event arrives every twenty seconds, so a run never goes flat.', '/img/game/overload-1.webp', 'Overload gameplay with score, combo and composure bars', ''),
          ('The outcome', 'Leave with an idea, not just a score', 'Rare idea bulbs combine into prompt cards built from a constraint, an audience and a medium, such as \u201ca pricing page a stranger could redraw from memory\u201d. The results screen shows the score and the cards, and the whole deck exports as text. Zen mode removes failure, and the game suggests a break after thirty minutes, with no ads, timers or purchases.', '/img/game/overload-3.webp', 'Overload results screen with two idea prompt cards', '')],
    gal=[('overload-1', 'Mid-run'), ('overload-2', 'Title and modes'), ('overload-3', 'Results and idea cards')], gdir='/img/game/',
    next=('/case-studies/browser-games/', 'Nine browser games')),
  dict(slug='browser-games', cat='game', catt='Game design', t='Nine browser games',
    desc='Orbit, Starlance, Summit Rush, Spark, Pulse, Overload, Vault, Nightshift and Reassemble: small games that teach themselves, sound good and run on any phone.',
    lede='Nine small games that run right in the browser, on a laptop or a phone. The brief I set myself: no tutorial screens, every action makes a sound, and every object looks like what it is.',
    metrics=[('Scope', 'Game design and code'), ('Built with', 'Canvas and Web Audio'), ('Games', '9', 9), ('Levels and worlds', '67', 67)],
    hero=('/img/game/orbit-1.webp', 'Orbit: a small probe circling a black hole, with comets and rocks on the outer rings', 'center'),
    rows=[('One tap', 'A game you understand in one look', 'Orbit has one control: tap to hop out to the next ring. Four small cards on the start screen show the whole game, and each new world names its new danger as you arrive. It climbs from a home planet past a ringed giant with tumbling rocks, an ice moon with comets and a spiral galaxy, to a black hole that pulls you back if you wait too long, then a supernova.', '/img/game/orbit-1.webp', 'Orbit at the black hole world', '<p style="margin-top:20px"><a class="btn" href="/play/orbit/">Play Orbit</a></p>'),
          ('Sound', 'You play the music', 'There are no audio files in any of the games. Every sound is made in the browser as you play. In Pulse there is no drum beat: a disco bass and strings hold the chords, and every note you hit on the piano keys plays the melody, so a clean run plays a whole new song. In Vault the dial clicks get deeper and louder and start to hum as you near the number, so you crack the safe by ear.', '/img/game/vault-1.webp', 'Vault: a safe dial with a resistance meter', '<p style="margin-top:20px"><a class="btn" href="/play/pulse/">Play Pulse</a> <a class="btn" href="/play/games/vault.html">Play Vault</a></p>'),
          ('Clarity', 'Everything looks like what it is', 'Abstract dots and squares made people stop and wonder what to do, so every object became something you already know. In Nightshift you wear a yellow mask, guards wear navy caps and carry torches, the drive is a USB stick and the exit shows a padlock until you have it. Overload swaps shapes for notification bells, envelopes, calendars and a video call, and you level up by collecting finished tasks. Nightshift has six floors, and Reassemble has six gadgets, up to a camera drone.', '/img/game/nightshift-1.webp', 'Nightshift: a masked thief, guards with torches and a USB drive', '<p style="margin-top:20px"><a class="btn" href="/play/games/">Play the Heist games</a></p>'),
          ('Step by step', 'Every level adds one new thing', 'Summit Rush is a mountain hill climb that is tough from the first level: springy suspension you can see working, flips and air time that refill your boost, and roads that change under you, from mud that drags and wet rock to sheet ice where going too fast makes the car shake and slide, ending at lava gaps and a blizzard on the summit. Spark is the quiet one: turn the wire tiles until every lamp lights, on boards that grow from three by three.', '/img/game/summit-rush-1.webp', 'Summit Rush: a red jeep with a smiling driver flying over a lava gap on a volcano road', '<p style="margin-top:20px"><a class="btn" href="/play/summit-rush/">Play Summit Rush</a> <a class="btn" href="/play/spark/">Play Spark</a></p>')],
    gal=[('orbit-1', 'Orbit'), ('summit-rush-1', 'Summit Rush'), ('spark-1', 'Spark'), ('pulse-1', 'Pulse'), ('vault-1', 'Vault'), ('nightshift-1', 'Nightshift'), ('reassemble-1', 'Reassemble'), ('starlance-1', 'Starlance')], gdir='/img/game/',
    next=('/case-studies/92-coffee/', '92\u00b0 Coffee packaging')),
  dict(slug='92-coffee', cat='packaging', catt='Packaging', t='92° Coffee packaging',
    desc='Pouches and takeaway cups for a specialty coffee brand, with a smiling 92° mark and a colour for every blend.',
    lede='Pouches and takeaway cups for a specialty coffee brand built around the perfect brew temperature, with a smiling mark and a colour for every blend.',
    metrics=[('Client', '92° Coffee'), ('Scope', 'Logo and packaging'), ('Blends', '3', 3), ('Brew temperature', '92°', 92)],
    hero=('/img/packaging/92-coffee-1.webp', 'Orange 92° Sun Rise Espresso pouch on a wooden table', 'center 52%'),
    rows=[('The mark', 'A smile at 92 degrees', 'The degree sign and a curved line become a smiling cup with a handle, so the brand name and the brew temperature are the same thing.', '/img/packaging/92-coffee-3.webp', '92° takeaway cup in a bed of coffee beans', DIAL),
          ('The system', 'One layout, a colour per blend', 'The top carries the mark and the line "Uniting everyone, everywhere with our love of coffee". The black lower panel names the blend in tall condensed type beside a line-drawn cup with milk pouring in. Each blend gets its own colour: orange for Sun Rise, lime for Matcha Latte, black and white for Hope Street.', '/img/packaging/92-coffee-2.webp', 'Lime green 92° Matcha Latte Espresso pouch on an outdoor table', '<div class="swatch"><i style="background:#E8873A"></i><i style="background:#9BD82F"></i><i style="background:#F2F2F2"></i><i style="background:#141414"></i></div>'),
          ('In the world', 'At home on a café table', 'The monochrome Hope Street pouch keeps the same layout with no colour at all, and still reads as 92° from across the room.', '/img/packaging/92-coffee-4.webp', 'Black and white 92° Hope Street Espresso pouch next to an espresso', '')],
    gal=[('92-coffee-1', 'Sun Rise Espresso'), ('92-coffee-2', 'Matcha Latte Espresso'), ('92-coffee-3', 'Takeaway cup'), ('92-coffee-4', 'Hope Street Espresso')], gdir='/img/packaging/',
    next=('/case-studies/link/', 'Link messaging app')),
  dict(slug='link', cat='app', catt='App design', t='Link messaging app',
    desc='A messaging app that connects people across languages: an infinity-loop mark and a dark-mode app with an AI assistant and live translation.',
    lede='A messaging app that connects people across languages, from an infinity-loop mark to a dark-mode app with an AI assistant and live translation.',
    metrics=[('Product', 'Link, messaging'), ('Scope', 'Logo, brand and app UI'), ('Typefaces', '2', 2), ('Promises on day one', '4', 4)],
    hero=('/img/brand/link-2.webp', 'Link logo with the line "Link up your connection, Sync up the world" beside a phone showing the chat list', 'center'),
    rows=[('The mark', 'An infinity loop that talks', 'The loop never ends, and its right side opens into a speech bubble. A blue to purple gradient carries the same idea into the app, the type sheet and every screen.', '/img/brand/link-1.webp', 'Link logo: an infinity loop ending in a speech bubble', LOOP),
          ('The app', 'Chat without a language barrier', 'Linky, the built-in assistant, translates a message as it arrives, so a note in Japanese reads in English with one tap. The bottom bar gives each habit its own tab: Stories, Discover for communities, Chat, Call and Linky, a full AI workspace. Linky also sits in the search bar at the top, so help is always one tap away without leaving the chat.', '/img/app/link-2.webp', 'Link chat screen translating a Japanese message', ''),
          ('Trust', 'Privacy up front', 'The welcome screen leads with four promises before anything else: AI-powered conversations, privacy first, end-to-end encryption and personalised protection with screen lock and biometrics.', '/img/app/link-1.webp', 'Link welcome screen listing four features', ''),
          ('The system', 'Type and colour, each with a job', 'Inter handles the interface, where text is small and dense. Roboto carries the messages themselves and reads well across languages. Four bright accents, Fantasia, Krishna, Extreme Blue and Cerulean, sit on deep dark backgrounds, so the app feels lively but stays easy on the eyes at night.', '/img/brand/link-3.webp', 'Link type sheet: Roboto and Inter on a blue to purple gradient', '<div class="swatch"><i style="background:#A855F7" title="Fantasia"></i><i style="background:#4F46E5" title="Krishna"></i><i style="background:#2A3DBD" title="Extreme Blue"></i><i style="background:#06B6D4" title="Cerulean"></i></div>')],
    gal=[('/img/brand/link-2', 'Launch visual'), ('/img/brand/link-1', 'The mark'), ('/img/brand/link-3', 'Typography: Roboto and Inter'), ('/img/app/link-1', 'Welcome screen'), ('/img/app/link-2', 'Chat with live translation')], gdir='',
    behind=LINK_BEHIND,
    next=('/case-studies/og-online-game/', 'OG Online Game')),
  dict(slug='og-online-game', cat='web', catt='Web design', t='OG Online Game landing page',
    desc="A landing page for a multiplayer gaming community, with a bold illustrated hero of a phone, headset and controller.",
    lede="A landing page for a multiplayer gaming community, built to get a visitor from the hero banner to a signed-up account in one scroll.",
    metrics=[('Client', 'OG Online Game'), ('Scope', 'Landing page design'), ('Communities featured', '2', 2), ('Sign-up CTAs', '2', 2)],
    hero=('/img/web/og-2.webp', "OG Online Game desktop hero: a torn-paper panel reading Hi gamer! Welcome to OG.com! beside an illustrated gamer bursting out of a phone", 'center'),
    rows=[('The mark', 'OG in two strokes', 'A magenta-to-teal gradient turns the letters O and G into a looping, game-controller-like mark that sits top left on every screen.', '/img/web/og-1.webp', 'OG Online Game logo over the full landing page', OGMARK),
          ('The hero', 'One scene, every feature', 'A single illustration carries headset, controller and phone together, torn out of a diagonal colour field, so the page reads as "gaming" before anyone reads a word.', '/img/web/og-2.webp', 'Illustrated gamer with headset, controller and phone bursting from the page', ''),
          ('The pitch', 'Straight to the communities', 'The copy names two real communities, Family Barn and Goodgame Empire, and backs the claim with a player count, right above a single "Start Now" button.', '/img/web/og-1.webp', 'OG Online Game hero copy naming Family Barn and Goodgame Empire', '')],
    gal=[('og-2', 'Desktop hero'), ('og-1', 'Full landing page')], gdir='/img/web/',
    next=('/case-studies/rc-gps/', 'RC GPS fleet tracker')),
  dict(slug='rc-gps', cat='web', catt='Web design', t='RC GPS fleet tracker',
    desc='The web app for my own GPS tracking product: live tracking of every vehicle on the map, plus trips, alerts and geofences in one calm dashboard.',
    lede='The web app for my own GPS tracking product. A fleet manager signs in and watches every vehicle move on a live map, with trips and alerts one click away and no training needed. <a href="/play/rc-gps/">Try the live tracking demo →</a>',
    metrics=[('Product', 'RC GPS Solutions'), ('My role', 'UI design and React build'), ('Sidebar sections', '6', 6), ('Vehicle states', '4', 4)],
    ratio='16/10',
    hero=('/img/web/rcgps-web-live-cover.webp', 'RC GPS Live Tracking: the fleet list beside a map of Chennai with moving vehicles', 'center'),
    rows=[('The brief', 'Know where the fleet is, without reading a map', 'Small fleets, a few cars, vans, bikes and trucks, rarely have someone watching a map all day. The app had to answer the morning questions fast: how many vehicles are out, which ones stopped, and is anything wrong. Sign-in leads with the brand and one promise: real-time tracking for cars, trucks and everything in between.', '/img/web/rcgps-web-1.webp', 'RC GPS sign-in screen with the brand panel on the left', ''),
          ('Live tracking', 'The main screen: every vehicle, live on the map', 'Live Tracking is where a fleet manager spends the day. The list on the left shows each vehicle with its driver, a status colour and its current speed, and the search finds a vehicle or a driver as you type. Click one, in the list or on the map, and the map follows it with a trail behind it, while the panel shows speed, ignition, location, distance today and a speed line for the last minute. Geofences sit on the map as dashed circles, so a depot or the port is never a guess.', '/img/web/rcgps-web-live-2.webp', 'Live Tracking following a freight truck on GST Road, with its details panel', '<p style="margin-top:20px"><a class="btn" href="/play/rc-gps/">Try live tracking</a></p>'),
          ('The overview', 'The whole fleet in eight numbers', 'The first screen is a grid of eight cards: vehicles moving, stopped, idle and offline, then trips, distance and open alerts for today. Each state keeps one colour everywhere in the app, so green always means moving and red always means stopped, and a manager can scan the page instead of reading it.', '/img/web/rcgps-web-2.webp', 'Overview dashboard with vehicle status counts and daily totals', '<div class="swatch"><i style="background:#22C55E" title="Moving"></i><i style="background:#EAB308" title="Idle"></i><i style="background:#EF4444" title="Stopped"></i><i style="background:#64748B" title="Offline"></i></div>'),
          ('The tables', 'Dense data that stays easy to read', 'Vehicles and trips are long lists, so they are plain tables with a quiet header, one row per vehicle and the status as a coloured word with a dot, not a colour alone. "Last update" reads as "2 minutes ago" instead of a timestamp, and every table exports to Excel for the office.', '/img/web/rcgps-web-3.webp', 'Vehicle list with type, driver, device, status and last update', ''),
          ('Monitoring', 'Alerts you can act on', 'An alert carries the vehicle, what happened, where, the speed and the ignition state on one line, with a button to see it on the map and a status pill that turns green once resolved. Geofences around depots, the port and the head office decide which entries and exits raise an alert.', '/img/web/rcgps-web-5.webp', 'Alert list with overspeed, geofence and idle alerts', ''),
          ('Plans', 'Three plans that grow with the fleet', 'Pricing lives inside the app, so an owner can upgrade without leaving it. Basic covers one vehicle, Standard adds history, playback and geofences, and Fleet adds users, roles and reports, with the middle plan highlighted as the usual pick.', '/img/web/rcgps-web-7.webp', 'Pricing page with Basic, Standard and Fleet plans', '')],
    gal=[('rcgps-web-live', 'Live tracking'), ('rcgps-web-live-2', 'Following a vehicle'), ('rcgps-web-cover', 'Overview and vehicles'), ('rcgps-web-1', 'Sign in'), ('rcgps-web-2', 'Fleet overview'), ('rcgps-web-3', 'Vehicle list'), ('rcgps-web-4', 'Trips'), ('rcgps-web-5', 'Alerts'), ('rcgps-web-6', 'Geofences'), ('rcgps-web-7', 'Plans')], gdir='/img/web/',
    next=('/case-studies/pepper/', 'Pepper AI Native carousel')),
  dict(slug='pepper', cat='print', catt='Print and digital', t='Pepper AI Native carousel',
    desc='A seven-slide LinkedIn carousel and newsletter banner on how B2B brands get recommended by AI, in a collage style.',
    lede='A LinkedIn carousel and newsletter banner for Pepper, making the case that search-era marketing playbooks need new rules in the AI era.',
    metrics=[('Client', 'Pepper'), ('Format', 'LinkedIn carousel'), ('Slides', '7', 7), ('Old vs new rules shown', '4', 4)],
    hero=('/img/print/pepper-1.webp', 'Pepper AI Native carousel cover slide: "Your buyers stopped searching. They started asking."', 'top'),
    rows=[('The mark', 'A hole-punched P', "Pepper's logo is a circle with a P cut out of it, like a hole punch, repeated as a small motif across every slide and the newsletter banner.", '/img/print/pepper-4.webp', 'Pepper AI Native newsletter banner with a collage of cut-paper shapes', PMARK),
          ('The hook', 'Searching becomes asking', 'The cover slide sets up the whole deck: buyers no longer search for a brand, they ask an AI for one, and "asking" is circled by hand to make the shift visual.', '/img/print/pepper-1.webp', 'Dark cover slide: "Your buyers stopped searching. They started asking."', ''),
          ('The pitch', 'Search era vs AI era, side by side', 'A two-column slide retires four old habits, like ranking on page one and chasing keywords, and replaces each with its AI-era version: get cited in the answer, earn authority.', '/img/print/pepper-2.webp', 'Slide comparing search-era habits to AI-era habits in two columns', '')],
    gal=[('pepper-1', 'Cover slide'), ('pepper-2', 'Same goal, new rules'), ('pepper-3', 'Slide 3'), ('pepper-4', 'Newsletter banner')], gdir='/img/print/',
    next=('/case-studies/lyca-mobile/', 'Lyca Mobile deck and carousel')),
  dict(slug='lyca-mobile', cat='decks', catt='Infographics and decks', t='Lyca Mobile deck and carousel',
    desc='A partnership deck and a 5G social carousel for Lyca Mobile, a global mobile network: deep navy, bright hearts and friendly flat illustrations.',
    lede='A partnership deck and a 5G social carousel for Lyca Mobile, a mobile network that sells low-cost international calls and data. Two formats, one look: deep navy, the brand\u2019s bright hearts and friendly flat illustrations.',
    metrics=[('Client', 'Lyca Mobile'), ('Scope', 'Pitch deck and social carousel'), ('Countries served', '25+', 25), ('Carousel panels', '5', 5)],
    hero=('/img/decks/lyca-deck-1.webp', 'Lyca Mobile deck slides shown on a desktop screen and floating panels over a bright yellow background', 'center'),
    rows=[('The deck', 'Connecting the world, one call at a time', 'The deck is written for business partners. It opens on the brand promise, "Connecting the World One Call at a Time", with the Lyca hearts stacked beside it in yellow, peach, blue and green. From there it moves in a straight line: what Lyca offers, how far it reaches, what customers say, and who to contact.', '/img/decks/lyca-deck-2.webp', 'Lyca Mobile deck cover: Connecting the World One Call at a Time', ''),
          ('The numbers', 'Telecom made easy to read', 'Four offers fit on one slide, from international calling plans to recharge in shops and online, each a single short line. The reach sits underneath in plain figures: 25+ countries and 16M+ subscribers. Flat illustrations of people on 4G and 5G blocks carry the technical part, so the slide never needs a diagram.', '/img/decks/lyca-deck-3.webp', 'Deck slide listing four offers with flat 4G and 5G illustrations and the company reach', ''),
          ('The carousel', 'One road from 5G to the app', 'The social carousel takes the same look to social media. A cyclist rides one continuous road across the panels, past stops for unlimited data, budget plans, clear international calls and a 5G network, and ends on a customer quote and the line "Join Lyca Mobile Today!". Swiping feels like following the ride.', '/img/print/lyca-carousel-2.webp', 'Lyca Mobile carousel panel: a winding road with stops for data, plans, calls and 5G', '')],
    gal=[('decks/lyca-deck-1', 'Deck overview'), ('decks/lyca-deck-2', 'Deck cover'), ('decks/lyca-deck-3', 'Offers and reach'), ('print/lyca-carousel-1', 'Carousel: 5G'), ('print/lyca-carousel-2', 'Carousel: the road'), ('print/lyca-carousel-3', 'Carousel: customer quote')], gdir='/img/',
    next=('/case-studies/anee/', 'Anee Homemade Delights')),
  dict(slug='anee', cat='packaging', catt='Packaging', t='Anee Homemade Delights',
    desc='Health drink pouches and a laddu menu for a homemade food brand from Chennai: a bold green badge, folk borders and a colour per product.',
    lede='Pouches and a printed menu for a homemade food brand from Chennai that makes health drink mixes and traditional laddus. The pack had to look as honest as the food: a bold green badge, folk borders and one strong colour per product.',
    metrics=[('Client', 'Anee Homemade Delights'), ('Scope', 'Pouches and menu card'), ('Laddus on the menu', '15', 15), ('Steps to make a drink', '2', 2)],
    hero=('/img/packaging/anee-1.webp', 'Anee Ragi Delight stand-up pouch with a green oval badge and a glass of ragi malt', 'center'),
    rows=[('The badge', 'A green oval you can spot on a shelf', 'Every pack and the menu carry the same thing first: the ANEE wordmark in a deep green oval with a white ring, and "Homemade Delights" in script underneath. It sits at the top of every pouch, so a row of different products still reads as one brand.', '/img/packaging/anee-2.webp', 'Front of the Anee Carrot health drink mix pouch: a big illustrated carrot on orange', ''),
          ('The front', 'One colour and one picture per product', 'Each mix gets its own colour block and one large illustration of what is inside, framed by a folk-pattern border. The Carrot mix is a bright orange panel with a single carrot and the name in tall type, and Ragi Delight shows a glass of the finished drink. You know what you are buying from across the shop.', '/img/packaging/anee-1.webp', 'Anee Ragi Delight pouch', ''),
          ('The back', 'Everything a parent checks, in order', 'The back answers the questions in the order people ask them: ingredients and "no added preservatives, colours or refined sugar", a nutrition table, then directions in two numbered steps with small drawings, and a tip not to add the malt while the milk is still heating. The maker\u2019s details and FSSAI number close the panel.', '/img/packaging/anee-3.webp', 'Back of the Anee pouch with ingredients, a nutrition table and two-step directions', ''),
          ('The menu', 'Fifteen laddus, easy to compare', 'The menu card lists fifteen laddus, from urad dhal and sesame to millet and green gram, each with its ingredients in small type and a price for 200 g, 300 g and 500 g in neat columns. A stack of illustrated laddus fills the right side, and a note at the bottom asks for one or two days to prepare each order fresh.', '/img/print/anee-menu-1.webp', 'Anee Homemade Delights laddu menu with three price columns', '')],
    gal=[('packaging/anee-1', 'Ragi Delight pouch'), ('packaging/anee-2', 'Carrot mix, front'), ('packaging/anee-3', 'Pouch back'), ('print/anee-menu-1', 'Laddu menu'), ('print/anee-menu-2', 'Menu card')], gdir='/img/',
    next=('/case-studies/mentor-match/', 'Mentor Match landing page')),
  dict(slug='mentor-match', cat='web', catt='Web design', t='Mentor Match landing page',
    desc='A bright, friendly landing page for 1-on-1 online maths tutoring, built to turn a parent\u2019s questions into a free trial booking, plus social posts.',
    lede='A landing page for Mentor Match, a 1-on-1 online maths tutoring service. Parents arrive with doubts about the curriculum, the tutors and the sessions, so the page answers them one by one, all the way down to a free trial form.',
    metrics=[('Product', 'Mentor Match, tutoring'), ('Scope', 'Landing page and social posts'), ('Steps to start', '3', 3), ('Benefit cards', '6', 6)],
    hero=('/img/web/mentor-match-1.webp', 'Mentor Match landing page on a laptop, with the yellow hero reading Master Math With 1-On-1 Tutoring', 'center'),
    rows=[('The hero', 'Say the promise, then the button', 'The hero is one big yellow card: "Master Math With 1-On-1 Tutoring!", three ticks for weekly sessions, school curriculum and a free first lesson, and a single blue button to book the trial next to the review stars. The photo shows a child mid-session, so a parent can picture it straight away.', '/img/web/mentor-match-4.webp', 'Mentor Match hero section: yellow card with headline, three ticks and a blue trial button', '<div class="swatch"><i style="background:#FFF116"></i><i style="background:#0232F8"></i><i style="background:#F2F6EB"></i><i style="background:#111111"></i></div>'),
          ('Trust', 'Answer the doubts in order', 'Right below the hero the page shows the curriculum standards it follows, then short videos of real sessions, then six benefit cards such as flexible schedules, progress tracking and instant tutor replacement. "How it works" keeps the start to three numbered steps: an assessment, a personal plan, then the first lesson.', '/img/web/mentor-match-5.webp', 'How it works section with three numbered steps: assessment, personalized plan, begin learning', ''),
          ('The form', 'A friendly finish', 'The page ends on a short trial form beside a photo of two smiling tutors in Mentor Match T-shirts, then a FAQ that covers grade levels, how tutors are chosen and how progress is tracked. Hand-drawn doodles of pencils, bulbs and books sit in the margins all the way down, so a long page stays light and child friendly.', '/img/web/mentor-match-6.webp', 'Free trial sign-up form next to a photo of two tutors', ''),
          ('Social', 'The same voice on social media', 'A set of square posts carries the yellow shapes, doodles and black and white photos onto social media, with lines like "Science Made Easy, Meet Our Tutors" and "World Class Tutor. HandPicked."', '/img/web/mentor-match-3.webp', 'Three Mentor Match social posts around a phone', '')],
    gal=[('web/mentor-match-1', 'Landing page on a laptop'), ('web/mentor-match-2', 'Full landing page'), ('web/mentor-match-4', 'Hero'), ('web/mentor-match-5', 'How it works'), ('web/mentor-match-6', 'Free trial form'), ('web/mentor-match-3', 'Social posts')], gdir='/img/',
    next=('/case-studies/homeabroad/', 'HomeAbroad landing page')),
  dict(slug='homeabroad', cat='web', catt='Web design', t='HomeAbroad landing page',
    desc='A dark, calm landing page that helps people from other countries buy a home in the USA, with no US credit history needed.',
    lede='A landing page for HomeAbroad, a platform that helps people from other countries buy property in the USA. Its buyers have one big worry, that they have no US credit history, so the page puts the answer in the first screen.',
    metrics=[('Product', 'HomeAbroad, property'), ('Scope', 'Landing page design'), ('Buyer types', '3', 3), ('Partner brands shown', '6', 6)],
    hero=('/img/web/homeabroad-1.webp', 'HomeAbroad landing page on a laptop with the hero Ready to buy your dream house in the USA', 'center'),
    rows=[('The hero', 'Search first, worry second', 'A warm bedroom photo under the headline "Ready to buy your dream house in the USA?" sets the feeling, and a compact search bar for area, property type and price range is the first thing to use. Right under it, one line settles the main doubt: certified international agents, and no US credit history needed.', '/img/web/homeabroad-3.webp', 'HomeAbroad hero with a search bar over a bedroom photo', '<div class="swatch"><i style="background:#0E1118"></i><i style="background:#1E88E5"></i><i style="background:#A0AEC0"></i><i style="background:#FFFFFF"></i></div>'),
          ('Who it is for', 'Three kinds of buyer', '"How it works" splits visitors into three groups, each with its own icon: people moving to the USA, investors buying from abroad, and buyers who already own property there. A video card, "Foreigners Buying a House in the USA", sits beside them for anyone who wants the whole process explained first.', '/img/web/homeabroad-4.webp', 'How it works section with three buyer types and a video card', ''),
          ('Proof', 'Cities, prices and familiar names', 'Listings show photos, an address and a clear price in dollars. A city row with Detroit, Salt Lake City, Portland and Orlando helps investors compare markets, and a strip of well-known US real estate brands builds trust before the mortgage calculator at the bottom of the page.', '/img/web/homeabroad-5.webp', 'Best places to buy rental property, city cards and a strip of partner brand logos', '')],
    gal=[('web/homeabroad-1', 'Landing page on a laptop'), ('web/homeabroad-2', 'Full landing page'), ('web/homeabroad-3', 'Hero and search'), ('web/homeabroad-4', 'Buyer types'), ('web/homeabroad-5', 'Cities and partners')], gdir='/img/',
    next=('/case-studies/land-lords/', 'Land Lords property app')),
  dict(slug='land-lords', cat='app', catt='App design', t='Land Lords property app',
    desc='A dark, mobile-first property app for Indian cities: four doors to buy, rent, office and vendor, and chips instead of long filter forms.',
    lede='A mobile-first app for finding a home, a rental or an office in Indian cities. Property portals often ask for a long list of filters before they show anything, so Land Lords asks only what matters, with a few taps.',
    metrics=[('Product', 'Land Lords, real estate'), ('Scope', 'Logo and app UI'), ('Ways in', '4', 4), ('Tabs', '4', 4)],
    hero=('/img/app/land-lords-2.webp', 'Two Land Lords phone screens on black: the home screen with four categories and the search screen with chips', 'center'),
    rows=[('The mark', 'Stacked layers, like floors', 'The Land Lords mark is a grid of tiles stacked in layers, like floors in a building, set in white above a bold two-line wordmark. On a pure black background it reads clearly even as a tiny app icon.', '/img/app/land-lords-1.webp', 'Land Lords logo and splash screen on two phones', '<div class="swatch"><i style="background:#000000"></i><i style="background:#FFFFFF"></i><i style="background:#B066FE"></i></div>'),
          ('Discovery', 'Four doors on the home screen', 'The home screen is split into four tall photo tiles, Buy, Rent, Office and Vendor, under a search bar, so the first tap already says what you are looking for. A bottom bar keeps four tabs: Home, Chat, Saved and Profile.', '/img/app/land-lords-3.webp', 'Land Lords home screen with Buy, Rent, Office and Vendor tiles', ''),
          ('Search', 'Chips instead of forms', 'Picking a category opens one short card of chips: buy or rent, residential or commercial, PG or co-living, and a city typed in or detected. Matching homes appear right below as compact cards with the rooms and the area, so the results never hide behind another page. Sign-in is a single tap with Apple, Google or email.', '/img/app/land-lords-4.webp', 'Land Lords search card with chips for purpose and type, and a listing below', '')],
    gal=[('app/land-lords-1', 'Logo and sign-in'), ('app/land-lords-2', 'Home and search')], gdir='/img/',
    next=('/case-studies/paramantra/', 'Paramantra brand system')),
]

def mini_main(c):
    met = ''.join(f'<div><dt>{m[0]}</dt><dd class="big" data-n="{m[2]}"{" data-s=" + m[1][-1] if m[1][-1] in "°+" else ""}>{m[1]}</dd></div>' if len(m) > 2 else f'<div><dt>{m[0]}</dt><dd>{m[1]}</dd></div>' for m in c['metrics'])
    ar = f' style="aspect-ratio:{c["ratio"]}"' if c.get('ratio') else ''
    rows = ''.join(f'<div class="row"><div><p class="kick">{k}</p><h2>{h}</h2><p>{t}</p>{x}</div><div class="art"{ar}><img src="{src}" alt="{alt}" loading="lazy" decoding="async"></div></div>' for k, h, t, src, alt, x in c['rows'])
    srcs = [c['gdir'] + f + '.webp' for f, _ in c['gal']]  # a gal name may include its folder when gdir is /img/
    gal = ''.join(f'<a class="pm-t rv" href="{u}" data-gal="{" ".join(srcs)}" style="--i:{i % 3}"><img src="{u}" alt="{cap}" loading="lazy" decoding="async"><h3>{cap}</h3></a>' for i, (u, (_, cap)) in enumerate(zip(srcs, c['gal'])))
    src, alt, pos = c['hero']
    return f"""<main>
<section class="band page-head"><div class="wrap">
 <nav class="crumbs"><a href="/">Home</a><span>/</span><a href="/case-studies/">Case studies</a><span>/</span><a href="/work/{c['cat']}/">{c['catt']}</a></nav>
 <p class="kick">{c['catt']} case study</p>
 <h1 class="display sm">{c['t']}</h1>
 <p class="lede" style="margin-top:16px">{c['lede']}</p>
 <dl class="metrics">{met}</dl>
 <div class="art case-art wipe"><img src="{src}" alt="{alt}" style="object-position:{pos}" decoding="async" fetchpriority="high"></div>
</div></section>
<section class="band"><div class="wrap story">{rows}</div></section>
{c.get('behind', '')}<section class="band"><div class="wrap">
 <h2>All the pieces</h2>
 <div class="pm-gal">{gal}</div>
</div></section>
<section class="band"><div class="wrap"><a class="next" href="{c['next'][0]}"><span>Next case study</span><b>{c['next'][1]} →</b></a></div></section>
</main>"""

# Ten concept brands: hand-built themed pages from tools/brand-concepts/build_site.py
BRANDS = [('tamarind-tide', 'Tamarind & Tide', 'Food and restaurants'), ('kosh', 'Kosh', 'Fintech'), ('nadi', 'Nadi', 'Health and care'),
          ('chalkbird', 'Chalkbird', 'Education'), ('taana', 'Taana', 'Fashion'), ('ghumo', 'Ghumo', 'Travel'), ('bitbrawl', 'Bitbrawl', 'Gaming'),
          ('mulch', 'Mulch & Co', 'Sustainability'), ('aangan', 'Aangan', 'Real estate'), ('plotline', 'Plotline', 'Software')]
ALLCASES = [('paramantra', 'Paramantra brand system', 'Brand identity', '/img/case/paramantra/hero.webp')] + [(c['slug'], c['t'], c['catt'], c['hero'][0]) for c in MINI] + [(k, t, 'Brand identity concept', f'/img/brand/concepts/{k}-site.webp') for k, t, _ in BRANDS]
CASES_INDEX = """<main>
<section class="band page-head"><div class="wrap">
 <nav class="crumbs"><a href="/">Home</a><span>/</span><span>Case studies</span></nav>
 <h1 class="display sm">Case studies</h1>
 <p class="lede" style="margin-top:16px">Short stories behind a few projects: the brief, the idea, and how it came together.</p>
 <div class="cs-list">""" + ''.join(f'<a class="cs rv" href="/case-studies/{s}/" style="--i:{i % 3}"><span class="cs-img"><img src="{im}" alt="" loading="lazy" decoding="async"></span><span class="kick">{cat}</span><b>{t} →</b></a>' for i, (s, t, cat, im) in enumerate(ALLCASES)) + """</div>
</div></section>
</main>"""

def cat_main(k, t, s, intro):
    return f"""<main>
<section class="band page-head"><div class="wrap">
 <nav class="crumbs"><a href="/">Home</a><span>/</span><span>Work</span></nav>
 <div class="cat-hero"><div><h1 class="display sm">{t}</h1><p class="lede" style="margin-top:16px">{intro}</p></div><div class="art" id="catArt"></div></div>
 <div class="grid" id="grid"></div>
</div></section>
<section class="band"><div class="wrap"><div class="sec-head"><h2>More work</h2></div><div class="others" id="others"></div></div></section>
</main>"""

page(SITE, "Pradeep is a visual designer from Chennai working across brand identity, UI/UX, packaging and print.", 'data-page="home" data-nav="home"', HOME, 'index.html',
     dict(slug='home', kick='Visual and UI/UX designer', card_title='Visual design people remember.', grad='Interfaces that feel easy.',
          imgs=['/img/case/paramantra/hero-m.webp', '/img/packaging/92-coffee-1.webp', '/img/game/overload-1.webp']))
page(f'Paramantra brand system | {SITE}', 'A complete brand system for a global CRM company, from logo construction to tone of voice.', 'data-page="case" data-nav="case"', CASE, 'case-studies/paramantra/index.html',
     dict(slug='case-paramantra', kick='Case study · Brand identity', imgs=['/img/case/paramantra/hero-m.webp']))
page(f'Case studies | {SITE}', 'Short case studies of brand, packaging and app design projects by Pradeep.', 'data-page="cases" data-nav="case"', CASES_INDEX, 'case-studies/index.html',
     dict(slug='case-studies', kick='Case studies', card_title='The stories behind the work', imgs=[c[3] for c in ALLCASES[:3]]))
for c in MINI:
    page(f"{c['t']} | {SITE}", c['desc'], 'data-page="mini" data-nav="case"', mini_main(c), f"case-studies/{c['slug']}/index.html",
         dict(slug='case-' + c['slug'], kick='Case study · ' + c['catt'], imgs=[c['hero'][0]], pos=c['hero'][2]))
for k, t, s, intro in CATS:
    page(f'{t} | {SITE}', intro, f'data-page="category" data-cat="{k}" data-nav="work"', cat_main(k, t, s, intro), f'work/{k}/index.html',
         dict(slug='work-' + k, kick='Work · ' + s, imgs=[COVERS[k]]))

# Hand-made pages under /play/ are not generated here; only their share tags and stats script are kept in step.
PLAY = [
    ('play/overload/index.html', 'Overload | Play in your browser', 'Survive a workday in three minutes: an arcade roguelite where notification bells, emails and meetings swarm in, and every run ends with a creative prompt.', 'Play · Game design', '/img/game/overload-1.webp'),
    ('play/starlance/index.html', 'Starlance | Play in your browser', 'A retro space shooter: fly from the Moon to a black hole, blast meteors, comets and aliens, catch stars for hull, ammo and fuel, and beat eight bosses.', 'Play · Game design', '/img/game/starlance-1.webp'),
    ('play/orbit/index.html', 'Orbit | Play in your browser', 'A one-tap space game: hop outward past six worlds, from a ringed giant to a black hole, in time with the music.', 'Play · Game design', '/img/game/orbit-1.webp'),
    ('play/pulse/index.html', 'Pulse | Play in your browser', 'A disco piano rhythm game. Notes fall onto real piano keys and every hit plays the tune. Ten levels, a new song every time.', 'Play · Game design', '/img/game/pulse-1.webp'),
    ('play/summit-rush/index.html', 'Summit Rush | Play in your browser', 'A mountain hill climb game: bouncy suspension, flips, a boost button, and mud, ice and lava-gap roads that are extreme from level one.', 'Play · Game design', '/img/game/summit-rush-1.webp'),
    ('play/spark/index.html', 'Spark | Play in your browser', 'A calm logic puzzle: turn the wire tiles so power flows from the battery to every lamp, across twelve boards.', 'Play · Game design', '/img/game/spark-1.webp'),
    ('play/games/index.html', 'The Heist | Two browser games', 'Two short games: a safe to open by ear, then a building to leave unseen. Each plays in under ten minutes.', 'Play · Game design', '/img/game/nightshift-1.webp'),
    ('play/3d/index.html', '3D scenes | Pradeep', 'Interactive Three.js scenes: a designer\'s desk, a glass logo, an exploded GPS tracker and more. Drag to orbit, scroll to zoom.', 'Play · 3D design', '/img/3d/designers-desk-1.webp'),
    ('play/rc-gps/index.html', 'RC GPS Live Tracking | Interactive demo', 'Live Tracking from the RC GPS web app as an interactive demo: watch the fleet move on the map, search a vehicle, and click one to follow it.', 'Play · Web design', '/img/web/rcgps-web-live.webp'),
    ('play/tools/gradient-lab/index.html', 'Gradient Lab | Colour and gradient generator', 'Build a two to six colour gradient, preview it on a card, button and poster, then copy the CSS or download a PNG.', 'Tool · Runs in your browser', '/img/software/gradient-lab-1.webp'),
    ('play/tools/mockup-frame/index.html', 'Mockup Frame | Screenshot to mockup', 'Drop a screenshot, choose a phone, laptop or browser frame on a gradient background, then export a PNG.', 'Tool · Runs in your browser', '/img/software/mockup-frame-1.webp'),
    ('play/tools/rc-gps-live/index.html', 'RC GPS Live Map | Telemetry dashboard', 'A live map for an RC GPS tracker: speed, distance, battery, satellites, geofence alerts, GPX export and replay.', 'Tool · Runs in your browser', '/img/software/rcgps-live-1.webp'),
    ('play/tools/repopack/index.html', 'RepoPack | Pack a project into one AI-ready file', 'Choose a folder, keep out the junk and the secrets, see the token cost, and copy one clean context file for an AI assistant.', 'Tool · Runs in your browser', '/img/software/repopack-1.webp'),
    ('concepts/index.html', 'Three 3D landing page concepts | Pradeep', 'Three concept landing pages, each built around one 3D object: a playable speaker, a tiny planet and a shaved ice on a stick.', 'Web design · Concepts', '/img/web/concept-taal-1.webp'),
    ('concepts/taal/index.html', 'Taal, a speaker you can play | Concept by Pradeep', 'A concept landing page for a wireless speaker shaped like a tabla. Tap it to play, scroll to take it apart.', 'Web design · 3D concept', '/img/web/concept-taal-1.webp'),
    ('concepts/dakiya/index.html', 'Dakiya, a very small postal route | Concept by Pradeep', 'A concept landing page for a gentle game about a postman and a very small planet. Hold to ride, scroll for sunset.', 'Web design · 3D concept', '/img/web/concept-dakiya-1.webp'),
    ('concepts/chuski/index.html', 'Chuski, shaved ice on a stick | Concept by Pradeep', 'A concept landing page for an Indian shaved ice brand. Pick a flavour, then hold to slurp the colour out.', 'Web design · 3D concept', '/img/web/concept-chuski-1.webp'),
]
PLAY += [(f'case-studies/{k}/index.html', f'{t} brand identity | Pradeep', f'A {f.lower()} brand identity concept with its own case study site: research, logo guidelines, colour, type, voice and design creations.', 'Case study · Brand identity concept', f'/img/brand/concepts/{k}-site.webp') for k, t, f in BRANDS]
PLAY.append(('case-studies/brand-concepts/index.html', 'Ten brand identities | Pradeep', 'Ten original brand identity concepts, one per field, each with a full brand book.', 'Brand identity · Ten concepts', '/img/brand/concepts/kosh-site.webp'))
for path, title, desc, kick, img in PLAY:
    f = ROOT / path
    src = f.read_text()
    src = re.sub(r'\n<!-- share -->.*?<!-- /share -->', '', src, flags=re.S)
    src = re.sub(r'\n<meta property="og:[^>]*>', '', src)
    slug = ('case-' if path.startswith('case-studies/') else 'play-') + path.split('/')[-2]
    src = src.replace('</head>', f'<!-- share -->\n{share_tags(title, desc, path, slug, kick, [img])}\n<!-- /share -->\n</head>', 1)
    if STATS not in src:
        src = re.sub(r'<script src="/assets/js/stats\.js[^"]*" defer></script>\n?', '', src)
        src = src.replace('</body>', STATS + '\n</body>', 1)
    f.write_text(src)

# tab icon and visitor counting on every hand-made /play/ page, sub-pages included
for f in sorted((ROOT / 'play').rglob('*.html')):
    if 'vendor' in f.parts: continue
    src = re.sub(r'\n<!-- icons -->.*?<!-- /icons -->', '', f.read_text(), flags=re.S)
    src = src.replace('<title>Pulse | Pradeep | Visual Designer</title>', '<title>Pulse | Pradeep</title>').replace('<title>3D scenes · Pradeep</title>', '<title>3D scenes | Pradeep</title>')
    if STATS not in src and 'http-equiv="refresh"' not in src:  # redirect pages would count a visit twice
        src = re.sub(r'<script src="/assets/js/stats\.js[^"]*" defer></script>\n?', '', src)
        head, body, tail = src.rpartition('</body>')
        src = head + STATS + '\n' + body + tail
    f.write_text(src.replace('</title>', f'</title>\n<!-- icons -->\n{ICONS}\n<!-- /icons -->', 1))

(ROOT / 'tools/og/cards.json').write_text(json.dumps(CARDS, indent=1, ensure_ascii=False) + '\n')
print('built', 3 + len(MINI) + len(CATS), 'pages,', len(PLAY), 'play pages tagged,', len(CARDS), 'preview cards listed')
