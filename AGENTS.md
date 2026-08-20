# Dollflowers.ro — reconstrucție ca site static

Reconstruim https://dollflowers.ro (WordPress + tema Kadence) ca site static.
Site de prezentare pentru păpuși handmade — fără magazin, fără login. Limba: română, cu diacritice, tonul textelor păstrat exact.

## Stack (decis, nu se schimbă)

- **Astro** (v7, output static) — build cu `npm run build`
- **Decap CMS** la `/admin` (git-based; local: `npx decap-server` + `npm run dev`)
- **Deploy: Cloudflare Pages** — NU s-a făcut încă; DNS se face manual la final
- **Formulare** (contact + înscriere ateliere): Formspark sau echivalent, fără backend — încă neimplementat
- Fără JS de client în afară de strictul necesar (drawer mobil folosește `public/js/kadence-navigation.min.js` al temei)

## Starea proiectului (2026-08-20)

**Faza 1 (extracție) — completă.** Tot site-ul original e salvat în `extraction/`:
- `pages/` HTML brut (13 pagini + 47 articole + fragmente header/footer/drawer/home), `pages/css/` tot CSS-ul temei
- `content/` markdown curat per pagină/articol; `assets/` 89 imagini originale (fără parametrii de resize Jetpack)
- `DESIGN.md` (fonturi, paletă, tipografie, breakpoints), `NAVIGATION.md` (meniu + mapare articol→categorie), `MISSING.md` (ce lipsește/decizii)
- Resturile demo Kadence au fost șterse (articolul „day-makeup-look", imaginile Pexels)

**Faza 2 (Astro) — homepage gata, replică fidelă verificată vizual pe localhost vs. live.**

Construit:
- Content collections (`src/content.config.ts`): `produse` (38, frontmatter `categories: []`), `ateliere` (9 descrieri), `sesiuni` (sesiuni programate pentru homepage, câmpuri: titlu/descriere/data/locatie/interval/vizibil), `pagini` (goală încă)
- `src/layouts/BaseLayout.astro` + Header/Footer/MobileDrawer — markup Kadence 1:1, meniu din `src/data/nav.ts`
- Homepage (`src/pages/index.astro`) din 6 componente în `src/components/home/`: Hero, Despre, Decoratiuni, Clienti, Pasi, Ateliere — markup-ul original Kadence refolosit ca atare, cu URL-uri locale
- Secțiunea **Ateliere e dinamică**: afișează sesiunile din colecția `sesiuni` cu `vizibil: true` și data ≥ azi (filtrare la build!), sortate cronologic; fallback când nu e nimic programat
- Decap CMS configurat în `public/admin/` (backend GitHub cu placeholder `SETEAZA/dollflowersro` — de completat la publicare; `local_backend: true` activ)

## Decizii luate

- **CSS-ul original Kadence e refolosit ca atare** în `src/styles/kadence/` (global/header/footer/content + style-blocks-* + `kadence-inline.css` = theming-ul, `kadence-blocks-home.css` = stilurile per-bloc ale homepage-ului). Fidelitate > CSS „curat". URL-urile rescrise la `/uploads/`.
- Imaginile stau în `public/uploads/<an>/<lună>/` (aceleași căi relative ca în WordPress); markdown-ul le referențiază ca `/uploads/...`.
- Fundalurile hero de pe `kits.themecy.com` (kit demo) NU se replică: pe site-ul live sunt blocate ca mixed content, deci heroul real e doar crem (`--global-palette8`).
- Butonul „Join Now" din header ducea la `/register/` (rest de WP membership) → acum duce la `/membership/`.
- Legendele dublate sub imaginile din galeria „despre" (pill alb + figcaption vizibil în spate) există și pe site-ul live — replicate intenționat.
- `vite.css.lightningcss.errorRecovery: true` în `astro.config.mjs` — CSS-ul Kadence are hack-uri IE (`*zoom`) care altfel pică build-ul.
- Sortarea listărilor: după `date` desc (datetime complet din WP, păstrat în frontmatter).
- Emoji-urile WP (imagini s.w.org) au fost convertite la caractere unicode.

## Ce urmează (în ordine)

1. **Pagini de categorie** (`/category/<slug>/` din taxonomia `categories`, listare cu featured `cover`, ratio 2:3, paginare la 10/pagină ca în WP) + pagini articol individual. Referință markup: `extraction/pages/category_brose.html`, articolele din `extraction/pages/articles/`.
2. **Pagini statice**: about (conține și politica GDPR + cookies!), contact, membership (înscriere ateliere), giftcard — de migrat din `extraction/content/*.md` în colecția `pagini`, cu hero-ul de pagină (crem, `entry-hero`).
3. **Formulare** contact + înscriere (Formspark), inclusiv formularul de pe membership.
4. Decap: completat repo-ul GitHub real în `public/admin/config.yml`; pe Cloudflare Pages e nevoie de OAuth proxy pentru GitHub (de rezolvat la deploy).
5. Deploy Cloudflare Pages (manual, la final; nu atinge DNS).
6. De reținut: filtrarea sesiunilor pe dată se face la build — e nevoie de un rebuild programat (cron în Cloudflare) ca sesiunile trecute să dispară fără commit.

## Development

Server de dev (background): `npx astro dev --background` (stop/status/logs: `astro dev stop` etc.), http://localhost:4321.
Site-ul live original rămâne sursa de adevăr vizuală: compară pe viewport 1280px. Truc pentru screenshot-uri în Browser pane ascuns: pune viewport înalt (ex. 1280×3000) + navigate force + wait — scroll-ul simplu nu redesenează.

Git: commit-uri mici per pas, mesaje în română. Nu face deploy, nu atinge DNS.
