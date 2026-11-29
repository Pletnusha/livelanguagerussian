import DragDropExercise from '/assets/js/engines/DragDropExercise.js';
import FlashcardExercise from '/assets/js/engines/FlashcardExercise.js';
import { initPanelManager } from '/assets/js/panel-manager.js';

// ============================================================
// PANEL 1 — DragDrop · public · "В ГОСТИНОЙ"
// Frasi da strumentale doma (pannelli 1–3 e pannello 5 «Комната с балконом»). Distrattori: senso (genere/numero)
// + forma senza н- (за им, над ей, между ими). Plurale: между X и Y → между ними. Schema per stanze approvato PM 29.11.2026.
// ============================================================
const P1_INSTR = "Sostituisci il nome con il pronome.";
const P1_RULE = "Dopo за / перед / над / под / рядом с / между il pronome prende н-: за ним, над ней, между ними.";
const p1exercises = [
    {
        instruction: P1_INSTR,
        text: "Диван стоит перед&nbsp;телевизором. → Диван стоит {{1}}.",
        words: ["перед ней", "перед им", "перед ним"],
        correctAnswers: { 1: "перед ним" },
        explanation: "телевизор (m.) → перед ним. " + P1_RULE
    },
    {
        instruction: P1_INSTR,
        text: "Картина висит над&nbsp;полкой. → Картина висит {{1}}.",
        words: ["над ней", "над ним", "над ей"],
        correctAnswers: { 1: "над ней" },
        explanation: "полка (f.) → над ней. " + P1_RULE
    },
    {
        instruction: P1_INSTR,
        text: "Ковёр лежит между книжным шкафом и&nbsp;обеденным столом. → Ковёр лежит {{1}}.",
        words: ["между ним", "между ними", "между ими"],
        correctAnswers: { 1: "между ними" },
        explanation: "шкаф e стол (due oggetti) → между ними. " + P1_RULE
    },
    {
        instruction: P1_INSTR,
        text: "Часы висят рядом с&nbsp;картиной. → Часы висят {{1}}.",
        words: ["рядом с ним", "рядом с ней", "рядом с ей"],
        correctAnswers: { 1: "рядом с ней" },
        explanation: "картина (f.) → рядом с ней. " + P1_RULE
    },
    {
        instruction: P1_INSTR,
        text: "Лампа висит над&nbsp;старинным диваном. → Лампа висит {{1}}.",
        words: ["над ним", "над ней", "над им"],
        correctAnswers: { 1: "над ним" },
        explanation: "диван (m.) → над ним. " + P1_RULE
    },
    {
        instruction: P1_INSTR,
        text: "Кресло стоит рядом с&nbsp;книжной полкой. → Кресло стоит {{1}}.",
        words: ["рядом с ними", "рядом с ей", "рядом с ней"],
        correctAnswers: { 1: "рядом с ней" },
        explanation: "полка (f.) → рядом с ней. " + P1_RULE
    },
    {
        instruction: P1_INSTR,
        text: "Балконная дверь за&nbsp;шкафом. → Балконная дверь {{1}}.",
        words: ["за ним", "за ней", "за им"],
        correctAnswers: { 1: "за ним" },
        explanation: "шкаф (m.) → за ним. " + P1_RULE
    },
    {
        instruction: P1_INSTR,
        text: "Книжный стеллаж в&nbsp;углу между балконной дверью и&nbsp;дверью в&nbsp;комнату. → Книжный стеллаж в&nbsp;углу {{1}}.",
        words: ["между ней", "между ими", "между ними"],
        correctAnswers: { 1: "между ними" },
        explanation: "балконная дверь e дверь (due oggetti) → между ними. " + P1_RULE
    },
    {
        instruction: P1_INSTR,
        text: "Пульт лежит перед&nbsp;новым телевизором. → Пульт лежит {{1}}.",
        words: ["перед ними", "перед ним", "перед им"],
        correctAnswers: { 1: "перед ним" },
        explanation: "телевизор (m.) → перед ним. " + P1_RULE
    },
    {
        instruction: P1_INSTR,
        text: "Часы висят над&nbsp;старинным камином. → Часы висят {{1}}.",
        words: ["над ней", "над им", "над ним"],
        correctAnswers: { 1: "над ним" },
        explanation: "камин (m.) → над ним. " + P1_RULE
    }
];

// ============================================================
// PANEL 2 — DragDrop · student · "НА КУХНЕ"
// Frasi da strumentale doma (pannelli 1–3, 5, 6 «Где кофе?») corrette dalla PM 29.11.2026:
// мусорное ведро под раковиной, стол перед холодильником, полка над коробками, вытяжка над плитой (frase PM).
// Nessuna spiegazione (student). Approvato PM 29.11.2026.
// ============================================================
const p2exercises = [
    {
        instruction: P1_INSTR,
        text: "Коврик лежит перед&nbsp;холодильником. → Коврик лежит {{1}}.",
        words: ["перед ней", "перед ним", "перед им"],
        correctAnswers: { 1: "перед ним" }
    },
    {
        instruction: P1_INSTR,
        text: "Стол стоит перед&nbsp;холодильником. → Стол стоит {{1}}.",
        words: ["перед ними", "перед им", "перед ним"],
        correctAnswers: { 1: "перед ним" }
    },
    {
        instruction: P1_INSTR,
        text: "Мусорное ведро стоит под&nbsp;раковиной. → Мусорное ведро стоит {{1}}.",
        words: ["под ней", "под ним", "под ей"],
        correctAnswers: { 1: "под ней" }
    },
    {
        instruction: P1_INSTR,
        text: "Лампа висит над&nbsp;столом. → Лампа висит {{1}}.",
        words: ["над ним", "над ней", "над им"],
        correctAnswers: { 1: "над ним" }
    },
    {
        instruction: P1_INSTR,
        text: "Кофе рядом с&nbsp;солью. → Кофе {{1}}.",
        words: ["рядом с ним", "рядом с ей", "рядом с ней"],
        correctAnswers: { 1: "рядом с ней" }
    },
    {
        instruction: P1_INSTR,
        text: "Кофе в&nbsp;шкафу за&nbsp;холодильником. → Кофе в&nbsp;шкафу {{1}}.",
        words: ["за ней", "за ним", "за им"],
        correctAnswers: { 1: "за ним" }
    },
    {
        instruction: P1_INSTR,
        text: "Соль на&nbsp;верхней полке между сахаром и&nbsp;кофе. → Соль на&nbsp;верхней полке {{1}}.",
        words: ["между ним", "между ими", "между ними"],
        correctAnswers: { 1: "между ними" }
    },
    {
        instruction: P1_INSTR,
        text: "Полка над&nbsp;коробками с&nbsp;бытовой техникой. → Полка {{1}}.",
        words: ["над ним", "над ними", "над ими"],
        correctAnswers: { 1: "над ними" }
    },
    {
        instruction: P1_INSTR,
        text: "Кофе на&nbsp;средней полке рядом с&nbsp;кофеваркой. → Кофе на&nbsp;средней полке {{1}}.",
        words: ["рядом с ней", "рядом с ним", "рядом с ей"],
        correctAnswers: { 1: "рядом с ней" }
    },
    {
        instruction: P1_INSTR,
        text: "Вытяжка над&nbsp;газовой плитой. → Вытяжка {{1}}.",
        words: ["над ним", "над ей", "над ней"],
        correctAnswers: { 1: "над ней" }
    }
];

// ============================================================
// PANEL 3 — DragDrop · paid · "ПО КВАРТИРЕ"
// Ingresso, camera da letto, bagno, appartamento intero. Frasi da strumentale doma (pannelli 1–3, 5)
// + туалетная бумага (frase PM 26.11.2026). Nessuna spiegazione (paid). Approvato PM 29.11.2026.
// ============================================================
const p3exercises = [
    {
        instruction: P1_INSTR,
        text: "Полка для ключей под&nbsp;зеркалом. → Полка для ключей {{1}}.",
        words: ["под ней", "под им", "под ним"],
        correctAnswers: { 1: "под ним" }
    },
    {
        instruction: P1_INSTR,
        text: "Зеркало между входной дверью и&nbsp;большим окном. → Зеркало {{1}}.",
        words: ["между ними", "между ней", "между ими"],
        correctAnswers: { 1: "между ними" }
    },
    {
        instruction: P1_INSTR,
        text: "Коробки стоят за&nbsp;белым шкафом. → Коробки стоят {{1}}.",
        words: ["за ними", "за ним", "за им"],
        correctAnswers: { 1: "за ним" }
    },
    {
        instruction: P1_INSTR,
        text: "Тумбочка стоит рядом с&nbsp;кроватью. → Тумбочка стоит {{1}}.",
        words: ["рядом с ним", "рядом с ней", "рядом с ей"],
        correctAnswers: { 1: "рядом с ней" }
    },
    {
        instruction: P1_INSTR,
        text: "Шкаф стоит между дверью и&nbsp;окном. → Шкаф стоит {{1}}.",
        words: ["между ним", "между ими", "между ними"],
        correctAnswers: { 1: "между ними" }
    },
    {
        instruction: P1_INSTR,
        text: "Туалетная бумага в&nbsp;ящике под&nbsp;раковиной. → Туалетная бумага в&nbsp;ящике {{1}}.",
        words: ["под ней", "под ним", "под ей"],
        correctAnswers: { 1: "под ней" }
    },
    {
        instruction: P1_INSTR,
        text: "Полотенце висит за&nbsp;душевой кабиной. → Полотенце висит {{1}}.",
        words: ["за ним", "за ей", "за ней"],
        correctAnswers: { 1: "за ней" }
    },
    {
        instruction: P1_INSTR,
        text: "Ванная находится рядом с&nbsp;кухней. → Ванная находится {{1}}.",
        words: ["рядом с ней", "рядом с ним", "рядом с ей"],
        correctAnswers: { 1: "рядом с ней" }
    },
    {
        instruction: P1_INSTR,
        text: "Коридор находится между кухней и&nbsp;спальней. → Коридор находится {{1}}.",
        words: ["между ней", "между ними", "между ими"],
        correctAnswers: { 1: "между ними" }
    },
    {
        instruction: P1_INSTR,
        text: "В&nbsp;коридоре между ванной и&nbsp;спальней — большое зеркало. → Зеркало {{1}}.",
        words: ["между ним", "между ими", "между ними"],
        correctAnswers: { 1: "между ними" }
    }
];

// ============================================================
// PANEL 4 — Flashcard · public · "В ГОСТИНОЙ"
// Fronte = frase senza verbo (soggiorno); retro = frase con pronome. 4 frasi nuove (doma p2, p5) + 6 ripetizioni
// dal pannello 1. Distrattori: genere/numero + forma senza н-. Approvato PM 29.11.2026.
// ============================================================
const P4_RULE = " Dopo за / перед / над / под / рядом с / между il pronome prende н-: за ним, над ней, между ними.";
const p4cards = [
    { front: "Полка рядом с квадратной картиной", back: "Полка рядом с ней", distractors: ["Полка рядом с ним", "Полка рядом с ей"], explanation: "картина (f.) → рядом с ней." + P4_RULE },
    { front: "Маленький круглый ковёр перед бархатным креслом", back: "Маленький круглый ковёр перед ним", distractors: ["Маленький круглый ковёр перед ней", "Маленький круглый ковёр перед им"], explanation: "кресло (n.) → перед ним." + P4_RULE },
    { front: "Ковёр между книжным шкафом и обеденным столом", back: "Ковёр между ними", distractors: ["Ковёр между ним", "Ковёр между ими"], explanation: "шкаф e стол (due oggetti) → между ними." + P4_RULE },
    { front: "Высокая лампа рядом с книжным стеллажом", back: "Высокая лампа рядом с ним", distractors: ["Высокая лампа рядом с ней", "Высокая лампа рядом с им"], explanation: "стеллаж (m.) → рядом с ним." + P4_RULE },
    { front: "Большая картина над журнальным столиком", back: "Большая картина над ним", distractors: ["Большая картина над ней", "Большая картина над им"], explanation: "столик (m.) → над ним." + P4_RULE },
    { front: "Диван перед телевизором", back: "Диван перед ним", distractors: ["Диван перед ней", "Диван перед им"], explanation: "телевизор (m.) → перед ним." + P4_RULE },
    { front: "Книжный стеллаж между балконной дверью и дверью в комнату", back: "Книжный стеллаж между ними", distractors: ["Книжный стеллаж между ней", "Книжный стеллаж между ими"], explanation: "балконная дверь e дверь (due oggetti) → между ними." + P4_RULE },
    { front: "Картина над полкой", back: "Картина над ней", distractors: ["Картина над ним", "Картина над ей"], explanation: "полка (f.) → над ней." + P4_RULE },
    { front: "Балконная дверь за шкафом", back: "Балконная дверь за ним", distractors: ["Балконная дверь за ней", "Балконная дверь за им"], explanation: "шкаф (m.) → за ним." + P4_RULE },
    { front: "Часы над старинным камином", back: "Часы над ним", distractors: ["Часы над ними", "Часы над им"], explanation: "камин (m.) → над ним." + P4_RULE }
];

// ============================================================
// PANEL 5 — Flashcard · student · "НА КУХНЕ"
// Le stesse 10 frasi del pannello 2 (cucina), senza verbo. Nessuna spiegazione (student). Approvato PM 29.11.2026.
// ============================================================
const p5cards = [
    { front: "Коврик перед холодильником", back: "Коврик перед ним", distractors: ["Коврик перед ней", "Коврик перед им"] },
    { front: "Стол перед холодильником", back: "Стол перед ним", distractors: ["Стол перед ними", "Стол перед им"] },
    { front: "Мусорное ведро под раковиной", back: "Мусорное ведро под ней", distractors: ["Мусорное ведро под ним", "Мусорное ведро под ей"] },
    { front: "Лампа над столом", back: "Лампа над ним", distractors: ["Лампа над ней", "Лампа над им"] },
    { front: "Кофе рядом с солью", back: "Кофе рядом с ней", distractors: ["Кофе рядом с ним", "Кофе рядом с ей"] },
    { front: "Кофе в шкафу за холодильником", back: "Кофе в шкафу за ним", distractors: ["Кофе в шкафу за ней", "Кофе в шкафу за им"] },
    { front: "Соль на верхней полке между сахаром и кофе", back: "Соль на верхней полке между ними", distractors: ["Соль на верхней полке между ним", "Соль на верхней полке между ими"] },
    { front: "Полка над коробками с бытовой техникой", back: "Полка над ними", distractors: ["Полка над ним", "Полка над ими"] },
    { front: "Кофе на средней полке рядом с кофеваркой", back: "Кофе на средней полке рядом с ней", distractors: ["Кофе на средней полке рядом с ним", "Кофе на средней полке рядом с ей"] },
    { front: "Вытяжка над газовой плитой", back: "Вытяжка над ней", distractors: ["Вытяжка над ним", "Вытяжка над ей"] }
];

// ============================================================
// PANEL 6 — Flashcard · paid · "ПО КВАРТИРЕ"
// Le stesse 10 frasi del pannello 3 (ingresso, camera, bagno), senza verbo. Nessuna spiegazione (paid). Approvato PM 29.11.2026.
// ============================================================
const p6cards = [
    { front: "Полка для ключей под зеркалом", back: "Полка для ключей под ним", distractors: ["Полка для ключей под ней", "Полка для ключей под им"] },
    { front: "Зеркало между входной дверью и большим окном", back: "Зеркало между ними", distractors: ["Зеркало между ней", "Зеркало между ими"] },
    { front: "Коробки за белым шкафом", back: "Коробки за ним", distractors: ["Коробки за ними", "Коробки за им"] },
    { front: "Тумбочка рядом с кроватью", back: "Тумбочка рядом с ней", distractors: ["Тумбочка рядом с ним", "Тумбочка рядом с ей"] },
    { front: "Шкаф между дверью и окном", back: "Шкаф между ними", distractors: ["Шкаф между ним", "Шкаф между ими"] },
    { front: "Туалетная бумага в ящике под раковиной", back: "Туалетная бумага в ящике под ней", distractors: ["Туалетная бумага в ящике под ним", "Туалетная бумага в ящике под ей"] },
    { front: "Полотенце за душевой кабиной", back: "Полотенце за ней", distractors: ["Полотенце за ним", "Полотенце за ей"] },
    { front: "Ванная рядом с кухней", back: "Ванная рядом с ней", distractors: ["Ванная рядом с ним", "Ванная рядом с ей"] },
    { front: "Коридор между кухней и спальней", back: "Коридор между ними", distractors: ["Коридор между ней", "Коридор между ими"] },
    { front: "Зеркало в коридоре между ванной и спальней", back: "Зеркало в коридоре между ними", distractors: ["Зеркало в коридоре между ним", "Зеркало в коридоре между ими"] }
];

// ============================================================
// PANEL 7 — Quiz misto (multiple choice + match + write) · public
// «ТЕСТ»: 10 MC + 10 match + 10 write, frasi da tutte le stanze (pannelli 1–6). Approvato PM 29.11.2026.
// Controllo morbido: maiuscole, ё/е, punto finale e spazi non contano (come na-nyom).
// 0-(MC_END-1):          multiple choice
// MC_END-(MATCH_END-1):  match game
// MATCH_END onwards:     text input
// ============================================================
function initPanelPronStr7() {
    const panel = document.getElementById('panel-pron-str-7');
    if (!panel) return;

    const container = panel.querySelector('#pron-str-7-cards-container');
    const prevBtn   = panel.querySelector('#pron-str-7-deck-prev');
    const nextBtn   = panel.querySelector('#pron-str-7-deck-next');
    const counterEl = panel.querySelector('#pron-str-7-deck-counter');

    let currentCard = 0;

    const multipleChoiceData = [
        { question: "Лампа висит над старинным диваном. → Лампа висит ___.", options: ["над ней", "над ним", "над им"], answer: "над ним" },
        { question: "Вытяжка над газовой плитой. → Вытяжка ___.", options: ["над ней", "над ним", "над ей"], answer: "над ней" },
        { question: "Шкаф стоит между дверью и окном. → Шкаф стоит ___.", options: ["между ним", "между ими", "между ними"], answer: "между ними" },
        { question: "Кресло стоит рядом с книжной полкой. → Кресло стоит ___.", options: ["рядом с ним", "рядом с ней", "рядом с ей"], answer: "рядом с ней" },
        { question: "Мусорное ведро стоит под раковиной. → Мусорное ведро стоит ___.", options: ["под ним", "под ей", "под ней"], answer: "под ней" },
        { question: "Тумбочка стоит рядом с кроватью. → Тумбочка стоит ___.", options: ["рядом с ней", "рядом с ним", "рядом с ей"], answer: "рядом с ней" },
        { question: "Полка над коробками с бытовой техникой. → Полка ___.", options: ["над ними", "над ним", "над ими"], answer: "над ними" },
        { question: "Пульт лежит перед новым телевизором. → Пульт лежит ___.", options: ["перед ней", "перед им", "перед ним"], answer: "перед ним" },
        { question: "Полотенце висит за душевой кабиной. → Полотенце висит ___.", options: ["за ним", "за ней", "за ей"], answer: "за ней" },
        { question: "Часы висят над старинным камином. → Часы висят ___.", options: ["над ней", "над им", "над ним"], answer: "над ним" }
    ];
    const matchPairs = [
        { left: "Диван перед телевизором", right: "Диван перед ним" },
        { left: "Картина над полкой", right: "Картина над ней" },
        { left: "Ковёр между книжным шкафом и обеденным столом", right: "Ковёр между ними" },
        { left: "Балконная дверь за шкафом", right: "Балконная дверь за ним" },
        { left: "Кофе рядом с солью", right: "Кофе рядом с ней" },
        { left: "Стол перед холодильником", right: "Стол перед ним" },
        { left: "Соль на верхней полке между сахаром и кофе", right: "Соль на верхней полке между ними" },
        { left: "Полка для ключей под зеркалом", right: "Полка для ключей под ним" },
        { left: "Ванная рядом с кухней", right: "Ванная рядом с ней" },
        { left: "Коридор между кухней и спальней", right: "Коридор между ними" }
    ];
    const quizData = [
        { id: "pron-str-001", promptPrefix: "Кофе в шкафу за холодильником. → Кофе в шкафу ", promptSuffix: ".", answers: ["за ним"] },
        { id: "pron-str-002", promptPrefix: "Книжный стеллаж в углу между балконной дверью и дверью в комнату. → Книжный стеллаж в углу ", promptSuffix: ".", answers: ["между ними"] },
        { id: "pron-str-003", promptPrefix: "Туалетная бумага в ящике под раковиной. → Туалетная бумага в ящике ", promptSuffix: ".", answers: ["под ней"] },
        { id: "pron-str-004", promptPrefix: "Высокая лампа рядом с книжным стеллажом. → Высокая лампа ", promptSuffix: ".", answers: ["рядом с ним"] },
        { id: "pron-str-005", promptPrefix: "Лампа висит над столом. → Лампа висит ", promptSuffix: ".", answers: ["над ним"] },
        { id: "pron-str-006", promptPrefix: "Зеркало между входной дверью и большим окном. → Зеркало ", promptSuffix: ".", answers: ["между ними"] },
        { id: "pron-str-007", promptPrefix: "Большая картина над журнальным столиком. → Большая картина ", promptSuffix: ".", answers: ["над ним"] },
        { id: "pron-str-008", promptPrefix: "Кофе на средней полке рядом с кофеваркой. → Кофе на средней полке ", promptSuffix: ".", answers: ["рядом с ней"] },
        { id: "pron-str-009", promptPrefix: "Коробки стоят за белым шкафом. → Коробки стоят ", promptSuffix: ".", answers: ["за ним"] },
        { id: "pron-str-010", promptPrefix: "Маленький круглый ковёр перед бархатным креслом. → Маленький круглый ковёр ", promptSuffix: ".", answers: ["перед ним"] }
    ];

    const MC_END      = multipleChoiceData.length;
    const MATCH_END   = MC_END + matchPairs.length;
    const TOTAL_CARDS = MATCH_END + quizData.length;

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
            card.className = 'fca01-card-container pron-str-7-card';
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
        container.querySelectorAll('.pron-str-7-card').forEach(card => {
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
                const card    = this.closest('.pron-str-7-card');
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
        container.querySelectorAll('.pron-str-7-card').forEach((c, i) => {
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
    'panel-pron-str-1': () => new DragDropExercise({ rootId: 'ex-dragdrop-pron-str-01', exercises: p1exercises }),
    'panel-pron-str-2': () => new DragDropExercise({ rootId: 'ex-dragdrop-pron-str-02', exercises: p2exercises }),
    'panel-pron-str-3': () => new DragDropExercise({ rootId: 'ex-dragdrop-pron-str-03', exercises: p3exercises }),
    'panel-pron-str-4': () => new FlashcardExercise({ rootId: 'ex-flashcards-pron-str-04', cards: p4cards }),
    'panel-pron-str-5': () => new FlashcardExercise({ rootId: 'ex-flashcards-pron-str-05', cards: p5cards }),
    'panel-pron-str-6': () => new FlashcardExercise({ rootId: 'ex-flashcards-pron-str-06', cards: p6cards }),
    'panel-pron-str-7': () => initPanelPronStr7()
};

initPanelManager({ initializers, enableAccessControl: true });
