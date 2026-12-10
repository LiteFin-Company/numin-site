import {
  // Itens que existem no menu do sistema usam o mesmo ícone de lá (app/src/App.jsx).
  LayoutGrid, TrendingUp, TrendingDown, BookUser, Wallet, CreditCard, RefreshCcw, LineChart,
  Users, FileBarChart, ArrowLeftRight, PieChart, ShieldCheck,
  Landmark, KeyRound, ScrollText, Scale, FileUp, Building2, Coins,
} from "lucide-react";

const TRIAL_DAYS = 7;

export const SITE = {
  name: "Numin",
  url: "https://www.numin.com.br",
  // Guia de marca v6: a tagline acompanha a logo; a assinatura de campanha é do site.
  tagline: "Controle financeiro inteligente",
  signature: "Seus números, inteligentes.",
  appUrl: "https://app.numin.com.br",
  // ?cadastro abre o app direto na tela de criar conta
  signupUrl: "https://app.numin.com.br/?cadastro",
  email: "contato@numin.com.br",
  trialDays: TRIAL_DAYS,
  // Preencha com o ID do Formspree (formspree.io/f/XXXX -> "XXXX"); vazio = usa mailto
  formspree: "",
  // Link de agendamento da conversa com os fundadores (ex.: Cal.com, Google
  // Agenda). Vazio = nenhum botão "Conversar com os fundadores" aparece.
  meetingUrl: "",
};

// Linha de confiança, repetida sob os botões de criar conta.
export const TRUST_LINE = `${TRIAL_DAYS} dias grátis · sem cartão · cancele quando quiser, sem multa`;
// No topo da home o botão já diz "Testar 7 dias grátis", então a linha não repete o prazo.
export const TRUST_LINE_SEM_PRAZO = "Sem cartão · cancele quando quiser, sem multa";

// Quem faz o Numin (seção da home). A seção só aparece com pelo menos um item.
// Forma de cada item:
//   {
//     name: "Nome Sobrenome",
//     role: "Cofundador, produto",           // papel na empresa
//     photo: "/fundadores/nome.webp",        // arquivo em public/, quadrado
//     bio: "Um parágrafo curto, em primeira pessoa ou terceira.",
//   }
// Não preencha com nada inventado: nomes, fotos e textos vêm do Rafael.
export const FOUNDERS = [];

// Empresas que usam o Numin (faixa da home, logo abaixo do topo). Lista do Rafael (07/12/2026).
// Logos em public/clientes/, cortadas rente ao desenho. Largura e altura em px saem de uma
// mesma área (~5.100 px²): logo comprida fica mais baixa e logo compacta fica mais alta,
// para todas terem o mesmo peso visual. Logo nova: altura = √(5100 ÷ proporção).
export const CLIENTS = [
  { name: "RogaDX", src: "/clientes/rogadx.svg", width: 170, height: 30 },
  { name: "Doity", src: "/clientes/doity.svg", width: 108, height: 47 },
  { name: "Sua Formatura", src: "/clientes/sua-formatura.png", width: 214, height: 24 },
  { name: "Inite", src: "/clientes/inite.png", width: 160, height: 32 },
  { name: "Inovaxio", src: "/clientes/inovaxio.svg", width: 182, height: 28 },
];

// Oferta Parceiros Numin (early adopter): alguns meses grátis e depois preço fixo.
// As 10 vagas são reais (decisão do Rafael, 18/11/2026). Regra de 18/11/2026:
// 3 meses grátis a partir da contratação e depois R$ 49/mês no Profissional, sem
// reajuste enquanto a assinatura estiver ativa e sem interrupção. Acaba no
// cancelamento, na suspensão por falta de pagamento ou na troca de plano: as
// regras valem como nos Termos (app/termos/page.js, #oferta-parceiros), e o site
// não promete mais do que eles.
// Página e âncora das regras da oferta nos Termos de Uso.
const FOUNDER_OFFER_TERMS = "/termos#oferta-parceiros";
export const FOUNDER_OFFER = {
  name: "Parceiros Numin",
  plan: "Profissional",
  freeMonths: 3,
  price: "R$ 49",
  period: "/mês",
  original: "R$ 189",
  slots: 10,
  cta: "Quero ser parceiro",
  // O que o parceiro ganha e o que pedimos em troca (seção #parceiros).
  gains: ["Implantação feita por nós", "Canal direto com os fundadores", "Preço sem reajuste enquanto a assinatura estiver ativa"],
  terms: FOUNDER_OFFER_TERMS,
  ask: "Conversas rápidas com a nossa equipe sobre como você usa o Numin. A sua rotina ajuda a definir as próximas melhorias.",
};

// Formulário "Quero ser parceiro" (modal da seção #parceiros). As opções são
// as mesmas no modal e na validação da rota app/api/parceiros/route.js.
export const PARTNER_FORM = {
  teamSizes: ["1 a 5", "6 a 20", "21 a 50", "Mais de 50"],
  currentControl: ["Planilha", "Outro sistema", "Só o contador", "Ainda não controlo"],
  banks: ["Banco Inter", "Sicoob", "Banco do Brasil", "Outro"],
};

// Segurança (confiança sem prova social) — todas afirmações reais do produto
// Integração direta pela API oficial do banco (o app decide quem é integrável
// em frontend/src/components/BankIntegrationActions.jsx). Logos copiados de
// frontend/public/banks (nome do arquivo lá = ISPB).
export const BANK_INTEGRATIONS = [
  { name: "Banco Inter", logo: "/bancos/inter.svg", href: "/integracao-banco-inter" },
  { name: "Sicoob", logo: "/bancos/sicoob.svg", href: "/integracao-sicoob" },
  { name: "Banco do Brasil", logo: "/bancos/banco-do-brasil.svg", href: "/integracao-banco-do-brasil" },
];
export const OFX_FALLBACK = {
  icon: FileUp,
  name: "Qualquer outro banco",
  desc: "Importe o extrato OFX, que todo banco disponibiliza.",
};

// Cada item é um fato do produto, conferido no código do app (backend e
// frontend) em 18/11/2026. Não acrescente hospedagem, backup, certificação ou
// teste de invasão sem conferir antes. Mudou o sistema, mude aqui.
export const SECURITY = [
  { icon: Coins, title: "Cada centavo exato", short: "Valores calculados em centavos inteiros, sem arredondamento perdido na soma." },
  { icon: ScrollText, title: "Toda mudança registrada", short: "Pagamentos, faturas, conciliação e lançamentos ficam na auditoria com o valor de antes e o de depois, quem fez e quando." },
  { icon: Building2, title: "Empresas isoladas", short: "Os dados de cada empresa ficam separados dos de qualquer outra." },
  { icon: Landmark, title: "Sem a senha do seu banco", short: "Conexão pela API oficial do banco ou pelo extrato OFX. O Numin nunca pede a senha do internet banking." },
  { icon: Users, title: "Cada pessoa no seu papel", short: "Administrador, membro ou visualizador. O contador entra como visualizador: vê tudo e não altera nada." },
  { icon: KeyRound, title: "Acesso protegido", short: "Senhas guardadas em hash, e-mail confirmado no cadastro e HTTPS em todo o sistema." },
  { icon: Scale, title: "LGPD", short: "Política de privacidade pública e um canal direto para exercer seus direitos.", href: "/privacidade" },
];

// Links com "/" na frente para funcionarem também fora da home.
export const NAV = [
  { label: "Funcionalidades", href: "/#funcionalidades" },
  { label: "Integrações", href: "/#integracoes" },
  { label: "Segurança", href: "/#seguranca" },
  { label: "Planos", href: "/#precos" },
  { label: "Conteúdo", href: "/conteudo" },
];

// Páginas de conteúdo (SEO) e documentos legais — rodapé e sitemap.
export const CONTENT_PAGES = [
  { label: "Todos os conteúdos", href: "/conteudo" },
  { label: "Conciliação bancária", href: "/conciliacao-bancaria" },
  { label: "Fluxo de caixa", href: "/fluxo-de-caixa" },
  { label: "DRE", href: "/dre" },
];

// Coluna "Produto" do rodapé: âncoras das seções da home.
export const FOOTER_PRODUCT = [
  { label: "Funcionalidades", href: "/#funcionalidades" },
  { label: "Integrações bancárias", href: "/#integracoes" },
  { label: "Conexão via MCP", href: "/conexao-mcp" },
  { label: "Segurança", href: "/seguranca" },
  { label: "Parceiros Numin", href: "/#parceiros" },
  { label: "Planos e preços", href: "/#precos" },
];

// Páginas de funcionalidade (SEO, fase 2, lote A): uma por busca de quem procura
// sistema. Alimentam o rodapé (coluna "Recursos"), o sitemap e o llms.txt.
// `updated` é a data real da última mudança da página (sitemap).
export const FEATURE_PAGES = [
  {
    label: "Contas a pagar e receber",
    href: "/contas-a-pagar-e-receber",
    desc: "Despesas e receitas com vencimento, parcelas, recorrência e baixa total ou parcial.",
    updated: "2026-12-05",
  },
  {
    label: "Cartão de crédito empresarial",
    href: "/cartao-de-credito-empresarial",
    desc: "Compras na fatura certa, fatura com fechamento e vencimento, estornos e pagamento da fatura.",
    updated: "2026-12-05",
  },
  {
    label: "Centro de custo",
    href: "/centro-de-custo",
    desc: "Rateio de despesas e receitas por percentual e relatório do resultado de cada centro.",
    updated: "2026-12-05",
  },
  {
    label: "Integração com o Banco Inter",
    href: "/integracao-banco-inter",
    desc: "Extrato da conta PJ do Inter pela API oficial do banco, pronto para conciliar.",
    updated: "2026-12-05",
  },
  {
    label: "Integração com o Sicoob",
    href: "/integracao-sicoob",
    desc: "Extrato da conta corrente Sicoob pela API oficial, com o e-CNPJ da empresa.",
    updated: "2026-12-05",
  },
  {
    label: "Integração com o Banco do Brasil",
    href: "/integracao-banco-do-brasil",
    desc: "Extrato da conta PJ do Banco do Brasil pela API Extratos, pronto para conciliar.",
    updated: "2026-12-05",
  },
  {
    label: "Planilha ou sistema financeiro",
    href: "/planilha-ou-sistema-financeiro",
    desc: "O que a planilha não faz e quando vale trocar por um sistema financeiro.",
    updated: "2026-12-05",
  },
];

// Páginas por segmento (SEO, fase 2, lote B): "Sistema financeiro para…".
// Mesmo molde das de funcionalidade (components/FeaturePage.jsx). O rótulo é
// curto porque fica sob o título "Para quem" no rodapé.
export const SEGMENT_PAGES = [
  {
    label: "Agências",
    href: "/para-agencias",
    desc: "Fees recorrentes, projetos em parcelas, ferramentas no cartão e o resultado de cada cliente.",
    updated: "2026-12-06",
  },
  {
    label: "Software houses",
    href: "/para-software-houses",
    desc: "Mensalidades de sustentação, projetos por etapa e o custo de cada projeto.",
    updated: "2026-12-06",
  },
  {
    label: "Consultorias",
    href: "/para-consultorias",
    desc: "Projetos por etapa, recibos, centro de custo por cliente e acesso para o contador.",
    updated: "2026-12-06",
  },
];

export const LEGAL_PAGES = [
  { label: "Termos de Uso", href: "/termos" },
  { label: "Política de Privacidade", href: "/privacidade" },
];

// Funcionalidades do produto (seção da home): lista à esquerda e, ao
// selecionar, título, texto e o print da tela (public/funcionalidades/*.webp,
// capturados no sistema com dados fictícios). O que varia por plano está em PLANS.
// `href` (opcional): página com mais detalhes, ligada no painel da funcionalidade.
export const FEATURES = [
  {
    icon: LayoutGrid,
    label: "Dashboard",
    title: "O pulso do negócio numa tela.",
    desc: "Saldo de hoje, vencidos, o que vence nos próximos dias, caixa projetado e o desempenho do ano, num relance.",
    image: "/funcionalidades/dashboard.webp",
    alt: "Dashboard do Numin com saldo, vencidos, caixa projetado e desempenho do ano",
  },
  {
    icon: TrendingDown,
    label: "Contas a pagar",
    href: "/contas-a-pagar-e-receber",
    title: "Nenhum pagamento esquecido.",
    desc: "Lance despesas com vencimento, categoria e fornecedor, com parcelamento e recorrência. Dê baixa total ou parcial e veja na hora o que está em aberto ou atrasado.",
    image: "/funcionalidades/pagar.webp",
    alt: "Lista de despesas do mês no Numin com vencimentos, valores e status",
  },
  {
    icon: TrendingUp,
    label: "Contas a receber",
    href: "/contas-a-pagar-e-receber",
    title: "Saiba o que vai entrar no caixa.",
    desc: "Acompanhe as receitas por cliente, com mensalidades recorrentes, projetos parcelados e o status de cada recebimento.",
    image: "/funcionalidades/receber.webp",
    alt: "Lista de receitas do mês no Numin por cliente e status",
  },
  {
    icon: Wallet,
    label: "Contas e saldos",
    title: "Todos os saldos em um só lugar.",
    desc: "Contas correntes, carteiras e cartões da empresa lado a lado, com o saldo de cada uma e o total consolidado.",
    image: "/funcionalidades/contas.webp",
    alt: "Contas da empresa no Numin com saldos e cartão de crédito",
  },
  {
    icon: CreditCard,
    label: "Cartão de crédito",
    href: "/cartao-de-credito-empresarial",
    title: "A fatura do cartão sob controle.",
    desc: "Compras lançadas no mês certo, fatura com fechamento e vencimento, limite e o pagamento direto da conta da empresa.",
    image: "/funcionalidades/cartao.webp",
    alt: "Fatura do cartão de crédito no Numin com as compras do período",
  },
  {
    icon: ArrowLeftRight,
    label: "Transferências",
    title: "Dinheiro entre contas, sem confusão.",
    desc: "Registre transferências entre as contas da empresa sem inflar receitas e despesas. Os saldos das duas contas se ajustam na hora.",
    image: "/funcionalidades/transferencias.webp",
    alt: "Transferências entre contas no Numin com origem, destino e valor",
  },
  {
    icon: RefreshCcw,
    label: "Conciliação bancária",
    href: "/conciliacao-bancaria",
    title: "O extrato batido em minutos.",
    desc: "Importe o extrato ou receba direto do banco. O Numin sugere a correspondência de cada transação e você confirma tudo de uma vez.",
    image: "/funcionalidades/conciliacao.webp",
    alt: "Tela de conciliação do Numin com sugestões de alta confiança para confirmar",
  },
  {
    icon: LineChart,
    label: "Fluxo de caixa",
    title: "Enxergue o caixa antes de faltar.",
    desc: "Previsto e realizado mês a mês, por categoria, para antecipar sobras e faltas e planejar com segurança.",
    image: "/funcionalidades/fluxo.webp",
    alt: "Fluxo de caixa do Numin com gráfico mensal e tabela por categoria",
  },
  {
    icon: FileBarChart,
    label: "Relatórios e DRE",
    title: "Saiba se está dando lucro.",
    desc: "DRE gerencial com previsto, realizado e variação, além de relatórios por cliente, fornecedor e centro de custo.",
    image: "/funcionalidades/relatorios.webp",
    alt: "DRE do Numin com receitas, deduções e despesas por linha",
  },
  {
    icon: PieChart,
    label: "Centro de custo",
    href: "/centro-de-custo",
    title: "Saiba o que cada área custa e rende.",
    desc: "Distribua receitas e despesas entre centros de custo, com rateio por percentual, e compare o resultado de cada um.",
    image: "/funcionalidades/centro-custo.webp",
    alt: "Relatório por centro de custo no Numin com despesa, receita e resultado",
  },
  {
    icon: BookUser,
    label: "Clientes e fornecedores",
    title: "Cadastro único de contatos.",
    desc: "Clientes, fornecedores, sócios e funcionários num só cadastro, ligado aos lançamentos e aos relatórios.",
    image: "/funcionalidades/contatos.webp",
    alt: "Cadastro de contatos do Numin com clientes e fornecedores",
  },
  {
    icon: ShieldCheck,
    label: "Equipe e permissões",
    title: "Cada pessoa no seu papel.",
    desc: "Convide a equipe e o contador como administrador, membro ou visualizador. Cada um acessa só o que deve, com trilha de auditoria.",
    image: "/funcionalidades/equipe.webp",
    alt: "Membros e convites da organização no Numin com papéis de acesso",
  },
];

// Planos por tamanho de equipe (até 2 / 5 / 15 membros). Controle financeiro
// completo em todos os planos; Conexão via MCP no Profissional e no Avançado;
// API pública só no Avançado. Valores ilustrativos.
export const PLANS = [
  {
    name: "Essencial",
    price: "R$ 89",
    priceAnnual: "R$ 74",
    period: "/mês",
    tagline: "Para a empresa que está organizando o financeiro.",
    features: [
      "Até 2 membros",
      "1 conta com integração bancária",
      "Controle financeiro completo",
      "Centro de custo, relatórios e auditoria",
      "Suporte por e-mail",
    ],
    cta: "Começar agora",
    highlight: false,
  },
  {
    name: "Profissional",
    price: "R$ 189",
    priceAnnual: "R$ 158",
    period: "/mês",
    tagline: "Para equipes que trabalham o financeiro juntas.",
    features: [
      "Até 5 membros",
      "Até 3 contas com integração bancária",
      "Tudo do Essencial",
      { text: "Conexão via MCP com Claude e ChatGPT", href: "/conexao-mcp" },
      "Suporte por e-mail",
    ],
    cta: "Assinar Profissional",
    highlight: true,
  },
  {
    name: "Avançado",
    price: "R$ 389",
    priceAnnual: "R$ 324",
    period: "/mês",
    tagline: "Para operações maiores, conectadas a outros sistemas.",
    features: [
      "Até 15 membros",
      "Integração bancária ilimitada",
      "Tudo do Profissional",
      { text: "Conexão via MCP com Claude e ChatGPT", href: "/conexao-mcp" },
      "API pública",
      "Suporte prioritário",
    ],
    cta: "Assinar Avançado",
    highlight: false,
  },
];

// Organização (empresa) a mais, com os mesmos recursos e limites do plano.
export const ORG_ADDON = { Essencial: "R$ 49", Profissional: "R$ 79", Avançado: "R$ 129" };

export const FAQ = [
  { q: "Preciso de cartão de crédito para testar?", a: `Não. Você cria a conta, usa o controle financeiro completo por ${TRIAL_DAYS} dias sem cadastrar cartão e só assina se fizer sentido.` },
  { q: "O Numin conecta direto com o meu banco?", a: "Com Banco Inter, Sicoob e Banco do Brasil, sim: a conta da empresa se conecta pela API oficial do banco e o extrato vem direto do banco com um clique, sem baixar arquivo (1 conta no Essencial, até 3 no Profissional e ilimitadas no Avançado). Com qualquer outro banco, você baixa o arquivo OFX e importa no Numin. Nos dois casos o sistema sugere as correspondências e você só confirma. Não pedimos a senha do seu banco em momento nenhum." },
  { q: "O Numin emite nota fiscal ou boleto?", a: "Não. O Numin cuida do controle financeiro — contas a pagar e a receber, conciliação, fluxo de caixa e relatórios. A emissão fiscal continua no seu emissor de notas ou com a sua contabilidade." },
  { q: "O Numin substitui meu contador?", a: "Não substitui: organiza. Você entrega ao contador um financeiro fechado, com DRE e exportação em CSV quando precisar — e pode dar acesso a ele como visualizador, que vê tudo sem alterar nada." },
  { q: "Qual a diferença entre os planos?", a: "O controle financeiro completo está em todos os planos. O que muda é o tamanho da equipe (2, 5 ou 15 membros), quantas contas têm integração bancária direta (1, até 3 ou ilimitadas) e as conexões: a conexão via MCP entra a partir do Profissional e a API pública, no Avançado." },
  { q: "O Numin serve para mais de uma empresa?", a: "Sim. Cada plano inclui uma organização, e você pode adicionar outras na mesma conta por R$ 49, R$ 79 ou R$ 129 por mês, conforme o plano. Cada organização adicional tem os mesmos recursos e limites do plano." },
  {
    q: "O que é a conexão via MCP?",
    a: "É a forma de conectar o Numin ao Claude ou ao ChatGPT pelo MCP (Model Context Protocol). Conectado, o assistente de IA consulta saldos, contas a vencer e lançamentos da sua empresa e, se você permitir, lança receitas e despesas e dá baixa. Está incluída nos planos Profissional e Avançado.",
    link: { href: "/conexao-mcp", label: "Veja como conectar" },
  },
  { q: "Posso cancelar quando quiser?", a: "Sim, sem multa. Antes de cancelar, exporte em CSV os lançamentos, o fluxo de caixa, a DRE e a conciliação. Depois do fim da assinatura, os dados ainda ficam disponíveis por 30 dias para exportação." },
  {
    q: "O que é o programa Parceiros Numin?",
    a: `São ${FOUNDER_OFFER.slots} vagas para empresas que querem começar com a gente. O parceiro usa o plano ${FOUNDER_OFFER.plan} grátis por ${FOUNDER_OFFER.freeMonths} meses e depois paga ${FOUNDER_OFFER.price}${FOUNDER_OFFER.period}, sem reajuste enquanto a assinatura estiver ativa e sem interrupção. A implantação é feita pela nossa equipe e há um canal direto com os fundadores. Em troca, pedimos conversas rápidas sobre como você usa o Numin.`,
    link: { href: FOUNDER_OFFER_TERMS, label: "Veja as regras da oferta nos Termos de Uso" },
  },
  { q: "Meus dados ficam seguros?", a: "Sim. Senhas guardadas em hash, permissões por papel conferidas no servidor, dados de cada empresa isolados e uma trilha de auditoria com quem mudou o quê, quando, e o valor de antes e o de depois. O tratamento dos dados segue a LGPD, como descrito na nossa Política de Privacidade." },
];
