import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";

type SeoEntry = {
  id: string;
  property?: string;
  name?: string;
  content: string;
};

function upsertMetaTag({ id, property, name, content }: SeoEntry) {
  const existing = document.head.querySelector<HTMLMetaElement>(`meta#${id}`);

  if (existing) {
    existing.setAttribute("content", content);
    return;
  }

  const meta = document.createElement("meta");
  meta.id = id;
  meta.content = content;

  if (property) {
    meta.setAttribute("property", property);
  }

  if (name) {
    meta.setAttribute("name", name);
  }

  document.head.appendChild(meta);
}

function upsertLinkTag(rel: string, href: string, id: string) {
  const existing = document.head.querySelector<HTMLLinkElement>(`link#${id}`);

  if (existing) {
    existing.setAttribute("href", href);
    return;
  }

  const link = document.createElement("link");
  link.id = id;
  link.rel = rel;
  link.href = href;
  document.head.appendChild(link);
}

function upsertStructuredData(id: string, value: unknown) {
  const existing = document.head.querySelector<HTMLScriptElement>(`script#${id}`);
  const serialized = JSON.stringify(value);

  if (existing) {
    existing.textContent = serialized;
    return;
  }

  const script = document.createElement("script");
  script.id = id;
  script.type = "application/ld+json";
  script.textContent = serialized;
  document.head.appendChild(script);
}

export default function Seo() {
  const { t, i18n } = useTranslation();

  const languageCode = useMemo(
    () => (i18n.resolvedLanguage || i18n.language || "pt").toLowerCase().startsWith("en") ? "en" : "pt",
    [i18n.language, i18n.resolvedLanguage],
  );

  const seo = useMemo(() => {
    const siteName = "(૨¡Ƭષαℓ Wiki";
    const title = t("seo.title");
    const description = t("seo.description");
    const keywords = t("seo.keywords");
    const imagePath = "/share-preview.png";
    const siteUrl = (import.meta.env.VITE_SITE_URL as string | undefined) || window.location.origin;
    const canonicalUrl = new URL(window.location.pathname, siteUrl).toString();
    const imageUrl = new URL(imagePath, siteUrl).toString();

    return {
      siteName,
      title,
      description,
      keywords,
      canonicalUrl,
      imageUrl,
      imageAlt: t("seo.imageAlt"),
      languageCode,
    };
  }, [languageCode, t]);

  useEffect(() => {
    document.documentElement.lang = seo.languageCode === "en" ? "en" : "pt";
    document.title = seo.title;

    upsertLinkTag("canonical", seo.canonicalUrl, "seo-canonical-link");

    upsertMetaTag({ id: "seo-description", name: "description", content: seo.description });
    upsertMetaTag({ id: "seo-keywords", name: "keywords", content: seo.keywords });
    upsertMetaTag({ id: "seo-author", name: "author", content: seo.siteName });
    upsertMetaTag({ id: "seo-robots", name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" });
    upsertMetaTag({ id: "seo-theme-color", name: "theme-color", content: "#bb5387" });

    upsertMetaTag({ id: "seo-og-title", property: "og:title", content: seo.title });
    upsertMetaTag({ id: "seo-og-description", property: "og:description", content: seo.description });
    upsertMetaTag({ id: "seo-og-type", property: "og:type", content: "website" });
    upsertMetaTag({ id: "seo-og-url", property: "og:url", content: seo.canonicalUrl });
    upsertMetaTag({ id: "seo-og-image", property: "og:image", content: seo.imageUrl });
    upsertMetaTag({ id: "seo-og-image-alt", property: "og:image:alt", content: seo.imageAlt });
    upsertMetaTag({ id: "seo-og-site-name", property: "og:site_name", content: seo.siteName });
    upsertMetaTag({ id: "seo-og-locale", property: "og:locale", content: seo.languageCode === "en" ? "en_US" : "pt_BR" });

    upsertMetaTag({ id: "seo-twitter-card", name: "twitter:card", content: "summary_large_image" });
    upsertMetaTag({ id: "seo-twitter-title", name: "twitter:title", content: seo.title });
    upsertMetaTag({ id: "seo-twitter-description", name: "twitter:description", content: seo.description });
    upsertMetaTag({ id: "seo-twitter-image", name: "twitter:image", content: seo.imageUrl });

    upsertStructuredData("seo-structured-data", {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${seo.canonicalUrl}#website`,
          url: seo.canonicalUrl,
          name: seo.siteName,
          description: seo.description,
          inLanguage: seo.languageCode === "en" ? "en" : "pt",
          publisher: {
            "@id": `${seo.canonicalUrl}#organization`,
          },
        },
        {
          "@type": "Organization",
          "@id": `${seo.canonicalUrl}#organization`,
          name: seo.siteName,
          url: seo.canonicalUrl,
          logo: {
            "@type": "ImageObject",
            url: seo.imageUrl,
          },
        },
      ],
    });
  }, [seo]);

  return null;
}
