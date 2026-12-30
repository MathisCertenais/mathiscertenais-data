// Cloudflare Pages advanced-mode worker, exécuté au bord (jamais envoyé au
// navigateur). Le projet répond sur ses hôtes par défaut
// (mathiscertenais-data.pages.dev et les URL de préversion), sur les alias
// (www.mathiscertenais.fr, data.mathiscertenais.com) et sur le domaine
// canonique. Tout sauf le domaine canonique est redirigé en 301 vers
// https://mathiscertenais.fr pour que les moteurs ne voient qu'un seul hôte.
const CANONICAL_ORIGIN = "https://mathiscertenais.fr";
const PROJECT_HOST = "mathiscertenais-data.pages.dev";
const ALIAS_HOSTS = new Set([
  "www.mathiscertenais.fr",
  "data.mathiscertenais.com",
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (
      url.hostname === PROJECT_HOST ||
      url.hostname.endsWith(`.${PROJECT_HOST}`) ||
      ALIAS_HOSTS.has(url.hostname)
    ) {
      const target = new URL(url.pathname + url.search, CANONICAL_ORIGIN);
      return Response.redirect(target.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
