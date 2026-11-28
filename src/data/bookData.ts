export interface ChapterItem {
  number: string;
  title: string;
  pages: string;
  epigraph: string;
  summary: string;
  exerciseTitle?: string;
  exercisePrompt?: string;
}

export interface VillainItem {
  number: string;
  title: string;
  description: string;
  remedy: string;
}

export interface DayPlanItem {
  day: number;
  title: string;
  action: string;
}

export interface WeekPlan {
  id: 'semana1' | 'semana2' | 'semana3';
  label: string;
  daysRange: string;
  title: string;
  focus: string;
  days: DayPlanItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  before: string;
  change: string;
  outcome: string;
}

export const CAKTO_CHECKOUT_URL =
  (import.meta.env.VITE_CAKTO_CHECKOUT_URL ?? '').trim() ||
  'https://pay.cakto.com.br/ik4ysc8_1386847';

export const BOOK_SPECS = [
  {
    value: '11 Capítulos',
    label: 'Do ponto zero ao plano completo de rotina e retorno',
  },
  {
    value: '10 Exercícios',
    label: 'Práticas guiadas para preencher no caderno antes de avançar',
  },
  {
    value: '21 Dias',
    label: 'Sequência gradual dividida em 3 semanas + tabela imprimível',
  },
  {
    value: '45 Páginas',
    label: 'Edição digital direta ao ponto, diagramada para leitura serena',
  },
];

export const SILENT_VILLAINS: VillainItem[] = [
  {
    number: '01',
    title: 'O excesso de ambição inicial',
    description:
      'Na euforia do recomeço, tentamos acordar às cinco, treinar, meditar, ler e cortar telas na mesma semana. Na primeira dificuldade, deixamos tudo cair.',
    remedy: 'A solução não é desejar menos, é começar menor.',
  },
  {
    number: '02',
    title: 'A dependência da motivação',
    description:
      'Motivação é emoção, e emoções oscilam. Contar com ela para agir é como depender do clima para pagar as contas.',
    remedy: 'Quem constrói sobre rotina continua andando quando o entusiasmo vai embora.',
  },
  {
    number: '03',
    title: 'O pensamento do tudo ou nada',
    description:
      '“Falhei hoje, então estraguei tudo.” Um dia ruim é apenas um dia ruim; só vira abandono quando você o transforma em veredito.',
    remedy: 'O perfeccionismo é uma forma elegante de desistir. Nunca falhe duas vezes seguidas.',
  },
  {
    number: '04',
    title: 'O ambiente contra você',
    description:
      'Se o celular dorme ao alcance da mão e o primeiro estímulo da manhã é a notificação de alguém, o seu cenário vota contra os seus objetivos.',
    remedy: 'A inteligência está em desenhar uma vida que exija menos força de vontade.',
  },
];

export const CHAPTERS: ChapterItem[] = [
  {
    number: '00',
    title: 'Antes de começar',
    pages: 'p. 4–5',
    epigraph: 'Toda vida tem um capítulo em que o mais corajoso a fazer é virar a página.',
    summary:
      'Apresenta a tese central do livro: recomeçar não é um evento dramático de segunda-feira ou virada de ano, mas uma habilidade cotidiana que se treina no terceiro dia, quando a empolgação inicial já passou.',
    exerciseTitle: 'Como usar este livro',
    exercisePrompt:
      'Leia com um caderno por perto, faça os exercícios antes de avançar e adapte o tamanho da prática sem abandonar a intenção.',
  },
  {
    number: '01',
    title: 'O ponto zero',
    pages: 'p. 6–8',
    epigraph: 'Recomeçar não é voltar ao início. É começar de novo com tudo o que você já aprendeu.',
    summary:
      'Distingue quem começa (com esperança) de quem recomeça (com esperança e memória). Apresenta as três verdades sobre recomeçar e mostra como fazer um inventário honesto da vida atual sem culpa.',
    exerciseTitle: 'Exercício 1 — O mapa do ponto zero',
    exercisePrompt:
      'Avalie de 0 a 10 cinco áreas (corpo, mente, trabalho, relações e propósito) e descubra qual pequena mudança destrava mais leveza esta semana.',
  },
  {
    number: '02',
    title: 'Por que paramos',
    pages: 'p. 9–11',
    epigraph: 'O obstáculo raramente é a falta de vontade. Quase sempre é a falta de um sistema.',
    summary:
      'Mapeia os quatro vilões silenciosos que derrubam planos bem-intencionados e revela a “escada da desistência”, ensinando como interromper o abandono logo no primeiro degrau.',
    exerciseTitle: 'Exercício 2 — Meus padrões de abandono',
    exercisePrompt:
      'Analise duas tentativas passadas para identificar o dia exato, o contexto e o pensamento que convenceram você a parar.',
  },
  {
    number: '03',
    title: 'Identidade: quem você decide ser',
    pages: 'p. 12–14',
    epigraph: 'Toda mudança durável começa na resposta à pergunta: quem eu me tornei ao agir assim?',
    summary:
      'Explica o conceito de votos de identidade: cada pequena ação é uma evidência concreta que reescreve narrativas limitantes antigas não por afirmações vazias, mas por provas acumuladas.',
    exerciseTitle: 'Exercício 3 — Minha declaração de identidade',
    exercisePrompt:
      'Reescreva três histórias limitantes com honestidade e construa uma declaração prática para guiar os dias sem vontade.',
  },
  {
    number: '04',
    title: 'Disciplina: a liberdade que se constrói',
    pages: 'p. 15–17',
    epigraph: 'Disciplina não é prisão. É a ponte entre o que você deseja e o que você realiza.',
    summary:
      'Redefine disciplina como cuidado com o seu eu do futuro. Detalha os quatro pilares práticos (Clareza, Tamanho mínimo, Gatilho e Registro) além da poderosa regra dos cinco minutos.',
    exerciseTitle: 'Exercício 4 — Meu contrato de disciplina',
    exercisePrompt:
      'Defina três hábitos com versão mínima para dias difíceis, gatilho ancorado em rotina existente e forma de registro.',
  },
  {
    number: '05',
    title: 'O poder dos hábitos',
    pages: 'p. 18–20',
    epigraph: 'Você não sobe ao nível das suas metas. Você cai ao nível dos seus sistemas.',
    summary:
      'Desmonta o ciclo de quatro etapas (Sinal, Desejo, Resposta e Recompensa) e mostra como tornar bons hábitos óbvios, atraentes, fáceis e satisfatórios — substituindo hábitos nocivos em vez de apenas eliminá-los.',
    exerciseTitle: 'Exercício 5 — Desenhando um hábito',
    exercisePrompt:
      'Mapeie sinal, ajuste de ambiente, recompensa e substituto para um hábito que deseja criar e um que deseja reduzir.',
  },
  {
    number: '06',
    title: 'O silêncio que transforma: meditação',
    pages: 'p. 21–23',
    epigraph: 'Você não precisa parar de pensar. Precisa apenas aprender a não ser arrastado por cada pensamento.',
    summary:
      'Desmistifica a meditação como treino de atenção e cria uma pausa libertadora entre estímulo e reação. Traz o roteiro minuto a minuto da Meditação Matinal de 10 Minutos.',
    exerciseTitle: 'Exercício 6 — Meu canto de silêncio',
    exercisePrompt:
      'Prepare um ponto fixo em casa, defina gatilho pós-água e pratique ao menos 3 minutos diários por sete dias.',
  },
  {
    number: '07',
    title: 'Uma hora sem celular',
    pages: 'p. 24–27',
    epigraph: 'Quem governa a primeira e a última hora do dia governa, em grande parte, a própria vida.',
    summary:
      'O capítulo mais transformador da obra: como recuperar a autoria das extremidades do dia, invertendo a ordem do mundo reativo (“primeiro você, depois o mundo”) com guia prático para manhã e noite.',
    exerciseTitle: 'Exercício 7 — Meu pacto com as telas',
    exercisePrompt:
      'Defina horários fixos sem celular ao acordar e antes de dormir, onde o aparelho dormirá e quem precisa saber do combinado.',
  },
  {
    number: '08',
    title: 'Corpo, sono e energia',
    pages: 'p. 28–30',
    epigraph: 'A mente mais brilhante tem dificuldade de florescer num corpo que não é cuidado.',
    summary:
      'Trata o corpo como infraestrutura da disciplina: higiene do sono, movimento pequeno e constante, alimentação sem radicalismos e o modelo de conta bancária energética.',
    exerciseTitle: 'Exercício 8 — Meu extrato de energia',
    exercisePrompt:
      'Liste cinco “retiradas” e cinco “depósitos” da sua semana e faça uma troca concreta imediatamente.',
  },
  {
    number: '09',
    title: 'A rotina diária de evolução',
    pages: 'p. 31–33',
    epigraph: 'Uma vida extraordinária costuma ser construída por dias ordinários vividos com intenção.',
    summary:
      'Reúne todos os pilares em um esqueleto flexível dividido em Abertura (0–60 min), Desenvolvimento (blocos de foco e pausas) e Fechamento (60–0 min antes de dormir).',
    exerciseTitle: 'Exercício 9 — O balanço noturno de cinco perguntas',
    exercisePrompt:
      'Um ritual noturno de menos de cinco minutos para alinhar avanços, desvios, gratidão e a primeira ação do dia seguinte.',
  },
  {
    number: '10',
    title: 'Quando você cair de novo',
    pages: 'p. 34–36',
    epigraph: 'A questão nunca foi se você vai tropeçar. É quanto tempo leva para voltar.',
    summary:
      'Diferencia autocompaixão de autocomplacência e entrega o Protocolo do Retorno em 5 passos para retomar o trilho no mesmo dia sem esperar a próxima segunda-feira.',
    exerciseTitle: 'Exercício 10 — Minha carta de retorno',
    exercisePrompt:
      'Escreva agora, enquanto está lúcido e firme, uma carta curta para ler no dia inevitável em que tropeçar.',
  },
  {
    number: '11',
    title: 'Plano de transformação de 21 dias',
    pages: 'p. 37–44',
    epigraph: 'Vinte e um dias não mudam sua vida inteira, mas mudam a sua direção. E direção é tudo.',
    summary:
      'Um roteiro dia a dia em três semanas progressivas (Fundação, Consolidação e Transformação), acompanhado da tabela imprimível de 21 dias para manter a corrente viva.',
    exerciseTitle: 'Acompanhamento de 21 dias',
    exercisePrompt:
      'Marque diariamente Manhã sem tela, Meditação, Movimento e Noite sem tela — com a regra de ouro: nunca falhe duas vezes seguidas.',
  },
];

export const WEEKS_PLAN: WeekPlan[] = [
  {
    id: 'semana1',
    label: 'Semana 1',
    daysRange: 'Dias 1 a 7',
    title: 'Fundação: acordar com intenção',
    focus: 'Foco em remover atritos e instalar os dois hábitos-âncora: a manhã sem tela e a respiração.',
    days: [
      {
        day: 1,
        title: 'O mapa e o pacto',
        action:
          'Faça o Exercício 1 (mapa do ponto zero) e o Exercício 7 (pacto com as telas). Prepare o despertador e o ponto de carga do celular fora do quarto.',
      },
      {
        day: 2,
        title: 'Primeira manhã protegida',
        action: 'Levante-se sem tocar no celular. Beba água, abra a janela e fique 15 minutos em silêncio, sem tela.',
      },
      {
        day: 3,
        title: 'Respiração de 3 minutos',
        action: 'Mantenha a manhã sem tela e inclua 3 minutos de respiração consciente. À noite, faça o balanço de cinco perguntas.',
      },
      {
        day: 4,
        title: 'Meu canto de silêncio',
        action: 'Monte o seu espaço de meditação (Exercício 6). Medite 5 minutos.',
      },
      {
        day: 5,
        title: 'Noite sem tela: 30 min',
        action: 'À noite, desligue as telas 30 minutos antes de dormir. Leia algumas páginas em papel.',
      },
      {
        day: 6,
        title: 'Movimento suave',
        action: 'Inclua 10 minutos de alongamento ou caminhada após acordar. Mantenha a manhã sem tela e a meditação.',
      },
      {
        day: 7,
        title: 'Revisão da semana',
        action: 'Releia os registros. O que funcionou? O que travou? Ajuste um detalhe para a próxima semana e comemore a semana cumprida.',
      },
    ],
  },
  {
    id: 'semana2',
    label: 'Semana 2',
    daysRange: 'Dias 8 a 14',
    title: 'Consolidação: ampliar e proteger',
    focus: 'Foco em aumentar o tempo das práticas e proteger a hora sem celular no início e no fim do dia.',
    days: [
      {
        day: 8,
        title: 'Manhã completa: 1 hora',
        action: 'Chegue a 60 minutos sem celular ao acordar, ocupados com água, movimento, meditação e escrita de intenção.',
      },
      {
        day: 9,
        title: 'Meditação de 8 minutos',
        action: 'Utilize a prática guiada do Capítulo 6, em versão reduzida. Anote a palavra do dia.',
      },
      {
        day: 10,
        title: 'Contrato de disciplina',
        action: 'Faça o Exercício 4. Defina três hábitos, a versão mínima e o gatilho de cada um.',
      },
      {
        day: 11,
        title: 'Noite sem tela: 1 hora',
        action: 'Chegue a 60 minutos sem celular antes de dormir. Prepare o ambiente: luz baixa, banho morno, leitura.',
      },
      {
        day: 12,
        title: 'Ambiente a favor',
        action: 'Faça o Exercício 5 e reorganize o espaço: desinstale um aplicativo que rouba tempo e deixe visível o que ajuda.',
      },
      {
        day: 13,
        title: 'Extrato de energia',
        action: 'Faça o Exercício 8. Reduza uma “retirada” e aumente um “depósito” hoje.',
      },
      {
        day: 14,
        title: 'Revisão e carta',
        action: 'Escreva sua carta de retorno (Exercício 10). Revise a semana, ajuste o necessário e agradeça a si mesmo pelo compromisso.',
      },
    ],
  },
  {
    id: 'semana3',
    label: 'Semana 3',
    daysRange: 'Dias 15 a 21',
    title: 'Transformação: viver a nova identidade',
    focus: 'Foco em integrar as práticas à rotina completa e consolidar a identidade de quem recomeça.',
    days: [
      {
        day: 15,
        title: 'Rotina completa',
        action: 'Execute a rotina diária de evolução do Capítulo 9, com abertura, desenvolvimento e fechamento.',
      },
      {
        day: 16,
        title: 'Meditação de 10 minutos',
        action: 'Faça a prática guiada completa. Observe como a mente reage e como você retorna ao foco.',
      },
      {
        day: 17,
        title: 'Dia de foco profundo',
        action: 'Trabalhe em blocos de foco, sem notificações. Faça uma tarefa importante antes de abrir mensagens.',
      },
      {
        day: 18,
        title: 'Presença nas relações',
        action: 'Faça uma refeição ou conversa completa sem telas. Observe a qualidade do encontro.',
      },
      {
        day: 19,
        title: 'Declaração de identidade',
        action: 'Releia o Exercício 3. Reescreva a declaração com base nas evidências que você já acumulou.',
      },
      {
        day: 20,
        title: 'Dia de gratidão e ajustes',
        action: 'Escreva três páginas livres: o que mudou, o que descobriu e como quer continuar. Defina a sua rotina para os próximos 30 dias.',
      },
      {
        day: 21,
        title: 'O novo ponto de partida',
        action: 'Refaça o mapa do ponto zero e compare as notas. Escreva uma mensagem de reconhecimento para você e planeje a próxima etapa.',
      },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Rafael Mendes',
    role: 'Arquiteto, Curitiba',
    before: 'Eu começava rotinas de treino e leitura toda segunda-feira e desistia na quinta por tentar mudar cinco hábitos de uma vez.',
    change: 'Apliquei a versão mínima do Capítulo 4 e deixei o celular carregando fora do quarto durante as três semanas do plano.',
    outcome: 'Completei os 21 dias sem falhar duas vezes seguidas e hoje mantenho 45 minutos de manhã protegida antes de abrir e-mails.',
  },
  {
    name: 'Camila Vasconcelos',
    role: 'Coordenadora de Projetos, São Paulo',
    before: 'Acordava já respondendo mensagens no travesseiro e sentia que o dia me engolia antes das nove da manhã.',
    change: 'Usei o roteiro de meditação guiada de 10 minutos e o balanço noturno de cinco perguntas no meu caderno.',
    outcome: 'Na segunda semana meu sono estabilizou e recuperei clareza para conduzir entregas sem aquela urgência ansiosa constante.',
  },
  {
    name: 'Henrique Tavares',
    role: 'Engenheiro de Software, Belo Horizonte',
    before: 'Já tinha lido livros extensos sobre produtividade, mas travava toda vez que falhava um dia e abandonava o mês inteiro.',
    change: 'O Protocolo do Retorno do Capítulo 10 e a Carta de Retorno tiraram o peso do perfeccionismo quando tive uma semana difícil no trabalho.',
    outcome: 'Em vez de esperar o próximo mês, retomei no dia seguinte com a versão mínima de 5 minutos.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Em que formato recebo o livro e como é feita a entrega?',
    answer:
      'Você recebe a edição digital oficial em PDF de alta definição (45 páginas diagramadas pela MORTIZZZ Editorial), pronta para ler no celular, tablet, computador ou imprimir a Tabela de Acompanhamento de 21 Dias. A compra e a entrega automática são realizadas pela plataforma Cakto, com envio direto para o e-mail cadastrado após a confirmação.',
  },
  {
    question: 'Por que o livro tem 45 páginas e não 300?',
    answer:
      'Porque o objetivo não é acumular teorias para adiar a ação, e sim entregar um manual claro, direto e praticável. Cada capítulo combina uma ideia central objetiva com um exercício escrito e culmina no Plano de 21 Dias.',
  },
  {
    question: 'E se eu não tiver 1 hora livre de manhã para seguir a rotina?',
    answer:
      'O Capítulo 9 dedica uma seção inteira à adaptação da rotina à vida real (turnos irregulares, filhos pequenos, horários apertados). Uma versão mínima de 15 minutos feita todos os dias vale mais do que uma rotina de duas horas feita uma vez por mês.',
  },
  {
    question: 'Nunca consegui meditar porque minha mente não para. Este livro ajuda?',
    answer:
      'Sim. O Capítulo 6 parte exatamente da premissa de que meditar não é esvaziar a mente, mas treinar a atenção ao notar que se distraiu e retornar à respiração — começando com 3 minutos e evoluindo até a prática guiada de 10 minutos.',
  },
  {
    question: 'Como funciona a garantia de 7 dias pela Cakto?',
    answer:
      'Se você ler o livro, explorar os exercícios e sentir que o método não faz sentido para o seu momento atual, basta solicitar o cancelamento diretamente pela plataforma Cakto em até 7 dias corridos após a aquisição, sem burocracia.',
  },
];
