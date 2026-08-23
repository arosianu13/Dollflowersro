# dollflowers.ro

Site-ul [dollflowers.ro](https://dollflowers.ro) — păpuși handmade, broșe și cadouri unicat. Site static (Astro 7 + Decap CMS), găzduit pe Cloudflare Pages; reconstruit în 2026 după fostul site WordPress, cu același design și aceleași URL-uri.

- **Editare conținut** (produse, ateliere, sesiuni): https://dollflowers.ro/admin — vezi [docs/GHID-EDITARE.md](docs/GHID-EDITARE.md)
- **Cum funcționează, unde e fiecare lucru, cum se modifică**: [docs/PREDARE.md](docs/PREDARE.md)
- **Detalii tehnice pentru asistenți AI / dezvoltatori**: [CLAUDE.md](CLAUDE.md)

## Dezvoltare locală

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # site-ul static în dist/
```

Orice push pe `main` publică automat site-ul (build pe Cloudflare Pages, ~1–2 minute).
