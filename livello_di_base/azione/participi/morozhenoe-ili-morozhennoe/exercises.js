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
// PANEL 2 — DragDrop · student
// «СОБЕСЕДОВАНИЕ» · н ↔ нн, senza spiegazioni. Lessico nuovo: глаженый, стриженый, рваный, кошеный, жареный (№10 «жаренным на масле»: НСВ + parole dipendenti). Frasi composte con permesso PM. Approvato PM 29.11.2026.
// ============================================================
const p2exercises = [
    {
        instruction: "Trascina la forma giusta.",
        text: "Марко достаёт из&nbsp;шкафа чистую {{1}} рубашку: завтра у&nbsp;него собеседование.",
        words: ["выглаженую", "глаженую", "глаженную"],
        correctAnswers: { 1: "глаженую" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Брюки, {{1}} мамой ещё вечером, висят на&nbsp;стуле.",
        words: ["глаженые", "выглаженые", "выглаженные"],
        correctAnswers: { 1: "выглаженные" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Вчера Марко подстригся, и&nbsp;теперь из&nbsp;зеркала на&nbsp;него смотрит {{1}} молодой человек.",
        words: ["подстриженный", "стриженный", "подстриженый"],
        correctAnswers: { 1: "подстриженный" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "У&nbsp;Паши, друга Марко, {{1}} затылок и&nbsp;длинная чёлка.",
        words: ["стриженый", "подстриженый", "стриженный"],
        correctAnswers: { 1: "стриженый" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "{{1}} джинсы на&nbsp;собеседование не&nbsp;надевают.",
        words: ["рванные", "порваные", "рваные"],
        correctAnswers: { 1: "рваные" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Джинсы, {{1}} собакой, Марко выбросил ещё весной.",
        words: ["рваные", "порванные", "порваные"],
        correctAnswers: { 1: "порванные" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "У&nbsp;входа в&nbsp;офис пахнет {{1}} травой.",
        words: ["кошенной", "кошеной", "скошеной"],
        correctAnswers: { 1: "кошеной" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Траву, {{1}} утром, садовник уже собрал в&nbsp;мешки.",
        words: ["скошенную", "кошеную", "скошеную"],
        correctAnswers: { 1: "скошенную" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "В&nbsp;кафе напротив офиса всегда пахнет {{1}} кофе.",
        words: ["поджареным", "жаренным", "жареным"],
        correctAnswers: { 1: "жареным" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "После собеседования Марко съест бутерброд с&nbsp;хлебом, {{1}} на&nbsp;сливочном масле.",
        words: ["жаренным", "жареным", "поджареным"],
        correctAnswers: { 1: "жаренным" }
    }
];

// ============================================================
// PANEL MANAGER
// ============================================================
const initializers = {
    'panel-mor-1': () => new DragDropExercise({ rootId: 'ex-dragdrop-mor-01', exercises: p1exercises }),
    'panel-mor-2': () => new DragDropExercise({ rootId: 'ex-dragdrop-mor-02', exercises: p2exercises })
};

initPanelManager({ initializers, enableAccessControl: true });
