import GapTextExercise from '/assets/js/engines/GapTextExercise.js';
import { initPanelManager } from '/assets/js/panel-manager.js';

// Pagina «Лена — привычки в еде» — gruppo «НСВ — упражнения „Привычки в еде“» (A2), PM 30.11.2026.
// Fonte: testo PM «НСВ — привычка — Лена» (Obsidian: 3 Azione / Вид глагола / A2 / Тексты — несовершенный вид), parola per parola.
// Primo passo: solo il gap (accettato dalla PM 30.11.2026). Gli altri pannelli e il test dopo — numero da chiedere alla PM.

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
// PANEL MANAGER
// ============================================================
const initializers = {
    'panel-len-gap': () => new GapTextExercise({ rootId: 'ex-gaptext-len-gap', instruction: pGapInstruction, paragraphs: pGapParagraphs, gaps: pGapGaps, showHints: true })
};

initPanelManager({ initializers, enableAccessControl: true });
