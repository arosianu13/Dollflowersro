# Dollflowers.ro — reconstrucție ca site static

Reconstruim https://dollflowers.ro (WordPress + tema Kadence) ca site static.
Site de prezentare pentru păpuși handmade — fără magazin, fără login. Limba: română, cu diacritice, tonul textelor păstrat exact.

## Stack (decis, nu se schimbă)

- **Astro 7** (output static) — `npm run build` → `dist/`
- **Decap CMS** la `/admin` (git-based; local: `npx decap-server` + `npm run dev`)
- **Deploy: Cloudflare Pages** — LIVE pe https://dollflowers.ro din 2026-08-23 (repo `arosianu13/Dollflowersro`, build automat la push + cron zilnic). DNS pe Cloudflare.
- **Formulare**: Web3Forms (fără backend), JS minimal în `public/js/forms.js`
- JS de client doar strictul necesar: `public/js/kadence-navigation.min.js` (drawer mobil, din temă), `kt-accordion.min.js` (FAQ contact, din Kadence Blocks), `forms.js`

## Starea proiectului (2026-08-23) — PUBLICAT. Verificat pe live: pagini, feed-uri, sitemap, redirect-urile din `_redirects`, WebP.

- **Faza 1 (extracție)** — completă, în `extraction/` (HTML brut, CSS, imagini originale, `DESIGN.md`, `NAVIGATION.md`, `MISSING.md`, scripturi `extract_content.py` / `migrate_content.py`).
- **Faza 2** — homepage, replică fidelă verificată vizual vs. live.
- **Faza 3** — toate paginile, formulare, SEO de migrare, auto-întreținere, performanță. **62 de pagini** în build: homepage, 8 categorii (+ `/category/brose/page/2/`), 47 articole, about/contact/membership/giftcard, 404; plus `/feed/` și `/category/<slug>/feed/` (RSS), `sitemap-index.xml`, `robots.txt`.

### Lighthouse (build de producție, `astro preview`, Chrome for Testing, 2026-08-22)

| Pagină | Desktop (Perf/A11y/BP/SEO) | Mobil |
|---|---|---|
| Homepage | **100 / 96 / 100 / 100** | 90 / 96 / 100 / 100 |
| /category/brose/ | **100 / 96 / 100 / 100** | 90 / 96 / 100 / 100 |
| articol (vrajitoare-de-bucuresti) | **100 / 96 / 100 / 100** | 87 / 96 / 100 / 100 |
| /contact/ | **100 / 95 / 100 / 100** | 89 / 95 / 100 / 100 |

Ce rămâne sub 100 și de ce: *accessibility* → `color-contrast` (accentul coral `#f78172` pe crem e designul de brand; schimbarea ar strica replica) + pe contact `heading-order` în conținutul paginii; *mobil* → LCP ~3.5s pe 4G simulat (lanț critic HTML → CSS → fonturi; inline-ul CSS și reducerea preload-urilor nu au ajutat, le-am revenit). Rapoartele JSON nu sunt în repo.

## Structura

- `src/layouts/BaseLayout.astro` — `<head>` (meta/canonical/og, favicon, fonturi self-hosted cu preload), structura Kadence `#wrapper > skip-link + Header + #inner-wrap(slot) + Footer`, drawer mobil, `kadenceConfig` + navigation.js
- `src/layouts/PaginaStatica.astro` — wrapper pentru paginile din blocuri Kadence (fullwidth, fără hero)
- `src/pages/`: `index.astro`, `about|contact|membership|giftcard.astro`, `404.astro`, `category/[slug]/index.astro`, `category/[slug]/page/[page].astro`, `[year]/[month]/[day]/[slug].astro` (articole), `feed/index.xml.ts`, `category/[slug]/feed/index.xml.ts`
- `src/components/`: `Header`, `Footer`, `MobileDrawer`, `SocialIcon` (iconițe din `src/data/icons.ts`), `LoopEntry` (card listare), `CategoryPage`, `KbForm` (formulare), `home/*` (6 secțiuni homepage), `pagini/*` (conținutul Kadence al paginilor statice)
- `src/content/`: `produse/` (38), `ateliere/` (9), `sesiuni/` — schema în `src/content.config.ts`. Corpul articolelor migrate e **HTML-ul original WP** (figure/figcaption), nu markdown — pentru fidelitate; articolele noi din Decap pot fi markdown.
- `src/lib/articole.ts` — `getArticole()` (produse + ateliere, sortate desc), `pathArticol()` (permalink WP din data UTC + slug), `PE_PAGINA = 10`, helpers
- `src/data/`: `nav.ts` (meniu, logo, social), `categorii.ts` (taxonomie + descrieri HTML din arhivele WP), `forms.ts` (definițiile formularelor + **access key Web3Forms PLACEHOLDER**), `icons.ts`
- `src/styles/kadence/` — CSS-ul temei refolosit ca atare: `global/header/content/footer.min.css`, `theme-global.css` (theming-ul: paletă, tipografie, header/footer), `style-blocks-*.css`, `related-posts.min.css`, `blocks-<pagina>.css` (CSS-ul per-bloc generat de Kadence pentru home/about/contact/membership/giftcard). `src/styles/site.css` = singurele reguli proprii (select-uri, mesaje formular, pinuirea tipografiei pentru heading-urile re-etichetate). `src/styles/fonts.css` = @font-face self-hosted (`public/fonts/`, latin + latin-ext).
- `integrations/optimize-images.mjs` — la `astro:build:done`: WebP 320–1440px pentru toate imaginile `/uploads` din `dist`, rescrie `<img>` (srcset/sizes pe context, width/height, lazy; prima imagine din `<main>` = LCP: eager + `<link rel=preload>`), rescrie fundalurile CSS/inline. Originalele rămân în `public/uploads/<an>/<lună>/` (aceleași căi ca în WP).
- `public/`: `_redirects` (Cloudflare: rewrite feed-uri + 301-uri), `robots.txt`, `admin/` (Decap), `js/`, `fonts/`, favicon-uri generate din logo
- `.github/workflows/rebuild-zilnic.yml` — cron zilnic 03:15 UTC → POST la deploy hook-ul Cloudflare (secret `CLOUDFLARE_DEPLOY_HOOK_URL`), ca sesiunile expirate să dispară fără commit

## URL-uri: paritate cu site-ul vechi

Verificat unu-la-unu cu `extraction/`: toate cele 52 de URL-uri canonice (13 pagini + 47 articole + paginarea broșe... inclusiv `/category/brose/page/2/`) există identic. `trailingSlash: 'always'`.

**URL-uri WP care NU mai există ca atare** (tratate în `public/_redirects`, de verificat după deploy):
- `/<an>/<lună>/<zi>/<slug>/feed/` (feed-uri de comentarii per articol) → 301 `/feed/`
- `/comments/feed/` → 301 `/feed/`
- `/register/` (WP membership) → 301 `/membership/`; `/author/dollmaker/` → 301 `/`; `/wp-login.php`, `/wp-admin/*` → 301 `/`
- `/2021/10/19/day-makeup-look/` (articol demo al temei, șters) → 301 `/`
- `/feed/` și `/category/<slug>/feed/` sunt generate ca `index.xml` și servite prin rewrite 200 din `_redirects`
- Nereplicate: `/wp-json/*`, oEmbed, `?s=` (căutare), comentariile WP („Leave a Reply” — nu existau comentarii), „related posts” Jetpack, caruselul Splide „Similar Posts” (acum grilă statică de 3).

## Infrastructură după lansare (2026-08-23)

- DNS pe Cloudflare; site-ul pe Cloudflare Pages (CNAME apex + www). Login `/admin` prin Worker-ul `decap-oauth` (cont Cloudflare arosianu13).
- **Email `atelier@dollflowers.ro`: Cloudflare Email Routing** (MX route1/2/3.mx.cloudflare.net) → redirecționat către Gmail. Trimiterea „ca” adresa se face din Gmail (Send mail as + App Password); atunci SPF-ul trebuie să includă și `_spf.google.com`.
- Hostingul vechi (Justhost, 173.254.29.134) nu mai servește nimic public; poate fi anulat după ce se salvează emailurile vechi din căsuța IMAP de acolo.

## Placeholder-e — toate completate la lansare (2026-08-23)

1. **Web3Forms** — `src/data/forms.ts`: access key-ul real e setat (web3forms.com, primit pe email; un singur key pentru toate cele 3 formulare, destinatarul e adresa din cont). Până atunci formularele afișează mesajul de eroare la trimitere. Honeypot: checkbox-ul `botcheck` (nativ Web3Forms). Subiectul emailului = câmpul `subject`; câmpul `formular` (contact/inscriere/giftcard) și `pagina` apar în email. Endpoint: `https://api.web3forms.com/submit` (JSON, răspuns `{success:true}`).
2. **Decap / GitHub** — `public/admin/config.yml`: `repo: SETEAZA/dollflowersro` → repo-ul real; pe Cloudflare Pages e nevoie de un OAuth proxy pentru backend-ul GitHub (ex. un Worker `decap-oauth`) sau de trecerea la alt backend. `local_backend: true` trebuie scos/ignorat în producție.
3. **Deploy hook** — secretul GitHub `CLOUDFLARE_DEPLOY_HOOK_URL` (vezi comentariul din workflow).

## Decizii luate

- CSS-ul original Kadence refolosit ca atare; fidelitate > CSS „curat". IE hack-urile (`*zoom`) scoase din fișiere; `lightningcss.errorRecovery` rămâne activ ca plasă.
- Fundalurile hero de pe `kits.themecy.com` NU se replică (pe live sunt blocate ca mixed content → crem); imaginile nu mai sunt accesibile (302 către kadencewp.com, 2026-08-22).
- Heroul articolelor are ca fundal `cover` cu overlay semi-transparent (ca pe live); listările folosesc `cover` la ratio 2:3.
- „Join Now" → `/membership/` (era `/register/`). Nota din descrierea sesiunii apare sub titlu (aprobat).
- Galeria „despre” de pe homepage: legendele dublate (pill alb + figcaption) existau și pe live; la cererea clientului figcaption-ul e ascuns cu `visibility:hidden` în `site.css` (păstrează spațierea).
- Heading-uri re-etichetate pentru ordine semantică (h6/h5/h4 „eyebrow” → p/h3/h4, footer h5 → p) cu tipografia originală pinuită prin clase; verificat programatic 0 diferențe de layout pe 264 de elemente.
- Formularul de înscriere: nume, email, telefon, atelierul dorit (select cu sesiunile viitoare din `sesiuni` + „alt atelier"), nr. locuri, + adresa (opțional, pentru factură — textul paginii o cere) și mesaj (opțional). Contact/giftcard păstrează câmpurile și textele originale.
- Meta description: originalul nu avea; generate din descrierea categoriei / excerpt / începutul articolului, iar pentru paginile statice scrise de mână. `<title>` identic cu originalul (`metaTitle` în frontmatter).
- Datele articolelor rămân în engleză („October 6, 2024", „By Andreea", „Similar Posts", „click me now") — așa sunt pe live.
- Pagina giftcard are `no-footer` (ca pe live: fără footer).
- Emoji-urile WP (imagini s.w.org) → caractere unicode. Linkurile `atelier@dollflowers.ro` din articole → `mailto:`.

## Pași de publicare (manual, nu e treaba agentului să facă deploy/DNS)

1. Push pe GitHub; completează placeholder-ele de mai sus.
2. Cloudflare Pages: build `npm run build`, output `dist`, Node ≥ 22 (vezi `engines`). `_redirects` e preluat automat.
3. Creează deploy hook + secretul GitHub; rulează manual workflow-ul o dată (workflow_dispatch).
4. Testează formularele cu ID-uri reale, redirect-urile din `_redirects`, `/admin` (OAuth).
5. DNS la final.

## Development

`npx astro dev --background` (stop/status/logs: `npx astro dev stop` etc.), http://localhost:4321. Atenție: HMR-ul nu preia rutele noi (`Failed to update routes via HMR`) — repornește serverul după ce adaugi fișiere în `src/pages/`. Optimizarea imaginilor rulează doar la `astro build` (în dev se servesc originalele). Lighthouse local: `npx astro preview --port 4322` + `CHROME_PATH=<Chrome for Testing din ~/Library/Caches/ms-playwright> npx lighthouse <url> --preset=desktop`.

Site-ul live original rămâne sursa de adevăr vizuală: compară la 1280px. Truc pentru screenshot-uri în Browser pane ascuns: viewport înalt (ex. 1280×3000) + navigate force + wait — scroll-ul simplu nu redesenează.

Git: commit-uri mici per pas, mesaje în română. Nu face deploy, nu atinge DNS.
