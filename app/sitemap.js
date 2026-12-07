import { SITE, CONTENT_PAGES, LEGAL_PAGES, FEATURE_PAGES, SEGMENT_PAGES } from "@/lib/site";
import { getAllPosts } from "@/lib/posts";
import { NOVIDADES } from "@/content/novidades";

// Data real da última mudança de cada página (o Google desconfia de um
// lastmod que muda a cada build). Mudou o conteúdo da página, mude aqui.
const UPDATED = {
  "/conexao-mcp": "2026-12-03",
  "/seguranca": "2026-11-18",
  "/termos": "2026-11-18",
  "/privacidade": "2026-12-03",
  // Páginas de funcionalidade: a data de cada uma mora em FEATURE_PAGES (lib/site.js).
  ...Object.fromEntries([...FEATURE_PAGES, ...SEGMENT_PAGES].map((p) => [p.href, p.updated])),
};

// Refaz a cada hora: um post agendado entra no sitemap no dia da publicação.
export const revalidate = 3600;

export default function sitemap() {
  const posts = getAllPosts();
  const latestNews = new Date(NOVIDADES[0].date);
  const latestPost = new Date(posts[0].date);
  const dateOf = (href) => {
    const post = posts.find((p) => p.href === href);
    if (post) return new Date(post.date);
    if (href === "/conteudo") return latestPost;
    return new Date(UPDATED[href] || NOVIDADES[0].date);
  };
  return [
    // A home mostra planos e recursos: muda junto com as Novidades do produto.
    { url: SITE.url, lastModified: latestNews, changeFrequency: "weekly", priority: 1 },
    ...FEATURE_PAGES.map((p) => ({ url: `${SITE.url}${p.href}`, lastModified: dateOf(p.href), changeFrequency: "monthly", priority: 0.8 })),
    ...SEGMENT_PAGES.map((p) => ({ url: `${SITE.url}${p.href}`, lastModified: dateOf(p.href), changeFrequency: "monthly", priority: 0.8 })),
    ...CONTENT_PAGES.map((p) => ({ url: `${SITE.url}${p.href}`, lastModified: dateOf(p.href), changeFrequency: "monthly", priority: 0.8 })),
    // Posts em Markdown (os artigos antigos já entram por CONTENT_PAGES).
    ...posts
      .filter((p) => p.slug)
      .map((p) => ({ url: `${SITE.url}${p.href}`, lastModified: new Date(p.date), changeFrequency: "monthly", priority: 0.7 })),
    { url: `${SITE.url}/conexao-mcp`, lastModified: dateOf("/conexao-mcp"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/seguranca`, lastModified: dateOf("/seguranca"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE.url}/novidades`, lastModified: latestNews, changeFrequency: "weekly", priority: 0.6 },
    ...LEGAL_PAGES.map((p) => ({ url: `${SITE.url}${p.href}`, lastModified: dateOf(p.href), changeFrequency: "yearly", priority: 0.3 })),
  ];
}
