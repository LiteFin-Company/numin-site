import { PieChart, Percent, ArrowLeftRight, FileBarChart, CircleHelp, ListFilter } from "lucide-react";
import FeaturePage, { featureMetadata } from "@/components/FeaturePage";

// Tudo aqui precisa ser verdade no app, conferido no código em 05/12/2026:
// backend CENTRO_DE_CUSTO_SPEC.md e routes/cost_centers.py (rateio por
// percentual que soma 100%, despesas e receitas, centro em uso não se exclui,
// desativa), routes/reports.py (/reports/cost-centers: despesa, créditos de
// cartão, receita, resultado e "não alocado", por ano ou geral); frontend
// TransactionList.jsx (campo Centro de custo e rateio no lançamento, "Adicionar
// novo centro de custo", filtro por centro na lista), CostCentersTab.jsx
// (cadastro com nome e ativo) e Reports.jsx (aba Centros de Custo, coluna
// "% da despesa"). Não há hierarquia de centros nem orçamento por centro.
// Mudou o sistema, mude aqui.

const HREF = "/centro-de-custo";
const TITLE = "Centro de custo: o que é e como fazer o rateio";
const DESCRIPTION =
  "Entenda o que é centro de custo e como ratear despesas e receitas por percentual no Numin, com o resultado de cada área, cliente ou projeto num relatório.";

export const metadata = featureMetadata({ href: HREF, title: TITLE, description: DESCRIPTION });

const FAQS = [
  {
    q: "O que é centro de custo?",
    a: "É uma divisão da empresa usada para separar despesas e receitas: uma área (Administrativo, Comercial), uma unidade, um cliente ou um projeto. Com os lançamentos separados por centro, dá para ver quanto cada parte custa e quanto rende.",
  },
  {
    q: "O que é rateio de despesas?",
    a: "É dividir um mesmo lançamento entre vários centros de custo. Por exemplo, o aluguel 60% no Administrativo e 40% no Comercial. No Numin, o rateio é por percentual e a soma tem que dar 100%.",
  },
  {
    q: "Posso usar centro de custo em receitas também?",
    a: "Sim. Despesas e receitas podem ser alocadas a centros de custo, e o relatório mostra a despesa, a receita e o resultado de cada um.",
  },
  {
    q: "E se eu pagar só parte de uma despesa rateada?",
    a: "O rateio é guardado em percentual, então o valor de cada centro acompanha o lançamento: se ele muda ou é pago em parte, cada centro continua com a sua fatia.",
  },
  {
    q: "O que acontece com os lançamentos sem centro de custo?",
    a: "Eles continuam valendo normalmente e aparecem no relatório na linha Não alocado. Assim o total do relatório sempre bate com o total da empresa.",
  },
];

export default function CentroDeCustoPage() {
  return (
    <FeaturePage
      href={HREF}
      title={TITLE}
      description={DESCRIPTION}
      eyebrow="Centro de custo"
      h1="Centro de custo: o que é e como fazer o rateio"
      definition="Centro de custo é uma divisão da empresa, como uma área, um cliente ou um projeto, usada para separar despesas e receitas e saber o resultado de cada parte. No Numin, cada lançamento pode ir para um centro ou ser rateado entre vários por percentual, e um relatório mostra a despesa, a receita e o resultado de cada centro."
      intro="Para a agência que quer saber se um cliente dá lucro, ou a consultoria que quer ver o custo de cada área."
      image={{
        src: "/funcionalidades/centro-custo.webp",
        alt: "Relatório por centro de custo no Numin com despesa, estornos e créditos, receita, resultado e percentual da despesa de cada centro",
        caption: "Relatório de centros de custo no Numin, com a linha Não alocado e o total.",
      }}
      highlightsTitle="Saiba o que cada parte da empresa custa e rende"
      highlights={[
        { icon: PieChart, title: "Centros do seu jeito", desc: "Crie os centros que fazem sentido para a empresa: áreas, clientes, projetos. Desative os que não usa mais." },
        { icon: Percent, title: "Rateio por percentual", desc: "Divida um lançamento entre vários centros. A soma tem que dar 100%, e o valor de cada parte aparece na hora." },
        { icon: ArrowLeftRight, title: "Despesas e receitas", desc: "Aloque os dois lados, para ver o resultado de cada centro e não só o custo." },
        { icon: FileBarChart, title: "Relatório por centro", desc: "Despesa, receita, resultado e a participação de cada centro na despesa, por ano ou no acumulado." },
        { icon: CircleHelp, title: "Não alocado à vista", desc: "O que ficou sem centro aparece numa linha própria, e o total do relatório fecha com o da empresa." },
        { icon: ListFilter, title: "Filtro nos lançamentos", desc: "Filtre as receitas e despesas por centro de custo para conferir o que entrou em cada um." },
      ]}
      steps={[
        <>Em Configurações, cadastre os centros de custo da empresa. Também dá para criar um centro novo direto do lançamento.</>,
        <>Ao lançar uma despesa ou receita, escolha o centro de custo. Se ela for de mais de um, abra o rateio e informe o percentual de cada centro.</>,
        <>Em Relatórios, na aba Centros de Custo, veja a despesa, a receita e o resultado de cada centro, por ano ou no geral.</>,
      ]}
      faqs={FAQS}
      faqTitle="Perguntas sobre centro de custo"
      related={[
        { href: "/dre", title: "DRE: o que é e como fazer", desc: "O resultado da empresa inteira, linha a linha." },
        { href: "/contas-a-pagar-e-receber", title: "Contas a pagar e receber", desc: "Os lançamentos que alimentam o relatório por centro." },
        { href: "/cartao-de-credito-empresarial", title: "Cartão de crédito empresarial", desc: "Compras no cartão também podem ser rateadas entre centros." },
        { href: "/fluxo-de-caixa", title: "Fluxo de caixa: previsto x realizado", desc: "Quando o dinheiro de cada centro entra e sai do caixa." },
      ]}
      ctaTitle="Descubra o resultado de cada área, cliente ou projeto"
    />
  );
}
