// Textos comuns às páginas de integração bancária (/integracao-banco-inter,
// /integracao-sicoob, /integracao-banco-do-brasil). Conferidos no código do app
// em 05/12/2026:
// - backend routes/bank_integrations.py: só conta corrente; configurar é do
//   administrador (PUT require_role("admin")); testar e sincronizar, de
//   administrador e membro; aviso do certificado 30 dias antes de vencer;
//   data de início sugerida no dia seguinte à última linha do OFX.
// - backend integracoes/sincronizacao.py: a sincronização roda quando alguém
//   clica em Sincronizar (não há rotina automática); grava onde o OFX grava,
//   com a mesma proteção contra duplicata; busca de novo os 3 últimos dias.
// - backend segredos.py e o modal BankIntegrationModal.jsx: credenciais
//   cifradas, nunca exibidas; a integração só consulta extrato e saldo.
// - backend routes/reconciliation.py e frontend Reconciliation.jsx: sugestões
//   (reconciliation.py:896-952: só baixas já registradas na conta, mesmo valor
//   e até 15 dias, e transferências até 5 dias; lançamento em aberto só à mão,
//   em "Selecionar", que cria a baixa) de alta e média confiança confirmadas de uma vez, lançamento criado do
//   extrato com sugestão de categoria, uma linha com vários lançamentos (soma
//   exata) e vínculo com transferência.
// Mudou o sistema, mude aqui.

export const AFTER_SYNC = {
  id: "conciliacao",
  title: "O que acontece com o extrato",
  intro:
    "As transações que chegam do banco entram na conciliação bancária do Numin, no mesmo lugar do extrato importado por OFX.",
  items: [
    "O Numin compara cada transação com as baixas e transferências já registradas na conta (mesmo valor, data próxima) e sugere a correspondência. As sugestões de confiança alta e média podem ser confirmadas de uma vez. Um lançamento ainda em aberto pode ser escolhido à mão e recebe a baixa na hora.",
    "Transação sem lançamento, como uma tarifa, vira lançamento direto do extrato, com sugestão de categoria.",
    "Um recebimento que quita vários lançamentos é conciliado com todos eles, desde que a soma bata exatamente.",
    "Transferência entre as suas contas é vinculada à transferência cadastrada no Numin, sem inflar receitas e despesas.",
  ],
};

export function goodToKnow(banco, extras = []) {
  return {
    id: "bom-saber",
    title: "Bom saber",
    items: [
      `O extrato vem quando você clica em Sincronizar, na conta ou na conciliação. Administradores e membros podem sincronizar; só o administrador configura a integração.`,
      "Cada sincronização busca de novo os últimos dias para pegar o que o banco lançou com atraso. O que já estava no Numin não entra duas vezes.",
      `A integração só consulta extrato e saldo: não tem permissão para movimentar dinheiro. O Numin nunca pede a senha do internet banking do ${banco}.`,
      "O Client Secret, a chave da aplicação, o certificado e a chave privada ficam guardados cifrados e não aparecem de novo, nem para quem os cadastrou.",
      ...extras,
      "A integração vale para conta corrente. Para o período antes da data de início, ou para outros bancos, o extrato entra pelo arquivo OFX.",
    ],
  };
}
