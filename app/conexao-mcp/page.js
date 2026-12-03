import Link from "next/link";
import {
  ArrowRight, Sun, Wallet, ListFilter, BookUser, TrendingUp, CheckCheck, Building2, KeyRound,
  Unplug, UserX, History, ShieldCheck, Gauge, Repeat2, CreditCard, ArrowLeftRight, RefreshCcw, PencilOff,
  MessageSquarePlus, Eye, PenLine,
} from "lucide-react";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import { SITE, TRUST_LINE } from "@/lib/site";

// Tudo aqui precisa ser verdade no produto, conferido em produção em 03/12/2026
// (plano da conexão MCP, lotes 1 e 2: backend #186/#187, frontend #111/#112).
// A conexão é liberada à mão por organização (assinantes do Profissional e do
// Avançado): não prometer ativação sozinha. Sobre o ChatGPT, não listar planos.
// Mudou o sistema, mude aqui.


const TITLE = "Conexão via MCP com o Claude e o ChatGPT";
const DESCRIPTION =
  "Conecte o Numin ao Claude ou ao ChatGPT e consulte saldos, contas a vencer e lançamentos conversando. Com sua permissão, o assistente também lança receitas e despesas e dá baixa.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/conexao-mcp" },
  openGraph: { type: "website", locale: "pt_BR", siteName: "Numin", title: TITLE, description: DESCRIPTION, url: "/conexao-mcp" },
};

const ACCESS = [
  {
    icon: Eye,
    title: "Só consultar",
    desc: "O assistente lê o financeiro da empresa e não muda nada.",
    items: [
      { icon: Sun, text: "Resumo financeiro do dia" },
      { icon: Wallet, text: "Contas e saldos" },
      { icon: ListFilter, text: "Busca de lançamentos, com filtros" },
      { icon: BookUser, text: "Contatos e cadastros da empresa" },
    ],
  },
  {
    icon: PenLine,
    title: "Consultar e lançar",
    desc: "Tudo do acesso de consulta e mais:",
    items: [
      { icon: TrendingUp, text: "Criar receita ou despesa, com parcelas ou repetição" },
      { icon: CheckCheck, text: "Dar baixa total ou parcial" },
    ],
  },
];

const EXAMPLES = [
  "Qual é o resumo financeiro de hoje?",
  "Quais contas vencem nos próximos 7 dias?",
  "Quanto recebi do cliente X este mês?",
  "Lance uma despesa de R$ 350 de contabilidade com vencimento dia 10.",
  "Dê baixa no aluguel de dezembro pela conta do Banco do Brasil.",
];

const SECURITY = [
  { icon: KeyRound, title: "Você autoriza", desc: "A conexão só existe depois que alguém da empresa entra no Numin e clica em Permitir acesso." },
  { icon: Building2, title: "Uma empresa, um acesso", desc: "Quem conecta escolhe a organização e o acesso: só consultar, ou consultar e lançar." },
  { icon: Unplug, title: "Desconecte quando quiser", desc: "Em Configurações › Integrações › Conexão via MCP, a qualquer momento." },
  { icon: UserX, title: "Acompanha a pessoa", desc: "Se a pessoa sai da empresa ou troca a senha, a conexão cai. Se passa a visualizadora, deixa de lançar na hora." },
  { icon: History, title: "Tudo no histórico", desc: "O que o assistente lança aparece no histórico como feito pela Conexão via MCP." },
  { icon: ShieldCheck, title: "As mesmas regras do app", desc: "Papéis, permissões e validações valem igual: o assistente não faz nada que a pessoa não poderia fazer no Numin." },
  { icon: Gauge, title: "Limite por hora", desc: "Até 120 lançamentos e baixas por hora em cada conexão." },
  { icon: Repeat2, title: "Sem lançamento em dobro", desc: "O mesmo pedido repetido em até 10 minutos não é registrado duas vezes." },
];

const OUT_OF_SCOPE = [
  { icon: CreditCard, text: "Compras no cartão de crédito" },
  { icon: ArrowLeftRight, text: "Transferências entre contas" },
  { icon: RefreshCcw, text: "Conciliação bancária" },
  { icon: PencilOff, text: "Editar e excluir lançamentos" },
];

const QUESTIONS = [
  {
    q: "O que é MCP?",
    a: "MCP (Model Context Protocol) é um padrão aberto para conectar assistentes de IA a outros sistemas. É por ele que o Claude e o ChatGPT conversam com o Numin, sempre com a autorização de alguém da empresa.",
  },
  {
    q: "Preciso de algum plano do Claude ou do ChatGPT?",
    a: "No Claude, conectores personalizados estão nos planos Pro, Max, Team e Enterprise. No ChatGPT, a disponibilidade de conectores personalizados e a possibilidade de lançar dependem do plano.",
  },
  {
    q: "Quem pode escolher o acesso Consultar e lançar?",
    a: "Administradores e membros da empresa. Quem é visualizador no Numin conecta só para consultar.",
  },
  {
    q: "O assistente pode apagar ou alterar lançamentos?",
    a: "Não. Pela conexão ele cria receitas e despesas e dá baixa. Editar e excluir lançamentos continua sendo feito no app.",
  },
  {
    q: "Conectei, mas o assistente não vê o Numin. E agora?",
    a: "Comece uma conversa nova. As conversas abertas antes da conexão não enxergam o conector.",
  },
  {
    q: "Como desconecto?",
    a: "No Numin, em Configurações › Integrações › Conexão via MCP. A conexão é encerrada e o assistente perde o acesso.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: QUESTIONS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

function Steps({ items }) {
  return (
    <ol className="mt-5 space-y-3">
      {items.map((step, i) => (
        <li key={i} className="flex gap-3">
          <span className="tabnum flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700 ring-1 ring-brand-100">
            {i + 1}
          </span>
          <span className="pt-0.5 leading-relaxed text-ink-700">{step}</span>
        </li>
      ))}
    </ol>
  );
}

function Address({ className = "text-[0.95em]" }) {
  return (
    <code className={`rounded-md bg-nuvem px-1.5 py-0.5 font-mono font-semibold ${className} text-ink ring-1 ring-slate-200`}>
      {/* Quebra só depois das barras, nunca no meio de "mcp" */}
      https://<wbr />api.numin.com.br/<wbr />mcp
    </code>
  );
}

const strong = "font-semibold text-ink";

export default function ConexaoMcpPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
      />

      {/* Topo: o que é, em uma frase, e o endereço do servidor */}
      <section className="bg-white">
        <div className="container-x pb-16 pt-32 md:pb-20 md:pt-40">
          <div className="max-w-3xl">
            <span className="eyebrow">Conexão via MCP</span>
            <h1 className="mt-4 text-4xl font-bold text-ink md:text-6xl">O financeiro da sua empresa no Claude e no ChatGPT.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              Conecte o Numin ao seu assistente de IA e pergunte pelos saldos, pelas contas a vencer e pelos lançamentos,
              conversando. Se você permitir, ele também lança receitas e despesas e dá baixa.
            </p>
          </div>
          <div className="mt-10 max-w-3xl rounded-panel border border-slate-200 bg-white p-5 shadow-raised md:p-6">
            <p className="text-sm font-semibold text-muted">Endereço do servidor MCP do Numin</p>
            <p className="mt-2 text-base sm:text-lg md:text-xl">
              <Address />
            </p>
            <p className="mt-3 text-sm text-muted">Incluída nos planos Profissional e Avançado.</p>
          </div>
        </div>
      </section>

      {/* O que o assistente faz */}
      <section id="o-que-faz" className="anchor bg-nuvem py-20 md:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl font-bold text-ink md:text-4xl">O que o assistente faz</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Ao conectar, você escolhe um de dois acessos.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {ACCESS.map(({ icon: Icon, title, desc, items }) => (
              <Reveal key={title} className="card bg-white shadow-raised">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-card bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                    <Icon size={19} aria-hidden />
                  </span>
                  <h3 className="text-xl font-bold tracking-tight text-ink">{title}</h3>
                </div>
                <p className="mt-3 text-muted">{desc}</p>
                <ul className="mt-5 space-y-3">
                  {items.map(({ icon: ItemIcon, text }) => (
                    <li key={text} className="flex items-start gap-3">
                      <ItemIcon size={18} className="mt-0.5 shrink-0 text-brand-600" aria-hidden />
                      <span className="text-ink-700">{text}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <h3 className="text-xl font-bold tracking-tight text-ink">Exemplos de pedidos</h3>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {EXAMPLES.map((ex) => (
                <li key={ex} className="rounded-card border border-slate-200 bg-white px-5 py-4 font-medium text-ink">
                  “{ex}”
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Passo a passo */}
      <section id="como-conectar" className="anchor bg-white py-20 md:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl font-bold text-ink md:text-4xl">Como conectar</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Leva poucos minutos: adicione o Numin no assistente e autorize no Numin.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal className="card bg-white shadow-raised">
              <h3 className="text-xl font-bold tracking-tight text-ink">No Claude</h3>
              <Steps
                items={[
                  <>
                    Abra <span className={strong}>Configurações › Conectores</span> e clique em{" "}
                    <span className={strong}>Adicionar conector personalizado</span>.
                  </>,
                  <>
                    Dê o nome <span className={strong}>Numin</span> e cole o endereço:
                    <span className="mt-1.5 block"><Address className="text-xs sm:text-sm" /></span>
                  </>,
                  <>
                    Clique em <span className={strong}>Adicionar</span> e depois em <span className={strong}>Conectar</span>.
                  </>,
                ]}
              />
              <p className="mt-5 text-sm leading-relaxed text-muted">
                Conectores personalizados estão nos planos Pro, Max, Team e Enterprise do Claude. No Team e no
                Enterprise, quem adiciona o conector é o proprietário da conta.
              </p>
            </Reveal>

            <Reveal className="card bg-white shadow-raised">
              <h3 className="text-xl font-bold tracking-tight text-ink">No ChatGPT</h3>
              <Steps
                items={[
                  <>Nas configurações do ChatGPT, adicione um conector personalizado.</>,
                  <>
                    Use o nome <span className={strong}>Numin</span> e o endereço:
                    <span className="mt-1.5 block"><Address className="text-xs sm:text-sm" /></span>
                  </>,
                  <>Conclua a conexão para abrir a autorização do Numin.</>,
                ]}
              />
              <p className="mt-5 text-sm leading-relaxed text-muted">
                A disponibilidade de conectores personalizados e a possibilidade de lançar dependem do plano do ChatGPT.
              </p>
            </Reveal>
          </div>

          <Reveal className="mt-6 rounded-panel border border-brand-100 bg-nuvem p-7 md:p-9">
            <h3 className="text-xl font-bold tracking-tight text-ink">Depois, autorize no Numin</h3>
            <Steps
              items={[
                <>A página do Numin abre. Se pedir, entre com o seu e-mail e a sua senha do Numin.</>,
                <>Escolha a empresa que o assistente vai acessar.</>,
                <>
                  Escolha o acesso: <span className={strong}>Só consultar</span> ou{" "}
                  <span className={strong}>Consultar e lançar</span> (este, só para administradores e membros).
                </>,
                <>
                  Clique em <span className={strong}>Permitir acesso</span>.
                </>,
              ]}
            />
            <p className="mt-6 flex items-start gap-3 leading-relaxed text-ink-700">
              <MessageSquarePlus size={20} className="mt-0.5 shrink-0 text-brand-600" aria-hidden />
              <span>
                <span className={strong}>Comece uma conversa nova.</span> As conversas abertas antes da conexão não
                enxergam o Numin.
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Segurança */}
      <section id="seguranca" className="anchor bg-nuvem py-20 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-3xl font-bold text-ink md:text-4xl">Segurança</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">Você decide quem conecta, a qual empresa e com qual acesso.</p>
            <Link href="/seguranca" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-800">
              Segurança no Numin <ArrowRight size={16} aria-hidden />
            </Link>
          </Reveal>
          <Reveal>
            <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {SECURITY.map(({ icon: Icon, title, desc }) => (
                <li key={title}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-card bg-white text-brand-600 ring-1 ring-slate-200">
                    <Icon size={19} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{desc}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* O que fica de fora + planos */}
      <section id="planos" className="anchor bg-white py-20 md:py-24">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal className="card bg-white shadow-raised">
            <h2 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">O que fica no app</h2>
            <p className="mt-3 text-muted">Pela conexão, o assistente não faz:</p>
            <ul className="mt-5 space-y-3">
              {OUT_OF_SCOPE.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <Icon size={18} className="mt-0.5 shrink-0 text-muted" aria-hidden />
                  <span className="text-ink-700">{text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted">Isso tudo continua no Numin, como sempre.</p>
          </Reveal>

          <Reveal className="rounded-panel bg-ink px-6 py-8 text-white md:px-9 md:py-9">
            <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">Planos</h2>
            <p className="mt-3 leading-relaxed text-white/85">
              A Conexão via MCP está incluída nos planos <span className="font-semibold text-white">Profissional</span> e{" "}
              <span className="font-semibold text-white">Avançado</span>.
            </p>
            <p className="mt-4 leading-relaxed text-white/85">
              Já assina um deles e não vê a Conexão via MCP em Configurações › Integrações? Escreva para{" "}
              <a href={`mailto:${SITE.email}`} className="font-semibold text-white underline underline-offset-4">
                {SITE.email}
              </a>{" "}
              que a gente ativa na sua empresa.
            </p>
            <Link href="/#precos" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-white hover:text-white/80">
              Ver planos e preços <ArrowRight size={16} aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Perguntas */}
      <section id="perguntas" className="anchor pb-20 md:pb-28">
        <div className="container-x max-w-3xl">
          <Reveal>
            <h2 className="text-center text-3xl font-bold text-ink">Perguntas sobre a conexão</h2>
            <div className="mt-8">
              <Faq items={QUESTIONS} name="conexao-mcp" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA + Rodapé no mesmo bloco azul, como na home */}
      <div className="bg-brand-hero">
        <section className="container-x py-16 text-center md:py-20">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold text-white md:text-4xl">
            Organize o financeiro e converse com ele
          </h2>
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
