import { SITE } from "@/lib/site";

// Dados estruturados (schema.org em JSON-LD) compartilhados pelas páginas.
// Ajudam o Google e os assistentes de IA a entender quem é o Numin e do que
// trata cada página. Validar em https://validator.schema.org/ ao mudar.

export const ORG_ID = `${SITE.url}/#organizacao`;
export const WEBSITE_ID = `${SITE.url}/#site`;

// Perfis oficiais da marca (sameAs). Só entram perfis que existem.
export const SAME_AS = ["https://www.instagram.com/numinoficial/"];

// Imagem de compartilhamento do site (app/opengraph-image.png, do brand kit).
// Página que define openGraph perde a imagem herdada do layout: toda página
// monta a metadata por pageMetadata(), que a repõe no Open Graph e no X.
export const OG_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Numin — Controle financeiro inteligente", // o mesmo de app/opengraph-image.alt.txt
};

/** Metadata de uma página: título, descrição, canonical, Open Graph e X. `href` começa com "/". */
export function pageMetadata({ href, title, description, type = "website", images, openGraph = {} }) {
  const imgs = images?.length ? images : [OG_IMAGE];
  return {
    title,
    description,
    alternates: { canonical: href },
    openGraph: { type, locale: "pt_BR", siteName: SITE.name, title, description, url: href, images: imgs, ...openGraph },
    twitter: { card: "summary_large_image", title, description, images: imgs },
  };
}

/** HTML seguro para <script type="application/ld+json">. */
export function jsonLdHtml(data) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

/** Artigo de conteúdo (guias e posts). `href` começa com "/". */
export function articleLd({ href, title, description, date, modified, type = "Article" }) {
  const url = `${SITE.url}${href}`;
  return {
    "@type": type,
    "@id": `${url}#artigo`,
    headline: title,
    description,
    url,
    mainEntityOfPage: url,
    inLanguage: "pt-BR",
    datePublished: date,
    dateModified: modified || date,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };
}

/** Trilha Início › Conteúdo › página, para os guias. */
export function breadcrumbLd({ href, title }) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Conteúdo", item: `${SITE.url}/conteudo` },
      { "@type": "ListItem", position: 3, name: title, item: `${SITE.url}${href}` },
    ],
  };
}

/** Perguntas frequentes no formato FAQPage. `faqs` = [{ q, a }]. */
export function faqLd(faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Trilha Início › página, para as páginas de funcionalidade. */
export function pageBreadcrumbLd({ href, title }) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE.url },
      { "@type": "ListItem", position: 2, name: title, item: `${SITE.url}${href}` },
    ],
  };
}

/** Grafo de uma página de funcionalidade: página + trilha + FAQ. */
export function featurePageLd({ href, title, description, modified, faqs }) {
  const url = `${SITE.url}${href}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#pagina`,
        name: title,
        description,
        url,
        inLanguage: "pt-BR",
        dateModified: modified,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
      },
      pageBreadcrumbLd({ href, title }),
      ...(faqs?.length ? [faqLd(faqs)] : []),
    ],
  };
}

/** Grafo completo de um guia: artigo + trilha + FAQ. */
export function guideLd({ href, title, description, date, modified, faqs }) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      articleLd({ href, title, description, date, modified }),
      breadcrumbLd({ href, title }),
      ...(faqs?.length ? [faqLd(faqs)] : []),
    ],
  };
}
