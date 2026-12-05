import { CalendarClock, Repeat, Layers, CheckCheck, FileText, Paperclip } from "lucide-react";
import FeaturePage, { featureMetadata } from "@/components/FeaturePage";

// Tudo aqui precisa ser verdade no app, conferido no código em 05/12/2026:
// frontend TransactionList.jsx (parcelas 2–48 no InstallmentEditor, recorrência
// em recorrencia.js, baixa em lote no BulkActionBar, exportação CSV, filtro por
// centro de custo), PaymentModal.jsx (juros, multa, desconto, conta, anexos),
// situacaoExibida.js (Atrasado / Parcial atrasado), backend routes/receipts.py
// e RECIBO_SPEC.md (recibo em PDF de receita recebida), routes/attachments.py
// (PDF, JPG, PNG, WebP) e default_categories.py. Mudou o sistema, mude aqui.

const HREF = "/contas-a-pagar-e-receber";
const TITLE = "Controle de contas a pagar e receber";
const DESCRIPTION =
  "Sistema de contas a pagar e receber para pequenas empresas de serviço: vencimentos, parcelas, recorrência, baixa total ou parcial e o que está atrasado, num só lugar.";

export const metadata = featureMetadata({ href: HREF, title: TITLE, description: DESCRIPTION });

const FAQS = [
  {
    q: "Qual a diferença entre contas a pagar e contas a receber?",
    a: "Contas a pagar são as obrigações da empresa: fornecedores, aluguel, impostos, ferramentas. Contas a receber são os valores que os clientes devem à empresa. Controlar as duas lado a lado mostra se o caixa vai sobrar ou faltar nos próximos dias.",
  },
  {
    q: "Dá para registrar um pagamento parcial?",
    a: "Sim. Na baixa você informa o valor pago, com juros, multa ou desconto, se houver. A conta fica como Pago Parcial (ou Recebido Parcial) até ser quitada, e o que falta continua visível.",
  },
  {
    q: "Como lançar as mensalidades dos clientes?",
    a: "Use a recorrência: lance a receita uma vez e escolha a frequência (por dia, semana, mês ou ano) e quantas vezes ela se repete, ou até que data. Cada mês vira uma conta a receber com o seu vencimento.",
  },
  {
    q: "O Numin emite boleto ou cobra o cliente?",
    a: "Não. O Numin cuida do controle financeiro: registra o que entra e o que sai e mostra o que está em aberto. A emissão de boleto, Pix ou nota fiscal continua no seu banco ou emissor.",
  },
  {
    q: "Consigo tirar os lançamentos do Numin?",
    a: "Sim. A lista de receitas e a de despesas exportam em CSV, que abre em qualquer planilha.",
  },
];

export default function ContasAPagarEReceberPage() {
  return (
    <FeaturePage
      href={HREF}
      title={TITLE}
      description={DESCRIPTION}
      eyebrow="Contas a pagar e receber"
      h1="Controle de contas a pagar e receber"
      definition="Controle de contas a pagar e receber é o registro de tudo o que a empresa tem para pagar e para receber, com valor, vencimento e situação de cada conta. No Numin, pequenas empresas de serviço lançam despesas e receitas com parcelas ou recorrência, dão baixa total ou parcial e veem na hora o que está em aberto ou atrasado."
      intro="Sem conta esquecida, sem cliente cobrado duas vezes e sem descobrir no fim do mês que o caixa não fecha."
      image={{
        src: "/funcionalidades/pagar.webp",
        alt: "Lista de despesas do mês no Numin com vencimentos, valores e status de cada conta",
        caption: "Despesas do mês no Numin, com vencimento e situação de cada conta.",
      }}
      highlightsTitle="Tudo o que entra e sai, com vencimento"
      highlightsIntro="Cada conta tem valor, vencimento, categoria e o cliente ou fornecedor ligado a ela."
      highlights={[
        { icon: Layers, title: "Parcelas", desc: "Divida uma despesa ou receita em 2 a 48 parcelas, cada uma com o seu vencimento." },
        { icon: Repeat, title: "Recorrência", desc: "Mensalidades e contas fixas repetidas por dia, semana, mês ou ano, por um número de vezes ou até uma data." },
        { icon: CheckCheck, title: "Baixa total ou parcial", desc: "Informe o valor pago, a conta usada, juros, multa ou desconto. Ou marque várias contas como pagas de uma vez." },
        { icon: CalendarClock, title: "Atrasados à vista", desc: "Conta vencida e não quitada aparece como Atrasado; a quitada em parte, como Parcial atrasado." },
        { icon: Paperclip, title: "Comprovantes anexados", desc: "Nota, boleto ou comprovante junto da conta, em PDF, JPG, PNG ou WebP." },
        { icon: FileText, title: "Recibo do recebimento", desc: "Gere o recibo em PDF de cada recebimento para entregar a quem pagou." },
      ]}
      stepsIntro="Do lançamento à baixa, em poucos passos."
      steps={[
        <>Cadastre as contas bancárias da empresa. As categorias de receita e despesa já vêm prontas, e você ajusta como quiser.</>,
        <>Lance cada despesa e receita com valor, vencimento, categoria e o fornecedor ou cliente. Parcele ou repita, se for o caso.</>,
        <>Quando o dinheiro sair ou entrar, dê a baixa: total ou parcial, com a conta usada e o comprovante.</>,
        <>Acompanhe o que está em aberto e atrasado na lista e no Dashboard, e confira com o extrato do banco na conciliação bancária.</>,
      ]}
      faqs={FAQS}
      faqTitle="Perguntas sobre contas a pagar e receber"
      related={[
        { href: "/fluxo-de-caixa", title: "Fluxo de caixa: previsto x realizado", desc: "As contas a pagar e a receber são a base do fluxo de caixa projetado." },
        { href: "/conciliacao-bancaria", title: "Conciliação bancária: o que é e como fazer", desc: "Confira cada baixa com o extrato do banco." },
        { href: "/cartao-de-credito-empresarial", title: "Cartão de crédito empresarial", desc: "Compras no cartão na fatura certa e o pagamento da fatura." },
        { href: "/centro-de-custo", title: "Centro de custo", desc: "Divida despesas e receitas por área, cliente ou projeto." },
        { href: "/planilha-ou-sistema-financeiro", title: "Planilha ou sistema financeiro?", desc: "Quando a planilha de contas começa a custar caro." },
      ]}
      ctaTitle="Organize as contas a pagar e receber da sua empresa"
    />
  );
}
