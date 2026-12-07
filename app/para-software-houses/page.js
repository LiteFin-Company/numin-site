import { Repeat, Layers, PieChart, CreditCard, LineChart, Plug } from "lucide-react";
import FeaturePage, { featureMetadata } from "@/components/FeaturePage";

// Página por segmento (SEO, fase 2, lote B). Conferido no código em
// 06/12/2026: recorrência, parcelas editáveis, centro de custo com rateio e
// relatório, fatura do cartão, fluxo de caixa e DRE, Conexão via MCP (flag
// conexao_mcp, planos Profissional e Avançado). Não há MRR calculado, câmbio
// nem controle de horas. Mudou o sistema, mude aqui.

const HREF = "/para-software-houses";
const TITLE = "Sistema financeiro para software houses";
const DESCRIPTION =
  "Controle financeiro para software houses e empresas de tecnologia: mensalidades de sustentação, projetos por etapa, assinaturas no cartão e o custo de cada projeto.";

export const metadata = featureMetadata({ href: HREF, title: TITLE, description: DESCRIPTION });

const FAQS = [
  {
    q: "Como controlar o financeiro de uma software house?",
    a: "Separando a receita recorrente (sustentação, licença, hospedagem) dos projetos, lançando cada etapa do projeto com a data e o valor combinados e acompanhando o custo de cada projeto em um centro de custo.",
  },
  {
    q: "Dá para ver o custo de cada projeto?",
    a: "Sim. Com um centro de custo por projeto, as despesas e receitas de cada um ficam separadas, e o relatório mostra a despesa, a receita e o resultado de cada projeto. O que é compartilhado pode ser rateado por percentual.",
  },
  {
    q: "As assinaturas de ferramentas e infraestrutura no cartão entram no fluxo de caixa?",
    a: "Sim. Cada compra vai para a fatura pela data da compra e pelo fechamento do cartão, e o dinheiro sai do caixa quando a fatura é paga.",
  },
  {
    q: "Dá para consultar o financeiro pelo Claude ou pelo ChatGPT?",
    a: "Sim, pela Conexão via MCP, nos planos Profissional e Avançado. O assistente consulta lançamentos e relatórios e, se quem conectou for administrador ou membro e escolher Consultar e lançar, também lança receitas e despesas e dá baixa.",
  },
];

export default function ParaSoftwareHousesPage() {
  return (
    <FeaturePage
      href={HREF}
      title={TITLE}
      description={DESCRIPTION}
      eyebrow="Para software houses"
      h1="Sistema financeiro para software houses"
      definition="O Numin é um sistema de controle financeiro para software houses e empresas de tecnologia que vendem serviço. Reúne as mensalidades de sustentação, as etapas dos projetos, as assinaturas pagas no cartão, a conciliação bancária, o fluxo de caixa, a DRE e o custo de cada projeto em um só lugar."
      intro="Para a software house que mistura contrato mensal com projeto fechado e quer saber quanto cada um deixa no caixa."
      image={{
        src: "/funcionalidades/centro-custo.webp",
        alt: "Relatório por centro de custo no Numin com despesa, receita e resultado",
        caption: "Relatório por centro de custo: use um centro por projeto ou por cliente.",
      }}
      highlightsTitle="Contrato mensal e projeto, cada um no seu lugar"
      highlights={[
        { icon: Repeat, title: "Mensalidades recorrentes", desc: "Sustentação, licença e hospedagem lançadas uma vez, repetidas a cada mês." },
        { icon: Layers, title: "Projetos por etapa", desc: "Cada etapa como uma parcela, com a data e o valor combinados no contrato." },
        { icon: PieChart, title: "Custo por projeto", desc: "Um centro de custo por projeto, com rateio por percentual do que é compartilhado." },
        { icon: CreditCard, title: "Assinaturas no cartão", desc: "Ferramentas e infraestrutura na fatura certa, com fechamento e vencimento." },
        { icon: LineChart, title: "Fluxo de caixa e DRE", desc: "Previsto e realizado mês a mês, e o resultado da empresa linha a linha." },
        { icon: Plug, title: "Conexão via MCP", desc: "Consulte e lance pelo Claude ou pelo ChatGPT, nos planos Profissional e Avançado." },
      ]}
      steps={[
        <>Lance os contratos de sustentação e licença como receitas recorrentes.</>,
        <>Lance cada projeto em parcelas, uma por etapa, e as despesas da equipe e da estrutura.</>,
        <>Crie um centro de custo por projeto e aloque nele as receitas e as despesas de cada um.</>,
        <>Acompanhe o fluxo de caixa, a DRE e, na aba Centros de Custo, o resultado de cada projeto.</>,
      ]}
      faqs={FAQS}
      faqTitle="Perguntas frequentes de software houses"
      related={[
        { href: "/centro-de-custo", title: "Centro de custo", desc: "Rateio por percentual e o resultado de cada projeto." },
        { href: "/conexao-mcp", title: "Conexão via MCP", desc: "O financeiro no Claude e no ChatGPT." },
        { href: "/dre", title: "DRE: o que é e como fazer", desc: "O resultado da empresa, linha a linha." },
        { href: "/cartao-de-credito-empresarial", title: "Cartão de crédito empresarial", desc: "As assinaturas na fatura certa." },
      ]}
      ctaTitle="Veja quanto cada contrato e cada projeto deixam no caixa"
    />
  );
}
