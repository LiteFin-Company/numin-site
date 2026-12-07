import { Repeat, Layers, CreditCard, PieChart, Users, RefreshCcw } from "lucide-react";
import FeaturePage, { featureMetadata } from "@/components/FeaturePage";

// Página por segmento (SEO, fase 2, lote B). Tudo aqui precisa ser verdade no
// app, conferido no código em 06/12/2026: recorrência (RecurrenceModal.jsx,
// recorrencia.js), parcelas com data e valor editáveis (InstallmentEditor.jsx),
// relatório Clientes e Centros de Custo (Reports.jsx, routes/reports.py),
// fatura do cartão (routes/expenses.py), fluxo de caixa (CashFlow.jsx),
// integrações Inter/Sicoob/BB e OFX, papéis admin/membro/visualizador.
// Não há MRR calculado, controle de horas nem emissão de nota fiscal.
// Mudou o sistema, mude aqui.

const HREF = "/para-agencias";
const TITLE = "Sistema financeiro para agências";
const DESCRIPTION =
  "Controle financeiro para agências de marketing, publicidade e design: fees recorrentes, projetos em parcelas, ferramentas no cartão e o resultado de cada cliente.";

export const metadata = featureMetadata({ href: HREF, title: TITLE, description: DESCRIPTION });

const FAQS = [
  {
    q: "Qual o melhor jeito de controlar o financeiro de uma agência?",
    a: "Separar o fee recorrente dos projetos, lançar as parcelas de cada projeto com o vencimento combinado e acompanhar o fluxo de caixa toda semana. Assim dá para ver com antecedência o mês em que nenhuma parcela entra porque o projeto ainda está em produção.",
  },
  {
    q: "Dá para saber se um cliente dá lucro?",
    a: "Sim. Com um centro de custo por cliente, as receitas e despesas de cada um ficam separadas, e o relatório de centros de custo mostra a despesa, a receita e o resultado de cada cliente.",
  },
  {
    q: "Como lançar o fee mensal de um cliente?",
    a: "Como receita recorrente: você informa o valor, o vencimento e a frequência, e o Numin cria os lançamentos de cada mês, por um número de vezes ou até uma data.",
  },
  {
    q: "O Numin emite nota fiscal?",
    a: "Não. O Numin organiza o financeiro da agência (contas, cartão, conciliação, fluxo de caixa e relatórios) que vai para o contador; a nota fiscal continua no sistema de emissão que você já usa.",
  },
];

export default function ParaAgenciasPage() {
  return (
    <FeaturePage
      href={HREF}
      title={TITLE}
      description={DESCRIPTION}
      eyebrow="Para agências"
      h1="Sistema financeiro para agências"
      definition="O Numin é um sistema de controle financeiro para agências de marketing, publicidade e design. Reúne os fees recorrentes, as parcelas dos projetos, as ferramentas pagas no cartão, a conciliação bancária, o fluxo de caixa e o resultado de cada cliente em um só lugar."
      intro="Para a agência que fatura bem, mas não sabe dizer qual cliente dá lucro nem em que mês o caixa vai apertar."
      image={{
        src: "/funcionalidades/receber.webp",
        alt: "Lista de receitas do mês no Numin com cliente, valores e status",
        caption: "Receitas do mês com o cliente e o status de cada recebimento.",
      }}
      highlightsTitle="O financeiro da agência, do fee ao resultado do cliente"
      highlights={[
        { icon: Repeat, title: "Fees recorrentes", desc: "Lance o fee de cada cliente uma vez: os meses seguintes são criados com o mesmo valor e vencimento." },
        { icon: Layers, title: "Projetos em parcelas", desc: "Entrada, etapas e entrega, cada parcela com a sua data e o seu valor." },
        { icon: CreditCard, title: "Ferramentas no cartão", desc: "As assinaturas caem na fatura certa, com fechamento e vencimento, e saem do caixa quando a fatura é paga." },
        { icon: PieChart, title: "Resultado por cliente", desc: "Um centro de custo por cliente mostra quanto cada um trouxe, quanto custou e o resultado." },
        { icon: RefreshCcw, title: "Conciliação bancária", desc: "Com a integração do Inter, Sicoob ou Banco do Brasil configurada, o extrato chega pela API oficial com um clique em Sincronizar; de qualquer banco, por OFX." },
        { icon: Users, title: "Equipe e contador", desc: "Convide sócios, o financeiro e o contador como administrador, membro ou visualizador." },
      ]}
      steps={[
        <>Cadastre os clientes e lance o fee de cada um como receita recorrente.</>,
        <>Lance os projetos fechados em parcelas, com a data e o valor de cada etapa, e as despesas fixas da agência.</>,
        <>Crie um centro de custo por cliente e aloque as receitas e despesas de cada um, rateando por percentual o que for compartilhado.</>,
        <>Acompanhe o fluxo de caixa mês a mês e, em Relatórios, a DRE e o resultado de cada cliente.</>,
      ]}
      faqs={FAQS}
      faqTitle="Perguntas frequentes de agências"
      related={[
        { href: "/fluxo-de-caixa", title: "Fluxo de caixa: previsto x realizado", desc: "Como acompanhar o caixa mês a mês." },
        { href: "/centro-de-custo", title: "Centro de custo", desc: "Como ratear despesas e ver o resultado de cada cliente." },
        { href: "/contas-a-pagar-e-receber", title: "Contas a pagar e receber", desc: "Parcelas, recorrência e baixa parcial." },
        { href: "/cartao-de-credito-empresarial", title: "Cartão de crédito empresarial", desc: "As ferramentas na fatura certa." },
      ]}
      ctaTitle="Saiba qual cliente dá lucro e quando o caixa aperta"
    />
  );
}
