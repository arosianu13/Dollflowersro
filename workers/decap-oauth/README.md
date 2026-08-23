# decap-oauth — login GitHub pentru /admin (Decap CMS)

Cloudflare Pages nu oferă OAuth pentru Decap, așa că folosim acest Worker ca intermediar.

## 1. OAuth App pe GitHub
GitHub (contul `arosianu13`) → Settings → Developer settings → OAuth Apps → New OAuth App:
- Application name: `Dollflowers CMS`
- Homepage URL: `https://dollflowers.ro`
- Authorization callback URL: `https://decap-oauth.<subdomeniu>.workers.dev/callback` (URL-ul Worker-ului, vezi pasul 2; îl poți edita după)
→ notează **Client ID** și generează un **Client Secret**.

## 2. Deploy Worker
Din acest director:
```
npx wrangler login
npx wrangler deploy
npx wrangler secret put GITHUB_CLIENT_SECRET
```
Apoi în Cloudflare → Workers & Pages → decap-oauth → Settings → Variables: setează `GITHUB_CLIENT_ID`.
(Alternativ, fără CLI: Workers & Pages → Create → Worker → lipești `worker.js` în editor, apoi adaugi variabilele.)

## 3. Decap
În `public/admin/config.yml`, sub `backend:` adaugă `base_url: https://decap-oauth.<subdomeniu>.workers.dev`
și șterge linia `local_backend: true`. Commit + push → deschide `https://dollflowers.ro/admin` → „Login with GitHub”.

Pot intra în /admin doar utilizatorii GitHub cu drept de scriere pe repo.
