/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, Neighborhood, FAQItem } from './types';

export const SERVICES: Service[] = [
  {
    id: 'documentos',
    title: 'Entrega de Documentos',
    iconName: 'FileText',
    description: 'Transporte ágil de contratos, propostas, relatórios e documentos confidenciais com protocolo de recebimento em mãos.',
    benefits: ['Protocolo digital assinado', 'Rastreio em tempo real', 'Entrega direta em mãos']
  },
  {
    id: 'cartorio',
    title: 'Serviços de Cartório',
    iconName: 'Building',
    description: 'Economize tempo da sua equipe. Fazemos serviços de autenticação, reconhecimento de firma, registros e trâmites cartorários.',
    benefits: ['Profissionais experientes em cartórios', 'Retorno imediato ao escritório', 'Segurança total de vias originais']
  },
  {
    id: 'banco',
    title: 'Serviços Bancários',
    iconName: 'CreditCard',
    description: 'Pagamento de guias urgentes, depósitos de cheques, custódia de documentos e outros serviços administrativos com absoluta descrição.',
    benefits: ['Seguro contra sinistros', 'Comprovante em tempo real no app ou WhatsApp', 'Absoluto sigilo profissional']
  },
  {
    id: 'urgentes',
    title: 'Coletas & Entregas Urgentes',
    iconName: 'Zap',
    description: 'Quando o tempo é o seu maior inimigo. Atendimento emergencial com coleta em até 20 minutos nas zonas atendidas.',
    benefits: ['Prioridade máxima na rota', 'Desvio dinâmico de trânsito', 'Atendimento direto WhatsApp']
  },
  {
    id: 'malotes',
    title: 'Malotes Empresariais',
    iconName: 'Briefcase',
    description: 'Contratos de transporte diário ou semanal de malotes entre filiais. Programação física de horários com custo-benefício otimizado.',
    benefits: ['Contrato mensal personalizado', 'Horários fixos com tolerância zero para atrasos', 'Descontos progressivos por volume']
  },
  {
    id: 'shoppings',
    title: 'E-commerce e Lojas',
    iconName: 'ShoppingBag',
    description: 'Envio rápido do estoque físico diretamente para shoppings, lojas ou clientes de e-commerce. Entrega no mesmo dia (Same-day delivery).',
    benefits: ['Aumento nas conversões de venda', 'Embalagens seguras para produtos', 'Integração ágil via link de pedido']
  },
  {
    id: 'predios',
    title: 'Condomínios e Prédios',
    iconName: 'Home',
    description: 'Atendimento direcionado para condomínios comerciais e residenciais com triagem cuidadosa e cumprimento de normas internas.',
    benefits: ['Entregador com uniforme e identificação', 'Cumprimento de regras de segurança rígidas', 'Baixo ruído e rapidez']
  }
];

export const NEIGHBORHOODS: Neighborhood[] = [
  {
    id: 'bras',
    name: 'Brás',
    basePrice: 12.0,
    averageTimeMinutes: 20,
    description: 'Polo de confecções. Coletas expressas próximas ao Largo do Brás e ruas de compras.'
  },
  {
    id: 'bom-retiro',
    name: 'Bom Retiro',
    basePrice: 14.0,
    averageTimeMinutes: 25,
    description: 'Área comercial têxtil. Coletas rápidas em lojas e fornecedores do vestuário.'
  },
  {
    id: '25-marco',
    name: '25 de Março',
    basePrice: 15.0,
    averageTimeMinutes: 30,
    description: 'Centro comercial de alta densidade. Motoboys altamente experientes no tráfego de pedestres.'
  },
  {
    id: 'republica',
    name: 'República',
    basePrice: 13.0,
    averageTimeMinutes: 20,
    description: 'Coração administrativo e de escritórios. Ideal para envios corporativos e cartórios.'
  },
  {
    id: 'se',
    name: 'Sé',
    basePrice: 13.0,
    averageTimeMinutes: 18,
    description: 'Sede jurídica de São Paulo. Ótimo para processos, assinaturas e fóruns.'
  },
  {
    id: 'bela-vista',
    name: 'Bela Vista',
    basePrice: 14.0,
    averageTimeMinutes: 22,
    description: 'Próximo à Av. Paulista. Atendimento ágil para clínicas, consultórios e polos corporativos.'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'Como funciona a precificação da DM Flash Logística?',
    answer: 'Nossos preços são calculados com base na distância entre os pontos de coleta e entrega, o nível de urgência selecionado e o tipo de serviço (por exemplo, serviços burocráticos de cartório exigem tempo adicional do motoboy no guichê, enquanto entregas rápidas de documentos são diretas e mais baratas).'
  },
  {
    question: 'Vocês atendem outras regiões fora do Centro de São Paulo?',
    answer: 'Sim! Embora nossa base operacional principal (localizada na Rua Barão de Limeira, 13 - Conjunto 312) seja focada no centro estratégico de São Paulo (Brás, Bom Retiro, Bela Vista, etc.), oferecemos entregas para TODA a Grande São Paulo com taxas competitivas sob consulta.'
  },
  {
    question: 'Como faço para pagar pela corrida?',
    answer: 'Aceitamos PIX (opção preferencial para agilidade), dinheiro no ato da coleta/entrega, ou faturamento quinzenal/mensal exclusivo para empresas parceiras mediante contrato prévio.'
  },
  {
    question: 'Os motoboys são identificados?',
    answer: 'Totalmente. Todos os nossos profissionais trabalham devidamente equipados, trajando vestuário adequado para o trânsito seguro e portando identificação clara, além de seguir todos os protocolos de triagem de prédios comerciais.'
  }
];
