import { RefreshCcw, CreditCard, LineChart, History, Eye, Users } from "lucide-react";
import FeaturePage, { featureMetadata } from "@/components/FeaturePage";
import { PLANS, SITE } from "@/lib/site";

// Comparação sem citar concorrente (decisão do Rafael, 05/12/2026). As
// afirmações sobre o Numin foram conferidas no código em 05/12/2026: conciliação
// (routes/reconciliation.py, integracoes/), cartão (CARTAO_FATURA_SPEC.md),
// fluxo de caixa com previsto e realizado (frontend CashFlow.jsx), DRE com
// previsto, realizado e variação (Reports.jsx), auditoria com antes e depois
// (auditoria.py), papéis admin/membro/visualizador (auth.py), exportação CSV
// (TransactionList, CashFlow, Reports, Reconciliation) e categorias prontas
// (default_categories.py). Não há importação de planilha: não prometer.
// Mudou o sistema, mude aqui.

const HREF = "/planilha-ou-sistema-financeiro";
const TITLE = "Planilha ou sistema financeiro: quando trocar";
const DESCRIPTION =
  "Planilha ou sistema financeiro? Veja o que a planilha não faz sozinha, os sinais de que ela ficou pequena para a empresa e o que muda com um sistema como o Numin.";

export const metadata = featureMetadata({ href: HREF, title: TITLE, description: DESCRIPTION });

const FAQS = [
  {
    q: "Planilha serve para controlar o financeiro de uma empresa?",
    a: "Serve no começo, quando há poucas contas e uma pessoa só cuida de tudo. Ela começa a custar caro quando o volume cresce: conferir o extrato linha a linha, separar as compras do cartão por fatura e manter fórmulas certas passa a tomar horas e abre espaço para erro.",
  },
  {
    q: "Qual a principal diferença entre planilha e sistema financeiro?",
    a: "Na planilha, tudo depende de quem digita e das fórmulas. No sistema, as regras já estão prontas: o extrato é comparado com as baixas registradas, a compra no cartão vai para a fatura certa, o previsto e o realizado ficam separados e cada mudança fica registrada.",
  },
  {
    q: "Consigo voltar os meus dados para uma planilha?",
    a: "Sim. No Numin, os lançamentos, o fluxo de caixa, a DRE e a conciliação exportam em CSV, que abre em qualquer planilha.",
  },
  {
    q: "O contador consegue acessar sem mexer em nada?",
    a: "Sim. No Numin, o contador entra como visualizador: vê os números e os relatórios, sem alterar nada.",
  },
  {
    q: "Quanto custa trocar a planilha pelo Numin?",
    a: `Os planos começam em ${PLANS[0].price}${PLANS[0].period}, e dá para testar ${SITE.trialDays} dias grátis, sem cartão. Cancele quando quiser, sem multa.`,
  },
];

export default function PlanilhaOuSistemaFinanceiroPage() {
  return (
    <FeaturePage
      href={HREF}
      title={TITLE}
      description={DESCRIPTION}
      eyebrow="Planilha ou sistema"
      h1="Planilha ou sistema financeiro: quando trocar"
      definition="A planilha dá conta do financeiro enquanto a empresa é pequena e uma pessoa só cuida de tudo; o sistema financeiro passa a valer a pena quando é preciso conferir o banco, controlar o cartão, comparar o previsto com o realizado e dividir o trabalho com a equipe e o contador. O Numin é um sistema financeiro para pequenas empresas de serviço que já traz esses controles prontos."
      intro="Não é uma questão de gosto: é de quanto tempo a planilha toma e de quanto você confia no número que ela mostra."
      image={{
        src: "/funcionalidades/dashboard.webp",
        height: 1163,
        alt: "Dashboard do Numin com saldo, vencidos, caixa projetado e desempenho do ano",
        caption: "Dashboard do Numin: saldo, vencidos, caixa projetado e o desempenho do ano numa tela.",
      }}
      highlightsTitle="O que a planilha não faz sozinha"
      highlightsIntro="Cada item abaixo dá para fazer numa planilha, à mão. No Numin, ele já vem pronto."
      highlights={[
        { icon: RefreshCcw, title: "Conferir o banco", desc: "O extrato entra por OFX ou direto do Banco Inter, do Sicoob ou do Banco do Brasil, e o Numin sugere a correspondência com as baixas já registradas." },
        { icon: CreditCard, title: "Separar a fatura do cartão", desc: "Cada compra cai na fatura certa pela data e pelo fechamento do cartão, com parcelas e estornos." },
        { icon: LineChart, title: "Previsto e realizado", desc: "Fluxo de caixa mês a mês e DRE gerencial com previsto, realizado e variação, sem fórmula para manter." },
        { icon: History, title: "Histórico de cada mudança", desc: "Lançamentos, baixas, faturas e conciliação ficam registrados com quem fez e quando; nas edições, com o valor de antes e o de depois." },
        { icon: Users, title: "Equipe no seu papel", desc: "Administrador, membro ou visualizador: cada pessoa acessa só o que deve." },
        { icon: Eye, title: "Contador sem risco", desc: "O contador entra como visualizador: vê os números e os relatórios, sem alterar nada." },
      ]}
      stepsTitle="Como sair da planilha para o Numin"
      stepsIntro="Comece pelo que está em aberto. O histórico antigo pode continuar na planilha."
      steps={[
        <>Crie a conta e teste por {SITE.trialDays} dias grátis, sem cartão. As categorias de receita e despesa já vêm prontas.</>,
        <>Cadastre as contas bancárias e os cartões da empresa, com o saldo inicial de cada conta.</>,
        <>Lance as contas a pagar e a receber que estão em aberto, com parcelas e recorrência para o que se repete.</>,
        <>Importe o extrato em OFX ou conecte o banco, e concilie cada transação com os lançamentos.</>,
        <>Convide a equipe e o contador, cada um com o seu papel.</>,
      ]}
      sections={[
        {
          id: "sinais",
          title: "Sinais de que a planilha ficou pequena",
          items: [
            "O saldo da planilha raramente bate com o do banco, e achar a diferença toma horas.",
            "A fatura do cartão chega e ninguém sabe ao certo o que entrou nela.",
            "Mais de uma pessoa mexe na mesma planilha, e não dá para saber quem mudou o quê.",
            "Fechar o mês para o contador vira um mutirão.",
            "Você não sabe dizer, sem montar uma aba nova, se o mês deu lucro.",
          ],
        },
      ]}
      faqs={FAQS}
      faqTitle="Perguntas sobre planilha e sistema financeiro"
      related={[
        { href: "/contas-a-pagar-e-receber", title: "Contas a pagar e receber", desc: "Vencimentos, parcelas, recorrência e baixa, sem planilha." },
        { href: "/conciliacao-bancaria", title: "Conciliação bancária: o que é e como fazer", desc: "O passo a passo para o saldo bater com o banco." },
        { href: "/fluxo-de-caixa", title: "Fluxo de caixa: previsto x realizado", desc: "Como montar e acompanhar o fluxo de caixa da empresa." },
        { href: "/dre", title: "DRE: o que é e como fazer", desc: "Como saber se a empresa está dando lucro." },
        { href: "/cartao-de-credito-empresarial", title: "Cartão de crédito empresarial", desc: "A fatura do cartão da empresa sob controle." },
      ]}
      ctaTitle="Troque a planilha por um financeiro organizado"
    />
  );
}
