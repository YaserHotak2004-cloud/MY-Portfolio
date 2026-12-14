import { useEffect } from "react";
import {
  AUTHOR,
  OG_IMAGE,
  OG_IMAGE_ALT,
  SITE_NAME,
  SITE_URL,
  pages,
} from "../../seo/site.js";

function upsertMeta(attribute, key, content) {
  if (content == null) return;
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

/**
 * Applies per-page SEO metadata at runtime (React Router keeps <head> from the
 * initial HTML otherwise). Static HTML for every route is generated at build
 * time by scripts/prerender.mjs, so crawlers that do not execute JavaScript
 * still receive the correct tags.
 */
export default function Seo({ page = "home" }) {
  useEffect(() => {
    const data = pages[page] ?? pages.home;
    const url =
      data.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${data.path}`;

    document.title = data.title;

    upsertMeta("name", "description", data.description);
    upsertMeta(
      "name",
      "robots",
      data.noindex ? "noindex, follow" : "index, follow, max-image-preview:large",
    );
    upsertMeta("name", "author", AUTHOR);

    upsertMeta("property", "og:title", data.title);
    upsertMeta("property", "og:description", data.description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:image", OG_IMAGE);
    upsertMeta("property", "og:image:width", "1200");
    upsertMeta("property", "og:image:height", "630");
    upsertMeta("property", "og:image:alt", OG_IMAGE_ALT);
    upsertMeta("property", "og:locale", "en_US");

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", data.title);
    upsertMeta("name", "twitter:description", data.description);
    upsertMeta("name", "twitter:image", OG_IMAGE);
    upsertMeta("name", "twitter:image:alt", OG_IMAGE_ALT);

    let canonical = document.head.querySelector('link[rel="canonical"]');

    if (data.noindex) {
      canonical?.remove();
    } else {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
      }
      canonical.setAttribute("href", url);
    }

    let jsonLd = document.getElementById("seo-jsonld");

    if (!data.noindex && data.jsonLd) {
      if (!jsonLd) {
        jsonLd = document.createElement("script");
        jsonLd.type = "application/ld+json";
        jsonLd.id = "seo-jsonld";
        document.head.appendChild(jsonLd);
      }
      jsonLd.textContent = JSON.stringify(data.jsonLd());
    } else {
      jsonLd?.remove();
    }
  }, [page]);

  return null;
}
