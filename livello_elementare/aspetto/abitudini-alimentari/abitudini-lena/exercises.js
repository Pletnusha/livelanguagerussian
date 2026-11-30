import DragDropExercise from '/assets/js/engines/DragDropExercise.js';
import FlashcardExercise from '/assets/js/engines/FlashcardExercise.js';
import GapTextExercise from '/assets/js/engines/GapTextExercise.js';
import { initPanelManager } from '/assets/js/panel-manager.js';

// Pagina «Лена — привычки в еде» — gruppo «НСВ — упражнения „Привычки в еде“» (A2), PM 30.11.2026.
// Fonte: testo PM «НСВ — привычка — Лена» (Obsidian: 3 Azione / Вид глагола / A2 / Тексты — несовершенный вид), parola per parola.
// Schema (PM 30.11.2026): 1 D&D misto circostanze + coppia (public, spiegazioni) · 2 D&D circostanze e complementi (student) · 3 D&D solo aspetto (paid)
// 4 FC circostanze e complementi, due lati (public, spiegazioni) · 5 FC aspetto (student) · gap (student) · test panel-len-9 (public).

// ============================================================
// PANEL gap — GapText · student · «ЛЕНА — НУТРИЦИОЛОГ»
// 21 lacune: luogo «где?» (1, 8, 9, 20), tempo (19, 21), avverbi senza parentesi (2, 13),
// coppia НСВ/СВ (3, 10, 14, 16), много + genitivo (4–7, 12), complemento oggetto (11, 15, 17, 18).
// Senza lacuna: moto a luogo (в спортзал, на работу), avverbi con più scelte (сначала, потом, всегда, часто, завтра),
// oggetti uguali alla base (большой кофе, обед…). 14: solo «создать».
// ============================================================
const pGapInstruction = "Leggi il testo e scrivi la forma corretta della parola tra parentesi. Dove non ci sono parentesi, scrivi la parola che manca.";
const pGapParagraphs = [
    "Лена работает нутрициологом в {{1}}. Здоровое питание — это её работа и её жизнь.",
    "Лена встаёт {{2}}. Сначала она пьёт большой кофе с молоком: без кофе Лена не может даже {{3}} кроссовки. Потом она идёт в спортзал.",
    "Лена много занимается спортом, поэтому она ест очень много {{4}}, {{5}}, {{6}} и {{7}}. А хлеб и макароны Лена не ест.",
    "Продукты Лена покупает в {{8}} или на {{9}}.",
    "На работу Лена всегда {{10}} обед из дома: контейнер с курицей и салатом. И {{11}} воды — Лена пьёт много {{12}}.",
    "Лена разбирается в травах и обожает травяные чаи. {{13}} у неё целая полка с травами: мята, ромашка, шалфей. Она хочет {{14}} {{15}} травяного чая.",
    "Друзья часто {{16}} {{17}}, что полезно, а что нет. Женя показывает ей своё приложение, Тимур рассказывает {{18}} про сою. Лена слушает и пьёт чай.",
    "В {{19}} в {{20}} Лена заказывает травяной чай.",
    "— Чай? В баре? — удивляется Андрей.",
    "— Завтра в {{21}} спортзал, — отвечает Лена."
];
const pGapGaps = {
    1:  { hint: "Центр здоровья",     answers: ["Центре здоровья"] },
    2:  {                             answers: ["рано"] },
    3:  { hint: "находить / найти",   answers: ["найти"] },
    4:  { hint: "овощи",              answers: ["овощей"] },
    5:  { hint: "фрукты",             answers: ["фруктов"] },
    6:  { hint: "рыба",               answers: ["рыбы"] },
    7:  { hint: "курица",             answers: ["курицы"] },
    8:  { hint: "фермерский магазин", answers: ["фермерском магазине"] },
    9:  { hint: "рынок",              answers: ["рынке"] },
    10: { hint: "брать / взять",      answers: ["берёт"] },
    11: { hint: "большая бутылка",    answers: ["большую бутылку"] },
    12: { hint: "вода",               answers: ["воды"] },
    13: {                             answers: ["дома"] },
    14: { hint: "создавать / создать", answers: ["создать"] },
    15: { hint: "своя марка",         answers: ["свою марку"] },
    16: { hint: "спрашивать / спросить", answers: ["спрашивают"] },
    17: { hint: "Лена",               answers: ["Лену"] },
    18: { hint: "своя теория",        answers: ["свою теорию"] },
    19: { hint: "пятница",            answers: ["пятницу"] },
    20: { hint: "бар",                answers: ["баре"] },
    21: { hint: "семь",               answers: ["семь"] }
};

// ============================================================
// PANEL 1 — DragDrop · public
// «ДЕНЬ ЛЕНЫ»: circostanze (где? / когда?) e coppia НСВ/СВ alternate, frasi dal testo PM «Лена»; con spiegazioni. *2: aggiunto «Каждое утро», «она» → «Лена» (marcatore dell'abitudine)
// ============================================================
const p1exercises = [
    {
        instruction: "Trascina la forma giusta.",
        text: "Лена работает нутрициологом в {{1}}.",
        words: ["Центр здоровья", "Центре здоровья", "Центра здоровья"],
        correctAnswers: { 1: "Центре здоровья" },
        explanation: "Dove? в + prepositivo. «В Центр здоровья» = dove vai (moto a luogo)."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Каждое утро Лена сначала {{1}} большой кофе с молоком.",
        words: ["пить", "выпьет", "пьёт"],
        correctAnswers: { 1: "пьёт" },
        explanation: "Каждое утро = abitudine → imperfettivo. «Выпьет» = perfettivo, una volta nel futuro."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Без кофе Лена не может даже {{1}} кроссовки.",
        words: ["найти", "находить", "найдёт"],
        correctAnswers: { 1: "найти" },
        explanation: "Dopo «не может» l'infinito; trovare = risultato → perfettivo."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Продукты Лена покупает в {{1}} или на рынке.",
        words: ["фермерском магазине", "фермерский магазин", "фермерского магазина"],
        correctAnswers: { 1: "фермерском магазине" },
        explanation: "Dove compra? в + prepositivo."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "На работу Лена всегда {{1}} обед из дома.",
        words: ["брать", "возьмёт", "берёт"],
        correctAnswers: { 1: "берёт" },
        explanation: "Всегда = sempre → imperfettivo."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "{{1}} у неё целая полка с травами.",
        words: ["Домой", "Дома", "Дом"],
        correctAnswers: { 1: "Дома" },
        explanation: "Dove? дома = a casa (stato). «Домой» = verso casa."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Она хочет {{1}} свою марку травяного чая.",
        words: ["создаёт", "создать", "создавать"],
        correctAnswers: { 1: "создать" },
        explanation: "Хочет + perfettivo: vuole un risultato."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Друзья часто {{1}} Лену, что полезно, а что нет.",
        words: ["спрашивают", "спросят", "спрашивать"],
        correctAnswers: { 1: "спрашивают" },
        explanation: "Часто = spesso → imperfettivo."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "В {{1}} в баре Лена заказывает травяной чай.",
        words: ["пятница", "пятнице", "пятницу"],
        correctAnswers: { 1: "пятницу" },
        explanation: "Quando? в + accusativo con i giorni: в пятницу."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "— Завтра в {{1}} спортзал, — отвечает Лена.",
        words: ["семи", "семь", "семью"],
        correctAnswers: { 1: "семь" },
        explanation: "A che ora? в + accusativo: в семь."
    }
];

// ============================================================
// PANEL 2 — DragDrop · student
// «ЧТО И ГДЕ»: solo circostanze e complementi dal testo PM «Лена» (много + genitivo, oggetto, где?); senza spiegazioni. «не ест хлеба» è norma → mai tra le sbagliate
// ============================================================
const p2exercises = [
    {
        instruction: "Trascina la forma giusta.",
        text: "Лена ест очень много {{1}}, фруктов, рыбы и курицы.",
        words: ["овощи", "овощами", "овощей"],
        correctAnswers: { 1: "овощей" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "А {{1}} и макароны Лена не ест.",
        words: ["хлеб", "хлебе", "хлебом"],
        correctAnswers: { 1: "хлеб" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Продукты Лена покупает в фермерском магазине или на {{1}}.",
        words: ["рынок", "рынке", "рынка"],
        correctAnswers: { 1: "рынке" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "На работу Лена всегда берёт {{1}} из дома.",
        words: ["обеда", "обед", "обедом"],
        correctAnswers: { 1: "обед" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "И {{1}} воды — Лена пьёт много воды.",
        words: ["большую бутылку", "большой бутылки", "большая бутылка"],
        correctAnswers: { 1: "большую бутылку" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Лена пьёт много {{1}}.",
        words: ["воды", "воду", "вода"],
        correctAnswers: { 1: "воды" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Лена разбирается в {{1}} и обожает травяные чаи.",
        words: ["травы", "травами", "травах"],
        correctAnswers: { 1: "травах" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Дома у неё целая полка с {{1}}: мята, ромашка, шалфей.",
        words: ["трав", "травами", "травы"],
        correctAnswers: { 1: "травами" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Друзья часто спрашивают {{1}}, что полезно, а что нет.",
        words: ["Лену", "Лене", "Лена"],
        correctAnswers: { 1: "Лену" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Тимур рассказывает {{1}} теорию про сою.",
        words: ["своя", "свою", "своей"],
        correctAnswers: { 1: "свою" }
    }
];

// ============================================================
// PANEL 3 — DragDrop · paid
// «ОБЫЧНЫЙ ДЕНЬ»: solo aspetto, frasi dal testo PM «Лена»; senza spiegazioni. *1, *3, *4, *6, *10: aggiunto marcatore dell'abitudine (каждый день, всегда, обычно, по пятницам invece di в пятницу) — approvato dalla PM 30.11.2026
// ============================================================
const p3exercises = [
    {
        instruction: "Trascina la forma giusta.",
        text: "Каждый день Лена {{1}} рано.",
        words: ["встанет", "встаёт", "вставать"],
        correctAnswers: { 1: "встаёт" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Лена много {{1}} спортом.",
        words: ["занимается", "позанимается", "заниматься"],
        correctAnswers: { 1: "занимается" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Лена каждый день {{1}} очень много овощей, фруктов, рыбы и курицы.",
        words: ["съест", "есть", "ест"],
        correctAnswers: { 1: "ест" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Продукты Лена всегда {{1}} в фермерском магазине или на рынке.",
        words: ["покупает", "купит", "покупать"],
        correctAnswers: { 1: "покупает" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "На работу Лена всегда {{1}} обед из дома.",
        words: ["возьмёт", "брать", "берёт"],
        correctAnswers: { 1: "берёт" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Лена обычно {{1}} много воды.",
        words: ["выпьет", "пьёт", "пить"],
        correctAnswers: { 1: "пьёт" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Она хочет {{1}} свою марку травяного чая.",
        words: ["создавать", "создаст", "создать"],
        correctAnswers: { 1: "создать" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Без кофе Лена не может даже {{1}} кроссовки.",
        words: ["находить", "найти", "найдёт"],
        correctAnswers: { 1: "найти" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Друзья часто {{1}} Лену, что полезно, а что нет.",
        words: ["спросят", "спрашивают", "спросить"],
        correctAnswers: { 1: "спрашивают" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "По пятницам в баре Лена {{1}} травяной чай.",
        words: ["закажет", "заказывать", "заказывает"],
        correctAnswers: { 1: "заказывает" }
    }
];

// ============================================================
// PANEL 4 — Flashcard · public
// «ГДЕ? ЧТО? КОМУ?»: due lati — inizio della frase → circostanza / complemento dal testo PM «Лена»; con spiegazioni. Sbagliate (QUIZ): [senso, forma]. 4: fronte dalla frase «На работу Лена всегда берёт обед из дома: контейнер…»; 10: parti invertite
// ============================================================
const p4cards = [
    { front: "Лена работает нутрициологом", back: "в Центре здоровья", distractors: ["в Центр здоровья", "в Центра здоровья"], explanation: "Dove? в + prepositivo. «В Центр» = dove vai." },
    { front: "Лена ест очень много", back: "овощей, фруктов, рыбы и курицы", distractors: ["овощи, фрукты, рыбу и курицу", "овощами, фруктами, рыбой и курицей"], explanation: "Много + genitivo." },
    { front: "Продукты Лена покупает", back: "в фермерском магазине или на рынке", distractors: ["в фермерский магазин или на рынок", "в фермерского магазина или на рынка"], explanation: "Dove? в / на + prepositivo." },
    { front: "На работу Лена всегда берёт контейнер", back: "с курицей и салатом", distractors: ["курицу и салат", "с курицы и салата"], explanation: "С + strumentale: con il pollo e l'insalata." },
    { front: "И большую бутылку воды — Лена пьёт", back: "много воды", distractors: ["много воду", "много вода"], explanation: "Много + genitivo." },
    { front: "Лена разбирается", back: "в травах", distractors: ["в травы", "в травам"], explanation: "Разбираться в + prepositivo: intendersi di erbe." },
    { front: "Друзья часто спрашивают", back: "Лену, что полезно, а что нет", distractors: ["Лене, что полезно, а что нет", "Лена, что полезно, а что нет"], explanation: "Спрашивать кого? accusativo — in italiano «chiedere a», in russo senza «a»." },
    { front: "Женя показывает", back: "ей своё приложение", distractors: ["её своё приложение", "она своё приложение"], explanation: "Показывать кому? dativo: ей." },
    { front: "Тимур рассказывает", back: "свою теорию про сою", distractors: ["своей теории про сою", "своя теория про сою"], explanation: "Рассказывать что? accusativo: свою теорию." },
    { front: "Лена заказывает травяной чай", back: "в пятницу в баре", distractors: ["в пятнице в бар", "в пятница в бара"], explanation: "Quando? в + accusativo; dove? в + prepositivo." }
];

// ============================================================
// PANEL 5 — Flashcard · student
// «ВСЕГДА ИЛИ ХОЧЕТ?»: due lati — inizio con marcatore → verbo + seguito; scelta dell'aspetto; senza spiegazioni. Sbagliate (QUIZ): [senso, forma]. * = marcatori già approvati dalla PM (pannelli 1 e 3)
// ============================================================
const p5cards = [
    { front: "Каждый день Лена", back: "встаёт рано", distractors: ["встанет рано", "вставать рано"] },
    { front: "Каждое утро Лена сначала", back: "пьёт большой кофе с молоком", distractors: ["выпьет большой кофе с молоком", "пить большой кофе с молоком"] },
    { front: "Без кофе Лена не может даже", back: "найти кроссовки", distractors: ["находить кроссовки", "найдёт кроссовки"] },
    { front: "Лена много", back: "занимается спортом", distractors: ["позанимается спортом", "заниматься спортом"] },
    { front: "Лена каждый день", back: "ест очень много овощей", distractors: ["съест очень много овощей", "есть очень много овощей"] },
    { front: "Продукты Лена всегда", back: "покупает в фермерском магазине", distractors: ["купит в фермерском магазине", "покупать в фермерском магазине"] },
    { front: "На работу Лена всегда", back: "берёт обед из дома", distractors: ["возьмёт обед из дома", "брать обед из дома"] },
    { front: "Она хочет", back: "создать свою марку травяного чая", distractors: ["создавать свою марку травяного чая", "создаст свою марку травяного чая"] },
    { front: "Друзья часто", back: "спрашивают Лену, что полезно", distractors: ["спросят Лену, что полезно", "спрашивать Лену, что полезно"] },
    { front: "По пятницам в баре Лена", back: "заказывает травяной чай", distractors: ["закажет травяной чай", "заказывать травяной чай"] }
];

// ============================================================
// PANEL 9 — Quiz misto (multiple choice + match + write) · public — ripasso di tutto
// 0-(MC_END-1):          multiple choice
// MC_END-(MATCH_END-1):  match game
// MATCH_END onwards:     text input
// ============================================================
function initPanelLen9() {
    const panel = document.getElementById('panel-len-9');
    if (!panel) return;

    const container = panel.querySelector('#len-9-cards-container');
    const prevBtn   = panel.querySelector('#len-9-deck-prev');
    const nextBtn   = panel.querySelector('#len-9-deck-next');
    const counterEl = panel.querySelector('#len-9-deck-counter');

    let currentCard = 0;

    const multipleChoiceData = [
        { question: "Лена работает нутрициологом в ___.", options: ["Центре здоровья", "Центр здоровья", "Центра здоровья"], answer: "Центре здоровья" },
        { question: "На работу Лена всегда ___ обед из дома.", options: ["возьмёт", "брать", "берёт"], answer: "берёт" },
        { question: "Лена ест очень много ___.", options: ["овощей", "овощи", "овощами"], answer: "овощей" },
        { question: "Она хочет ___ свою марку травяного чая.", options: ["создавать", "создать", "создаст"], answer: "создать" },
        { question: "Друзья часто спрашивают ___.", options: ["Лене", "Лену", "Лена"], answer: "Лену" },
        { question: "Продукты Лена покупает на ___.", options: ["рынок", "рынка", "рынке"], answer: "рынке" },
        { question: "Друзья часто ___ Лену, что полезно.", options: ["спрашивают", "спросят", "спрашивать"], answer: "спрашивают" },
        { question: "Лена пьёт много ___.", options: ["воду", "вода", "воды"], answer: "воды" },
        { question: "В ___ в баре Лена заказывает травяной чай.", options: ["пятнице", "пятницу", "пятница"], answer: "пятницу" },
        { question: "Без кофе Лена не может даже ___ кроссовки.", options: ["найти", "находить", "найдёт"], answer: "найти" }
    ];
    const matchPairs = [
        { left: "Лена работает нутрициологом", right: "в Центре здоровья" },
        { left: "Каждый день Лена", right: "встаёт рано" },
        { left: "Без кофе Лена не может даже", right: "найти кроссовки" },
        { left: "Лена ест очень много", right: "овощей, фруктов, рыбы и курицы" },
        { left: "Продукты Лена покупает", right: "в фермерском магазине или на рынке" },
        { left: "На работу Лена всегда берёт", right: "обед из дома" },
        { left: "Лена разбирается", right: "в травах" },
        { left: "Она хочет создать", right: "свою марку травяного чая" },
        { left: "Друзья часто спрашивают", right: "Лену, что полезно, а что нет" },
        { left: "Тимур рассказывает", right: "свою теорию про сою" }
    ];
    const quizData = [
        { id: "len9-w1", promptPrefix: "Лена работает нутрициологом в ", promptSuffix: " (Центр здоровья).", answers: ["Центре здоровья"] },
        { id: "len9-w2", promptPrefix: "На работу Лена всегда ", promptSuffix: " (брать / взять) обед из дома.", answers: ["берёт"] },
        { id: "len9-w3", promptPrefix: "Лена ест очень много ", promptSuffix: " (рыба) и курицы.", answers: ["рыбы"] },
        { id: "len9-w4", promptPrefix: "Она хочет ", promptSuffix: " (создавать / создать) свою марку травяного чая.", answers: ["создать"] },
        { id: "len9-w5", promptPrefix: "Друзья часто спрашивают ", promptSuffix: " (Лена).", answers: ["Лену"] },
        { id: "len9-w6", promptPrefix: "Продукты Лена покупает в ", promptSuffix: " (фермерский магазин).", answers: ["фермерском магазине"] },
        { id: "len9-w7", promptPrefix: "Друзья часто ", promptSuffix: " (спрашивать / спросить) Лену, что полезно.", answers: ["спрашивают"] },
        { id: "len9-w8", promptPrefix: "Лена пьёт много ", promptSuffix: " (вода).", answers: ["воды"] },
        { id: "len9-w9", promptPrefix: "В ", promptSuffix: " (пятница) в баре Лена заказывает травяной чай.", answers: ["пятницу"] },
        { id: "len9-w10", promptPrefix: "Тимур рассказывает ", promptSuffix: " (своя теория) про сою.", answers: ["свою теорию"] }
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
            card.className = 'fca01-card-container len-9-card';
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
        container.querySelectorAll('.len-9-card').forEach(card => {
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
                const card    = this.closest('.len-9-card');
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
        container.querySelectorAll('.len-9-card').forEach((c, i) => {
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
    'panel-len-gap': () => new GapTextExercise({ rootId: 'ex-gaptext-len-gap', instruction: pGapInstruction, paragraphs: pGapParagraphs, gaps: pGapGaps, showHints: true }),
    'panel-len-1': () => new DragDropExercise({ rootId: 'ex-dragdrop-len-01', exercises: p1exercises }),
    'panel-len-2': () => new DragDropExercise({ rootId: 'ex-dragdrop-len-02', exercises: p2exercises }),
    'panel-len-3': () => new DragDropExercise({ rootId: 'ex-dragdrop-len-03', exercises: p3exercises }),
    'panel-len-4': () => new FlashcardExercise({ rootId: 'ex-flashcards-len-04', cards: p4cards }),
    'panel-len-5': () => new FlashcardExercise({ rootId: 'ex-flashcards-len-05', cards: p5cards }),
    'panel-len-9': () => initPanelLen9()
};

initPanelManager({ initializers, enableAccessControl: true });
