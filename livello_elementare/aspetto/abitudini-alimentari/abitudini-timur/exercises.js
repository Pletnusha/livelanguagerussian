import DragDropExercise from '/assets/js/engines/DragDropExercise.js';
import FlashcardExercise from '/assets/js/engines/FlashcardExercise.js';
import GapTextExercise from '/assets/js/engines/GapTextExercise.js';
import { initPanelManager } from '/assets/js/panel-manager.js';

// Pagina «Тимур — привычки в еде» — gruppo «НСВ — упражнения „Привычки в еде“» (A2), piano PM 23.12.2026.
// Fonte: testo PM «НСВ — привычка — Тимур» (Obsidian: 3 Azione / Вид глагола / A2 / Тексты — несовершенный вид), parola per parola.
// Schema: come «Лена» — 1–3 D&D · 4–5 FC · gap · test panel-tim-9.

// ============================================================
// PANEL 1 — DragDrop · public
// «ДЕНЬ ТИМУРА»: circostanze (где? / когда?) e coppia НСВ/СВ alternate, frasi dal testo PM «Тимур»; con spiegazioni. *3, *4, *6: «он» → «Тимур»; *9: due frasi unite; *10: tolto «в пятницу». 2: mai «парк» tra le sbagliate (бегает в парк = norma)
// ============================================================
const p1exercises = [
    {
        instruction: "Trascina la forma giusta.",
        text: "Тимур недавно {{1}} веганом.",
        words: ["становится", "стал", "стать"],
        correctAnswers: { 1: "стал" },
        explanation: "Недавно = da poco: il cambiamento è già avvenuto → perfettivo passato."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Каждое утро Тимур бегает в {{1}}.",
        words: ["парка", "парком", "парке"],
        correctAnswers: { 1: "парке" },
        explanation: "Dove corre? в + prepositivo."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "После {{1}} Тимур завтракает.",
        words: ["пробежки", "пробежку", "пробежка"],
        correctAnswers: { 1: "пробежки" },
        explanation: "Quando? после + genitivo."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Тимур хочет {{1}} книгу веганских рецептов.",
        words: ["писать", "напишет", "написать"],
        correctAnswers: { 1: "написать" },
        explanation: "Хочет + infinito perfettivo: vuole un risultato, il libro finito."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Овощи и фрукты Тимур покупает на {{1}}.",
        words: ["рынок", "рынка", "рынке"],
        correctAnswers: { 1: "рынке" },
        explanation: "Dove compra? на + prepositivo. «На рынок» = dove va."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Злаки, бобовые и биодобавки Тимур заказывает в {{1}}.",
        words: ["интернете", "интернет", "интернета"],
        correctAnswers: { 1: "интернете" },
        explanation: "Dove ordina? в + prepositivo."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Тимур и Женя часто {{1}}: полезно веганство или нет?",
        words: ["поспорят", "спорят", "спорить"],
        correctAnswers: { 1: "спорят" },
        explanation: "Часто = spesso → imperfettivo."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "В {{1}} у Тимура всегда есть контейнер с хумусом.",
        words: ["рюкзаке", "рюкзак", "рюкзака"],
        correctAnswers: { 1: "рюкзаке" },
        explanation: "Dov'è il contenitore? в + prepositivo."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "В {{1}} в баре Тимур заказывает картошку фри и воду.",
        words: ["пятнице", "пятницу", "пятница"],
        correctAnswers: { 1: "пятницу" },
        explanation: "Quando? в + accusativo con i giorni: в пятницу."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "В баре Тимур долго {{1}} меню.",
        words: ["прочитает", "читает", "читать"],
        correctAnswers: { 1: "читает" },
        explanation: "Долго = a lungo: conta la durata → imperfettivo."
    }
];

// ============================================================
// PANEL gap — GapText · student · «ТИМУР — ВЕГАН»
// 14 lacune, testo PM «Тимур» integrale: coppia НСВ/СВ (1, 4, 8, 12), oggetto (5, 13, 14), dove/quando (2, 3, 6, 7, 9–11).
// 2: accettati «парке» e «парк» (бегает в парк = norma). «не ест рыбу»: senza lacuna (anche genitivo).
// ============================================================
const pGapInstruction = "Leggi il testo e scrivi la forma corretta della parola tra parentesi.";
const pGapParagraphs = [
    "Тимур недавно {{1}} веганом. Он не ест мясо, рыбу, яйца и молочные продукты. А ещё у Тимура есть своя теория: соя — это плохо. Поэтому соевые продукты он тоже не ест.",
    "Каждое утро Тимур бегает в {{2}}. После {{3}} он завтракает: овсянка с бананом и орехами.",
    "Тимур обожает готовить. Он всегда ищет интересные рецепты и считает каждый грамм. Он хочет {{4}} {{5}} веганских рецептов.",
    "Овощи и фрукты Тимур покупает на {{6}}. Он ходит туда с Катей и несёт её сумки. Злаки, бобовые и биодобавки он заказывает в {{7}}.",
    "Тимур и Женя часто {{8}}: полезно веганство или нет? Тимур читает научные статьи, поэтому у него всегда есть аргументы.",
    "В {{9}} у Тимура всегда есть контейнер с хумусом. Но если Андрей рядом, хумуса скоро нет.",
    "В {{10}} в {{11}} Тимур долго {{12}} меню. Веганского меню нет. Тимур заказывает {{13}} и {{14}}.",
    "— А что? — говорит он. — Картошка тоже веган."
];
const pGapGaps = {
    1: { hint: "становиться / стать", answers: ["стал"] },
    2: { hint: "парк", answers: ["парке", "парк"] },
    3: { hint: "пробежка", answers: ["пробежки"] },
    4: { hint: "писать / написать", answers: ["написать"] },
    5: { hint: "книга", answers: ["книгу"] },
    6: { hint: "рынок", answers: ["рынке"] },
    7: { hint: "интернет", answers: ["интернете"] },
    8: { hint: "спорить / поспорить", answers: ["спорят"] },
    9: { hint: "рюкзак", answers: ["рюкзаке"] },
    10: { hint: "пятница", answers: ["пятницу"] },
    11: { hint: "бар", answers: ["баре"] },
    12: { hint: "читать / прочитать", answers: ["читает"] },
    13: { hint: "картошка фри", answers: ["картошку фри"] },
    14: { hint: "вода", answers: ["воду"] }
};

// ============================================================
// PANEL 2 — DragDrop · student
// «ЧТО И ГДЕ»: circostanze e complementi dal testo PM «Тимур»; senza spiegazioni. *3, *4, *5, *7: «он» → «Тимур»; *7: «туда» → «на рынок». Mai tra le sbagliate: «книги» (4), «картошки фри» (10)
// ============================================================
const p2exercises = [
    {
        instruction: "Trascina la forma giusta.",
        text: "Тимур недавно стал {{1}}.",
        words: ["веган", "веганом", "вегана"],
        correctAnswers: { 1: "веганом" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Каждое утро Тимур бегает {{1}}.",
        words: ["в парке", "на парке", "в парка"],
        correctAnswers: { 1: "в парке" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "После пробежки Тимур завтракает: овсянка с {{1}} и орехами.",
        words: ["банан", "банана", "бананом"],
        correctAnswers: { 1: "бананом" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Тимур хочет написать {{1}} веганских рецептов.",
        words: ["книгу", "книга", "книге"],
        correctAnswers: { 1: "книгу" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Тимур хочет написать книгу веганских {{1}}.",
        words: ["рецепты", "рецептами", "рецептов"],
        correctAnswers: { 1: "рецептов" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Овощи и фрукты Тимур покупает {{1}}.",
        words: ["в рынке", "на рынке", "на рынок"],
        correctAnswers: { 1: "на рынке" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Тимур ходит на рынок с {{1}} и несёт её сумки.",
        words: ["Катей", "Катя", "Кати"],
        correctAnswers: { 1: "Катей" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "В рюкзаке у Тимура всегда есть контейнер с {{1}}.",
        words: ["хумус", "хумусом", "хумуса"],
        correctAnswers: { 1: "хумусом" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Но если Андрей рядом, {{1}} скоро нет.",
        words: ["хумус", "хумуса", "хумусом"],
        correctAnswers: { 1: "хумуса" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Тимур заказывает {{1}} и воду.",
        words: ["картошка фри", "картошке фри", "картошку фри"],
        correctAnswers: { 1: "картошку фри" }
    }
];

// ============================================================
// PANEL 3 — DragDrop · paid
// «ОБЫЧНЫЙ ДЕНЬ»: solo aspetto, solo frasi dal testo PM «Тимур» (PM 23.12.2026: niente frasi di altri personaggi); senza spiegazioni. Marcatori aggiunti: обычно (*2, *8), всегда (*7), часто (*10)
// ============================================================
const p3exercises = [
    {
        instruction: "Trascina la forma giusta.",
        text: "Каждое утро Тимур {{1}} в парке.",
        words: ["побегает", "бегать", "бегает"],
        correctAnswers: { 1: "бегает" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Обычно после пробежки Тимур {{1}}.",
        words: ["завтракает", "позавтракает", "завтракать"],
        correctAnswers: { 1: "завтракает" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Тимур хочет {{1}} книгу веганских рецептов.",
        words: ["писать", "напишет", "написать"],
        correctAnswers: { 1: "написать" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Тимур обожает {{1}}.",
        words: ["приготовить", "готовить", "готовит"],
        correctAnswers: { 1: "готовить" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Тимур недавно {{1}} веганом.",
        words: ["становится", "стал", "стать"],
        correctAnswers: { 1: "стал" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Тимур всегда {{1}} каждый грамм.",
        words: ["считает", "посчитает", "считать"],
        correctAnswers: { 1: "считает" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Овощи и фрукты Тимур всегда {{1}} на рынке.",
        words: ["купит", "покупать", "покупает"],
        correctAnswers: { 1: "покупает" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Злаки, бобовые и биодобавки Тимур обычно {{1}} в интернете.",
        words: ["закажет", "заказывает", "заказывать"],
        correctAnswers: { 1: "заказывает" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Тимур и Женя часто {{1}}: полезно веганство или нет?",
        words: ["спорят", "поспорят", "спорить"],
        correctAnswers: { 1: "спорят" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Тимур часто {{1}} научные статьи, поэтому у него всегда есть аргументы.",
        words: ["читает", "прочитает", "читать"],
        correctAnswers: { 1: "читает" }
    }
];

// ============================================================
// PANEL 4 — Flashcard · public
// «ГДЕ? ЧТО? С КЕМ?»: due lati — inizio della frase → circostanza / complemento dal testo PM «Тимур»; con spiegazioni. *2: «он» → «Тимур»; *3: due frasi unite; *5, *7, *8: parti spostate (*5: «туда» → «на рынок»); *6: «Тимур и Женя спорят» → «Тимур спорит с Женей»; *9: «Веганского меню нет» → «В баре нет…»; *10: aggiunto «в пятницу в баре». Mai tra le sbagliate: «в парк» (1), «контейнер хумуса» (8). «В интернете» escluso: nel MATCH si confonde con «на рынке»
// ============================================================
const p4cards = [
    { front: "Каждое утро Тимур бегает", back: "в парке", distractors: ["на парке", "в парка"], explanation: "Dove corre? в + prepositivo." },
    { front: "После пробежки Тимур завтракает: овсянка", back: "с бананом и орехами", distractors: ["с банана и орехов", "с банан и орехи"], explanation: "С + strumentale: con la banana e la frutta secca." },
    { front: "Тимур обожает готовить и хочет написать", back: "книгу веганских рецептов", distractors: ["книга веганских рецептов", "книгу веганские рецепты"], explanation: "Написать что? accusativo: книгу. Libro di che cosa? genitivo: рецептов." },
    { front: "Овощи и фрукты Тимур покупает", back: "на рынке", distractors: ["на рынок", "в рынке"], explanation: "Dove compra? на + prepositivo. «На рынок» = dove va." },
    { front: "Тимур несёт её сумки: он ходит на рынок", back: "с Катей", distractors: ["с Катя", "с Кати"], explanation: "Con chi? с + strumentale." },
    { front: "Тимур часто спорит", back: "с Женей", distractors: ["с Женя", "с Жени"], explanation: "Con chi discute? с + strumentale." },
    { front: "У Тимура всегда есть аргументы: он читает", back: "научные статьи", distractors: ["научных статей", "научным статьям"], explanation: "Читать что? accusativo; qui è uguale al nominativo." },
    { front: "Контейнер с хумусом у Тимура всегда", back: "в рюкзаке", distractors: ["в рюкзак", "в рюкзака"], explanation: "Dov'è? в + prepositivo." },
    { front: "В баре нет", back: "веганского меню", distractors: ["веганское меню", "веганскому меню"], explanation: "Нет + genitivo. «Меню» non cambia, l'aggettivo sì." },
    { front: "В пятницу в баре Тимур заказывает", back: "картошку фри и воду", distractors: ["картошка фри и вода", "картошкой фри и водой"], explanation: "Заказывать что? accusativo. «Фри» non cambia." }
];

// ============================================================
// PANEL 5 — Flashcard · student
// «ВСЕГДА ИЛИ ХОЧЕТ?»: due lati — inizio con marcatore → verbo + seguito; scelta dell'aspetto, frasi dal testo PM «Тимур»; senza spiegazioni. *3, *6: due frasi unite; *4: «он» → «Тимур»; *5, *6, *7: aggiunto «обычно»; *6: «на рынке» → «там»; *9: parti spostate, aggiunto «часто». «Обожает готовить» escluso: nel MATCH «готовить» va bene anche dopo «хочет»
// ============================================================
const p5cards = [
    { front: "Каждое утро Тимур", back: "бегает в парке", distractors: ["побегает в парке", "бегать в парке"] },
    { front: "Тимур недавно", back: "стал веганом", distractors: ["становится веганом", "стать веганом"] },
    { front: "Тимур обожает готовить и всегда", back: "считает каждый грамм", distractors: ["посчитает каждый грамм", "считать каждый грамм"] },
    { front: "Тимур хочет", back: "написать книгу веганских рецептов", distractors: ["писать книгу веганских рецептов", "напишет книгу веганских рецептов"] },
    { front: "Обычно после пробежки Тимур", back: "завтракает", distractors: ["позавтракает", "завтракать"] },
    { front: "Тимур ходит на рынок с Катей: он обычно", back: "покупает там овощи и фрукты", distractors: ["купит там овощи и фрукты", "покупать там овощи и фрукты"] },
    { front: "Злаки, бобовые и биодобавки Тимур обычно", back: "заказывает в интернете", distractors: ["закажет в интернете", "заказывать в интернете"] },
    { front: "Тимур и Женя часто", back: "спорят: полезно веганство или нет?", distractors: ["поспорят: полезно веганство или нет?", "спорить: полезно веганство или нет?"] },
    { front: "У Тимура всегда есть аргументы: он часто", back: "читает научные статьи", distractors: ["прочитает научные статьи", "читать научные статьи"] },
    { front: "В пятницу в баре Тимур долго", back: "читает меню", distractors: ["прочитает меню", "читать меню"] }
];

// ============================================================
// PANEL MANAGER
// ============================================================
const initializers = {
    'panel-tim-1': () => new DragDropExercise({ rootId: 'ex-dragdrop-tim-01', exercises: p1exercises }),
    'panel-tim-gap': () => new GapTextExercise({ rootId: 'ex-gaptext-tim-gap', instruction: pGapInstruction, paragraphs: pGapParagraphs, gaps: pGapGaps, showHints: true }),
    'panel-tim-2': () => new DragDropExercise({ rootId: 'ex-dragdrop-tim-02', exercises: p2exercises }),
    'panel-tim-3': () => new DragDropExercise({ rootId: 'ex-dragdrop-tim-03', exercises: p3exercises }),
    'panel-tim-4': () => new FlashcardExercise({ rootId: 'ex-flashcards-tim-04', cards: p4cards }),
    'panel-tim-5': () => new FlashcardExercise({ rootId: 'ex-flashcards-tim-05', cards: p5cards })
};

initPanelManager({ initializers, enableAccessControl: true });
