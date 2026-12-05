import { Plug, RefreshCcw, BadgeCheck, ShieldCheck, CalendarCheck, BellRing } from "lucide-react";
import FeaturePage, { featureMetadata } from "@/components/FeaturePage";
import { AFTER_SYNC, goodToKnow } from "@/lib/integracoes";

// Tudo aqui precisa ser verdade no app, conferido no código em 05/12/2026:
// backend integracoes/sicoob.py (API de Conta Corrente v4, mTLS com o e-CNPJ
// ICP-Brasil do próprio cooperado, escopo só cco_consulta, extrato limitado
// aos três meses anteriores, número da conta obrigatório), integracoes/
// provedores.py (cooperativas Sicoob reconhecidas também pelo nome do banco),
// integracoes/sincronizacao.py (trecho que o banco não fornece mais vira aviso
// para importar o OFX), routes/bank_integrations.py e o modal do app
// BankIntegrationModal.jsx (passo a passo do Sicoob; .pfx com senha ou .crt e
// .key; a senha do .pfx não é guardada). Textos comuns em lib/integracoes.js.
// Mudou o sistema, mude aqui.

const HREF = "/integracao-sicoob";
const TITLE = "Integração com o Sicoob para conciliar o extrato";
const DESCRIPTION =
  "Conecte a conta corrente Sicoob ao Numin pela API oficial de Conta Corrente, com o e-CNPJ da empresa, e traga o extrato para a conciliação bancária sem baixar arquivo.";

export const metadata = featureMetadata({ href: HREF, title: TITLE, description: DESCRIPTION });

const FAQS = [
  {
    q: "Por que o Sicoob pede o e-CNPJ da empresa?",
    a: "É uma exigência do Sicoob: a API de Conta Corrente só aceita o certificado digital ICP-Brasil (e-CNPJ A1) emitido para o próprio cooperado titular da conta. O Numin usa esse certificado só para consultar extrato e saldo.",
  },
  {
    q: "A integração consegue fazer transferências ou pagamentos?",
    a: "Não. O Numin pede ao Sicoob só a permissão de consulta de extrato e saldo. Mesmo com o e-CNPJ guardado, a integração não tem como movimentar dinheiro.",
  },
  {
    q: "Funciona com a minha cooperativa?",
    a: "A integração usa a API de Conta Corrente do Sicoob, a mesma para as cooperativas do sistema. No Numin, a conta é reconhecida como Sicoob pelo banco escolhido no cadastro da conta.",
  },
  {
    q: "De quanto tempo para trás vem o extrato?",
    a: "O Sicoob fornece pela API só os três meses anteriores. Por isso a data de início da integração não pode ser mais antiga do que isso; o período anterior entra pelo arquivo OFX. Se a conta ficar muito tempo sem sincronizar, o Numin avisa qual trecho o banco não fornece mais, para você importar o OFX só desses dias.",
  },
  {
    q: "A senha do certificado fica guardada?",
    a: "Não. A senha do arquivo .pfx é usada no envio e não é guardada. O certificado fica guardado cifrado e nunca é exibido.",
  },
];

export default function IntegracaoSicoobPage() {
  return (
    <FeaturePage
      href={HREF}
      title={TITLE}
      description={DESCRIPTION}
      eyebrow="Integração bancária"
      h1="Integração com o Sicoob para conciliar o extrato"
      definition="A integração com o Sicoob liga a conta corrente da empresa no Sicoob ao Numin pela API oficial de Conta Corrente, para o extrato chegar ao sistema sem baixar arquivo. No Numin, o administrador cadastra o Client ID do aplicativo criado no Portal Developers do Sicoob e o e-CNPJ da empresa e, a cada sincronização, as transações novas entram na conciliação bancária."
      intro="Sem senha do banco e sem OFX para baixar toda semana."
      image={{
        src: "/funcionalidades/conciliacao.webp",
        height: 1163,
        alt: "Tela de conciliação do Numin com as transações do extrato e as sugestões de correspondência para confirmar",
        caption: "As transações do Sicoob entram na conciliação do Numin, com as sugestões para confirmar.",
      }}
      highlightsTitle="Como é a integração com o Sicoob"
      highlights={[
        { icon: Plug, title: "API oficial do Sicoob", desc: "A conexão usa a API de Conta Corrente do Sicoob, autorizada pelo responsável pela conta." },
        { icon: BadgeCheck, title: "e-CNPJ da empresa", desc: "O certificado A1 da própria empresa, em .pfx com senha ou em .crt e .key." },
        { icon: ShieldCheck, title: "Só consulta", desc: "O Numin pede ao Sicoob só a permissão de consultar extrato e saldo. Não movimenta dinheiro." },
        { icon: RefreshCcw, title: "Extrato com um clique", desc: "Clique em Sincronizar e as transações novas entram na conciliação, sem arquivo." },
        { icon: CalendarCheck, title: "Sem lançamento em dobro", desc: "A data de início sugerida é o dia seguinte ao último OFX importado. O que já está no Numin não entra de novo." },
        { icon: BellRing, title: "Aviso do certificado", desc: "O Numin mostra quando o e-CNPJ vence e avisa 30 dias antes." },
      ]}
      stepsIntro="Uma parte é feita no Sicoob, outra no Numin."
      steps={[
        <>Tenha em mãos o certificado digital e-CNPJ (A1) da empresa titular da conta e a conta corrente do Sicoob cadastrada no Numin.</>,
        <>No Portal Developers do Sicoob (developers.sicoob.com.br), crie um aplicativo para a API de Conta Corrente, informando a conta e a parte pública do certificado. Copie o Client ID gerado.</>,
        <>No App Sicoob ou no Sicoobnet Empresarial, o responsável pela conta aprova em Transações pendentes, Autorização para uso de APIs.</>,
        <>No Numin, abra a conta e clique em Conectar banco. Preencha o Client ID e o número da conta corrente, envie o e-CNPJ (.pfx com a senha, ou .crt e .key) e escolha a partir de que data o extrato vem pela API.</>,
        <>Clique em Testar conexão para conferir e, depois, em Sincronizar sempre que quiser trazer o extrato para a conciliação.</>,
      ]}
      sections={[
        {
          id: "o-que-precisa",
          title: "O que você precisa para conectar",
          items: [
            "O certificado e-CNPJ (A1) da empresa titular da conta, emitido para o próprio cooperado.",
            "Um aplicativo criado no Portal Developers do Sicoob para a API de Conta Corrente, e o Client ID dele.",
            "A aprovação do responsável pela conta no App Sicoob ou no Sicoobnet Empresarial.",
            "O número da conta corrente no Sicoob.",
            "Ser administrador da empresa no Numin.",
          ],
        },
        AFTER_SYNC,
        goodToKnow("Sicoob", [
          "O Sicoob fornece pela API só os três meses anteriores. O que for mais antigo entra pelo OFX.",
        ]),
      ]}
      faqs={FAQS}
      faqTitle="Perguntas sobre a integração com o Sicoob"
      related={[
        { href: "/conciliacao-bancaria", title: "Conciliação bancária: o que é e como fazer", desc: "O passo a passo para bater o extrato com os lançamentos." },
        { href: "/integracao-banco-inter", title: "Integração com o Banco Inter", desc: "Extrato da conta PJ do Inter pela API oficial." },
        { href: "/integracao-banco-do-brasil", title: "Integração com o Banco do Brasil", desc: "Extrato da conta PJ do BB pela API Extratos." },
        { href: "/seguranca", title: "Segurança no Numin", desc: "Como o Numin fala com o seu banco e protege os seus dados." },
      ]}
      ctaTitle="Concilie o extrato do Sicoob sem baixar arquivo"
    />
  );
}
