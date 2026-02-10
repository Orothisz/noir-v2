import { SITE } from '../config/site';

export function applySEO({ title, description, path = '/' }) {
  document.title = title ? `${title} | ${SITE.name}` : SITE.title;
  const canonical = `${SITE.canonical}${path}`;

  setMeta('description', description || SITE.description);
  setMeta('og:title', title || SITE.title, 'property');
  setMeta('og:description', description || SITE.description, 'property');
  setMeta('og:type', 'website', 'property');
  setMeta('og:url', canonical, 'property');
  setMeta('og:image', `${SITE.canonical}${SITE.ogImage}`, 'property');
  setMeta('twitter:card', 'summary_large_image');
  setMeta('twitter:title', title || SITE.title);
  setMeta('twitter:description', description || SITE.description);
  setCanonical(canonical);
}

function setMeta(name, content, attr = 'name') {
  let el = document.head.querySelector(`meta[${attr}='${name}']`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url) {
  let link = document.head.querySelector("link[rel='canonical']");
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}
