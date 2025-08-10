import { Quiz } from '@/types/quiz';

export const quizzes: Quiz[] = [
  {
    id: 'prova-1',
    title: 'Fundamentos da Enfermagem Obstétrica',
    description: 'Questões fundamentais sobre legislação, competências e práticas básicas em enfermagem obstétrica.',
    category: 'Fundamentos',
    difficulty: 'medium',
    estimatedTime: 25,
    questions: [
      {
        id: 'q1-1',
        section: "Legislação e Competências",
        question: "Segundo a Portaria nº 11/2015 do Ministério da Saúde, a atuação da enfermeira obstetra no parto normal inclui:",
        options: [
          "Realizar partos de alto risco sem acompanhamento médico.",
          "Conduzir partos de risco habitual e prestar cuidados no puerpério imediato.",
          "Apenas assistir o médico em procedimentos invasivos.",
          "Executar apenas o pré-natal."
        ],
        answer: 1,
        explanation: "A enfermeira obstetra é capacitada para conduzir partos de risco habitual (fisiológicos) de forma autônoma e prestar toda a assistência necessária no pós-parto imediato, promovendo um cuidado integral.",
        category: "Legislação",
        difficulty: "medium",
        tags: ["portaria", "competências", "parto normal"]
      },
      {
        id: 'q1-2',
        question: "Qual das alternativas descreve corretamente o uso do partograma?",
        options: [
           "Ferramenta para registrar evolução do trabalho de parto e facilitar decisões clínicas.",
           "Documento usado apenas para controle de estoque de medicamentos.",
           "Registro financeiro de custos hospitalares no parto.",
           "Formulário usado para triagem de pacientes no pronto-socorro."
        ],
        answer: 0,
        explanation: "O partograma é uma representação gráfica da evolução do trabalho de parto, essencial para monitorar a dilatação cervical, as contrações e o bem-estar fetal, ajudando a equipe a identificar desvios da normalidade e tomar decisões.",
        category: "Assistência ao Parto",
        difficulty: "easy",
        tags: ["partograma", "monitorização", "trabalho de parto"]
      },
      {
        id: 'q1-3',
        question: "Em um trabalho de parto de risco habitual, é contraindicada de rotina:",
        options: [
            "Liberdade de posição da parturiente.",
            "Dieta líquida leve.",
            "Episiotomia sistemática.",
            "Acompanhante durante o parto."
        ],
        answer: 2,
        explanation: "A episiotomia realizada de forma rotineira (sistemática) é uma prática proscrita pelas evidências científicas e órgãos de saúde, pois não traz benefícios e aumenta os riscos de lacerações graves e dor no pós-parto.",
        category: "Boas Práticas",
        difficulty: "medium",
        tags: ["episiotomia", "evidências", "humanização"]
      },
      {
        id: 'q1-4',
        question: "Sinal clássico de descolamento prematuro de placenta:",
        options: [
            "Sangramento vaginal escuro e dor abdominal intensa.",
            "Sangramento claro e indolor.",
            "Contrações irregulares e indolores.",
            "Aumento súbito de movimentos fetais."
        ],
        answer: 0,
        explanation: "O descolamento prematuro de placenta (DPP) é uma emergência obstétrica caracterizada por sangramento de cor escura (sangue represado), dor abdominal súbita e intensa, e hipertonia uterina.",
        category: "Emergências Obstétricas",
        difficulty: "hard",
        tags: ["DPP", "emergência", "sinais clínicos"]
      },
      {
        id: 'q1-5',
        question: "No atendimento humanizado, a presença do acompanhante é garantida por lei:",
        options: [
            "Apenas no pré-natal.",
            "Apenas no parto normal.",
            "Durante todo o trabalho de parto, parto e pós-parto imediato.",
            "Apenas em caso de parto de risco habitual."
        ],
        answer: 2,
        explanation: "A Lei nº 11.108/2005, conhecida como a Lei do Acompanhante, garante à parturiente o direito à presença de um acompanhante de sua escolha durante todo o período de trabalho de parto, parto e pós-parto imediato.",
        category: "Humanização",
        difficulty: "easy",
        tags: ["lei do acompanhante", "direitos", "humanização"]
      }
    ]
  },
  {
    id: 'prova-2',
    title: 'Métodos de Alívio da Dor e Analgesia',
    description: 'Técnicas farmacológicas e não farmacológicas para alívio da dor durante o trabalho de parto.',
    category: 'Analgesia',
    difficulty: 'medium',
    estimatedTime: 20,
    questions: [
      {
        id: 'q2-1',
        question: "Sobre analgesia não farmacológica, assinale a correta:",
        options: [
            "Banho morno e bola de pilates podem reduzir dor e ansiedade.",
            "Massagem lombar é contraindicada em qualquer fase do trabalho de parto.",
            "Musicoterapia aumenta o risco de taquicardia fetal.",
            "Apenas medicamentos controlam a dor do parto."
        ],
        answer: 0,
        explanation: "Métodos não farmacológicos como banho de aspersão ou imersão, uso da bola suíça, massagens e liberdade de posição são altamente eficazes para o alívio da dor e da ansiedade, promovendo conforto e auxiliando na progressão do parto.",
        category: "Métodos Não Farmacológicos",
        difficulty: "easy",
        tags: ["analgesia", "métodos não farmacológicos", "conforto"]
      }
    ]
  },
  {
    id: 'prova-3',
    title: 'Emergências Obstétricas e Complicações',
    description: 'Identificação e manejo de situações de emergência durante o trabalho de parto e parto.',
    category: 'Emergências',
    difficulty: 'hard',
    estimatedTime: 30,
    questions: [
      {
        id: 'q3-1',
        question: "Em casos de eclâmpsia, a droga de escolha para prevenção de convulsões é:",
        options: [
            "Diazepam.",
            "Sulfato de magnésio.",
            "Metildopa.",
            "Oxitocina."
        ],
        answer: 1,
        explanation: "O sulfato de magnésio é o medicamento de primeira escolha para a prevenção e tratamento das convulsões na pré-eclâmpsia grave e na eclâmpsia, sendo mais eficaz e seguro que outros anticonvulsivantes.",
        category: "Medicamentos",
        difficulty: "medium",
        tags: ["eclâmpsia", "sulfato de magnésio", "anticonvulsivante"]
      }
    ]
  },
  {
    id: 'prova-4',
    title: 'Cálculos e Medicamentos em Obstetrícia',
    description: 'Exercícios práticos de cálculos de dosagem e administração de medicamentos obstétricos.',
    category: 'Farmacologia',
    difficulty: 'hard',
    estimatedTime: 35,
    questions: [
      {
        id: 'q4-1',
        question: "Uma parturiente deve receber ocitocina 5 UI em 500 mL de SF 0,9%, infusão a 25 mL/h. Quantas UI/h ela receberá?",
        options: ["0.15 UI/h", "0.25 UI/h", "1.25 UI/h", "2.5 UI/h"],
        answer: 1,
        explanation: "Cálculo: Primeiro, ache a concentração: 5 UI / 500 mL = 0,01 UI/mL. Depois, multiplique pela vazão: 0,01 UI/mL * 25 mL/h = 0,25 UI/h.",
        category: "Cálculos",
        difficulty: "hard",
        tags: ["ocitocina", "cálculo de dose", "farmacologia"]
      }
    ]
  },
  {
    id: 'prova-5',
    title: 'Simulado Geral - Completo',
    description: 'Simulado abrangente cobrindo todos os aspectos da enfermagem obstétrica.',
    category: 'Simulado Geral',
    difficulty: 'medium',
    estimatedTime: 45,
    questions: []
  }
];

// Populate quiz 5 with mixed questions from other quizzes
const allQuestions = quizzes.slice(0, 4).flatMap(quiz => quiz.questions);
quizzes[4].questions = allQuestions.slice(0, 8); // Mix of questions from all categories