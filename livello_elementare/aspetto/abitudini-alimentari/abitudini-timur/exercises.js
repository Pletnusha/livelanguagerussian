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
// PANEL MANAGER
// ============================================================
const initializers = {
    'panel-tim-1': () => new DragDropExercise({ rootId: 'ex-dragdrop-tim-01', exercises: p1exercises })
};

initPanelManager({ initializers, enableAccessControl: true });
