import Link from "next/link";
import { ArrowRight, BookOpen, Mail, Sparkles, MonitorSmartphone, Plug } from "lucide-react";
import { SITE } from "@/lib/site";
import { getAllPosts } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";

// Página do link da bio do Instagram (@numinfin). É navegação, não conteúdo:
// fica fora do sitemap e do llms.txt e não entra no Google (noindex).
// Refaz a cada hora para o guia mais recente trocar sozinho na data dele.
export const revalidate = 3600;

export const metadata = {
  ...pageMetadata({
    href: "/links",
    title: "Links",
    description: "Guias, teste grátis e contato do Numin.",
  }),
  robots: { index: false, follow: true },
};

// Toda visita que sai daqui fica marcada como vinda da bio no Analytics.
const UTM = "utm_source=instagram&utm_medium=bio";
const comUtm = (href, campanha) => {
  const sep = href.includes("?") ? "&" : "?";
  return `${href}${sep}${UTM}&utm_campaign=${campanha}`;
};

export default function LinksPage() {
  const guia = getAllPosts()[0];

  const links = [
    {
      href: comUtm(SITE.signupUrl, "teste-gratis"),
      icon: Sparkles,
      title: `Testar ${SITE.trialDays} dias grátis`,
      text: "Sem cartão · cancele quando quiser",
      destaque: true,
    },
    {
      href: comUtm("/", "site"),
      icon: MonitorSmartphone,
      title: "Conheça o Numin",
      text: "Controle financeiro para empresas de serviço",
    },
    {
      href: comUtm("/conteudo", "guias"),
      icon: BookOpen,
      title: "Todos os guias",
      text: "Conciliação, fluxo de caixa, DRE e mais",
    },
    {
      href: comUtm("/conexao-mcp", "mcp"),
      icon: Plug,
      title: "Conexão via MCP",
      text: "Seu financeiro no Claude e no ChatGPT",
    },
    {
      href: `mailto:${SITE.email}`,
      icon: Mail,
      title: "Fale com a gente",
      text: SITE.email,
    },
  ];

  return (
    <div className="container-x max-w-md pt-28 pb-16">
      <header className="text-center">
        <h1 className="font-display text-2xl font-bold text-ink">{SITE.name}</h1>
        <p className="mt-1 text-sm text-muted">{SITE.tagline}</p>
      </header>

      {guia && (
        <Link
          href={comUtm(guia.href, "guia-recente")}
          className="group mt-8 block rounded-2xl bg-brand-600 p-5 text-white shadow-raised transition hover:bg-brand-700"
        >
          <span className="text-xs font-semibold uppercase tracking-wide text-white/75">Guia mais recente</span>
          <span className="mt-2 flex items-start justify-between gap-3">
            <span className="font-display text-lg font-bold leading-snug">{guia.title}</span>
            <ArrowRight size={20} aria-hidden className="mt-1 shrink-0 transition group-hover:translate-x-0.5" />
          </span>
        </Link>
      )}

      <ul className="mt-4 space-y-3">
        {links.map(({ href, icon: Icon, title, text, destaque }) => (
          <li key={title}>
            <a
              href={href}
              className={`group flex items-center gap-4 rounded-2xl border p-4 transition hover:-translate-y-0.5 hover:shadow-raised ${
                destaque ? "border-brand-300 bg-brand-50" : "border-slate-200 bg-white hover:border-brand-300"
              }`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <Icon size={20} aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-ink">{title}</span>
                <span className="block truncate text-sm text-muted">{text}</span>
              </span>
              <ArrowRight size={18} aria-hidden className="shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
