/**
 * Public, extensionless path of the page being rendered.
 *
 * astro.config.mjs uses `build.format: 'file'`, so at build time
 * `Astro.url.pathname` ends in ".html" ("/menu.html", "/index.html").
 * Cloudflare Pages serves those files at "/menu" and "/", which are the
 * URLs in the sitemap. Use this helper anywhere the current page's URL is
 * output (canonical, og:url, schema, breadcrumbs) or compared (nav state).
 */
export function pagePath(url: URL): string {
  const path = url.pathname.replace(/(?:\/index)?\.html$/, '').replace(/\/+$/, '');
  return path === '' ? '/' : path;
}
