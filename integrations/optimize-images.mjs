// Integrare Astro: după build, generează variante WebP redimensionate pentru
// imaginile din /uploads și rescrie <img>-urile din HTML (srcset, sizes,
// width/height, lazy-loading) + fundalurile CSS. Originalele rămân pe loc.
import { readdir, readFile, writeFile, stat, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const WIDTHS = [320, 480, 768, 1024, 1440];
const EXT = /\.(jpe?g|png)$/i;

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

export default function optimizeImages() {
  return {
    name: 'dollflowers:optimize-images',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const dist = new URL(dir).pathname;
        const cache = new Map(); // /uploads/x.jpg -> { width, height, variants: [{w, url}] }

        async function variants(src) {
          if (cache.has(src)) return cache.get(src);
          const file = path.join(dist, src);
          if (!existsSync(file)) { cache.set(src, null); return null; }
          const img = sharp(file);
          const meta0 = await img.metadata();
          // EXIF orientation 5-8 = imagine rotită; dimensiunile afișate sunt inversate
          const rotated = (meta0.orientation ?? 1) >= 5;
          const meta = rotated ? { ...meta0, width: meta0.height, height: meta0.width } : meta0;
          const widths = WIDTHS.filter((w) => w < meta.width);
          widths.push(Math.min(meta.width, 2000));
          const out = [];
          for (const w of widths) {
            const url = src.replace(EXT, `-${w}w.webp`);
            const target = path.join(dist, url);
            if (!existsSync(target)) {
              await mkdir(path.dirname(target), { recursive: true });
              await sharp(file).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 72 }).toFile(target);
            }
            out.push({ w, url });
          }
          const info = { width: meta.width, height: meta.height, variants: out };
          cache.set(src, info);
          return info;
        }

        let imgs = 0, files = 0;
        for await (const f of walk(dist)) {
          if (f.endsWith('.html')) {
            let html = await readFile(f, 'utf8');
            const mainStart = html.indexOf('<main');
            let firstInMain = true;
            let preload = '';
            const tags = [...html.matchAll(/<img\b[^>]*?\ssrc="(\/uploads\/[^"]+\.(?:jpe?g|png))"[^>]*>/gi)];
            for (const m of tags) {
              const tag = m[0];
              const info = await variants(m[1]);
              if (!info) continue;
              const inMain = mainStart >= 0 && m.index > mainStart;
              const lcp = inMain && firstInMain;
              if (inMain) firstInMain = false;
              // curăță atributele pe care le rescriem
              let t = tag.replace(/\s(?:width|height|srcset|sizes|loading|decoding|fetchpriority)="[^"]*"/g, '');
              const largest = info.variants[info.variants.length - 1];
              const srcset = info.variants.map((v) => `${v.url} ${v.w}w`).join(', ');
              // lățimi afișate, în funcție de contextul din temă
              const sizes = /wp-post-image/.test(tag)
                ? '(max-width: 719px) 100vw, (max-width: 1024px) 50vw, 410px' // carduri listare
                : /kb-img/.test(tag)
                  ? '(max-width: 1024px) 100vw, 640px' // blocuri Kadence (coloane)
                  : '(max-width: 1024px) 100vw, 842px'; // conținut articol (narrow)
              const attrs = ` width="${info.width}" height="${info.height}" srcset="${srcset}" sizes="${sizes}" decoding="async"` +
                (lcp ? ' fetchpriority="high"' : ' loading="lazy"');
              t = t.replace(` src="${m[1]}"`, ` src="${largest.url}"${attrs}`);
              html = html.replace(tag, t);
              if (lcp) preload = `<link rel="preload" as="image" href="${largest.url}" imagesrcset="${srcset}" imagesizes="${sizes}" fetchpriority="high">`;
              imgs++;
            }
            // preload pentru imaginea LCP (prima din <main>)
            if (preload) html = html.replace('</head>', preload + '</head>');
            // fundaluri inline (hero articole)
            html = await replaceBg(html, variants);
            await writeFile(f, html);
            files++;
          } else if (f.endsWith('.css')) {
            const css = await readFile(f, 'utf8');
            const out = await replaceBg(css, variants);
            if (out !== css) await writeFile(f, out);
          }
        }
        logger.info(`imagini optimizate: ${cache.size} surse, ${imgs} <img> rescrise în ${files} fișiere HTML`);
      },
    },
  };
}

async function replaceBg(text, variants) {
  const re = /url\((['"]?)(\/uploads\/[^'")]+\.(?:jpe?g|png))\1\)/gi;
  let out = text;
  for (const m of [...text.matchAll(re)]) {
    const info = await variants(m[2]);
    if (!info) continue;
    const v = info.variants.find((x) => x.w >= 1440) ?? info.variants[info.variants.length - 1];
    out = out.split(m[0]).join(`url('${v.url}')`);
  }
  return out;
}
