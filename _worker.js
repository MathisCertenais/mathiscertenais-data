// Cloudflare Pages advanced-mode worker, exécuté au bord (jamais envoyé au
// navigateur). Le projet répond sur ses hôtes par défaut
// (mathiscertenais-data.pages.dev et les URL de préversion) ainsi que sur le
// domaine canonique. Les hôtes par défaut sont redirigés en 301 vers
// data.mathiscertenais.com pour que les moteurs ne voient qu'un seul hôte.
const CANONICAL_ORIGIN = "https://data.mathiscertenais.com";
const PROJECT_HOST = "mathiscertenais-data.pages.dev";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (
      url.hostname === PROJECT_HOST ||
      url.hostname.endsWith(`.${PROJECT_HOST}`)
    ) {
      const target = new URL(url.pathname + url.search, CANONICAL_ORIGIN);
      return Response.redirect(target.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
