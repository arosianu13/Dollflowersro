# dollflowers.ro — document de predare

Data: 23 august 2026. Site-ul nou e live pe https://dollflowers.ro.

Acest document explică ce s-a făcut, cum funcționează site-ul și ce trebuie să știe cineva (om sau asistent AI) ca să-l modifice. Pentru editarea zilnică a conținutului vezi [GHID-EDITARE.md](GHID-EDITARE.md); pentru detalii tehnice fine vezi [CLAUDE.md](../CLAUDE.md) din rădăcina repo-ului (scris pentru asistenți AI, dar util oricui).

## 1. Ce s-a făcut, pe scurt

Site-ul vechi era WordPress (tema Kadence) pe un hosting Justhost. A fost **reconstruit ca site static**: aceleași pagini, același aspect (replică 1:1 a designului, cu CSS-ul original al temei), aceleași adrese (URL-uri), dar fără WordPress, fără bază de date, fără plugin-uri de actualizat și fără costuri de hosting.

Rezultatul:
- **62 de pagini**: homepage, 8 categorii de produse (cu paginare), 47 de articole (38 produse + 9 descrieri de ateliere), despre, contact, înscrieri ateliere, gift card, 404
- **toate URL-urile vechi funcționează identic** (ex. `/2024/10/06/vrajitoare-de-bucuresti/`), iar cele câteva care nu mai există (`/register/`, feed-uri de comentarii, `/wp-admin/`) redirecționează corect — Google nu pierde nimic
- **formulare** (contact, înscriere ateliere, gift card) care trimit pe email, fără server propriu
- **panou de administrare** la `/admin` pentru produse, ateliere și sesiuni programate
- secțiunea „Următoarele ateliere” de pe homepage e **automată**: afișează sesiunile viitoare și le ascunde singură după ce trec
- **performanță**: Lighthouse 100 pe desktop (performanță, SEO, best practices), ~90 pe mobil; imagini optimizate automat (WebP, dimensiuni multiple), fonturi găzduite local
- **email** `atelier@dollflowers.ro` mutat de pe Justhost pe Cloudflare Email Routing (redirecționare către Gmail)

## 2. Unde e fiecare lucru (conturi și servicii)

| Ce | Serviciu | Cont | Cost |
|---|---|---|---|
| Codul și conținutul site-ului | GitHub, repo `arosianu13/Dollflowersro` | arosianu13 (owner), travellingwasp (colaborator) | gratuit |
| Găzduire + build automat | Cloudflare Pages | arosianu13 | gratuit |
| DNS, email routing | Cloudflare (domeniul `dollflowers.ro`) | arosianu13 | gratuit |
| Login în `/admin` | Cloudflare Worker `decap-oauth` + GitHub OAuth App „Dollflowers CMS” | arosianu13 | gratuit |
| Formulare → email | Web3Forms (access key în `src/data/forms.ts`) | legat de adresa atelier@dollflowers.ro | gratuit (250 mesaje/lună) |
| Rebuild zilnic | GitHub Actions (`.github/workflows/rebuild-zilnic.yml`) + deploy hook Cloudflare (secret `CLOUDFLARE_DEPLOY_HOOK_URL`) | — | gratuit |
| Google Search Console | proprietate Domain `dollflowers.ro`, verificată prin TXT în DNS; sitemap trimis | contul Google folosit la verificare | gratuit |
| Domeniul | registrarul existent (nameservere → Cloudflare) | — | costul anual al domeniului |

Singurul cost recurent: domeniul. Hostingul vechi (Justhost) **poate fi anulat** după ce se salvează emailurile vechi din căsuța IMAP de acolo (`mail.dollflowers.ro`, port 993).

## 3. Cum funcționează (pentru cine modifică)

**Fluxul:** orice modificare = un commit în repo-ul GitHub (fie din `/admin`, fie din cod) → Cloudflare Pages rulează `npm run build` → publică `dist/`. Durează 1–2 minute. Zilnic la 06:15 se face un build suplimentar, ca sesiunile de ateliere expirate să dispară fără intervenție.

**Tehnologii:** [Astro](https://astro.build) 7 (generator de site static), [Decap CMS](https://decapcms.org) (panoul `/admin`, salvează direct în GitHub), Node.js ≥ 22. Fără framework JavaScript pe client; doar 3 scripturi mici (meniul mobil și acordeonul FAQ preluate din tema Kadence, plus formularele).

**Structura repo-ului:**

```
src/content/produse/*.md      ← produsele (frontmatter: title, date, categories, cover, excerpt)
src/content/ateliere/*.md     ← descrierile atelierelor
src/content/sesiuni/*.md      ← sesiunile programate (titlu, descriere, data, locatie, interval, vizibil)
src/pages/                    ← paginile (homepage, categorii, articole, about, contact, membership, giftcard, feed-uri)
src/components/home/          ← cele 6 secțiuni ale homepage-ului (markup Kadence original)
src/components/pagini/        ← conținutul paginilor about/contact/membership/giftcard
src/data/nav.ts               ← meniul, logo, linkuri social
src/data/categorii.ts         ← categoriile + descrierile lor (textul de sub titlu în pagina de categorie)
src/data/forms.ts             ← formularele (câmpuri, texte, access key Web3Forms)
src/styles/kadence/           ← CSS-ul temei originale (nu se „curăță” — e replica)
src/styles/site.css           ← singurele reguli CSS proprii
public/uploads/               ← toate imaginile (aceleași căi ca în WordPress)
public/admin/config.yml       ← configurarea panoului /admin
public/_redirects             ← redirect-urile de migrare (Cloudflare)
integrations/optimize-images.mjs ← optimizarea imaginilor la build
workers/decap-oauth/          ← Worker-ul pentru login GitHub în /admin
extraction/                   ← arhiva site-ului vechi (HTML, CSS, imagini, documentație design) — referință, nu e folosită de site
docs/                         ← acest document + ghidul de editare
```

**Modificări frecvente și unde se fac:**

| Vreau să… | Unde |
|---|---|
| schimb un text de pe homepage | `src/components/home/<Sectiune>.astro` (Hero, Despre, Decoratiuni, Clienti, Pasi, Ateliere) |
| schimb textul de pe contact / înscrieri / gift card / despre | `src/components/pagini/<Pagina>.astro` |
| schimb meniul sau linkurile de social media | `src/data/nav.ts` |
| schimb descrierea unei categorii | `src/data/categorii.ts` |
| schimb câmpurile sau textele unui formular | `src/data/forms.ts` |
| schimb adresa unde ajung formularele | creezi alt access key pe web3forms.com cu noua adresă → `src/data/forms.ts` |
| schimb textul de fallback „Momentan nu avem ateliere programate…” | `src/components/home/Ateliere.astro` |
| schimb © din footer, logo | `src/components/Footer.astro`, `src/data/nav.ts` |
| adaug o categorie nouă | `src/content.config.ts` (lista `CATEGORII`), `src/data/categorii.ts`, `src/data/nav.ts`, `public/admin/config.yml` (opțiunile câmpului categories) |
| adaug pe cineva la `/admin` | GitHub → repo → Settings → Collaborators |

**Lucru local (opțional):** `npm install`, apoi `npm run dev` → http://localhost:4321. `npm run build` generează site-ul în `dist/`. Pentru `/admin` local, adaugă temporar `local_backend: true` în `public/admin/config.yml` și rulează `npx decap-server` în paralel.

## 4. Decizii care merită știute

- **Replică, nu redesign.** CSS-ul Kadence e refolosit ca atare; pare mult, dar garantează aspectul identic. Nu se „optimizează” fără motiv.
- **Conținutul produselor vechi e HTML** (cum venea din WordPress), nu Markdown — pentru ca pozele cu legende să arate identic. Produsele noi din `/admin` pot fi Markdown; ambele funcționează.
- **Datele articolelor rămân în engleză** („October 6, 2024”, „By Andreea”, „Similar Posts”, „click me now”) — așa erau pe site-ul vechi (setare a temei).
- **Fundalurile hero** de pe paginile de categorie sunt crem simplu. Site-ul vechi referenția imagini de pe un server demo al temei care oricum nu se încărcau (erau blocate de browser) — vizual e identic.
- **„Join Now”** din header duce la `/membership/` (înainte ducea la un `/register/` de WordPress, inexistent acum).
- Două elemente ale accesibilității rămân sub 100 intenționat: contrastul accentului coral (`#f78172`) pe crem — e culoarea de brand — și ordinea heading-urilor pe pagina de contact. Schimbarea lor ar modifica designul.
- Comentariile WordPress („Leave a Reply”) nu au fost migrate — nu existau comentarii.
- Pagina gift card nu are footer — așa era pe site-ul vechi.

## 5. Ce ar putea urma (nu e necesar, idei)

- Pagina de contact: textele „Cum comand / Termeni și condiții / Livrare și plata” din footer duc toate la `/contact/`, ca pe site-ul vechi; se pot face pagini separate.
- Un carusel real la „Similar Posts” (acum e o grilă statică de 3) — ar cere JS suplimentar.
- Decap suportă și un „editorial workflow” (ciorne → revizie → publicare), dezactivat acum pentru simplitate.
- Dacă trimiterile de formulare depășesc 250/lună, Web3Forms are plan plătit sau se poate trece la altă soluție (formularele sunt într-un singur component, `src/components/KbForm.astro`).

## 6. Cum ceri ajutor unui asistent AI (ChatGPT, Claude etc.)

Dă-i contextul ăsta: „Site static făcut cu **Astro 7** și **Decap CMS**, găzduit pe **Cloudflare Pages**, repo GitHub `arosianu13/Dollflowersro`. Designul e o replică a temei WordPress Kadence, cu CSS-ul original refolosit. Conținutul e în `src/content/` (Markdown cu frontmatter). Vezi `CLAUDE.md` și `docs/PREDARE.md` din repo.” Apoi lipește fișierul relevant din tabelul de la secțiunea 3.

Reguli de aur pentru orice modificare: lucrează pe repo (commit + push pe `main` → se publică singur), nu modifica fișierele din `src/styles/kadence/` decât dacă știi exact de ce, și verifică pe `https://dollflowers.ro` după 2 minute. Orice commit se poate reveni din istoricul GitHub.
