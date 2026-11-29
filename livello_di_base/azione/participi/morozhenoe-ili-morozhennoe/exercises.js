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
// PANEL 3 — Flashcard · public
// «В СТАРОМ ГОРОДКЕ» · н ↔ нн con «ё»: мощёный, плетёный, гружёный, пилёный, кипячёный; con spiegazioni. Frasi composte con permesso PM. Approvato PM 29.11.2026.
// ============================================================
const p3cards = [
    { front: "Туристы гуляют по&nbsp;___ улицам старого городка.", back: "мощёным", distractors: ["мощённым", "вымощеным"], explanation: "Che strade? мостить, senza prefisso né parole dipendenti → una «н»." },
    { front: "Главная площадь, ___ камнем ещё в&nbsp;девятнадцатом веке,&nbsp;— самое красивое место в&nbsp;городе.", back: "вымощенная", distractors: ["вымощеная", "мощёная"], explanation: "Prefisso вы- e parole dipendenti («камнем», «в XIX веке») → due «н»." },
    { front: "На&nbsp;рынке бабушки продают ___ корзины.", back: "плетёные", distractors: ["плетённые", "сплетёные"], explanation: "Che cestini? плести, nessun prefisso → una «н». La «ё» non cambia la regola." },
    { front: "Аня купила корзину, ___ из&nbsp;ивовой лозы, и&nbsp;положит в&nbsp;неё яблоки.", back: "сплетённую", distractors: ["сплетёную", "плетёную"], explanation: "сплести è perfettivo (с-), e c'è «из ивовой лозы» → due «н»." },
    { front: "Мимо рынка медленно едет ___ машина.", back: "гружёная", distractors: ["гружённая", "нагруженая"], explanation: "Un camion carico: qualità, грузить senza prefisso → una «н»." },
    { front: "Вчера мы видели грузовик, ___ до&nbsp;самого верха арбузами.", back: "нагруженный", distractors: ["нагруженый", "гружёный"], explanation: "Prefisso на- e parole dipendenti → due «н»." },
    { front: "В&nbsp;гостевом доме у&nbsp;печки лежат ___ дрова.", back: "пилёные", distractors: ["пилённые", "распиленые"], explanation: "Legna segata: qualità, пилить senza prefisso → una «н»." },
    { front: "Брёвна, ___ хозяином ещё летом, сохнут под&nbsp;навесом.", back: "распиленные", distractors: ["распиленые", "пилёные"], explanation: "Prefisso рас- e «хозяином», «летом» → due «н»." },
    { front: "Утром хозяйка всегда ставит на&nbsp;стол графин с&nbsp;___ водой.", back: "кипячёной", distractors: ["кипячённой", "вскипячёной"], explanation: "Acqua bollita: qualità, кипятить senza prefisso → una «н»." },
    { front: "Воду, ___ в&nbsp;старом самоваре, гости пили с&nbsp;мёдом.", back: "вскипячённую", distractors: ["вскипячёную", "кипячёную"], explanation: "Prefisso вс- e «в старом самоваре» → due «н»." }
];

// ============================================================
// PANEL 4 — Flashcard · student
// «НА ДАЧЕ В ОКТЯБРЕ» · senza spiegazioni. Nuovo (4): квашеный / заквашенный, солёный / засоленный; ripasso (6) dai pannelli 1–2: вязаный, покрашенный, стираное, скошенное, сломанные, мороженые. Approvato PM 29.11.2026.
// ============================================================
const p4cards = [
    { front: "В&nbsp;погребе у&nbsp;соседки всегда стоит бочка с&nbsp;___ капустой.", back: "квашеной", distractors: ["квашенной", "заквашеной"] },
    { front: "Капусту, ___ ещё в&nbsp;сентябре, соседка достанет к&nbsp;Новому году.", back: "заквашенную", distractors: ["заквашеную", "квашеную"] },
    { front: "На&nbsp;столе стоит банка ___ огурцов.", back: "солёных", distractors: ["солённых", "засоленых"] },
    { front: "Огурцы, ___ по&nbsp;бабушкиному рецепту, получились хрустящими.", back: "засоленные", distractors: ["засоленые", "солёные"] },
    { front: "Вечером будет прохладно, и&nbsp;дед наденет ___ свитер.", back: "вязаный", distractors: ["вязанный", "связаный"] },
    { front: "Скамейку, ___ в&nbsp;зелёный цвет весной, пора красить снова.", back: "покрашенную", distractors: ["покрашеную", "крашеную"] },
    { front: "Вчера мы сняли с&nbsp;верёвки ___ бельё.", back: "стираное", distractors: ["стиранное", "постираное"] },
    { front: "Сено, ___ в&nbsp;августе, лежит под&nbsp;навесом.", back: "скошенное", distractors: ["скошеное", "кошеное"] },
    { front: "Ночью был сильный ветер, и&nbsp;утром мы собрали во&nbsp;дворе все ___ ветки.", back: "сломанные", distractors: ["сломаные", "ломанные"] },
    { front: "В&nbsp;морозилке лежат ___ ягоды&nbsp;— соседка собрала их ещё летом.", back: "мороженые", distractors: ["мороженные", "замороженые"] }
];

// ============================================================
// PANEL 5 — Flashcard · paid
// «РЕМОНТ В СТАРОМ ДОМЕ» · senza spiegazioni. Stessa base НСВ senza prefisso in ogni frase (красим, белила, плела, стирала, сушим): decidono solo le parole dipendenti; «не-» non è prefisso; dipendente prima del nome. Nuovo: белёный / белённый, сушёный / сушённый. Approvato PM 29.11.2026.
// ============================================================
const p5cards = [
    { front: "В&nbsp;старом доме все полы ___: так было принято в&nbsp;деревне.", back: "крашеные", distractors: ["крашенные", "покрашеные"] },
    { front: "Мастера мы не&nbsp;звали, красим сами: полы, ___ масляной краской, будут сохнуть два дня.", back: "крашенные", distractors: ["крашеные", "покрашеные"] },
    { front: "Стены на&nbsp;кухне ___&nbsp;— бабушка белила их каждую весну.", back: "белёные", distractors: ["белённые", "побелёные"] },
    { front: "Белим стены и&nbsp;сейчас, по&nbsp;старинке: стены, ___ известью, пахнут чистотой.", back: "белённые", distractors: ["белёные", "побелёные"] },
    { front: "Доски на&nbsp;веранде не&nbsp;красили ни&nbsp;разу, и&nbsp;теперь под&nbsp;ногами скрипят ___ доски.", back: "некрашеные", distractors: ["некрашенные", "непокрашеные"] },
    { front: "Коврики бабушка плела сама, и&nbsp;у&nbsp;кровати до&nbsp;сих пор лежит ___ коврик.", back: "плетёный", distractors: ["плетённый", "сплетёный"] },
    { front: "Плела она и&nbsp;половики: половик, ___ из&nbsp;лоскутов, лежит у&nbsp;порога.", back: "плетённый", distractors: ["плетёный", "сплетёный"] },
    { front: "Гладить рубашку никто не&nbsp;стал, и&nbsp;в&nbsp;шкафу висела ___ рубашка.", back: "неглаженая", distractors: ["неглаженная", "невыглаженая"] },
    { front: "Новые шторы бабушка не&nbsp;покупала, а&nbsp;стирала старые: ___ много раз шторы совсем выцвели.", back: "стиранные", distractors: ["стираные", "постираные"] },
    { front: "Травы мы сушим сами, без&nbsp;сушилки: ___ на&nbsp;солнце травы висят на&nbsp;чердаке.", back: "сушённые", distractors: ["сушёные", "высушеные"] }
];

// ============================================================
// PANEL MANAGER
// ============================================================
const initializers = {
    'panel-mor-1': () => new DragDropExercise({ rootId: 'ex-dragdrop-mor-01', exercises: p1exercises }),
    'panel-mor-2': () => new DragDropExercise({ rootId: 'ex-dragdrop-mor-02', exercises: p2exercises }),
    'panel-mor-3': () => new FlashcardExercise({ rootId: 'ex-flashcards-mor-03', cards: p3cards }),
    'panel-mor-4': () => new FlashcardExercise({ rootId: 'ex-flashcards-mor-04', cards: p4cards }),
    'panel-mor-5': () => new FlashcardExercise({ rootId: 'ex-flashcards-mor-05', cards: p5cards })
};

initPanelManager({ initializers, enableAccessControl: true });
