---
title: "Conciliação bancária: os 5 erros que travam o fechamento do mês"
description: "Os erros de conciliação bancária que mais atrasam o fechamento do mês na pequena empresa de serviços, e como evitar cada um, do saldo inicial às transferências."
date: 2027-01-06
category: Guia prático
icon: conciliacao
faq:
  - q: "Quanto tempo deveria levar a conciliação bancária?"
    a: "Depende do volume, mas conciliando toda semana são poucos minutos por conta: as linhas são poucas e você ainda lembra de onde veio cada uma. O que faz a conciliação levar dias é deixar o mês inteiro para o final."
  - q: "Posso criar um lançamento de ajuste para zerar a diferença?"
    a: "Evite. O ajuste esconde o erro em vez de corrigir: a diferença continua existindo em algum lançamento, só que agora ninguém sabe qual. Procure a linha do extrato sem lançamento ou o lançamento sem linha no extrato."
  - q: "Um PIX pagou várias notas do mesmo cliente. Como concilio?"
    a: "Concilie a linha do extrato com todos os lançamentos que ela pagou. A soma dos lançamentos precisa ser exatamente o valor da linha; se não for, falta um lançamento ou o cliente pagou a mais ou a menos."
  - q: "Transferência entre contas da empresa é receita ou despesa?"
    a: "Nenhuma das duas. É dinheiro que muda de lugar dentro da empresa. Registre como transferência, para ela aparecer nas duas contas sem mexer no resultado."
  - q: "Importei o mesmo extrato duas vezes. E agora?"
    a: "No Numin, as linhas que já estão na conta não entram de novo: o arquivo OFX traz um identificador para cada transação, e a importação pula as que já foram importadas."
---

A [conciliação bancária](/conciliacao-bancaria) é o que dá a certeza de que o financeiro bate com o banco. Quando ela trava, o fechamento do mês trava junto: o contador espera, o [fluxo de caixa](/fluxo-de-caixa) fica com um saldo que ninguém confia e a [DRE](/dre) sai atrasada.

Na maior parte das vezes, o problema não é falta de ferramenta. São cinco erros que se repetem em quase toda pequena empresa de serviços. Veja cada um e como evitar.

## 1. Deixar tudo para o fim do mês

Conciliar uma vez por mês parece economizar tempo, mas faz o contrário. No dia 30 o extrato tem dezenas de linhas, e metade delas você já não lembra o que é: um PIX de valor quebrado, uma tarifa que ninguém esperava, um recebimento sem identificação.

**Como evitar:** concilie toda semana. Com poucas linhas, cada uma se resolve em segundos, e o que está estranho aparece enquanto ainda dá para perguntar ao cliente ou ao banco. No fim do mês sobra só conferir o saldo.

## 2. Começar sem conferir o saldo inicial

Se o saldo do sistema no primeiro dia do mês já não bate com o do banco, nenhuma conciliação deste mês vai fechar. A diferença veio de antes e vai continuar ali, misturada com os erros novos.

**Como evitar:** antes de conciliar o mês, confira o saldo do sistema no início do período com o saldo do extrato na mesma data. Se não bater, resolva essa diferença primeiro, olhando o mês anterior. Só então siga para as linhas do mês.

## 3. Conciliar pelo valor, e não pelo lançamento certo

Dois clientes pagam R$ 3.500 na mesma semana. Entra um PIX de R$ 3.500 e ele é conciliado com o primeiro título de R$ 3.500 da lista. Pronto: um cliente aparece como pago sem ter pago, e o outro recebe uma cobrança de algo que já quitou.

O caso contrário também trava: um cliente paga três notas num PIX só. Procurar um lançamento com o valor exato do PIX não encontra nada, e a linha fica pendente.

**Como evitar:** antes de confirmar, olhe quem pagou (o nome na linha do extrato) e não só o valor. E quando uma linha paga vários lançamentos, concilie com todos eles juntos: a soma precisa dar exatamente o valor da linha.

## 4. Deixar tarifas e débitos de fora ou zerar com um ajuste

Tarifa do pacote, juros do cheque especial, IOF, débito automático de um seguro. São valores pequenos que ninguém lança, e no fim do mês a diferença entre o sistema e o banco é a soma deles.

A saída rápida é criar um lançamento de "ajuste" com o valor da diferença. O saldo fecha, mas o erro continua lá, escondido: a DRE fica sem a tarifa, o seguro some das despesas e a diferença do mês que vem começa do zero sem explicação.

**Como evitar:** cada linha do extrato sem lançamento vira um lançamento novo, com a categoria certa (tarifas bancárias, juros, seguros). Se a diferença não fecha, procure a linha que falta ou o lançamento que não aconteceu: um pagamento lançado como feito que não saiu, ou lançado duas vezes.

## 5. Tratar transferência e fatura do cartão como despesa

A empresa passa R$ 10.000 da conta corrente para a aplicação. Se isso entra como despesa, o mês parece R$ 10.000 pior do que foi. Se a outra ponta ainda entrar como receita, o lucro volta ao normal, mas receita e despesa ficam R$ 10.000 maiores do que foram, e a DRE deixa de mostrar o negócio de verdade.

O mesmo vale para o pagamento da fatura do cartão da empresa: as compras já foram lançadas uma a uma, e o pagamento da fatura não é uma despesa nova. Lançar a fatura também como despesa conta o mesmo gasto duas vezes (veja o [guia do cartão da empresa](/conteudo/cartao-de-credito-da-empresa)).

**Como evitar:** dinheiro que muda de conta dentro da empresa é **transferência**, não receita nem despesa. Registre a transferência: a saída de uma conta aparece como entrada na outra sem mexer no resultado. Depois concilie a linha do extrato de cada conta com ela.

## Um checklist para fechar o mês

1. **Todas as contas com o extrato do mês inteiro**, inclusive a conta que quase não se mexe.
2. **Saldo inicial conferido** em cada conta.
3. **Nenhuma linha pendente**: cada uma conciliada, transformada em lançamento ou, se não tem nada a ver com o financeiro da empresa, marcada para ignorar (anote o motivo à parte).
4. **Lançamentos dados como pagos que não estão no extrato** investigados: falhou, foi agendado ou está duplicado?
5. **Saldo final do sistema igual ao do banco** em cada conta. Esse é o sinal de que o mês está fechado e pode ir para o contador.

## Como o Numin ajuda a fechar a conciliação

- **O extrato chega sem digitar**: com a integração do Inter, Sicoob ou Banco do Brasil configurada, pela API oficial com um clique em Sincronizar; de qualquer banco, importando o arquivo OFX. Linha que já está na conta não entra de novo.
- **Sugestões para conciliar**: quando já existe um lançamento pago com o mesmo valor e data próxima, a linha do extrato ganha uma sugestão, com o grau de confiança (alta, média ou baixa). As de confiança alta e média podem ser confirmadas de uma vez, depois de revisar.
- **Uma linha pode pagar vários lançamentos**: você escolhe os lançamentos e o Numin só concilia quando a soma é exatamente o valor da linha. Sem tolerância e sem linha de ajuste.
- **O que faltou lançar é criado na própria tela**, a partir da linha do extrato, com a categoria sugerida a partir de lançamentos parecidos, quando houver.
- **Transferência entre contas** é conciliada com a transferência registrada, sem virar receita nem despesa; aplicação e resgate da aplicação vinculada podem ser criados direto da linha do extrato. Linha que não tem a ver com o financeiro da empresa pode ser ignorada, e conciliação errada pode ser desfeita.
- **Saldo do banco e saldo do sistema lado a lado**, para ver na hora se o mês fechou, e a conciliação do mês exportada em CSV. Veja mais em [integração com Inter, Sicoob e Banco do Brasil: o extrato com um clique](/conteudo/conciliacao-automatica-inter-sicoob-banco-do-brasil).
