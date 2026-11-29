import DragDropExercise from '/assets/js/engines/DragDropExercise.js';
import FlashcardExercise from '/assets/js/engines/FlashcardExercise.js';
import { initPanelManager } from '/assets/js/panel-manager.js';

// Pagina «Мороженое или мороженное?» (Livello di base · Azione + Descrizione · Причастия), collegata all'articolo «Холодильник по-русски» (29.11.2026)
// e alla guida LLR_B1_morozhenoe_guida.pdf. Alternativa: aggettivo verbale «н» (какой? НСВ, senza prefisso, senza parole dipendenti)
// ↔ participio «нн» (что сделали? prefisso/СВ oppure parole dipendenti).
// Decisioni PM 29.11.2026: niente eccezioni (невиданный…), niente forme brevi; frasi composte su modello Gramota.ru e articoli del blog
// (in «Курсы» non c'è materiale su н/нн); lessico non solo cucina (мороженый, вязаный, крашеный, ломаный, стираный, глаженый, стриженый).
// Distrattori: (1) stessa radice con «н» sbagliata; (2) l'altra forma della coppia con «н» sbagliata — sempre errati per la norma.
// Schema: 1 D&D (con spiegazioni) · 2 D&D · 3 FC (con spiegazioni) · 4 FC · 5 FC paid · Quiz (panel-mor-9), 30 domande

// ============================================================
// PANEL 1 — DragDrop · public
// «ЗИМА У БАБУШКИ» · н ↔ нн, con spiegazioni. №1 = originale dall'articolo «Холодильник по-русски»; le altre composte con permesso PM 29.11.2026. Approvato PM 29.11.2026.
// ============================================================
const p1exercises = [
    {
        instruction: "Trascina la forma giusta.",
        text: "Через несколько часов получались твёрдые белые круги — {{1}} молоко.",
        words: ["мороженное", "мороженое", "замороженое"],
        correctAnswers: { 1: "мороженое" },
        explanation: "Com'è il latte? Nessun prefisso, nessuna parola dipendente → aggettivo, una «н». Attenzione: «мороженое» da solo = gelato."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Молоко, {{1}} на&nbsp;морозе, бабушка хранит в&nbsp;сенях.",
        words: ["мороженное", "мороженое", "замороженое"],
        correctAnswers: { 1: "мороженное" },
        explanation: "«на морозе» è una parola dipendente → participio, due «н»."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Внук всю зиму ходит по&nbsp;дому в&nbsp;{{1}} носках.",
        words: ["вязанных", "связаных", "вязаных"],
        correctAnswers: { 1: "вязаных" },
        explanation: "Che calzini? вязать, senza prefisso né parole dipendenti → una «н»."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Это носки, {{1}} бабушкой прошлой зимой.",
        words: ["связаные", "вязаные", "связанные"],
        correctAnswers: { 1: "связанные" },
        explanation: "связать è perfettivo (prefisso с-) e c'è «бабушкой» → due «н»."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Во&nbsp;дворе стоит старый {{1}} забор.",
        words: ["крашеный", "крашенный", "покрашеный"],
        correctAnswers: { 1: "крашеный" },
        explanation: "Una qualità del recinto: красить, nessun prefisso → una «н»."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Ворота дед покрасил в&nbsp;субботу, и&nbsp;теперь {{1}} ворота блестят на&nbsp;солнце.",
        words: ["покрашеные", "покрашенные", "крашенные"],
        correctAnswers: { 1: "покрашенные" },
        explanation: "Prefisso по- (verbo perfettivo) → due «н»."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Сосед-итальянец говорит с&nbsp;бабушкой на&nbsp;{{1}} русском.",
        words: ["ломаном", "ломанном", "сломаном"],
        correctAnswers: { 1: "ломаном" },
        explanation: "«Ломаный русский» = russo stentato: una qualità, una «н»."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "На&nbsp;крыльце стоит {{1}} стул&nbsp;— внук сломал его вчера.",
        words: ["сломаный", "ломанный", "сломанный"],
        correctAnswers: { 1: "сломанный" },
        explanation: "сломать, prefisso с- → due «н»."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Бабушка вешает на&nbsp;мороз {{1}} бельё&nbsp;— так оно пахнет свежестью.",
        words: ["стиранное", "стираное", "постираное"],
        correctAnswers: { 1: "стираное" },
        explanation: "Che biancheria? стирать, nessun prefisso, nessuna parola dipendente → una «н»."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Завтра бабушка принесёт с&nbsp;мороза бельё, {{1}} ещё в&nbsp;понедельник.",
        words: ["постиранное", "постираное", "стираное"],
        correctAnswers: { 1: "постиранное" },
        explanation: "Prefisso по- e parole dipendenti («ещё в понедельник») → due «н»."
    }
];

// ============================================================
// PANEL MANAGER
// ============================================================
const initializers = {
    'panel-mor-1': () => new DragDropExercise({ rootId: 'ex-dragdrop-mor-01', exercises: p1exercises })
};

initPanelManager({ initializers, enableAccessControl: true });
