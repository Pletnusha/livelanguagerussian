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
// PANEL 9 — Quiz misto (multiple choice + match + write) · public — ripasso di tutto
// 0-(MC_END-1):          multiple choice
// MC_END-(MATCH_END-1):  match game
// MATCH_END onwards:     text input
// ============================================================
function initPanelTim9() {
    const panel = document.getElementById('panel-tim-9');
    if (!panel) return;

    const container = panel.querySelector('#tim-9-cards-container');
    const prevBtn   = panel.querySelector('#tim-9-deck-prev');
    const nextBtn   = panel.querySelector('#tim-9-deck-next');
    const counterEl = panel.querySelector('#tim-9-deck-counter');

    let currentCard = 0;

    const multipleChoiceData = [
        { question: "Тимур недавно ___ веганом.", options: ["стать", "стал", "становится"], answer: "стал" },
        { question: "Каждое утро Тимур бегает в ___.", options: ["парке", "парка", "парком"], answer: "парке" },
        { question: "Тимур хочет ___ книгу веганских рецептов.", options: ["напишет", "писать", "написать"], answer: "написать" },
        { question: "После ___ Тимур завтракает.", options: ["пробежку", "пробежка", "пробежки"], answer: "пробежки" },
        { question: "Тимур и Женя часто ___: полезно веганство или нет?", options: ["спорят", "поспорят", "спорить"], answer: "спорят" },
        { question: "Овощи и фрукты Тимур покупает на ___.", options: ["рынок", "рынке", "рынка"], answer: "рынке" },
        { question: "Тимур ходит на рынок с ___ и несёт её сумки.", options: ["Катей", "Кати", "Катя"], answer: "Катей" },
        { question: "В рюкзаке у Тимура всегда есть контейнер с ___.", options: ["хумуса", "хумус", "хумусом"], answer: "хумусом" },
        { question: "В пятницу в баре Тимур долго ___ меню.", options: ["прочитает", "читает", "читать"], answer: "читает" },
        { question: "Тимур заказывает картошку фри и ___.", options: ["вода", "водой", "воду"], answer: "воду" }
    ];
    const matchPairs = [
        { left: "Тимур недавно", right: "стал веганом" },
        { left: "Каждое утро Тимур", right: "бегает в парке" },
        { left: "После пробежки Тимур завтракает:", right: "овсянка с бананом и орехами" },
        { left: "Тимур хочет написать", right: "книгу веганских рецептов" },
        { left: "Овощи и фрукты Тимур покупает", right: "на рынке" },
        { left: "Тимур ходит на рынок с Катей и несёт", right: "её сумки" },
        { left: "Тимур и Женя часто спорят:", right: "полезно веганство или нет?" },
        { left: "В рюкзаке у Тимура всегда есть", right: "контейнер с хумусом" },
        { left: "Если Андрей рядом,", right: "хумуса скоро нет" },
        { left: "В баре Тимур заказывает", right: "картошку фри и воду" }
    ];
    const quizData = [
        { id: "tim9-w1", promptPrefix: "Тимур недавно ", promptSuffix: " (становиться / стать) веганом.", answers: ["стал"] },
        { id: "tim9-w2", promptPrefix: "После ", promptSuffix: " (пробежка) Тимур завтракает.", answers: ["пробежки"] },
        { id: "tim9-w3", promptPrefix: "Тимур ходит на рынок с ", promptSuffix: " (Катя) и несёт её сумки.", answers: ["Катей"] },
        { id: "tim9-w4", promptPrefix: "Тимур хочет ", promptSuffix: " (писать / написать) книгу веганских рецептов.", answers: ["написать"] },
        { id: "tim9-w5", promptPrefix: "Злаки, бобовые и биодобавки Тимур заказывает в ", promptSuffix: " (интернет).", answers: ["интернете"] },
        { id: "tim9-w6", promptPrefix: "Тимур и Женя часто ", promptSuffix: " (спорить / поспорить): полезно веганство или нет?", answers: ["спорят"] },
        { id: "tim9-w7", promptPrefix: "В ", promptSuffix: " (рюкзак) у Тимура всегда есть контейнер с хумусом.", answers: ["рюкзаке"] },
        { id: "tim9-w8", promptPrefix: "Если Андрей рядом, ", promptSuffix: " (хумус) скоро нет.", answers: ["хумуса"] },
        { id: "tim9-w9", promptPrefix: "В ", promptSuffix: " (пятница) в баре Тимур долго читает меню.", answers: ["пятницу"] },
        { id: "tim9-w10", promptPrefix: "Тимур заказывает ", promptSuffix: " (картошка фри) и воду.", answers: ["картошку фри"] }
    ];

    const MC_END      = multipleChoiceData.length;
    const MATCH_END   = MC_END + matchPairs.length;
    const TOTAL_CARDS = MATCH_END + quizData.length;

    if (TOTAL_CARDS === 0) return;

    // Typed answers: ignore case, ё/е, extra spaces and a final dot
    // (Italian keyboards usually have no ё).
    function normalizeInput(str) {
        return str.trim().replace(/\s+/g, ' ').replace(/[.!]+$/, '').toLowerCase().replace(/ё/g, 'е');
    }

    function ensureCardTitle(card, index) {
        const existingTitle = Array.from(card.children).find(child => child.tagName === 'H1');
        if (existingTitle) {
            if (index < MC_END) existingTitle.classList.add('exercise-counter');
            if (card.firstElementChild !== existingTitle) card.insertBefore(existingTitle, card.firstElementChild);
            return;
        }
        const title = document.createElement('h1');
        title.textContent = `Esercizio ${index + 1} di ${TOTAL_CARDS}`;
        if (index < MC_END) title.classList.add('exercise-counter');
        card.insertBefore(title, card.firstElementChild);
    }

    function buildCards() {
        container.innerHTML = '';

        for (let i = 0; i < TOTAL_CARDS; i++) {
            const card = document.createElement('div');
            card.className = 'fca01-card-container tim-9-card';
            card.dataset.index = i;
            if (i === 0) card.classList.add('visible');
            card.hidden = (i !== 0);

            if (i < MC_END) {
                const item = multipleChoiceData[i];
                const opts = item.options.map((o, idx) => `<div class="word-option" data-word="${o}" data-index="${idx}">${o}</div>`).join('');
                const questionText = item.question.replace('___', `<span class="gap" data-gap="1" data-correct="${item.answer}"></span>`);
                card.innerHTML = `
                    <div class="instruction">Completa la frase scegliendo la forma corretta</div>
                    <div class="exercise-text">${questionText}</div>
                    <div class="word-options">${opts}</div>
                    <div class="controls">
                        <button class="btn btn-primary verify-btn">Verifica</button>
                        <button class="btn btn-secondary next-btn" style="display:none;">Prossimo</button>
                        <div class="feedback"></div>
                    </div>
                `;
                ensureCardTitle(card, i);

            } else if (i < MATCH_END) {
                const pairIdx = i - MC_END;
                const pair = matchPairs[pairIdx];
                const otherPairs = matchPairs.filter((_, idx) => idx !== pairIdx);
                const shuffledOthers = otherPairs.sort(() => Math.random() - 0.5).slice(0, 2);
                const allPairs = [pair, ...shuffledOthers].sort(() => Math.random() - 0.5);

                let fronts = allPairs.map((p, idx) => ({ text: p.left,  type: 'front', id: idx }));
                let backs  = allPairs.map((p, idx) => ({ text: p.right, type: 'back',  id: idx }));
                fronts.sort(() => Math.random() - 0.5);
                backs.sort(() => Math.random() - 0.5);

                let selectedMatchCard = null;
                let isProcessingMatch = false;

                const matchContainer = document.createElement('div');
                matchContainer.className = 'fca01-match-container';
                const feedbackEl = document.createElement('p');
                feedbackEl.className = 'fca01-match-feedback';
                const matchGrid = document.createElement('div');
                matchGrid.className = 'fca01-match-grid';
                const colFronts = document.createElement('div');
                colFronts.className = 'fca01-match-col';
                const colBacks = document.createElement('div');
                colBacks.className = 'fca01-match-col';

                matchGrid.appendChild(colFronts);
                matchGrid.appendChild(colBacks);
                matchContainer.appendChild(feedbackEl);
                matchContainer.appendChild(matchGrid);
                card.appendChild(matchContainer);

                function handleMatchClick(clickedCard) {
                    if (isProcessingMatch || clickedCard.classList.contains('matched')) return;
                    if (clickedCard === selectedMatchCard) return;

                    if (!selectedMatchCard) {
                        selectedMatchCard = clickedCard;
                        clickedCard.classList.add('selected');
                        return;
                    }

                    if (selectedMatchCard.dataset.type === clickedCard.dataset.type) {
                        selectedMatchCard.classList.remove('selected');
                        selectedMatchCard = clickedCard;
                        clickedCard.classList.add('selected');
                        return;
                    }

                    const firstId    = selectedMatchCard.dataset.id;
                    const secondId   = clickedCard.dataset.id;
                    const previousCard = selectedMatchCard;

                    if (firstId === secondId) {
                        previousCard.classList.add('matched');
                        clickedCard.classList.add('matched');
                        feedbackEl.textContent = "✨ Отлично!";
                        feedbackEl.className = "fca01-match-feedback correct";
                        selectedMatchCard = null;
                        setTimeout(() => { feedbackEl.textContent = ""; }, 1000);
                        const remaining = matchContainer.querySelectorAll('.fca01-match-card:not(.matched)').length;
                        if (remaining === 0) feedbackEl.textContent = "🎉 ПОБЕДА! 🎉";
                    } else {
                        isProcessingMatch = true;
                        clickedCard.classList.add('wrong');
                        previousCard.classList.add('wrong');
                        feedbackEl.textContent = "Неверно";
                        feedbackEl.className = "fca01-match-feedback wrong";
                        setTimeout(() => {
                            clickedCard.classList.remove('selected', 'wrong');
                            previousCard.classList.remove('selected', 'wrong');
                            feedbackEl.textContent = "";
                            isProcessingMatch = false;
                        }, 800);
                        selectedMatchCard = null;
                    }
                }

                function createMatchElement(item) {
                    const div = document.createElement('div');
                    div.className = 'fca01-match-card';
                    div.textContent = item.text;
                    div.dataset.id   = item.id;
                    div.dataset.type = item.type;
                    div.addEventListener('click', () => handleMatchClick(div));
                    return div;
                }

                fronts.forEach(item => colFronts.appendChild(createMatchElement(item)));
                backs.forEach(item  => colBacks.appendChild(createMatchElement(item)));
                ensureCardTitle(card, i);

                const instructionEl = document.createElement('div');
                instructionEl.className = 'instruction';
                card.insertBefore(instructionEl, card.firstElementChild);

            } else {
                const item = quizData[i - MATCH_END];
                card.innerHTML = `
                    <h3 class="quiz-title">Write</h3>
                    <p class="quiz-instruction">Scrivete la forma corretta</p>
                    <div class="quiz-item" data-id="${item.id}">
                        <div class="quiz-prompt">${item.promptPrefix}<input type="text" class="quiz-input" data-index="${i - MATCH_END}">${item.promptSuffix}</div>
                        <div class="quiz-controls"><button class="btn btn-primary quiz-check-btn">Проверить</button></div>
                        <div class="quiz-feedback"></div>
                    </div>
                `;
                ensureCardTitle(card, i);

                const instructionEl = document.createElement('div');
                instructionEl.className = 'instruction';
                card.insertBefore(instructionEl, card.firstElementChild);
            }

            container.appendChild(card);
        }

        attachHandlers();
    }

    function attachHandlers() {
        container.querySelectorAll('.tim-9-card').forEach(card => {
            const cardIndex = parseInt(card.dataset.index, 10);
            if (cardIndex >= MC_END) return;

            let checked = false;
            const gapElements  = Array.from(card.querySelectorAll('.gap'));
            const wordElements = Array.from(card.querySelectorAll('.word-option'));
            const verifyBtn    = card.querySelector('.verify-btn');
            const nextBtn      = card.querySelector('.next-btn');
            const feedback     = card.querySelector('.feedback');

            wordElements.forEach(wordElement => {
                wordElement.addEventListener('click', function() {
                    if (this.classList.contains('used') || checked) return;
                    const emptyGap = gapElements.find(gap => !gap.classList.contains('filled'));
                    if (!emptyGap) return;
                    const word = this.dataset.word;
                    emptyGap.textContent = word;
                    emptyGap.classList.add('filled');
                    emptyGap.dataset.word      = word;
                    emptyGap.dataset.wordIndex = this.dataset.index;
                    this.classList.add('used');
                });
            });

            gapElements.forEach(gap => {
                gap.addEventListener('click', function() {
                    if (checked || !this.classList.contains('filled')) return;
                    const wordIndex   = this.dataset.wordIndex;
                    const wordElement = wordElements.find(w => w.dataset.index === wordIndex);
                    this.textContent = '';
                    this.classList.remove('filled');
                    delete this.dataset.word;
                    delete this.dataset.wordIndex;
                    if (wordElement) wordElement.classList.remove('used');
                });
            });

            if (nextBtn) nextBtn.addEventListener('click', () => showCard(currentCard + 1));

            verifyBtn.addEventListener('click', function() {
                checked = true;
                const correctAnswer = multipleChoiceData[cardIndex].answer;
                let correct = 0;
                gapElements.forEach(gap => {
                    if (gap.dataset.word === correctAnswer) {
                        gap.classList.remove('filled');
                        gap.classList.add('correct');
                        correct = 1;
                    } else {
                        gap.classList.add('incorrect');
                    }
                });
                feedback.textContent = `Corretto: ${correct} / 1`;
                verifyBtn.style.display = 'none';
                nextBtn.style.display   = 'inline-block';
            });
        });

        container.querySelectorAll('.quiz-check-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const card    = this.closest('.tim-9-card');
                const idx     = parseInt(card.dataset.index) - MATCH_END;
                const item    = quizData[idx];
                const input   = card.querySelector('.quiz-input');
                const fb      = card.querySelector('.quiz-feedback');
                const userAnswer = normalizeInput(input.value);
                const isCorrect  = item.answers.some(ans => userAnswer === normalizeInput(ans));
                if (isCorrect) {
                    input.classList.remove('incorrect');
                    input.classList.add('correct');
                    input.disabled = true;
                    this.disabled  = true;
                    fb.textContent = 'Правильно!';
                    fb.className   = 'quiz-feedback correct';
                } else {
                    input.classList.remove('correct');
                    input.classList.add('incorrect');
                    fb.textContent = 'Неправильно. Попробуйте ещё раз.';
                    fb.className   = 'quiz-feedback incorrect';
                }
            });
        });

        container.querySelectorAll('.quiz-input').forEach(input => {
            input.addEventListener('keydown', function(e) {
                if (e.key === 'Enter') {
                    const btn = this.closest('.quiz-item').querySelector('.quiz-check-btn');
                    if (btn && !btn.disabled) btn.click();
                }
            });
        });
    }

    function showCard(idx) {
        currentCard = idx;
        container.querySelectorAll('.tim-9-card').forEach((c, i) => {
            c.classList.toggle('visible', i === idx);
            c.hidden = (i !== idx);
        });
        counterEl.textContent = (idx + 1) + ' / ' + TOTAL_CARDS;
        prevBtn.disabled = (idx === 0);
        nextBtn.disabled = (idx === TOTAL_CARDS - 1);
    }

    prevBtn.addEventListener('click', () => { if (currentCard > 0)               showCard(currentCard - 1); });
    nextBtn.addEventListener('click', () => { if (currentCard < TOTAL_CARDS - 1) showCard(currentCard + 1); });

    buildCards();
    showCard(0);
}

// ============================================================
// PANEL MANAGER
// ============================================================
const initializers = {
    'panel-tim-1': () => new DragDropExercise({ rootId: 'ex-dragdrop-tim-01', exercises: p1exercises }),
    'panel-tim-gap': () => new GapTextExercise({ rootId: 'ex-gaptext-tim-gap', instruction: pGapInstruction, paragraphs: pGapParagraphs, gaps: pGapGaps, showHints: true }),
    'panel-tim-2': () => new DragDropExercise({ rootId: 'ex-dragdrop-tim-02', exercises: p2exercises }),
    'panel-tim-3': () => new DragDropExercise({ rootId: 'ex-dragdrop-tim-03', exercises: p3exercises }),
    'panel-tim-4': () => new FlashcardExercise({ rootId: 'ex-flashcards-tim-04', cards: p4cards }),
    'panel-tim-5': () => new FlashcardExercise({ rootId: 'ex-flashcards-tim-05', cards: p5cards }),
    'panel-tim-9': () => initPanelTim9()
};

initPanelManager({ initializers, enableAccessControl: true });
