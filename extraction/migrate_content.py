#!/usr/bin/env python3
"""Migrate extracted markdown into Astro content collections (produse / ateliere)."""
import re, os, glob, html

BASE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(BASE)

def norm_img(url):
    url = html.unescape(url)
    url = re.sub(r'https?://i[0-9]\.wp\.com/dollflowers\.ro/', 'https://dollflowers.ro/', url)
    url = url.split('?')[0]
    url = re.sub(r'-\d+x\d+\.(png|jpe?g|gif|webp)$', r'.\1', url)
    m = re.search(r'wp-content/uploads/(.+)$', url)
    return ('/uploads/' + m.group(1)) if m else url

# 1. slug -> featured image (from category listing pages, wp-post-image)
featured = {}
cat_pages = glob.glob(os.path.join(BASE, 'pages', 'category_*.html')) + \
            [os.path.join(BASE, 'pages', 'articles', 'category_brose_page_2.html')]
for f in cat_pages:
    src = open(f).read()
    for m in re.finditer(r'<a class="post-thumbnail[^"]*" href="https://dollflowers\.ro/20\d\d/\d\d/\d\d/([^/"]+)/">.*?<img[^>]*src="([^"]+)"', src, re.S):
        featured.setdefault(m.group(1), norm_img(m.group(2)))

# 2. per-article: full datetime from article html
def article_meta(html_path):
    src = open(html_path).read()
    m = re.search(r'datetime="([0-9T:+-]+)"', src)
    return m.group(1) if m else None

os.makedirs(os.path.join(ROOT, 'src/content/produse'), exist_ok=True)
os.makedirs(os.path.join(ROOT, 'src/content/ateliere'), exist_ok=True)

count = {'produse': 0, 'ateliere': 0}
for md_path in sorted(glob.glob(os.path.join(BASE, 'content/articles/*.md'))):
    name = os.path.basename(md_path)
    if name.startswith('category_'):
        continue
    raw = open(md_path).read()
    fm = re.match(r'---\n(.*?)\n---\n', raw, re.S)
    body = raw[fm.end():]
    meta = dict(re.findall(r'^(\w+): (.*)$', fm.group(1), re.M))
    title = meta['title'].strip('"')
    cats = [c.strip() for c in meta['categories'].strip('[]').split(',') if c.strip()]
    slug = meta['source'].split('_', 3)[3] if meta['source'].count('_') >= 3 else meta['source']
    dt = article_meta(os.path.join(BASE, 'pages/articles', meta['source'] + '.html')) or meta['date']
    body = body.replace('](assets/', '](/uploads/')
    cover = featured.get(slug, '')
    is_atelier = 'ateliere-private' in cats
    coll = 'ateliere' if is_atelier else 'produse'
    lines = ['---', f'title: "{title}"', f'date: {dt}']
    if not is_atelier:
        lines.append('categories: [' + ', '.join(c for c in cats) + ']')
    if cover:
        lines.append(f'cover: "{cover}"')
    lines += ['---', '']
    out = '\n'.join(lines) + body.strip() + '\n'
    open(os.path.join(ROOT, 'src/content', coll, slug + '.md'), 'w').write(out)
    count[coll] += 1

print(count)
missing_cover = [f for f in glob.glob(os.path.join(ROOT, 'src/content/*/*.md'))
                 if 'cover:' not in open(f).read()]
print('fara cover:', [os.path.basename(f) for f in missing_cover])
