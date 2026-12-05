import { Plug, RefreshCcw, BadgeCheck, ShieldCheck, CalendarCheck, CalendarClock } from "lucide-react";
import FeaturePage, { featureMetadata } from "@/components/FeaturePage";
import { AFTER_SYNC, goodToKnow } from "@/lib/integracoes";

// Tudo aqui precisa ser verdade no app, conferido no código em 05/12/2026:
// backend integracoes/bb.py (API Extratos v2, escopo só extrato-info, mTLS com
// o e-CNPJ cadastrado na aplicação do portal, chave da aplicação, até 5 anos
// para trás, só lançamento efetivado entra, sincroniza até ontem),
// routes/bank_integrations.py e o modal do app BankIntegrationModal.jsx (passo
// a passo do BB: gerente, Portal Developers BB, e-CNPJ com até 3 dias úteis,
// envio para produção assinado em até 30 dias; Client ID, Client Secret,
// developer_application_key, agência e conta sem dígito). Textos comuns em
// lib/integracoes.js. Mudou o sistema, mude aqui.

const HREF = "/integracao-banco-do-brasil";
const TITLE = "Integração Banco do Brasil: extrato e conciliação";
const DESCRIPTION =
  "Conecte a conta PJ do Banco do Brasil ao Numin pela API Extratos do BB, com o e-CNPJ da empresa, e traga o extrato para a conciliação bancária sem baixar arquivo.";

export const metadata = featureMetadata({ href: HREF, title: TITLE, description: DESCRIPTION });

const FAQS = [
  {
    q: "O que preciso pedir ao Banco do Brasil?",
    a: "O acesso à API de Extratos para a conta da empresa, contratado com o gerente. Depois, no Portal Developers BB, você cria uma aplicação com a API Extratos, cadastra o e-CNPJ da empresa e pede o envio para produção.",
  },
  {
    q: "Por que o extrato chega só até ontem?",
    a: "No dia corrente, os lançamentos do Banco do Brasil ainda não estão fechados e podem mudar. Por isso o Numin busca o extrato até ontem, e os de hoje entram na sincronização do dia seguinte.",
  },
  {
    q: "A integração consegue fazer transferências ou pagamentos?",
    a: "Não. O Numin usa só a permissão de consulta de extrato do BB. A integração não tem como movimentar dinheiro.",
  },
  {
    q: "Lançamentos futuros ou em processamento entram no extrato?",
    a: "Não. Só entram os lançamentos efetivados. Os futuros e os em processamento ainda podem mudar e ficam de fora até se efetivarem.",
  },
  {
    q: "De quanto tempo para trás vem o extrato?",
    a: "A API do Banco do Brasil alcança até cinco anos para trás. O Numin sugere como data de início o dia seguinte ao último OFX importado, para nada entrar duas vezes.",
  },
];

export default function IntegracaoBancoDoBrasilPage() {
  return (
    <FeaturePage
      href={HREF}
      title={TITLE}
      description={DESCRIPTION}
      eyebrow="Integração bancária"
      h1="Integração com o Banco do Brasil para conciliar o extrato"
      definition="A integração com o Banco do Brasil liga a conta PJ do BB ao Numin pela API Extratos do banco, para o extrato chegar ao sistema sem baixar arquivo. No Numin, o administrador cadastra as credenciais da aplicação criada no Portal Developers BB e o e-CNPJ da empresa e, a cada sincronização, as transações efetivadas até ontem entram na conciliação bancária."
      intro="Sem senha do banco e sem OFX para baixar toda semana."
      image={{
        src: "/funcionalidades/conciliacao.webp",
        height: 1163,
        alt: "Tela de conciliação do Numin com as transações do extrato e as sugestões de correspondência para confirmar",
        caption: "As transações do Banco do Brasil entram na conciliação do Numin, com as sugestões para confirmar.",
      }}
      highlightsTitle="Como é a integração com o Banco do Brasil"
      highlights={[
        { icon: Plug, title: "API Extratos do BB", desc: "A conexão usa a API oficial de extratos do Banco do Brasil, com a aplicação da sua empresa no Portal Developers BB." },
        { icon: BadgeCheck, title: "e-CNPJ da empresa", desc: "O mesmo certificado A1 cadastrado na aplicação do portal, em .pfx com senha ou em .crt e .key." },
        { icon: ShieldCheck, title: "Só consulta", desc: "A integração usa só a permissão de consulta de extrato. Não movimenta dinheiro." },
        { icon: CalendarClock, title: "Até ontem", desc: "No dia corrente os lançamentos do BB ainda podem mudar: o extrato vem até ontem e só com lançamentos efetivados." },
        { icon: RefreshCcw, title: "Extrato com um clique", desc: "Clique em Sincronizar e as transações novas entram na conciliação, sem arquivo." },
        { icon: CalendarCheck, title: "Sem lançamento em dobro", desc: "A data de início sugerida é o dia seguinte ao último OFX importado. O que já está no Numin não entra de novo." },
      ]}
      stepsIntro="A maior parte é feita uma vez só, com o banco e no Portal Developers BB."
      steps={[
        <>Com o gerente do Banco do Brasil, contrate o acesso à API de Extratos para a conta da empresa.</>,
        <>No Portal Developers BB (developers.bb.com.br), crie uma aplicação, adicione a API Extratos e cadastre o certificado e-CNPJ (A1) da empresa. O processamento leva até 3 dias úteis.</>,
        <>Peça o envio para produção. Os representantes da empresa assinam no portal ou no BB Digital PJ em até 30 dias.</>,
        <>No Numin, abra a conta e clique em Conectar banco. Preencha o Client ID, o Client Secret e a developer_application_key da aplicação, a agência e a conta sem o dígito, envie o mesmo e-CNPJ (.pfx com a senha, ou .crt e .key) e escolha a partir de que data o extrato vem pela API.</>,
        <>Clique em Testar conexão para conferir e, depois, em Sincronizar sempre que quiser trazer o extrato para a conciliação.</>,
      ]}
      sections={[
        {
          id: "o-que-precisa",
          title: "O que você precisa para conectar",
          items: [
            "O acesso à API de Extratos contratado com o gerente do Banco do Brasil.",
            "Uma aplicação no Portal Developers BB com a API Extratos, já em produção, e o Client ID, o Client Secret e a developer_application_key dela.",
            "O certificado e-CNPJ (A1) da empresa, o mesmo cadastrado na aplicação.",
            "A agência e a conta, sem o dígito.",
            "Ser administrador da empresa no Numin.",
          ],
        },
        AFTER_SYNC,
        goodToKnow("Banco do Brasil", [
          "O Numin mostra quando o e-CNPJ vence e avisa 30 dias antes. Ao renovar, cadastre o novo certificado também na aplicação do Portal Developers BB.",
        ]),
      ]}
      faqs={FAQS}
      faqTitle="Perguntas sobre a integração com o Banco do Brasil"
      related={[
        { href: "/conciliacao-bancaria", title: "Conciliação bancária: o que é e como fazer", desc: "O passo a passo para bater o extrato com os lançamentos." },
        { href: "/integracao-banco-inter", title: "Integração com o Banco Inter", desc: "Extrato da conta PJ do Inter pela API oficial." },
        { href: "/integracao-sicoob", title: "Integração com o Sicoob", desc: "Extrato da conta corrente Sicoob pela API oficial." },
        { href: "/seguranca", title: "Segurança no Numin", desc: "Como o Numin fala com o seu banco e protege os seus dados." },
      ]}
      ctaTitle="Concilie o extrato do Banco do Brasil sem baixar arquivo"
    />
  );
}
