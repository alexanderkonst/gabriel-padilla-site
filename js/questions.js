/* CEFR-aligned question bank.
   Structure: QUESTION_BANK[language][level] = array of { q, options, answer }
   `answer` is the index into `options` BEFORE shuffling (engine shuffles at render time). */

const QUESTION_BANK = {
  english: {
    A1: [
      { q: "She ___ a teacher.", options: ["is", "are", "am", "be"], answer: 0 },
      { q: "___ you like coffee?", options: ["Do", "Does", "Are", "Is"], answer: 0 },
      { q: "I have two ___.", options: ["children", "childs", "childrens", "child"], answer: 0 },
      { q: "The opposite of “big” is ___.", options: ["small", "tall", "long", "old"], answer: 0 },
      { q: "There ___ a book on the table.", options: ["is", "are", "be", "am"], answer: 0 },
    ],
    A2: [
      { q: "They ___ to Spain last summer.", options: ["went", "go", "gone", "goed"], answer: 0 },
      { q: "She's ___ than her brother.", options: ["taller", "more tall", "tallest", "most tall"], answer: 0 },
      { q: "I'm going ___ a doctor tomorrow.", options: ["to see", "see", "seeing", "saw"], answer: 0 },
      { q: "How ___ money do you have?", options: ["much", "many", "a lot", "few"], answer: 0 },
      { q: "You ___ smoke here. It's forbidden.", options: ["mustn't", "don't have to", "couldn't", "wouldn't"], answer: 0 },
    ],
    B1: [
      { q: "I've lived here ___ 2019.", options: ["since", "for", "from", "during"], answer: 0 },
      { q: "If it rains, we ___ at home.", options: ["will stay", "would stay", "stayed", "would have stayed"], answer: 0 },
      { q: "She asked me where ___.", options: ["I lived", "do I live", "I am living", "did I live"], answer: 0 },
      { q: "I'm used ___ up early.", options: ["to getting", "to get", "getting", "get"], answer: 0 },
      { q: "We had to ___ the meeting until next week.", options: ["put off", "put out", "put up", "put down"], answer: 0 },
    ],
    B2: [
      { q: "By the time we arrived, the film ___.", options: ["had already started", "already started", "has already started", "was already starting"], answer: 0 },
      { q: "I'd rather you ___ that to anyone.", options: ["didn't mention", "don't mention", "won't mention", "haven't mentioned"], answer: 0 },
      { q: "The report ___ by Friday at the latest.", options: ["must be submitted", "must submit", "must have submitted", "must submitting"], answer: 0 },
      { q: "___ the bad weather, the event went ahead.", options: ["Despite", "Although", "However", "Even"], answer: 0 },
      { q: "His argument was so ___ that everyone changed their minds.", options: ["compelling", "insistent", "demanding", "pushy"], answer: 0 },
    ],
    C1: [
      { q: "No sooner ___ the house than it started to rain.", options: ["had we left", "we had left", "did we leave", "we left"], answer: 0 },
      { q: "It's high time you ___ a decision.", options: ["made", "make", "will make", "have made"], answer: 0 },
      { q: "The proposal was met with ___ criticism.", options: ["widespread", "widescale", "widely", "wide-ranged"], answer: 0 },
      { q: "___ as it may seem, he declined the offer.", options: ["Strange", "Strangely", "However strange", "Despite strange"], answer: 0 },
      { q: "She has a remarkable ___ for languages.", options: ["aptitude", "attitude", "altitude", "amplitude"], answer: 0 },
    ],
    C2: [
      { q: "Little ___ that the decision would haunt him for years.", options: ["did he know", "he knew", "he did know", "knew he"], answer: 0 },
      { q: "The committee's findings were tantamount ___ an admission of guilt.", options: ["to", "with", "of", "for"], answer: 0 },
      { q: "Her latest novel is a thinly ___ account of her own childhood.", options: ["veiled", "masked", "curtained", "shrouded"], answer: 0 },
      { q: "He spoke with such ___ that even his critics were moved.", options: ["eloquence", "elocution", "loquacity", "verbosity"], answer: 0 },
      { q: "___ for the timely intervention, the project would have collapsed.", options: ["Had it not been", "If it wasn't", "Was it not", "Hadn't it been"], answer: 0 },
    ],
  },

  spanish: {
    A1: [
      { q: "Yo ___ de México.", options: ["soy", "estoy", "es", "eres"], answer: 0 },
      { q: "¿Cómo ___ llamas?", options: ["te", "se", "me", "le"], answer: 0 },
      { q: "Nosotros ___ en Madrid.", options: ["vivimos", "viven", "vivo", "vives"], answer: 0 },
      { q: "El opuesto de “grande” es ___.", options: ["pequeño", "alto", "largo", "viejo"], answer: 0 },
      { q: "___ dos gatos en la casa.", options: ["Hay", "Es", "Está", "Tiene"], answer: 0 },
    ],
    A2: [
      { q: "Ayer ___ al cine con mis amigos.", options: ["fui", "voy", "iba", "iré"], answer: 0 },
      { q: "Me ___ los libros de historia.", options: ["gustan", "gusta", "gusto", "gustas"], answer: 0 },
      { q: "¿___ hora es?", options: ["Qué", "Cuál", "Cómo", "Quién"], answer: 0 },
      { q: "Mi hermana es ___ alta que yo.", options: ["más", "muy", "mucho", "tan"], answer: 0 },
      { q: "Vamos a ___ una película esta noche.", options: ["ver", "vemos", "visto", "viendo"], answer: 0 },
    ],
    B1: [
      { q: "Cuando era niño, ___ al fútbol todos los días.", options: ["jugaba", "jugué", "juego", "jugaría"], answer: 0 },
      { q: "Espero que ___ buen viaje.", options: ["tengas", "tienes", "tendrás", "tuviste"], answer: 0 },
      { q: "___ tres años que estudio español.", options: ["Hace", "Desde", "Hay", "Por"], answer: 0 },
      { q: "Si tuviera dinero, ___ una casa en la playa.", options: ["compraría", "compraré", "compro", "compraba"], answer: 0 },
      { q: "Llevo dos horas ___ el autobús.", options: ["esperando", "esperar", "esperado", "espero"], answer: 0 },
    ],
    B2: [
      { q: "No creo que ___ razón en esto.", options: ["tenga", "tiene", "tendrá", "tenía"], answer: 0 },
      { q: "Cuando ___, avísame.", options: ["llegues", "llegas", "llegarás", "llegaste"], answer: 0 },
      { q: "El informe fue ___ por el comité.", options: ["redactado", "redactando", "redactar", "redacta"], answer: 0 },
      { q: "Antes de que ___, quiero decirte algo.", options: ["te vayas", "te vas", "te irás", "te fuiste"], answer: 0 },
      { q: "Por mucho que ___, no lo conseguirás.", options: ["insistas", "insistes", "insistirás", "insististe"], answer: 0 },
    ],
    C1: [
      { q: "Si lo ___ sabido, no habría venido.", options: ["hubiera", "había", "habría", "hubo"], answer: 0 },
      { q: "No hay nadie que ___ resolver este problema.", options: ["pueda", "puede", "podrá", "podía"], answer: 0 },
      { q: "Hablé en voz baja ___ que nadie me oyera.", options: ["para", "por", "sin", "hasta"], answer: 0 },
      { q: "___ haber estudiado más, habría aprobado.", options: ["De", "Por", "Al", "Con"], answer: 0 },
      { q: "Su discurso estuvo ___ de ironía.", options: ["cargado", "montado", "subido", "elevado"], answer: 0 },
    ],
    C2: [
      { q: "___ se atreviera a contradecirle, lo lamentaría.", options: ["Quienquiera que", "Cualquiera", "Quien sea", "Quienes"], answer: 0 },
      { q: "No es que no ___ venir, es que no puedo.", options: ["quiera", "quiero", "querré", "quise"], answer: 0 },
      { q: "Se marchó sin ___ palabra.", options: ["mediar", "hablar", "charlar", "contar"], answer: 0 },
      { q: "Sus declaraciones fueron, ___, desafortunadas.", options: ["cuando menos", "al menos que", "por menos", "a menos"], answer: 0 },
      { q: "El acuerdo quedó en agua de ___.", options: ["borrajas", "rosas", "mayo", "lluvia"], answer: 0 },
    ],
  },
};

/* Result copy per placed level. `null` level = did not clear A1. */
const LEVEL_RESULTS = {
  PRE_A1: {
    badge: "Starter",
    title: "You're at the very beginning",
    desc: "You're just starting out, and that's the easiest place to make fast, visible progress. In the first weeks you'd learn to introduce yourself, order food, and survive real first conversations.",
    next: "A trial lesson at this stage sets the foundations right from day one, so you never have to unlearn bad habits later.",
  },
  A1: {
    badge: "A1",
    title: "Beginner",
    desc: "You can handle simple everyday phrases and introduce yourself. The next jump, to A2, is where short real conversations start to feel possible.",
    next: "In a trial lesson, Gabriel maps exactly which structures will unlock everyday conversation for you fastest.",
  },
  A2: {
    badge: "A2",
    title: "Elementary",
    desc: "You can deal with routine situations and describe your background and environment in simple terms. B1 is the level where you stop translating in your head and start speaking.",
    next: "A trial lesson at A2 focuses on the handful of grammar gaps that keep your sentences short, so they can get longer.",
  },
  B1: {
    badge: "B1",
    title: "Intermediate",
    desc: "You can handle most situations while travelling and express opinions on familiar topics. This is the famous plateau: most learners stall here for years. You don't have to.",
    next: "Gabriel's trial lesson at B1 pinpoints what's keeping you on the plateau, usually three or four specific habits, and gives you a plan off it.",
  },
  B2: {
    badge: "B2",
    title: "Upper intermediate",
    desc: "You can interact fluently with native speakers and produce clear, detailed text. From here the game changes: it's about precision, idiom, and sounding like yourself in the language.",
    next: "A trial lesson at B2 targets the difference between correct and natural, which is exactly what self-study can't give you.",
  },
  C1: {
    badge: "C1",
    title: "Advanced",
    desc: "You use the language flexibly and effectively for social, academic, and professional purposes. What's left is the last 10%: nuance, register, and effortless spontaneity.",
    next: "With Gabriel, C1 work looks like real debate, real writing, and surgical feedback. The trial lesson shows you what that feels like.",
  },
  C2: {
    badge: "C2",
    title: "Mastery",
    desc: "You understand virtually everything you read or hear and express yourself precisely in complex situations. At this level the work is maintenance, specialisation, and style.",
    next: "If you want to keep the edge sharp, or take it into a professional domain, the trial lesson is where you and Gabriel design that.",
  },
};

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
