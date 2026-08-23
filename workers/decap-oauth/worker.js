/**
 * Proxy OAuth GitHub pentru Decap CMS (Cloudflare Worker).
 *
 * Decap deschide /auth -> redirect la GitHub -> GitHub revine la /callback cu un
 * `code` -> il schimbam pe un token -> il trimitem ferestrei Decap prin postMessage.
 *
 * Variabile (Settings -> Variables and Secrets ale Worker-ului):
 *   GITHUB_CLIENT_ID      (text)
 *   GITHUB_CLIENT_SECRET  (secret)
 *   ALLOWED_ORIGIN        (text) ex. https://dollflowers.ro  — originea site-ului cu /admin
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/auth') {
      const state = crypto.randomUUID();
      const gh = new URL('https://github.com/login/oauth/authorize');
      gh.searchParams.set('client_id', env.GITHUB_CLIENT_ID);
      gh.searchParams.set('redirect_uri', `${url.origin}/callback`);
      gh.searchParams.set('scope', 'repo,user');
      gh.searchParams.set('state', state);
      return new Response(null, {
        status: 302,
        headers: {
          Location: gh.toString(),
          'Set-Cookie': `oauth_state=${state}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
        },
      });
    }

    if (url.pathname === '/callback') {
      const code = url.searchParams.get('code');
      const state = url.searchParams.get('state');
      const cookieState = (request.headers.get('Cookie') || '').match(/oauth_state=([^;]+)/)?.[1];
      if (!code || !state || state !== cookieState) {
        return page('error', 'Stare OAuth invalidă. Închide fereastra și încearcă din nou.', env);
      }
      const res = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'User-Agent': 'decap-oauth-worker' },
        body: JSON.stringify({
          client_id: env.GITHUB_CLIENT_ID,
          client_secret: env.GITHUB_CLIENT_SECRET,
          code,
          redirect_uri: `${url.origin}/callback`,
        }),
      });
      const data = await res.json();
      if (!data.access_token) {
        return page('error', data.error_description || 'GitHub nu a returnat un token.', env);
      }
      return page('success', { token: data.access_token, provider: 'github' }, env);
    }

    return new Response('decap-oauth: foloseste /auth', { status: 404 });
  },
};

/** Pagina de handshake cu Decap (protocolul netlify-cms/decap: `authorizing:github` -> `authorization:github:<status>:<payload>`). */
function page(status, payload, env) {
  const origin = env.ALLOWED_ORIGIN || '*';
  const message = `authorization:github:${status}:${JSON.stringify(payload)}`;
  const html = `<!doctype html><html lang="ro"><head><meta charset="utf-8"><title>Autentificare</title></head>
<body><p>${status === 'success' ? 'Autentificat. Fereastra se închide…' : 'Eroare la autentificare.'}</p>
<script>
  (function () {
    var origin = ${JSON.stringify(origin)};
    function receive(e) {
      if (origin !== '*' && e.origin !== origin) return;
      window.opener.postMessage(${JSON.stringify(message)}, e.origin);
      window.removeEventListener('message', receive);
    }
    window.addEventListener('message', receive, false);
    window.opener.postMessage('authorizing:github', origin);
  })();
</script></body></html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Set-Cookie': 'oauth_state=; Path=/; Max-Age=0' } });
}
