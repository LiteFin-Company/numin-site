import { Layers, Receipt, Paperclip, PieChart, Users, FileBarChart } from "lucide-react";
import FeaturePage, { featureMetadata } from "@/components/FeaturePage";

// Página por segmento (SEO, fase 2, lote B). Conferido no código em
// 06/12/2026: parcelas editáveis, recibo do recebimento em PDF
// (routes/receipts.py), anexos no lançamento (routes/attachments.py), centro
// de custo com relatório, papéis admin/membro/visualizador, DRE e relatórios.
// Não há controle de horas, reembolso de despesas nem emissão de nota fiscal.
// Mudou o sistema, mude aqui.

const HREF = "/para-consultorias";
const TITLE = "Sistema financeiro para consultorias";
const DESCRIPTION =
  "Controle financeiro para consultorias e escritórios de serviço: projetos por etapa, recibo do recebimento, comprovantes anexados, resultado por cliente e acesso para o contador.";

export const metadata = featureMetadata({ href: HREF, title: TITLE, description: DESCRIPTION });

const FAQS = [
  {
    q: "Como organizar o financeiro de uma consultoria?",
    a: "Lançando cada contrato com as parcelas combinadas, separando as despesas por cliente em centros de custo e conferindo o extrato toda semana. No fim do mês, a DRE mostra o resultado da empresa e o relatório de centros de custo, o de cada cliente.",
  },
  {
    q: "O Numin gera recibo?",
    a: "Sim. Ao receber um pagamento, dá para gerar o recibo daquele recebimento em PDF. O Numin não emite nota fiscal.",
  },
  {
    q: "Posso guardar os comprovantes junto do lançamento?",
    a: "Sim. Notas, boletos e comprovantes podem ser anexados ao lançamento, e ficam ao lado da despesa ou receita a que pertencem.",
  },
  {
    q: "O contador pode acessar?",
    a: "Sim. Convide o contador como visualizador: ele vê os lançamentos e relatórios sem poder alterar nada.",
  },
];

export default function ParaConsultoriasPage() {
  return (
    <FeaturePage
      href={HREF}
      title={TITLE}
      description={DESCRIPTION}
      eyebrow="Para consultorias"
      h1="Sistema financeiro para consultorias"
      definition="O Numin é um sistema de controle financeiro para consultorias e escritórios de serviço. Reúne os contratos e as parcelas de cada projeto, o recibo de cada recebimento, os comprovantes anexados, a conciliação bancária, a DRE e o resultado de cada cliente em um só lugar, com acesso para o contador."
      intro="Para a consultoria que cobra por projeto e precisa saber quanto cada cliente rende, sem montar planilha no fim do mês."
      image={{
        src: "/funcionalidades/relatorios.webp",
        alt: "DRE do Numin com receitas, deduções e despesas por linha",
        caption: "A DRE da consultoria, linha a linha, com previsto e realizado.",
      }}
      highlightsTitle="Do contrato ao resultado, sem planilha"
      highlights={[
        { icon: Layers, title: "Contratos em parcelas", desc: "Cada etapa do projeto com a data e o valor combinados." },
        { icon: Receipt, title: "Recibo do recebimento", desc: "Gere o recibo em PDF de cada pagamento recebido." },
        { icon: Paperclip, title: "Comprovantes anexados", desc: "Notas, boletos e comprovantes guardados no próprio lançamento." },
        { icon: PieChart, title: "Resultado por cliente", desc: "Um centro de custo por cliente ou projeto, com despesa, receita e resultado." },
        { icon: FileBarChart, title: "DRE e relatórios", desc: "DRE, resultado mensal e relatórios por categoria, por cliente e por fornecedor." },
        { icon: Users, title: "Acesso do contador", desc: "Convide o contador como visualizador, sem risco de alterar nada." },
      ]}
      steps={[
        <>Cadastre os clientes e lance cada contrato em parcelas, com as datas combinadas.</>,
        <>Ao receber, dê baixa e gere o recibo; anexe ao lançamento os comprovantes das despesas.</>,
        <>Aloque receitas e despesas em centros de custo por cliente ou projeto.</>,
        <>Concilie o extrato e acompanhe a DRE e o resultado de cada cliente em Relatórios.</>,
      ]}
      faqs={FAQS}
      faqTitle="Perguntas frequentes de consultorias"
      related={[
        { href: "/contas-a-pagar-e-receber", title: "Contas a pagar e receber", desc: "Parcelas, recibo e baixa parcial." },
        { href: "/centro-de-custo", title: "Centro de custo", desc: "O resultado de cada cliente ou projeto." },
        { href: "/dre", title: "DRE: o que é e como fazer", desc: "O resultado da empresa, linha a linha." },
        { href: "/conciliacao-bancaria", title: "Conciliação bancária", desc: "O extrato conferido com os lançamentos." },
      ]}
      ctaTitle="Saiba quanto cada cliente da consultoria rende"
    />
  );
}
