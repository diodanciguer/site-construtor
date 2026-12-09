/**
 * CONFIGURAÇÃO CENTRAL DO SITE
 * -------------------------------------------------------------------
 * Edite apenas este arquivo para personalizar o nome do seu sogro,
 * número do WhatsApp, cidade, textos e fotos das obras!
 */

export const siteConfig = {
  // Nome exibido no cabeçalho, título e rodapé
  nomeMarca: "Jorge Construtor",
  subtituloMarca: "Construção Civil & Acabamentos",
  nomeResponsavel: "Jorge",

  // WhatsApp no formato internacional: 55 + DDD + número (apenas dígitos)
  whatsappNumero: "5511999999999",
  whatsappExibicao: "(11) 99999-9999",
  whatsappMensagemPadrao:
    "Olá! Vi o seu site e gostaria de solicitar um orçamento para uma obra.",

  // Localização e atendimento
  cidadeRegiao: "São Paulo e Região",
  horarioAtendimento: "Seg a Sáb • 07h às 18h",

  // Números de destaque na capa
  destaques: [
    { valor: "+15 anos", label: "de experiência em obras" },
    { valor: "100%", label: "acabamento fino e alinhado" },
    { valor: "Direto", label: "orçamento rápido no WhatsApp" },
  ],
};

/**
 * Gera o link direto do WhatsApp com mensagem pré-preenchida.
 */
export function getWhatsAppUrl(mensagem?: string): string {
  const texto = encodeURIComponent(
    mensagem || siteConfig.whatsappMensagemPadrao
  );
  return `https://wa.me/${siteConfig.whatsappNumero}?text=${texto}`;
}

export interface BeforeAfterItem {
  id: string;
  titulo: string;
  categoria: string;
  local: string;
  descricao: string;
  imagemAntes: string;
  imagemDepois: string;
  mensagemWhatsApp: string;
}

export const antesEDepois: BeforeAfterItem[] = [
  {
    id: "piso-porcelanato-sala",
    titulo: "Assentamento de Porcelanato Grande Formato",
    categoria: "Pisos & Acabamento",
    local: "Sala integrada • 65 m²",
    descricao:
      "Do contrapiso bruto ao porcelanato acetinado nivelado a laser com rejunte fino, pintura e acabamento de teto.",
    imagemAntes: "/images/antes-piso.jpg",
    imagemDepois: "/images/depois-piso.jpg",
    mensagemWhatsApp:
      "Olá! Gostei muito do antes e depois do assentamento de porcelanato no seu site. Quero um orçamento parecido!",
  },
  {
    id: "construcao-fachada-residencial",
    titulo: "Construção e Acabamento de Fachada",
    categoria: "Construção Residencial",
    local: "Casa térrea completa • 140 m²",
    descricao:
      "Da alvenaria e estrutura até o reboco fino, revestimento em pedra natural, porta pivotante e calçada acabada.",
    imagemAntes: "/images/antes-fachada.jpg",
    imagemDepois: "/images/depois-fachada.jpg",
    mensagemWhatsApp:
      "Olá! Vi o antes e depois da construção da fachada no seu site e gostaria de conversar sobre uma obra.",
  },
];

export interface ServicoItem {
  titulo: string;
  descricao: string;
  itens: string[];
  icone: "casa" | "piso" | "reforma" | "acabamento";
  mensagemWhatsApp: string;
}

export const servicos: ServicoItem[] = [
  {
    titulo: "Construção de Casas",
    descricao:
      "Execução completa da sua casa do zero, da fundação e estrutura até a entrega pronta para morar.",
    itens: [
      "Fundação, alvenaria e lajes",
      "Telhados e impermeabilização",
      "Acompanhamento de ponta a ponta",
    ],
    icone: "casa",
    mensagemWhatsApp:
      "Olá! Quero fazer um orçamento para construção de casa.",
  },
  {
    titulo: "Pisos e Porcelanatos",
    descricao:
      "Assentamento preciso com niveladores, cortes limpos em 45° e alinhamento perfeito em áreas internas e externas.",
    itens: [
      "Porcelanatos grandes formatos",
      "Cerâmicas, pisos amadeirados e pedras",
      "Contrapiso nivelado e rejunte fino",
    ],
    icone: "piso",
    mensagemWhatsApp:
      "Olá! Preciso de orçamento para assentamento de piso/porcelanato.",
  },
  {
    titulo: "Reformas e Áreas Gourmet",
    descricao:
      "Transformamos ambientes antigos em espaços modernos, funcionais e valorizados com obra organizada.",
    itens: [
      "Áreas gourmet e churrasqueiras",
      "Reforma completa de banheiros e cozinhas",
      "Ampliações e alterações de planta",
    ],
    icone: "reforma",
    mensagemWhatsApp:
      "Olá! Gostaria de um orçamento para reforma residencial.",
  },
  {
    titulo: "Acabamento Fino",
    descricao:
      "Cuidado nos detalhes que fazem diferença no visual e na durabilidade da casa.",
    itens: [
      "Reboco, massa fina e revestimentos",
      "Fachadas modernas e muros",
      "Instalação de portas, janelas e bancadas",
    ],
    icone: "acabamento",
    mensagemWhatsApp:
      "Olá! Quero conversar sobre serviços de acabamento para minha obra.",
  },
];

export interface ObraItem {
  id: string;
  titulo: string;
  categoria: "Construção" | "Pisos" | "Reformas";
  local: string;
  detalhe: string;
  imagem: string;
  mensagemWhatsApp: string;
}

export const obrasRealizadas: ObraItem[] = [
  {
    id: "casa-moderna-completa",
    titulo: "Residência Contemporânea Completa",
    categoria: "Construção",
    local: "Obra completa • 185 m²",
    detalhe: "Construção do zero com fachada moderna, pedra natural e piso externo.",
    imagem: "/images/hero-casa.jpg",
    mensagemWhatsApp:
      "Olá! Vi a Residência Contemporânea no seu portfólio e quero pedir um orçamento.",
  },
  {
    id: "porcelanato-sala-integrada",
    titulo: "Porcelanato Acetinado em Sala Integrada",
    categoria: "Pisos",
    local: "Assentamento e acabamento • 65 m²",
    detalhe: "Nivelamento completo de contrapiso e porcelanato de grande formato sem desnível.",
    imagem: "/images/depois-piso.jpg",
    mensagemWhatsApp:
      "Olá! Vi o trabalho de porcelanato na sala integrada e quero um orçamento para o meu piso.",
  },
  {
    id: "area-gourmet-porcelanato",
    titulo: "Área Gourmet com Piso Amadeirado",
    categoria: "Reformas",
    local: "Construção e acabamento • 42 m²",
    detalhe: "Churrasqueira em alvenaria, bancada em granito e porcelanato tipo madeira.",
    imagem: "/images/obra-gourmet.jpg",
    mensagemWhatsApp:
      "Olá! Adorei a Área Gourmet do seu site e gostaria de fazer um orçamento.",
  },
  {
    id: "fachada-pedra-madeira",
    titulo: "Fachada Moderna em Pedra e Madeira",
    categoria: "Construção",
    local: "Revestimento e fachada • 140 m²",
    detalhe: "Acabamento externo completo com revestimento em pedra natural e calçada.",
    imagem: "/images/depois-fachada.jpg",
    mensagemWhatsApp:
      "Olá! Gostei da fachada em pedra e madeira do seu portfólio. Podemos conversar?",
  },
];
