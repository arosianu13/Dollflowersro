# Resurse lipsă / netratate

## Imagini

- `https://dollflowers.ro/wp-content/uploads/2021/10/141315-eyeshadow-crushed-free-transparent-image-hd.png` — **404 pe server** (și varianta -300x300). Referențiată doar în articolul demo `2021/10/19/day-makeup-look/` (conținut demo rămas din tema Kadence, nu e conținut real al site-ului). Nu afectează reconstrucția.

## Pagini

- `/author/dollmaker/` — arhivă de autor WordPress, doar listare duplicată a articolelor; omisă intenționat (nu are conținut propriu, nu e în meniu).
- `/2021/10/19/day-makeup-look/` — descărcat (`pages/articles/2021_10_19_day-makeup-look.html`), dar e articol demo din tema Kadence ("Day Makeup Look", imagini stock Pexels din 2021/10); probabil nu trebuie migrat. De confirmat.

## Alte note

- Toate cele 13 pagini principale + 47 articole + pagina 2 broșe: descărcate cu succes (HTTP 200).
- 101/102 imagini originale descărcate (vezi 404-ul de mai sus); toate validate ca imagini reale.
- Serverul respinge cereri fără User-Agent complet de browser (406) — relevant dacă se refac descărcări.

## Actualizare Faza 2 (curățenie demo)

- Șters: articolul demo `day-makeup-look` (html + md) și toate imaginile `assets/2021/10/` (stock Pexels folosite doar de articolul demo).
- Eliminat din `content/about.md` și `content/contact.md` referința la `141315-eyeshadow-...png` (imagine 404 și pe site-ul live).
- Heroul paginilor (page/post/archive `entry-hero`) referențiază fundaluri de pe `http://kits.themecy.com/...` (kitul demo al temei). Pe site-ul live acestea NU se încarcă (mixed content http pe https, blocat de browser) — heroul se afișează doar cu fundalul crem `--global-palette8`. Replica va face la fel, fără imagini de fundal în hero.

## Actualizare Faza 3

- Fundalurile hero `kits.themecy.com/.../pexels-cottonbro-3737581.jpg` și `pexels-karolina-grabowska-4210373.jpg` **nu mai sunt accesibile** (2026-08-22: serverul răspunde 302 → kadencewp.com, fără imagine). Nu s-au putut salva; heroul rămâne crem, ca pe site-ul live.
