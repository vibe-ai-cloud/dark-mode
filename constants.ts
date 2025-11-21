import { QuizQuestion } from './types';

export const REDIRECT_URL = "https://pay.cakto.com.br/C36tpf6?affiliate=LnonnauW";

export const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "O que fez você clicar nesse quiz hoje?",
    options: [
      { text: "Tô cansado de não saber por onde começar.", value: "lost" },
      { text: "Quero aprender a ganhar dinheiro com internet, mas estou perdido.", value: "money" },
      { text: "Sinto que estou ficando pra trás.", value: "fomo" },
    ]
  },
  {
    id: 2,
    question: "Hoje, qual é a sua maior dificuldade no digital?",
    options: [
      { text: "Eu não sei viralizar nada.", value: "traffic" },
      { text: "Não sei como criar uma marca forte.", value: "branding" },
      { text: "Ninguém me leva a sério.", value: "authority" },
    ]
  },
  {
    id: 3,
    question: "Você sente que já caiu em promessas falsas da internet?",
    options: [
      { text: "Sim, já perdi dinheiro com cursos.", value: "scammed" },
      { text: "Quase caí, mas fiquei com medo.", value: "skeptical" },
      { text: "Acho que tô sendo enganado diariamente.", value: "aware" },
    ],
    context: {
      title: "A REALIDADE DO MERCADO",
      description: "Eu (Pedro) já perdi mais de R$ 1.700 em cursos que eram golpes antes de criar minhas 3 empresas."
    }
  },
  {
    id: 4,
    question: "Seja sincero… quanto você realmente sabe sobre branding?",
    options: [
      { text: "Nada.", value: "none" },
      { text: "Quase nada.", value: "low" },
      { text: "Só o básico do básico.", value: "basic" },
    ]
  },
  {
    id: 5,
    question: "O que você quer construir nos próximos meses?",
    options: [
      { text: "Uma marca forte.", value: "brand" },
      { text: "Uma empresa real.", value: "company" },
      { text: "Minha própria identidade no digital.", value: "identity" },
    ],
    context: {
      title: "QUEM É PEDRO?",
      description: "Fundador de 3 marcas: VIBE (IA), PedroShoes e PETER (Branding). No mercado desde 2017."
    }
  },
  {
    id: 6,
    question: "Você sente que está desperdiçando seu tempo na internet?",
    options: [
      { text: "Demais.", value: "high_waste" },
      { text: "Um pouco.", value: "med_waste" },
      { text: "Sim, e ninguém nunca me ensinou nada.", value: "no_guide" },
    ]
  },
  {
    id: 7,
    question: "Você acredita que aprender com alguém que criou 3 empresas em 1 ano faz diferença?",
    options: [
      { text: "Totalmente.", value: "yes" },
      { text: "É exatamente o que eu procuro.", value: "match" },
      { text: "Prefiro alguém real do que alguém que só promete.", value: "real" },
    ],
    context: {
      title: "AUTORIDADE PRÁTICA",
      description: "Criei 3 empresas sólidas em menos de 1 ano. Tenho uma equipe com +30 profissionais hoje."
    }
  },
  {
    id: 8,
    question: "O que te impede hoje de criar seu próprio negócio?",
    options: [
      { text: "Falta de conhecimento.", value: "knowledge" },
      { text: "Falta de direção.", value: "direction" },
      { text: "Falta de alguém experiente pra me orientar.", value: "mentor" },
    ]
  },
  {
    id: 9,
    question: "Você sabia que 90% dos jovens estão comprando cursos que prometem riqueza e entregam só frustração?",
    options: [
      { text: "Já percebi isso.", value: "aware" },
      { text: "Eu fui um deles.", value: "victim" },
      { text: "Eu quero fugir disso.", value: "escape" },
    ]
  },
  {
    id: 10,
    question: "Se você tivesse acesso ao método que criou 3 empresas, você aplicaria?",
    options: [
      { text: "Com certeza.", value: "sure" },
      { text: "Eu faria tudo certinho.", value: "disciplined" },
      { text: "Eu só preciso do caminho certo.", value: "needs_path" },
    ]
  },
  {
    id: 11,
    question: "Você gostaria de fazer parte da comunidade com 2.100+ jovens sendo treinados para se tornarem CEOs?",
    options: [
      { text: "Sim, quero fazer parte disso.", value: "join" },
      { text: "Sim, eu quero essa oportunidade.", value: "opportunity" },
      { text: "Sim, quero crescer com quem realmente entrega.", value: "growth" },
    ],
    context: {
      title: "O IMPACTO",
      description: "Já somos 2.100+ alunos no mundo todo. 60% já criaram empresa. 20% estão criando agora."
    }
  },
  {
    id: 12,
    question: "Se você pudesse ter acesso a mentores, especialistas e 250GB de arquivos, isso ajudaria seu crescimento?",
    options: [
      { text: "Ajudaria muito.", value: "help" },
      { text: "Isso mudaria tudo.", value: "change" },
      { text: "É exatamente o que falta pra mim.", value: "missing_piece" },
    ],
    context: {
      title: "O ARSENAL",
      description: "Entrego 250GB de materiais, scripts, ferramentas e estratégias de viralização validadas."
    }
  },
  {
    id: 13,
    question: "Se você continuar como está, onde você acha que estará daqui 6 meses?",
    options: [
      { text: "No mesmo lugar.", value: "stagnant" },
      { text: "Sem dinheiro e sem rumo.", value: "broke" },
      { text: "Provavelmente frustrado.", value: "sad" },
    ]
  },
  {
    id: 14,
    question: "Você está realmente disposto a fazer o que 90% não fazem?",
    options: [
      { text: "Sim, estou pronto.", value: "ready" },
      { text: "Sim, só preciso da direção.", value: "guide" },
      { text: "Sim, quero ser diferente.", value: "different" },
    ]
  },
  {
    id: 15,
    question: "O G1 divulgou que até 2030 surgirão 48,2% mais jovens milionários. Você quer estar entre eles?",
    options: [
      { text: "Quero fazer parte desses 48,2%.", value: "join_stat" },
      { text: "Não quero ficar pra trás.", value: "fear" },
      { text: "Quero me tornar empresário.", value: "entrepreneur" },
    ]
  },
  {
    id: 16,
    question: "Agora é com você: você quer se tornar empresário e entrar para a comunidade DARK MODE PREMIUM ou quer continuar vivendo a mesma vida de sempre?",
    options: [
      { text: "Quero entrar na comunidade agora.", value: "conversion_now" },
      { text: "Quero me tornar empresário online.", value: "conversion_online" },
      { text: "Quero fazer parte dos 48,2%.", value: "conversion_stat" },
    ]
  }
];