"""Builds the ten concept brand case studies.

Source lives in tools/brand-concepts/src (data.js = brand content, book.js = page
renderer, themes.js/css = each brand's own website-style hero and look).
Writes case-studies/<brand>/index.html for each brand and
case-studies/brand-concepts/index.html (all ten in one browsable book).
Run: python3 tools/brand-concepts/build_site.py, then python3 tools/build_pages.py
"""
import re, pathlib
HERE = pathlib.Path(__file__).parent
SRC = HERE / 'src'
ROOT = HERE.parent.parent
r = lambda f: (SRC / f).read_text()
data = r('data.js')
js = r('book.js').replace('/*THEMES*/', r('themes.js'))
css = r('book.css') + '\n' + r('themes.css')
head = r('head.html')
head = re.sub(r'<meta name="claude:search"[^>]*>\n', '', head)
ICONS = '''<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/icons/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">'''
FOOT = '<footer class="band"><div class="wrap"><p>A concept identity by Pradeep for his portfolio. The brand, people, prices and contact details are made up. <a href="/">Back to the portfolio</a></p></div></footer>'
brands = re.findall(r'\{id:"([^"]+)",name:"([^"]+)",field:"([^"]+)",tagline:"([^"]+)"', data)

def page(title, desc, fix):
    h = head.replace('<title>Ten brand identities</title>', f'<title>{title}</title>\n<meta name="description" content="{desc}">\n{ICONS}')
    return (h + '<style>\n' + css + '\n</style>\n</head>\n<body>\n<main id="view"></main>\n' + FOOT +
            '\n<div class="toast" id="toast" role="status" aria-live="polite"></div>\n<script>window.FIX=' + repr(fix).replace("'", '"') + ';\n' +
            data + '\n' + js + '\n</script>\n</body>\n</html>\n')

for bid, name, field, tag in brands:
    out = ROOT / 'case-studies' / bid / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page(f'{name} brand identity | Pradeep', f'{name}, a {field.lower()} brand identity concept: {tag} Case study, research, logo guidelines, colour, type, voice and design creations.', bid))
out = ROOT / 'case-studies' / 'brand-concepts' / 'index.html'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(page('Ten brand identities | Pradeep', 'Ten original brand identity concepts, one per field, each with a full brand book.', ''))
print('built', len(brands) + 1, 'brand pages')
