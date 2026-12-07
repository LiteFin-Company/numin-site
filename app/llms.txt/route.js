import {
  SITE, PLANS, ORG_ADDON, FEATURES, BANK_INTEGRATIONS, FAQ, FOUNDER_OFFER, CONTENT_PAGES, LEGAL_PAGES, FEATURE_PAGES, SEGMENT_PAGES,
} from "@/lib/site";
import { getAllPosts } from "@/lib/posts";
import { NOVIDADES } from "@/content/novidades";

// /llms.txt: resumo do site em Markdown para assistentes de IA e buscadores
// (formato proposto em https://llmstxt.org). Gerado no build a partir de
// lib/site.js, para nunca divergir do que a home mostra. Refaz a cada hora para
// um post agendado entrar no dia da publicação.
export const revalidate = 3600;

const feature = (t) => (typeof t === "string" ? t : t.text);

function body() {
  const posts = getAllPosts();
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.name} é um sistema de controle financeiro simples para pequenas empresas de serviço no Brasil (agências, software houses, consultorias, escritórios). Reúne contas a pagar e a receber, cartão de crédito, conciliação bancária, fluxo de caixa e DRE em um só lugar, a partir de ${PLANS[0].price}/mês, com ${SITE.trialDays} dias grátis sem cartão.`,
    "",
    "## Fatos principais",
    "",
    `- Site: ${SITE.url} · App: ${SITE.appUrl} · Contato: ${SITE.email}`,
    `- Funciona no navegador (web responsivo); não tem aplicativo nativo.`,
    `- Integração bancária direta pela API oficial do ${BANK_INTEGRATIONS.map((b) => b.name).join(", ").replace(/, ([^,]*)$/, " e $1")}; outros bancos pelo extrato OFX. O ${SITE.name} nunca pede a senha do internet banking.`,
    "- Não emite nota fiscal, boleto ou Pix e não faz contabilidade: organiza o financeiro que vai para o contador.",
    "- Conexão via MCP com Claude e ChatGPT nos planos Profissional e Avançado.",
    `- Teste grátis de ${SITE.trialDays} dias, sem cartão; cancele quando quiser, sem multa.`,
    "",
    "## Planos",
    "",
    ...PLANS.flatMap((p) => [
      `### ${p.name}: ${p.price}${p.period} (${p.priceAnnual}${p.period} no plano anual)`,
      "",
      p.tagline,
      "",
      ...p.features.map((f) => `- ${feature(f)}`),
      `- Empresa adicional: ${ORG_ADDON[p.name]}${p.period}`,
      "",
    ]),
    `Oferta ${FOUNDER_OFFER.name}: ${FOUNDER_OFFER.slots} vagas no plano ${FOUNDER_OFFER.plan}, ${FOUNDER_OFFER.freeMonths} meses grátis e depois ${FOUNDER_OFFER.price}${FOUNDER_OFFER.period} para sempre (preço normal ${FOUNDER_OFFER.original}${FOUNDER_OFFER.period}).`,
    "",
    "## Funcionalidades",
    "",
    ...FEATURES.map((f) => `- **${f.label}:** ${f.desc}`),
    "",
    "## Funcionalidades em detalhe",
    "",
    ...FEATURE_PAGES.map((p) => `- [${p.label}](${SITE.url}${p.href}): ${p.desc}`),
    "",
    "## Para quem",
    "",
    ...SEGMENT_PAGES.map((p) => `- [${SITE.name} para ${p.label.toLowerCase()}](${SITE.url}${p.href}): ${p.desc}`),
    "",
    "## Perguntas frequentes",
    "",
    ...FAQ.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Guias e artigos",
    "",
    ...posts.map((p) => `- [${p.title}](${SITE.url}${p.href}): ${p.description}`),
    "",
    "## Páginas",
    "",
    `- [Planos e preços](${SITE.url}/#precos)`,
    `- [Conexão via MCP com Claude e ChatGPT](${SITE.url}/conexao-mcp)`,
    `- [Segurança](${SITE.url}/seguranca)`,
    `- [Novidades do produto](${SITE.url}/novidades): última atualização em ${NOVIDADES[0].date}, "${NOVIDADES[0].title}"`,
    ...CONTENT_PAGES.filter((p) => p.href === "/conteudo").map((p) => `- [${p.label}](${SITE.url}${p.href})`),
    "",
    "## Optional",
    "",
    ...LEGAL_PAGES.map((p) => `- [${p.label}](${SITE.url}${p.href})`),
    "",
  ];
  return lines.join("\n");
}

export function GET() {
  return new Response(body(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
