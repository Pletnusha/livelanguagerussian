import DragDropExercise from '/assets/js/engines/DragDropExercise.js';
import FlashcardExercise from '/assets/js/engines/FlashcardExercise.js';
import { initPanelManager } from '/assets/js/panel-manager.js';

// Pagina «Отглагольное прилагательное и причастие» (ex «Мороженое или мороженное?», slug n-ili-nn; Livello di base · Azione + Descrizione · Причастия), collegata all'articolo «Холодильник по-русски» (29.11.2026)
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
// PANEL 9 — Quiz misto (multiple choice + match + write) · public — ripasso di tutto
// 0-(MC_END-1):          multiple choice
// MC_END-(MATCH_END-1):  match game
// MATCH_END onwards:     text input
// ============================================================
function initPanelMor9() {
    const panel = document.getElementById('panel-mor-9');
    if (!panel) return;

    const container = panel.querySelector('#mor-9-cards-container');
    const prevBtn   = panel.querySelector('#mor-9-deck-prev');
    const nextBtn   = panel.querySelector('#mor-9-deck-next');
    const counterEl = panel.querySelector('#mor-9-deck-counter');

    let currentCard = 0;

    const multipleChoiceData = [
        { question: "В магазине продают ___ рыбу.", options: ["мороженную", "замороженую", "мороженую"], answer: "мороженую" },
        { question: "Рыбу, ___ ещё на корабле, привезли в порт.", options: ["замороженную", "замороженую", "мороженую"], answer: "замороженную" },
        { question: "Дети катаются по ___ дорожкам парка.", options: ["мощённым", "мощёным", "вымощеным"], answer: "мощёным" },
        { question: "На голове у девочки ___ шапка.", options: ["связаная", "вязаная", "вязанная"], answer: "вязаная" },
        { question: "Шапку, ___ мамой, девочка не снимает всю зиму.", options: ["вязаную", "связаную", "связанную"], answer: "связанную" },
        { question: "Курица, ___ в духовке, пахнет на всю квартиру.", options: ["жаренная", "жареная", "поджареная"], answer: "жаренная" },
        { question: "У дома стоит ___ скамейка.", options: ["крашеная", "покрашеная", "крашенная"], answer: "крашеная" },
        { question: "Мальчик ходит в ___ джинсах.", options: ["рванных", "порваных", "рваных"], answer: "рваных" },
        { question: "Хозяйка подала гостям ___ грибы.", options: ["засоленые", "солёные", "солённые"], answer: "солёные" },
        { question: "Грибы, ___ в бочке ещё осенью, хозяйка подаёт только зимой.", options: ["засоленные", "засоленые", "солёные"], answer: "засоленные" }
    ];
    const matchPairs = [
        { left: "Мама гладит бельё, и в шкафу лежат только ___ простыни.", right: "глаженые" },
        { left: "Брюки, ___ на старой гладильной доске, висят на стуле.", right: "глаженные" },
        { left: "Парикмахер стрижёт собак: в салоне сидят ___ пудели.", right: "стриженые" },
        { left: "Пудель, ___ в салоне, весело бегает по двору.", right: "стриженный" },
        { left: "Траву косим сами: во дворе пахнет ___ травой.", right: "кошеной" },
        { left: "Трава, ___ рано утром, быстро сохнет.", right: "кошенная" },
        { left: "Дрова пилим сами: у сарая лежат ___ дрова.", right: "пилёные" },
        { left: "Дрова, ___ дедом, сложены под навесом.", right: "пилённые" },
        { left: "Воду кипятим сами: на столе стоит ___ вода.", right: "кипячёная" },
        { left: "Вода, ___ в чайнике, уже остыла.", right: "кипячённая" }
    ];
    const quizData = [
        { id: "mor9-w1", promptPrefix: "Мама часто жарит картошку, и папа любит ", promptSuffix: " картошку больше, чем варёную.", answers: ["жареную"] },
        { id: "mor9-w2", promptPrefix: "Картошку мама жарит на сале: ", promptSuffix: " на сале картошка пахнет на всю квартиру.", answers: ["жаренная", "поджаренная"] },
        { id: "mor9-w3", promptPrefix: "Огурцы мы солим сами: зимой на столе всегда ", promptSuffix: " огурцы.", answers: ["солёные", "засоленные"] },
        { id: "mor9-w4", promptPrefix: "Мы заморозили клубнику, и теперь ", promptSuffix: " клубника лежит в морозилке.", answers: ["замороженная", "мороженая"] },
        { id: "mor9-w5", promptPrefix: "Дед покрасил забор, и теперь ", promptSuffix: " забор видно издалека.", answers: ["покрашенный", "крашеный"] },
        { id: "mor9-w6", promptPrefix: "Брюки Марко гладил сам: ", promptSuffix: " с вечера брюки висят на стуле.", answers: ["глаженные", "выглаженные", "поглаженные"] },
        { id: "mor9-w7", promptPrefix: "Сосед говорит по-русски с ошибками, на ", promptSuffix: " русском.", answers: ["ломаном"] },
        { id: "mor9-w8", promptPrefix: "Новые джинсы порвала собака: ", promptSuffix: " собакой джинсы пришлось выбросить.", answers: ["порванные", "рванные"] },
        { id: "mor9-w9", promptPrefix: "Рубашку никто не гладил, и Марко пошёл на собеседование в ", promptSuffix: " рубашке.", answers: ["неглаженой", "невыглаженной"] },
        { id: "mor9-w10", promptPrefix: "Улицы в старом городе мостили камнем: ", promptSuffix: " камнем улицы красивы и сейчас.", answers: ["мощённые", "вымощенные"] }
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
            card.className = 'fca01-card-container mor-9-card';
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
        container.querySelectorAll('.mor-9-card').forEach(card => {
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
                const card    = this.closest('.mor-9-card');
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
        container.querySelectorAll('.mor-9-card').forEach((c, i) => {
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
    'panel-mor-1': () => new DragDropExercise({ rootId: 'ex-dragdrop-mor-01', exercises: p1exercises }),
    'panel-mor-2': () => new DragDropExercise({ rootId: 'ex-dragdrop-mor-02', exercises: p2exercises }),
    'panel-mor-3': () => new FlashcardExercise({ rootId: 'ex-flashcards-mor-03', cards: p3cards }),
    'panel-mor-4': () => new FlashcardExercise({ rootId: 'ex-flashcards-mor-04', cards: p4cards }),
    'panel-mor-5': () => new FlashcardExercise({ rootId: 'ex-flashcards-mor-05', cards: p5cards }),
    'panel-mor-9': () => initPanelMor9()
};

initPanelManager({ initializers, enableAccessControl: true });
