# Design — dollflowers.ro (WordPress + Kadence)

Documentat din CSS-ul live (inline Kadence + fișierele din `pages/css/`), 2026-08-20.

## Fonturi (Google Fonts)

Încărcate prin: `https://fonts.googleapis.com/css?family=Overpass:regular,700,500|DM Sans:500,700,regular|Mrs Saint Delafield:regular&display=swap`

| Font | Utilizare |
|---|---|
| **Overpass** (400, 500, 700) | body text — `--global-body-font-family: Overpass, sans-serif` |
| **DM Sans** (400, 500, 700) | headings, navigație, butoane — `--global-heading-font-family: 'DM Sans', sans-serif` |
| **Mrs Saint Delafield** (400) | font script decorativ, folosit punctual în blocuri Kadence (accente) |

## Paleta de culori (Kadence global palette)

| Variabilă | Hex | Rol |
|---|---|---|
| `--global-palette1` | `#f78172` | accent principal (coral) — butoane, highlight, h6 accent |
| `--global-palette2` | `#eb6554` | accent hover (coral închis) |
| `--global-palette3` | `#241e1a` | text headings (aproape negru, cald) |
| `--global-palette4` | `#413f3c` | text închis secundar |
| `--global-palette5` | `#555352` | body text / h5 |
| `--global-palette6` | `#6e6e70` | text subtil |
| `--global-palette7` | `#ecdcd3` | borduri, fundal bej |
| `--global-palette8` | `#fff7f2` | **fundal pagină** (crem-roz) |
| `--global-palette9` | `#ffffff` | alb |

Butoane: bg `palette1`, text alb; hover bg `palette2`, text alb.

## Tipografie (desktop)

| Element | Reguli |
|---|---|
| body | Overpass, background `--global-palette8` |
| h1 | DM Sans 500, 60px, lh 1.5, letter-spacing -1px, UPPERCASE, `palette3` |
| h2 | DM Sans 700, 36px, lh 1.3, UPPERCASE, `palette3` (32px pe ecrane mici) |
| h3 | DM Sans 700, 34px, lh 1.2, `palette3` |
| h4 | DM Sans 700, 28px, lh 1.2, `palette3` |
| h5 | DM Sans 500, 24px, lh 1.2, letter-spacing -0.3px, `palette5` |
| h6 | DM Sans 400, 17px, lh 1.2, letter-spacing 0.7px, UPPERCASE, **`palette1` (coral)** — folosit ca "eyebrow"/etichetă deasupra titlurilor |
| butoane | DM Sans 700, 15px, letter-spacing 0.7px, UPPERCASE, border-radius 0, padding 20px 40px |

Kadence fluid sizes (folosite în blocuri): `--global-kb-font-size-sm` … `xxxl` cu `clamp()` (vezi css/kadence-inline.css).

## Layout & breakpoints

- Content width: `--global-content-width: 1290px`; narrow: `842px`; edge padding `1.5rem`
- Breakpoints Kadence: **mobile ≤ 719px**, **tablet 720–1024px**, **desktop ≥ 1025px**
- Header: logo-only branding (fără site title text), logo `assets/2022/09/cropped-cropped-2D1E585F-2F83-40E0-8016-3F1FF60974CC.jpeg` (512×512), navigație orizontală; sub-menu alb cu shadow `0 2px 40px rgba(0,0,0,.1)` și borduri `palette7`
- Body background crem `#fff7f2` pe tot site-ul

## Fișiere CSS salvate

- `pages/css/kadence-inline.css` — CSS-ul inline generat de temă (92KB): tot theming-ul custom (culori, fonturi, header/footer)
- `pages/css/global.min.css`, `header.min.css`, `footer.min.css`, `content.min.css` — tema Kadence de bază
- `pages/css/style-blocks-*.css` — stiluri Kadence Blocks (rowlayout, infobox, advancedgallery, form, accordion etc.)
- `pages/css/kadence-splide.min.css` — carusel (galerii)
