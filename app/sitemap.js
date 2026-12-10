import { SITE, CONTENT_PAGES, LEGAL_PAGES, FEATURE_PAGES, SEGMENT_PAGES } from "@/lib/site";
import { getAllPosts } from "@/lib/posts";
import { NOVIDADES } from "@/content/novidades";

// Data real da última mudança de cada página (o Google desconfia de um
// lastmod que muda a cada build). Mudou o conteúdo da página, mude aqui.
const UPDATED = {
  "/conexao-mcp": "2026-12-03",
  "/seguranca": "2026-11-18",
  "/termos": "2026-12-09",
  "/privacidade": "2026-12-09",
  // Páginas de funcionalidade: a data de cada uma mora em FEATURE_PAGES (lib/site.js).
  ...Object.fromEntries([...FEATURE_PAGES, ...SEGMENT_PAGES].map((p) => [p.href, p.updated])),
};

// Gerado a cada pedido. O sitemap é uma rota especial que o Next guarda em cache
// por padrão, e na Vercel ele saía como arquivo estático do build: o
// `revalidate = 3600` (que funciona no llms.txt, rota comum) não refazia o
// arquivo, e um post agendado só entrava no próximo deploy. Com `force-dynamic`
// o post entra no sitemap no dia da publicação (horário de Brasília), como na
// lista, na página do post e no llms.txt. O custo é ler os .md de content/posts.
export const dynamic = "force-dynamic";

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
    ...LEGAL_PAGES.map((p) => ({ url: `${SITE.url}${p.href}`, lastModified: dateOf(p.href), changeFrequency: "yearly", priority: 0.3 })),
  ];
}
