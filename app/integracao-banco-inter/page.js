import { Plug, RefreshCcw, KeyRound, ShieldCheck, CalendarCheck, BellRing } from "lucide-react";
import FeaturePage, { featureMetadata } from "@/components/FeaturePage";
import { AFTER_SYNC, goodToKnow } from "@/lib/integracoes";

// Tudo aqui precisa ser verdade no app, conferido no código em 05/12/2026:
// backend integracoes/inter.py (API Banking do Inter, OAuth2 com certificado
// mTLS do próprio Inter, 12 meses, escopo extrato.read; consultas de até 90
// dias feitas em blocos; sem limite de quão longe voltar), routes/
// bank_integrations.py e o modal do app BankIntegrationModal.jsx (passo a
// passo do Inter, Client ID, Client Secret, .crt e .key, "Testar conexão"
// mostra o saldo disponível). Textos comuns em lib/integracoes.js.
// Mudou o sistema, mude aqui.

const HREF = "/integracao-banco-inter";
const TITLE = "Integração Banco Inter: extrato e conciliação";
const DESCRIPTION =
  "Conecte a conta PJ do Banco Inter ao Numin pela API oficial do banco e traga o extrato para a conciliação bancária sem baixar arquivo. Veja o que é preciso e como funciona.";

export const metadata = featureMetadata({ href: HREF, title: TITLE, description: DESCRIPTION });

const FAQS = [
  {
    q: "Preciso informar a senha do Inter?",
    a: "Não. A conexão usa as credenciais de uma integração criada por você no Internet Banking do Inter Empresas (Client ID, Client Secret, certificado e chave), com permissão só para consultar extrato e saldo. O Numin nunca pede a senha do internet banking.",
  },
  {
    q: "Onde gero as credenciais no Inter?",
    a: "No Internet Banking do Inter Empresas, em Soluções para sua empresa, Nova integração. Dê um nome, marque a permissão de consultar extrato e saldo e baixe o arquivo com o certificado (.crt) e a chave privada (.key). O Inter mostra também o Client ID e o Client Secret.",
  },
  {
    q: "Como o extrato chega ao Numin?",
    a: "Ele chega quando alguém da empresa clica em Sincronizar, na conta ou na conciliação. Na hora, o Numin busca no Inter as transações novas desde a última sincronização.",
  },
  {
    q: "Já importei OFX do Inter. Vai duplicar?",
    a: "Não, se a data de início da integração for depois do último OFX. O Numin sugere justamente o dia seguinte à última linha importada por OFX: antes dela o extrato continua vindo do arquivo, e a partir dela, da API.",
  },
  {
    q: "O que acontece quando o certificado do Inter vence?",
    a: "O certificado gerado pelo Inter vale 12 meses. O Numin mostra a data de vencimento e avisa quando faltam 30 dias. Gere um novo no Inter e troque na integração, sem perder o que já foi sincronizado.",
  },
];

export default function IntegracaoBancoInterPage() {
  return (
    <FeaturePage
      href={HREF}
      title={TITLE}
      description={DESCRIPTION}
      eyebrow="Integração bancária"
      h1="Integração com o Banco Inter para conciliar o extrato"
      definition="A integração com o Banco Inter liga a conta PJ do Inter ao Numin pela API oficial do banco, para o extrato chegar ao sistema sem baixar arquivo. No Numin, o administrador cadastra as credenciais geradas no Internet Banking do Inter Empresas e, a cada sincronização, as transações novas entram na conciliação bancária com sugestões de correspondência."
      intro="Sem senha do banco e sem OFX para baixar toda semana."
      image={{
        src: "/funcionalidades/conciliacao.webp",
        height: 1163,
        alt: "Tela de conciliação do Numin com as transações do extrato e as sugestões de correspondência para confirmar",
        caption: "As transações do Inter entram na conciliação do Numin, com as sugestões para confirmar.",
      }}
      highlightsTitle="Como é a integração com o Inter"
      highlights={[
        { icon: Plug, title: "API oficial do Inter", desc: "A conexão usa a API Banking do Inter, com o certificado que o próprio banco gera para a sua empresa." },
        { icon: KeyRound, title: "Sem senha do banco", desc: "Você cria a integração no Inter Empresas com permissão só de consultar extrato e saldo." },
        { icon: RefreshCcw, title: "Extrato com um clique", desc: "Clique em Sincronizar e as transações novas entram na conciliação, sem arquivo." },
        { icon: CalendarCheck, title: "Sem lançamento em dobro", desc: "A data de início sugerida é o dia seguinte ao último OFX importado. O que já está no Numin não entra de novo." },
        { icon: BellRing, title: "Aviso do certificado", desc: "O Numin mostra quando o certificado do Inter vence e avisa 30 dias antes." },
        { icon: ShieldCheck, title: "Credenciais cifradas", desc: "Client Secret, certificado e chave privada ficam guardados cifrados e não aparecem de novo na tela." },
      ]}
      stepsIntro="Uma parte é feita no Inter Empresas, outra no Numin."
      steps={[
        <>Tenha a conta corrente do Banco Inter cadastrada no Numin, com o banco Inter escolhido na conta.</>,
        <>No Internet Banking do Inter Empresas, abra Soluções para sua empresa, Nova integração. Dê um nome (por exemplo, Numin), marque a permissão de consultar extrato e saldo e baixe o arquivo com o certificado (.crt) e a chave privada (.key).</>,
        <>No Numin, abra a conta e clique em Conectar banco. Preencha o Client ID e o Client Secret que o Inter mostrou, envie o certificado e a chave e escolha a partir de que data o extrato vem pela API.</>,
        <>Clique em Testar conexão: o Numin confere as credenciais e mostra o saldo disponível no Inter.</>,
        <>Clique em Sincronizar sempre que quiser trazer o extrato. As transações novas aparecem na conciliação para conferir.</>,
      ]}
      sections={[
        {
          id: "o-que-precisa",
          title: "O que você precisa para conectar",
          items: [
            "Acesso ao Internet Banking do Inter Empresas, para criar a integração.",
            "O Client ID e o Client Secret da integração criada no Inter.",
            "O certificado (.crt) e a chave privada (.key) do arquivo que o Inter gera. Não é preciso e-CNPJ.",
            "Ser administrador da empresa no Numin.",
          ],
        },
        AFTER_SYNC,
        goodToKnow("Inter"),
      ]}
      faqs={FAQS}
      faqTitle="Perguntas sobre a integração com o Inter"
      related={[
        { href: "/conciliacao-bancaria", title: "Conciliação bancária: o que é e como fazer", desc: "O passo a passo para bater o extrato com os lançamentos." },
        { href: "/integracao-sicoob", title: "Integração com o Sicoob", desc: "Extrato da conta corrente Sicoob pela API oficial." },
        { href: "/integracao-banco-do-brasil", title: "Integração com o Banco do Brasil", desc: "Extrato da conta PJ do BB pela API Extratos." },
        { href: "/seguranca", title: "Segurança no Numin", desc: "Como o Numin fala com o seu banco e protege os seus dados." },
      ]}
      ctaTitle="Concilie o extrato do Inter sem baixar arquivo"
    />
  );
}
