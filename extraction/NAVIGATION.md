# Structura de navigare — dollflowers.ro

Meniu principal (plat, fără submeniu-uri), în ordinea din site:

| Label (exact, cu diacritice) | URL |
|---|---|
| Câte puțin din toate și cum să te înscrii la ateliere | `/` (homepage) |
| Broșe | `/category/brose/` |
| Cercei | `/category/cercei/` |
| Coliere | `/category/coliere/` |
| Brelocuri | `/category/brelocuri/` |
| Păpuși personalizate | `/category/papusi-personalizate/` |
| Coronițe pentru ușa | `/category/coronite-pentru-usa/` |
| Decorațiuni Crăciun | `/category/decoratiuni-craciun/` |
| Înscrieri ateliere | `/membership/` |
| Ateliere private | `/category/ateliere-private/` |
| Gift Card | `/giftcard/` |
| Despre una, despre alta | `/about/` |
| Contact | `/contact/` |

Branding: doar logo (fără text), link către homepage, aria-label "Dollflowers".

Paginare: doar `/category/brose/` are pagina 2 (`/category/brose/page/2/`).

## Articole per categorie (extrase din listările paginilor de categorie, ordinea din site)

- **brose** (11, pe 2 pagini): martisoare-ca-sa-nu-spuneti-ca-nu-avem-si-aceasta-categorie, personaje-de-poveste-unele, o-personalizata-doua-personalizate, to-all-you-animal-lovers-out-there, ocolul-pamantului-in, vrajitoarele-umbla-in-gasca, surorile-mai-mici-ale-vrajitoarelor, vrajitoare-de-bucuresti, a-venit-a-venit-toamna, 1160 + (pag. 2) cele-mici
- **cercei** (5): lemn-mustar, gold-black, red-canyon, mustar, pendant-les-vacances
- **coliere** (7): galbeno-gri, vine-vara-bine-mi-pare, cu-salba-la-gat, japoneze-colorate, papusi-de-pus-la-gat, 6-jumatati, 2-bile-colorate
- **brelocuri** (2): brelocuri-ceva-de-speriat, vrajitoarea-breloc
- **papusi-personalizate** (3): copilarie, roscovana-pe-motor, in-vacanta
- **coronite-pentru-usa** (6): avem-si-pe-turcoaz, green-for-christmas, white-christmas-on-your-door, veselie, galben-gri-love, veselie-pe-verde
- **decoratiuni-craciun** (4): blue-da-ba-dee, zanele-lila, 915, 910
- **ateliere-private** (9): in-curand-atelier-de-bijuterie-fimo, atelier-de-halloween-vrajitoare-si-vampiri, atelier-de-halloween-wednesady-macrame, ate4lier-de-halloween-wednesday, atelier-de-craciun-varf-de-brad, atelier-de-craciun-coronita, atelier-de-craciun-ingeras, atelier-de-papusi-brosa-din-lana, atelier-papusi-brosa-din-lut-polimeric

Notă: apartenența exactă la categorii e în frontmatter-ul fiecărui fișier din `content/articles/` (câmpul `categories`). Un articol poate fi în mai multe categorii.
