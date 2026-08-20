#!/usr/bin/env python3
"""Extract clean markdown content from downloaded dollflowers.ro HTML pages."""
import re, html, os, glob
from html.parser import HTMLParser

BASE = os.path.dirname(os.path.abspath(__file__))
PAGES = os.path.join(BASE, 'pages')
OUT = os.path.join(BASE, 'content')

def norm_img(url):
    """Normalize a Jetpack-CDN / thumbnail URL to the original upload path."""
    url = html.unescape(url)
    url = re.sub(r'https?://i[0-9]\.wp\.com/dollflowers\.ro/', 'https://dollflowers.ro/', url)
    url = url.split('?')[0]
    url = re.sub(r'-\d+x\d+\.(png|jpe?g|gif|webp)$', r'.\1', url)
    m = re.search(r'wp-content/uploads/(.+)$', url)
    return ('assets/' + m.group(1)) if m else url

class MDExtract(HTMLParser):
    """Convert a WP content fragment to markdown-ish text."""
    BLOCK_H = {'h1':'# ','h2':'## ','h3':'### ','h4':'#### ','h5':'##### ','h6':'###### '}
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out = []
        self.cur = []
        self.prefix = ''
        self.href = None
        self.in_li = False
        self.skip = 0
    def flush(self):
        text = re.sub(r'\s+', ' ', ''.join(self.cur)).strip()
        if text:
            self.out.append(self.prefix + text)
        self.cur = []
        self.prefix = ''
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        cls = a.get('class', '')
        if tag in ('script','style','noscript','svg','form','button') or 'screen-reader-text' in cls:
            self.skip += 1
            return
        if self.skip: return
        if tag in self.BLOCK_H:
            self.flush(); self.prefix = self.BLOCK_H[tag]
        elif tag == 'p' or tag == 'div' and 'wp-block' in cls:
            self.flush()
        elif tag == 'li':
            self.flush(); self.prefix = '- '; self.in_li = True
        elif tag == 'br':
            self.cur.append('  \n')
        elif tag == 'a':
            self.href = a.get('href')
            self.cur.append('[')
        elif tag == 'img':
            src = a.get('data-orig-file') or a.get('src') or ''
            if src and not src.startswith('data:'):
                alt = a.get('alt','').strip()
                self.flush()
                self.out.append(f'![{alt}]({norm_img(src)})')
        elif tag in ('strong','b'):
            self.cur.append('**')
        elif tag in ('em','i'):
            self.cur.append('*')
    def handle_endtag(self, tag):
        a_cls = None
        if tag in ('script','style','noscript','svg','form','button'):
            if self.skip: self.skip -= 1
            return
        if self.skip:
            if tag in ('div','span'):  # crude: screen-reader spans/divs
                self.skip -= 1
            return
        if tag in self.BLOCK_H or tag in ('p','li','ul','ol','figure','div'):
            self.flush()
        elif tag == 'a':
            href = self.href or ''
            self.cur.append(f']({href})' if href else ']')
            self.href = None
        elif tag in ('strong','b'):
            self.cur.append('**')
        elif tag in ('em','i'):
            self.cur.append('*')
    def handle_data(self, data):
        if not self.skip:
            self.cur.append(data)
    def result(self):
        self.flush()
        # clean empty links / artifacts
        txt = '\n\n'.join(self.out)
        txt = re.sub(r'(?<!\!)\[\]\([^)]*\)', '', txt)
        txt = re.sub(r'\n{3,}', '\n\n', txt)
        return txt.strip()

def get(src, pattern):
    m = re.search(pattern, src, re.S)
    return m.group(1) if m else ''

def extract_article(path):
    src = open(path).read()
    title = html.unescape(get(src, r'<h1[^>]*entry-title[^>]*>(.*?)</h1>') or get(src, r'<title>(.*?)(?:\s*&#8211;.*)?</title>'))
    title = re.sub(r'<[^>]+>', '', title).strip()
    date = get(src, r'datetime="([0-9T:+-]+)"')[:10]
    cats = [html.unescape(c) for c in re.findall(r'rel="category tag"[^>]*>([^<]+)<|<a [^>]*category[^"]*"[^>]*rel="tag"[^>]*>([^<]+)<', src)]
    cats = re.findall(r'href="https://dollflowers\.ro/category/([^/"]+)/"', src)
    body_cats = sorted(set(cats) - {'brose','cercei','coliere','brelocuri','papusi-personalizate','coronite-pentru-usa','decoratiuni-craciun','ateliere-private'} ^ set(cats))
    # categories actually assigned appear in entry meta ("entry-taxonomies" / footer)
    meta_block = get(src, r'(<div class="entry-taxonomies.*?</div>)') or get(src, r'(<span class="cat-links.*?</span>)')
    assigned = re.findall(r'/category/([^/"]+)/', meta_block) if meta_block else []
    content = get(src, r'<div class="entry-content[^"]*"[^>]*>(.*?)<footer class="entry-footer')
    if not content:
        content = get(src, r'<div class="entry-content[^"]*"[^>]*>(.*?)</article>')
    p = MDExtract(); p.feed(content)
    imgs = re.findall(r'<img[^>]+>', content)
    slug = os.path.basename(path).replace('.html','')
    fm = ['---', f'title: "{title}"', f'date: {date}',
          'categories: [' + ', '.join(assigned) + ']',
          f'source: {slug}', '---', '']
    return '\n'.join(fm) + p.result() + '\n'

def extract_page(path):
    src = open(path).read()
    title = html.unescape(get(src, r'<title>(.*?)(?:\s*&#8211;.*)?</title>')).strip()
    content = get(src, r'<div id="primary"[^>]*>(.*?)</main>') or get(src, r'<main[^>]*>(.*?)</main>')
    p = MDExtract(); p.feed(content)
    fm = ['---', f'title: "{title}"', f'source: {os.path.basename(path)}', '---', '']
    return '\n'.join(fm) + p.result() + '\n'

os.makedirs(os.path.join(OUT, 'articles'), exist_ok=True)
for f in sorted(glob.glob(os.path.join(PAGES, '*.html'))):
    name = os.path.basename(f).replace('.html','')
    md = extract_page(f)
    open(os.path.join(OUT, name + '.md'), 'w').write(md)
    print('page', name, len(md))
for f in sorted(glob.glob(os.path.join(PAGES, 'articles', '*.html'))):
    name = os.path.basename(f).replace('.html','')
    md = extract_article(f)
    open(os.path.join(OUT, 'articles', name + '.md'), 'w').write(md)
    print('article', name, len(md))
