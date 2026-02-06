import { 
  Scale, 
  ShieldAlert, 
  Users, 
  Briefcase, 
  Building2, 
  Landmark, 
  FileText, 
  Gavel,
  Home,
  FileCheck,
  Vote
} from 'lucide-react';
import { ServiceItem, FAQItem, NavLink, TestimonialItem } from './types';

// Company Info
export const COMPANY_NAME = "ADV. Rubens Ferreira de Carvalho Barbosa";
export const WHATSAPP_NUMBER = "554497644248";
export const WHATSAPP_NUMBER_SECONDARY = "556993914842";
export const CONTACT_EMAIL = "contato@advrubensbarbosa.com.br";
export const YEAR = "2026";

// Social Media Links
export const SOCIAL_LINKS = {
  INSTAGRAM: "https://www.instagram.com/rubensferreiradecarvalhobarbosa",
  TIKTOK: "https://www.tiktok.com/@rubens.ferreira.d694",
  YOUTUBE: "https://www.youtube.com/@rubensferreiradecarvalho-o5n",
  FACEBOOK: "https://www.facebook.com/rubens.rubens.33483"
};

// Navigation
export const NAV_LINKS: NavLink[] = [
  { label: 'Início', href: '#hero' },
  { label: 'Serviços', href: '#solucoes' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'FAQ', href: '#faq' },
];

// Services
export const SERVICES: ServiceItem[] = [
  { 
    icon: Scale, 
    title: "Direito Civil",
    description: "Atuação estratégica na resolução de conflitos contratuais, responsabilidade civil e indenizações, focada na proteção do seu patrimônio e na garantia dos direitos da personalidade."
  },
  { 
    icon: ShieldAlert, 
    title: "Direito Criminal",
    description: "Defesa técnica especializada e acompanhamento em inquéritos e processos, garantindo o estrito cumprimento do devido processo legal e o sigilo absoluto das informações."
  },
  { 
    icon: FileText, 
    title: "Execução de Pena",
    description: "Atuação jurídica voltada ao acompanhamento da fase de execução penal, quando a pessoa já está cumprindo pena. Inclui análise do processo de execução, pedidos de progressão de regime, remição de pena, livramento condicional e demais benefícios previstos em lei, sempre com ética, responsabilidade e atenção individualizada ao caso."
  },
  { 
    icon: Briefcase, 
    title: "Direito Trabalhista",
    description: "Assessoria consultiva e contenciosa para garantia de direitos, cálculos rescisórios precisos e defesa em reclamações, buscando o equilíbrio nas relações de trabalho."
  },
  { 
    icon: Users, 
    title: "Direito de Família",
    description: "Condução humanizada de divórcios, guarda, pensão alimentícia e partilhas, priorizando o bem-estar dos envolvidos e a resolução consensual sempre que possível."
  },
  { 
    icon: Landmark, 
    title: "Direito Previdenciário",
    description: "Análise minuciosa para concessão e revisão de benefícios, além de planejamento previdenciário para assegurar a melhor aposentadoria conforme a legislação vigente."
  },
  { 
    icon: Building2, 
    title: "Direito Bancário",
    description: "Revisão técnica de contratos, análise de juros e defesa administrativa ou judicial contra cobranças indevidas, visando a proteção da sua saúde financeira."
  },
  { 
    icon: Briefcase, 
    title: "Direito Empresarial",
    description: "Consultoria preventiva, elaboração de contratos e blindagem jurídica para empresas, minimizando riscos operacionais e potencializando o crescimento seguro do negócio."
  },
  { 
    icon: Users, 
    title: "Direito do Consumidor",
    description: "Defesa assertiva contra práticas abusivas, negativação indevida e vícios em produtos ou serviços, buscando a justa reparação e o respeito ao Código de Defesa do Consumidor."
  },
  { 
    icon: Gavel, 
    title: "Direito Público",
    description: "Atuação em concursos públicos, casos de improbidade administrativa e relações com a administração pública, defendendo o cidadão contra arbitrariedades estatais."
  },
  { 
    icon: Vote, 
    title: "Direito Eleitoral",
    description: "Atuação jurídica voltada à consultoria, orientação e defesa em matérias eleitorais, incluindo registros de candidatura, propaganda eleitoral, prestações de contas, ações eleitorais e assessoria preventiva, sempre com ética, responsabilidade e estrita observância da legislação vigente."
  },
  { 
    icon: Home, 
    title: "Regularização de Imóveis",
    description: "Assessoria completa em usucapião, adjudicação compulsória e regularização documental, garantindo a segurança jurídica e a valorização da sua propriedade."
  },
  { 
    icon: FileCheck, 
    title: "Inventários e Compliance",
    description: "Planejamento sucessório, condução de inventários judiciais e extrajudiciais com agilidade, e estruturação de conformidade legal para evitar passivos futuros."
  },
];

// Benefits
export const BENEFITS = [
  "Atendimento humano e empático",
  "Comunicação clara e sem juridiquês",
  "Atuação em todo o território nacional",
  "Consultas online e presenciais",
  "Total confidencialidade e discrição",
  "Acompanhamento próximo e estratégico"
];

// FAQ
export const FAQS: FAQItem[] = [
  {
    question: "Atende clientes em todo o Brasil?",
    answer: "Sim, com atendimento online e presencial. Nossa estrutura digital permite suporte completo independente da sua localização."
  },
  {
    question: "Posso falar diretamente pelo WhatsApp?",
    answer: "Sim, de forma rápida e segura. Nossa equipe monitora o canal para garantir agilidade no primeiro contato."
  },
  {
    question: "Atende pessoas físicas e jurídicas?",
    answer: "Sim, atuamos com estratégias personalizadas tanto para proteção individual quanto para segurança empresarial."
  },
  {
    question: "A primeira consulta é cobrada?",
    answer: "Depende da complexidade do caso. Entre em contato para uma pré-análise onde explicaremos nossa política de honorários com total transparência."
  },
  {
    question: "O atendimento é sigiloso?",
    answer: "Absolutamente. O sigilo advogado-cliente é um pilar sagrado da nossa atuação e garantido por lei."
  },
  {
    question: "Como acompanho meu processo?",
    answer: "Oferecemos relatórios periódicos e mantemos um canal de comunicação aberto para atualizações constantes."
  },
  {
    question: "Quanto tempo demora um processo?",
    answer: "Os prazos variam conforme o judiciário e a complexidade. Trabalhamos com agilidade administrativa para evitar esperas desnecessárias."
  },
  {
    question: "Vocês fazem contratos e acordos extrajudiciais?",
    answer: "Sim. Sempre priorizamos a solução mais rápida e segura, o que muitas vezes ocorre via acordos e mediação extrajudicial."
  }
];

// Testimonials (Placeholders)
export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Carlos Mendes",
    context: "Regularização de Imóvel",
    videoPlaceholder: "https://picsum.photos/id/1012/400/600"
  },
  {
    name: "Mariana Souza",
    context: "Direito de Família",
    videoPlaceholder: "https://picsum.photos/id/1027/400/600"
  },
  {
    name: "Roberto Campos",
    context: "Assessoria Empresarial",
    videoPlaceholder: "https://picsum.photos/id/1005/400/600"
  }
];