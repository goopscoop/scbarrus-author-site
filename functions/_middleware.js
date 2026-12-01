// Send anyone who lands on the Cloudflare Pages production address
// (<project>.pages.dev) to the real domain, so readers, search engines and
// analytics all see one site. Preview deployments (<hash>.<project>.pages.dev)
// are left alone so branch previews keep working.
const CANONICAL_HOST = 'therefuge.scbarrus.com';

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  const labels = url.hostname.split('.');
  const isProductionPagesDev = url.hostname.endsWith('.pages.dev') && labels.length === 3;
  if (isProductionPagesDev) {
    url.protocol = 'https:';
    url.hostname = CANONICAL_HOST;
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }
  return next();
}
