import { CalendarRange, ReceiptText, Layers, Undo2, Wallet, RefreshCcw } from "lucide-react";
import FeaturePage, { featureMetadata } from "@/components/FeaturePage";

// Tudo aqui precisa ser verdade no app, conferido no código em 05/12/2026:
// backend models.py (BankAccount: card_brand, last_digits, credit_limit,
// closing_day, due_day, payment_account_id; CardInvoice), CARTAO_FATURA_SPEC.md
// (§6.1 pagamento da fatura vira transferência e concilia como transferência;
// §6.14 compra cai na fatura do período da data da compra), CARTAO_CREDITOS_SPEC.md
// e routes/card_credits.py (estorno, reembolso, chargeback, cashback);
// frontend TransactionList.jsx ("Parcelamento no Cartão", até 48x, com prévia
// do mês da fatura e do vencimento), CreditCardInvoices.jsx (Total, Pago,
// Restante, status Aberta/Fechada/Paga/Paga Parcial, Pagar Fatura, Pagar
// Antecipado, Quitar com crédito) e PayInvoiceModal.jsx (valor, data, conta de
// origem). O OFX do cartão NÃO é importado (decisão 0005): o cartão se concilia
// pelo pagamento da fatura. Mudou o sistema, mude aqui.

const HREF = "/cartao-de-credito-empresarial";
const TITLE = "Controle de cartão de crédito empresarial";
const DESCRIPTION =
  "Controle o cartão de crédito da empresa no Numin: cada compra na fatura certa, fatura com fechamento e vencimento, estornos e cashback, e o pagamento da fatura conciliado com o banco.";

export const metadata = featureMetadata({ href: HREF, title: TITLE, description: DESCRIPTION });

const FAQS = [
  {
    q: "Em qual fatura entra uma compra feita perto do fechamento?",
    a: "O Numin usa a data da compra e o dia de fechamento do cartão. Compra feita até o fechamento entra na fatura que está aberta; depois do fechamento, na fatura seguinte. Ao lançar, você já vê o mês da fatura e o vencimento.",
  },
  {
    q: "Como lançar uma compra parcelada no cartão?",
    a: "Lance a compra uma vez e informe o número de parcelas, até 48. O Numin mostra antes de salvar em que fatura cai cada parcela, com o vencimento e o valor.",
  },
  {
    q: "Como conciliar a fatura do cartão com o banco?",
    a: "Pelo pagamento. Ao pagar a fatura no Numin, você escolhe a conta corrente de onde o dinheiro saiu. Esse pagamento é registrado como uma transferência do banco para o cartão, e o débito da fatura no extrato da conta corrente é conciliado com ele. O extrato do cartão em si não é importado.",
  },
  {
    q: "E quando a loja estorna uma compra?",
    a: "Lance um crédito no cartão: estorno, reembolso, chargeback ou cashback. Ele abate o valor da fatura. Estorno, reembolso e chargeback reduzem a despesa; o cashback aparece como receita na DRE.",
  },
  {
    q: "Dá para pagar só parte da fatura?",
    a: "Sim. Você informa o valor pago e a fatura fica como Paga Parcial, com o restante à vista. Também é possível pagar antes do vencimento.",
  },
];

export default function CartaoDeCreditoEmpresarialPage() {
  return (
    <FeaturePage
      href={HREF}
      title={TITLE}
      description={DESCRIPTION}
      eyebrow="Cartão de crédito"
      h1="Controle de cartão de crédito empresarial"
      definition="Controlar o cartão de crédito empresarial é registrar cada compra feita no cartão da empresa, saber em que fatura ela cai e acompanhar o pagamento dessa fatura. No Numin, a compra entra na fatura certa pela data e pelo dia de fechamento do cartão, e o pagamento sai da conta corrente da empresa, pronto para conciliar com o extrato."
      intro="Assinaturas, anúncios e ferramentas da equipe no cartão, sem a fatura virar uma surpresa no vencimento."
      image={{
        src: "/funcionalidades/cartao.webp",
        alt: "Fatura do cartão de crédito no Numin com limite, fechamento, vencimento, total, pago, restante e as compras do período",
        caption: "Fatura do cartão no Numin: fechamento e vencimento, total, pago e restante, e cada compra.",
      }}
      highlightsTitle="A fatura sob controle, do lançamento ao pagamento"
      highlights={[
        { icon: CalendarRange, title: "Compra na fatura certa", desc: "Pela data da compra e pelo dia de fechamento do cartão. Antes de salvar, você vê o mês da fatura e o vencimento." },
        { icon: Layers, title: "Parcelado em até 48x", desc: "Cada parcela cai na fatura do seu mês, com prévia de vencimento e valor antes de salvar." },
        { icon: ReceiptText, title: "Fatura mês a mês", desc: "Total, pago e restante, com a situação: Aberta, Fechada, Paga ou Paga Parcial." },
        { icon: Wallet, title: "Pagamento da fatura", desc: "Pague tudo ou parte, inclusive antes do vencimento, saindo da conta corrente que você escolher." },
        { icon: Undo2, title: "Estornos e cashback", desc: "Estorno, reembolso, chargeback e cashback abatem a fatura, e cada um aparece do jeito certo nos relatórios." },
        { icon: RefreshCcw, title: "Conciliação pelo pagamento", desc: "O débito da fatura no extrato da conta corrente é conciliado com o pagamento registrado no Numin." },
      ]}
      steps={[
        <>Cadastre o cartão com bandeira, últimos 4 dígitos, limite, dia de fechamento, dia de vencimento e a conta que costuma pagar a fatura.</>,
        <>Lance cada compra com a data, a categoria e, se for o caso, o número de parcelas. O Numin coloca cada uma na fatura certa.</>,
        <>Abra a fatura do mês para conferir as compras, o total e o que falta pagar. Estornos e cashback entram como crédito.</>,
        <>Pague a fatura escolhendo a conta corrente de origem. Quando o débito aparecer no extrato do banco, concilie com esse pagamento.</>,
      ]}
      faqs={FAQS}
      faqTitle="Perguntas sobre o cartão de crédito da empresa"
      related={[
        { href: "/contas-a-pagar-e-receber", title: "Contas a pagar e receber", desc: "As outras despesas e receitas da empresa, com vencimento e baixa." },
        { href: "/conciliacao-bancaria", title: "Conciliação bancária: o que é e como fazer", desc: "Como bater o extrato com o que foi lançado, inclusive o pagamento da fatura." },
        { href: "/dre", title: "DRE: o que é e como fazer", desc: "Onde as compras do cartão, os estornos e o cashback aparecem no resultado." },
        { href: "/centro-de-custo", title: "Centro de custo", desc: "Rateie as compras do cartão entre áreas, clientes ou projetos." },
      ]}
      ctaTitle="Tenha a fatura do cartão da empresa sob controle"
    />
  );
}
