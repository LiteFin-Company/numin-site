import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import { SITE, TRUST_LINE, FEATURE_PAGES } from "@/lib/site";
import { featurePageLd, jsonLdHtml } from "@/lib/seo";

// Molde das páginas de funcionalidade (SEO, fase 2, lote A): termo buscado no
// H1, frase-definição citável logo abaixo, destaques, "Como funciona no Numin"
// em passos, seções opcionais, perguntas (FAQPage em JSON-LD), leituras
// relacionadas e a chamada para o teste grátis. O texto mora em cada página e
// precisa ser verdade no app: confira no código antes de mudar.

/** Metadata padrão de uma página de funcionalidade. */
export function featureMetadata({ href, title, description }) {
  return {
    title,
    description,
    alternates: { canonical: href },
    openGraph: { type: "website", locale: "pt_BR", siteName: SITE.name, title, description, url: href },
  };
}

function Steps({ items }) {
  return (
    <ol className="mt-8 space-y-5">
      {items.map((step, i) => (
        <li key={i} className="flex gap-4">
          <span className="tabnum flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700 ring-1 ring-brand-100">
            {i + 1}
          </span>
          <span className="pt-1 text-lg leading-relaxed text-ink-700">{step}</span>
        </li>
      ))}
    </ol>
  );
}

export default function FeaturePage({
  href,
  title,
  description,
  eyebrow,
  h1,
  definition,
  intro,
  image,
  highlightsTitle,
  highlightsIntro,
  highlights = [],
  stepsTitle = "Como funciona no Numin",
  stepsIntro,
  steps = [],
  sections = [],
  faqs = [],
  faqTitle = "Perguntas frequentes",
  related = [],
  ctaTitle,
}) {
  const modified = FEATURE_PAGES.find((p) => p.href === href)?.updated;
  const jsonLd = featurePageLd({ href, title, description, modified, faqs });
  const faqName = href.replace(/^\//, "");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />

      {/* Topo: termo buscado, definição e o print do app */}
      <section className="bg-white">
        <div className="container-x pb-16 pt-32 md:pb-20 md:pt-40">
          <div className="max-w-3xl">
            <span className="eyebrow">{eyebrow}</span>
            <h1 className="mt-4 text-4xl font-bold text-ink md:text-6xl">{h1}</h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-700 md:text-xl">{definition}</p>
            {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
              <a href={SITE.signupUrl} className="btn btn-primary btn-lg">
                Começar grátis <ArrowRight size={18} aria-hidden />
              </a>
              <span className="text-sm text-muted">{TRUST_LINE}</span>
            </div>
          </div>
          {image && (
            <figure className="mt-14 max-w-4xl">
              <div className="overflow-hidden rounded-panel border border-slate-200 bg-white shadow-float">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width || 1600}
                  height={image.height || 1162}
                  sizes="(min-width: 1024px) 896px, calc(100vw - 32px)"
                  priority
                  className="block h-auto w-full"
                />
              </div>
              {image.caption && <figcaption className="mt-3 text-sm text-muted">{image.caption}</figcaption>}
            </figure>
          )}
        </div>
      </section>

      {/* Destaques */}
      {highlights.length > 0 && (
        <section id="recursos" className="anchor bg-nuvem py-20 md:py-24">
          <div className="container-x">
            <Reveal className="max-w-2xl">
              <h2 className="text-3xl font-bold text-ink md:text-4xl">{highlightsTitle}</h2>
              {highlightsIntro && <p className="mt-4 text-lg leading-relaxed text-muted">{highlightsIntro}</p>}
            </Reveal>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {highlights.map(({ icon: Icon, title: itemTitle, desc }) => (
                <li key={itemTitle} className="card bg-white">
                  <span className="flex h-10 w-10 items-center justify-center rounded-card bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                    <Icon size={19} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-ink">{itemTitle}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Como funciona no Numin */}
      <section id="como-funciona" className="anchor bg-white py-20 md:py-24">
        <div className="container-x max-w-3xl">
          <Reveal>
            <h2 className="text-3xl font-bold text-ink md:text-4xl">{stepsTitle}</h2>
            {stepsIntro && <p className="mt-4 text-lg leading-relaxed text-muted">{stepsIntro}</p>}
            <Steps items={steps} />
          </Reveal>
        </div>
      </section>

      {/* Seções próprias de cada página (ex.: o que é preciso para conectar o banco) */}
      {sections.map((s, idx) => (
        <section
          key={s.title}
          id={s.id}
          className={`anchor py-20 md:py-24 ${idx % 2 === 0 ? "bg-nuvem" : "bg-white"}`}
        >
          <div className="container-x max-w-3xl">
            <Reveal>
              <h2 className="text-3xl font-bold text-ink md:text-4xl">{s.title}</h2>
              {s.intro && <p className="mt-4 text-lg leading-relaxed text-muted">{s.intro}</p>}
              {s.items && (
                <ul className="mt-8 space-y-4">
                  {s.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                        <Check size={13} strokeWidth={3} aria-hidden />
                      </span>
                      <span className="text-lg leading-relaxed text-ink-700">{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {s.note && <p className="mt-6 text-sm leading-relaxed text-muted">{s.note}</p>}
            </Reveal>
          </div>
        </section>
      ))}

      {/* Perguntas */}
      {faqs.length > 0 && (
        <section id="perguntas" className="anchor bg-white py-20 md:py-24">
          <div className="container-x max-w-3xl">
            <Reveal>
              <h2 className="text-center text-3xl font-bold text-ink">{faqTitle}</h2>
              <div className="mt-8">
                <Faq items={faqs} name={faqName} />
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Leia também */}
      {related.length > 0 && (
        <section className="bg-nuvem py-16 md:py-20">
          <div className="container-x">
            <h2 className="text-2xl font-bold tracking-tight text-ink">Leia também</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link key={r.href} href={r.href} className="card card-hover block bg-white">
                  <span className="font-display text-lg font-semibold text-ink">{r.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted">{r.desc}</span>
                </Link>
              ))}
            </div>
            <p className="mt-6 text-muted">
              Quer saber quanto custa?{" "}
              <Link href="/#precos" className="font-semibold text-brand-700 hover:text-brand-800">
                Veja os planos do Numin
              </Link>
              .
            </p>
          </div>
        </section>
      )}

      {/* CTA + Rodapé no mesmo bloco azul, como na home */}
      <div className="bg-brand-hero">
        <section className="container-x py-16 text-center md:py-20">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold text-white md:text-4xl">{ctaTitle}</h2>
          <div className="mt-8">
            <a href={SITE.signupUrl} className="btn btn-white btn-lg">
              Começar grátis <ArrowRight size={18} aria-hidden />
            </a>
          </div>
          <p className="mt-5 text-sm text-white/85">{TRUST_LINE}</p>
        </section>
        <Footer />
      </div>
    </>
  );
}
