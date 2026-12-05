import DragDropExercise from '/assets/js/engines/DragDropExercise.js';
import FlashcardExercise from '/assets/js/engines/FlashcardExercise.js';
import { initPanelManager } from '/assets/js/panel-manager.js';

// ============================================================
// «МОЖНО» (Elementare · Aspetto · Нужно · можно · нельзя) — piano approvato PM 01.12.2026.
// Можно + perfettivo: possibilità / permesso per una volta (увидеть картину, задать вопрос).
// Можно + imperfettivo: regola per tutti / processo (долго ходить, каждое воскресенье приходить).
// In ogni pannello СВ e НСВ si alternano (circa 5 + 5); la scelta è data dal contesto russo.
// Pannelli: 1–3 DragDrop (public / student / paid), 4–5 Flashcard (public / student), 6 test (public).
// I pannelli vengono riempiti uno alla volta, dopo il «да» della PM.
// ============================================================

// PANEL 1 — DragDrop · public · «В МУЗЕЕ»
// PANEL 2 — DragDrop · student · «ПРАВИЛА ГОСТИНИЦЫ»
// PANEL 3 — DragDrop · paid · «ПРАВИЛА В ОФИСЕ»
// PANEL 4 — Flashcard · public · «НА ЭКЗАМЕНЕ»
// PANEL 5 — Flashcard · student · «ДОМА У ЕЁ РОДИТЕЛЕЙ»
// PANEL 6 — Test · public · 10 scelta multipla + 10 abbinamento + 10 da scrivere

// ============================================================
// PANEL 1 — DragDrop · public
// «В МУЗЕЕ»: coppie СВ / НСВ nella stessa situazione. Approvato PM 01.12.2026.
// ============================================================
const p1exercises = [
    {
        instruction: "Trascina la forma giusta.",
        text: "В&nbsp;воскресенье можно {{1}} в&nbsp;Третьяковку.",
        words: ["сходить", "ходить", "сходит"],
        correctAnswers: { 1: "сходить" },
        explanation: "Una volta, andata e ritorno → perfettivo: можно сходить."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Галерея огромная: по&nbsp;залам можно долго {{1}}.",
        words: ["ходит", "ходить", "сходить"],
        correctAnswers: { 1: "ходить" },
        explanation: "«Долго» = processo → imperfettivo: можно долго ходить."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "В&nbsp;зале 25 можно {{1}} «Утро в&nbsp;сосновом лесу» Шишкина.",
        words: ["видеть", "увидеть", "увидит"],
        correctAnswers: { 1: "увидеть" },
        explanation: "Un quadro preciso, un risultato → perfettivo: можно увидеть."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Детали этой картины можно часами {{1}}.",
        words: ["рассмотреть", "рассматривает", "рассматривать"],
        correctAnswers: { 1: "рассматривать" },
        explanation: "«Часами» = processo lungo → imperfettivo: можно рассматривать."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "В&nbsp;залах можно {{1}}, но&nbsp;только без&nbsp;вспышки.",
        words: ["фотографировать", "сфотографировать", "фотографирует"],
        correctAnswers: { 1: "фотографировать" },
        explanation: "Una regola per tutti → imperfettivo: можно фотографировать."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Извините, можно вас попросить {{1}} меня на&nbsp;фоне картины?",
        words: ["фотографировать", "сфотографировать", "сфотографирует"],
        correctAnswers: { 1: "сфотографировать" },
        explanation: "Chiedo un favore per una volta → perfettivo: сфотографировать."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Гиду можно {{1}} вопросы всю экскурсию.",
        words: ["задавать", "задаёт", "задать"],
        correctAnswers: { 1: "задавать" },
        explanation: "«Всю экскурсию» = processo, più volte → imperfettivo: можно задавать."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Простите, можно {{1}} вопрос? — Да, пожалуйста.",
        words: ["задаст", "задавать", "задать"],
        correctAnswers: { 1: "задать" },
        explanation: "Chiedo il permesso per una domanda → perfettivo: можно задать."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Студентам можно {{1}} в&nbsp;галерею бесплатно каждое воскресенье.",
        words: ["прийти", "приходят", "приходить"],
        correctAnswers: { 1: "приходить" },
        explanation: "«Каждое воскресенье» = regola, ripetizione → imperfettivo: можно приходить."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "В&nbsp;это воскресенье вход бесплатный для&nbsp;всех, можно {{1}} всей семьёй.",
        words: ["приходить", "прийти", "придут"],
        correctAnswers: { 1: "прийти" },
        explanation: "«В это воскресенье» = una volta → perfettivo: можно прийти."
    }
];

// ============================================================
// PANEL 2 — DragDrop · student
// «ПРАВИЛА ГОСТИНИЦЫ»: coppie СВ / НСВ nella stessa situazione, senza spiegazioni. Approvato PM 01.12.2026.
// ============================================================
const p2exercises = [
    {
        instruction: "Trascina la forma giusta.",
        text: "В&nbsp;нашей гостинице на&nbsp;балконе можно {{1}}.",
        words: ["выкурить", "курить", "курит"],
        correctAnswers: { 1: "курить" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Можно мне {{1}} сигарету на&nbsp;балконе?",
        words: ["выкурить", "курить", "выкурит"],
        correctAnswers: { 1: "выкурить" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "В&nbsp;отпуске можно долго {{1}} каждое утро: завтрак до&nbsp;11:00.",
        words: ["поспать", "спит", "спать"],
        correctAnswers: { 1: "спать" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Мы только приехали и&nbsp;очень устали. Можно {{1}} час до&nbsp;ужина?",
        words: ["поспать", "спать", "поспит"],
        correctAnswers: { 1: "поспать" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Бассейном можно {{1}} весь день, с&nbsp;8:00 до&nbsp;22:00.",
        words: ["воспользоваться", "пользоваться", "пользуется"],
        correctAnswers: { 1: "пользоваться" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "У&nbsp;меня разрядился телефон. Можно {{1}} вашим?",
        words: ["воспользоваться", "пользоваться", "воспользуется"],
        correctAnswers: { 1: "воспользоваться" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Ужин в&nbsp;номер можно {{1}} каждый вечер до&nbsp;23:00.",
        words: ["заказать", "заказывает", "заказывать"],
        correctAnswers: { 1: "заказывать" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Завтра у&nbsp;нас ранний поезд. Можно {{1}} завтрак в&nbsp;номер на&nbsp;6:00?",
        words: ["заказать", "закажет", "заказывать"],
        correctAnswers: { 1: "заказать" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Полотенца для&nbsp;пляжа можно {{1}} на&nbsp;ресепшене каждый день.",
        words: ["берёт", "брать", "взять"],
        correctAnswers: { 1: "брать" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Я&nbsp;забыл полотенце в&nbsp;номере. Можно {{1}} ещё одно?",
        words: ["брать", "взять", "возьмёт"],
        correctAnswers: { 1: "взять" }
    }
];

// ============================================================
// PANEL 3 — DragDrop · paid
// «ПРАВИЛА В ОФИСЕ»: regola (НСВ) / permesso per una volta (СВ), senza spiegazioni. Approvato PM 01.12.2026.
// ============================================================
const p3exercises = [
    {
        instruction: "Trascina la forma giusta.",
        text: "Машину можно {{1}} на&nbsp;парковке у&nbsp;офиса каждый день.",
        words: ["оставлять", "оставить", "оставляет"],
        correctAnswers: { 1: "оставлять" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Можно {{1}} у&nbsp;вас эту папку?",
        words: ["оставлять", "оставить", "оставит"],
        correctAnswers: { 1: "оставить" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "У&nbsp;нас гибкий график: на&nbsp;работу можно {{1}} к&nbsp;десяти каждый день.",
        words: ["приходить", "прийти", "приходят"],
        correctAnswers: { 1: "приходить" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Завтра утром я&nbsp;иду к&nbsp;врачу. Можно мне {{1}} после обеда?",
        words: ["приходить", "придёт", "прийти"],
        correctAnswers: { 1: "прийти" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "По&nbsp;пятницам с&nbsp;работы можно {{1}} в&nbsp;16:00.",
        words: ["уйти", "уходит", "уходить"],
        correctAnswers: { 1: "уходить" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "У&nbsp;сына сегодня концерт. Можно мне {{1}} пораньше?",
        words: ["уходить", "уйти", "уйдёт"],
        correctAnswers: { 1: "уйти" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "У&nbsp;нас кофе бесплатный, его можно {{1}} сколько захочешь.",
        words: ["пить", "выпить", "пьёт"],
        correctAnswers: { 1: "пить" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Здесь так жарко! Можно {{1}} окно?",
        words: ["откроет", "открывать", "открыть"],
        correctAnswers: { 1: "открыть" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "У&nbsp;нас есть лаундж-зал, там можно {{1}}, если становится слишком шумно.",
        words: ["поработать", "работать", "работает"],
        correctAnswers: { 1: "работать" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Я&nbsp;с&nbsp;семи утра на&nbsp;работе. Можно мне {{1}} десять минут?",
        words: ["отдохнуть", "отдыхать", "отдохнёт"],
        correctAnswers: { 1: "отдохнуть" }
    }
];

// ============================================================
// PANEL 4 — Flashcard · public
// «НА ЭКЗАМЕНЕ»: fronte = inizio della frase con можно, retro = infinito + seguito. Distrattori: aspetto sbagliato / forma sbagliata. Verificato su Gramota.ru e approvato PM 05.12.2026.
// ============================================================
const p4cards = [
    { front: "Во время экзамена можно", back: "пользоваться словарём", distractors: ["воспользоваться словарём", "пользоваться словарь"], explanation: "Regola per tutto l'esame → imperfettivo: пользоваться. Пользоваться + strumentale: словарём." },
    { front: "Профессор, мне плохо. Можно мне", back: "выйти?", distractors: ["выходить?", "выйдет?"], explanation: "Chiedo il permesso per una volta → perfettivo: выйти. Chi chiede: dativo (мне)." },
    { front: "Я не понял задание. Можно", back: "спросить?", distractors: ["спрашивать?", "спросит?"], explanation: "Una domanda, una volta → perfettivo: спросить." },
    { front: "Экзамен идёт три часа, и можно хорошо", back: "обдумать каждый вопрос", distractors: ["обдумывать каждый вопрос", "обдумает каждый вопрос"], explanation: "Possibilità con un risultato: pensarci bene fino in fondo → perfettivo: обдумать." },
    { front: "На этом экзамене можно", back: "пользоваться конспектами", distractors: ["воспользоваться конспектами", "пользоваться конспекты"], explanation: "Regola dell'esame → imperfettivo: пользоваться + strumentale (конспектами)." },
    { front: "У меня ручка не пишет. Можно", back: "взять вашу ручку?", distractors: ["брать вашу ручку?", "взять ваша ручка?"], explanation: "Chiedo il permesso per una volta → perfettivo: взять. Accusativo: вашу ручку." },
    { front: "Каждые сорок пять минут можно", back: "делать перерыв", distractors: ["сделать перерыв", "делать перерыва"], explanation: "«Каждые 45 минут» = regola, ripetizione → imperfettivo: делать перерыв." },
    { front: "До конца экзамена можно", back: "исправлять ответы", distractors: ["исправить ответы", "исправляет ответы"], explanation: "Regola valida fino alla fine dell'esame → imperfettivo: исправлять." },
    { front: "Сначала можно", back: "написать на черновике", distractors: ["писать на черновике", "напишет на черновике"], explanation: "Possibilità, un'azione con risultato → perfettivo: написать. На черновике = in brutta." },
    { front: "Я уже всё написал. Можно", back: "сдать работу?", distractors: ["сдавать работу?", "сдать работа?"], explanation: "Ho finito: chiedo il permesso per una volta → perfettivo: сдать. Accusativo: работу." }
];

// ============================================================
// PANEL 5 — Flashcard · student
// «ДОМА У ЕЁ РОДИТЕЛЕЙ»: fronte = inizio con можно, retro = infinito + seguito; nessuna spiegazione (student). Approvato PM 05.12.2026.
// ============================================================
const p5cards = [
    { front: "Здравствуйте! Куда можно", back: "повесить куртку?", distractors: ["вешать куртку?", "повесит куртку?"] },
    { front: "Не ищи тапочки, у нас дома можно", back: "ходить без тапочек", distractors: ["пойти без тапочек", "ходит без тапочек"] },
    { front: "Мама, можно мне", back: "съесть ещё кусочек торта?", distractors: ["есть ещё кусочек торта?", "съесть ещё кусочек торт?"] },
    { front: "Папа разрешает: в гостиной можно", back: "смотреть телевизор допоздна", distractors: ["посмотреть телевизор допоздна", "смотрит телевизор допоздна"] },
    { front: "Спасибо, всё было очень вкусно! Можно", back: "помочь вам убрать со стола?", distractors: ["помогать вам убрать со стола?", "поможет вам убрать со стола?"] },
    { front: "Ты наш гость, у нас можно", back: "отдыхать сколько захочешь", distractors: ["отдохнуть сколько захочешь", "отдыхает сколько захочешь"] },
    { front: "У меня сел телефон. Можно", back: "позвонить от вас?", distractors: ["звонить от вас?", "позвонит от вас?"] },
    { front: "Папину машину можно", back: "брать по выходным", distractors: ["взять по выходным", "берёт по выходным"] },
    { front: "Уже поздно. Можно нам", back: "остаться у вас на ночь?", distractors: ["оставаться у вас на ночь?", "останется у вас на ночь?"] },
    { front: "Летом на даче у них можно", back: "купаться в озере каждый день", distractors: ["искупаться в озере каждый день", "купается в озере каждый день"] }
];

// ============================================================
// PANEL 9 — Quiz misto (multiple choice + match + write) · public — ripasso di tutto
// 0-(MC_END-1):          multiple choice
// MC_END-(MATCH_END-1):  match game
// MATCH_END onwards:     text input
// ============================================================
function initPanelMozh9() {
    const panel = document.getElementById('panel-mozh-9');
    if (!panel) return;

    const container = panel.querySelector('#mozh-9-cards-container');
    const prevBtn   = panel.querySelector('#mozh-9-deck-prev');
    const nextBtn   = panel.querySelector('#mozh-9-deck-next');
    const counterEl = panel.querySelector('#mozh-9-deck-counter');

    let currentCard = 0;

    const multipleChoiceData = [
        { question: "Мы устали и&nbsp;хотим есть. В&nbsp;музее есть кафе, там можно ___.", options: ["обедать", "пообедать", "пообедает"], answer: "пообедать" },
        { question: "Детали этой картины можно часами ___.", options: ["рассматривать", "рассмотреть", "рассматривает"], answer: "рассматривать" },
        { question: "Простите, можно ___? — Да, входите.", options: ["входить", "войдёт", "войти"], answer: "войти" },
        { question: "Больных можно ___ с&nbsp;17 до&nbsp;19 часов.", options: ["посетить", "посещает", "посещать"], answer: "посещать" },
        { question: "В&nbsp;отпуске можно долго ___ каждое утро.", options: ["спать", "поспать", "спит"], answer: "спать" },
        { question: "У&nbsp;меня разрядился телефон. Можно ___ вашим?", options: ["воспользуется", "воспользоваться", "пользоваться"], answer: "воспользоваться" },
        { question: "По&nbsp;пятницам с&nbsp;работы можно ___ в&nbsp;16:00.", options: ["уйти", "уходить", "уходит"], answer: "уходить" },
        { question: "Профессор, мне плохо. Можно мне ___?", options: ["выйти", "выходить", "выйдет"], answer: "выйти" },
        { question: "Каждые сорок пять минут можно ___ перерыв.", options: ["сделать", "делает", "делать"], answer: "делать" },
        { question: "Уже поздно. Можно нам ___ у&nbsp;вас на&nbsp;ночь?", options: ["остаться", "оставаться", "останется"], answer: "остаться" }
    ];
    const matchPairs = [
        { left: "Во время экзамена можно", right: "пользоваться словарём" },
        { left: "Галерея огромная, по залам можно долго", right: "ходить" },
        { left: "Здесь так жарко! Можно", right: "открыть окно?" },
        { left: "Я забыл полотенце в номере. Можно", right: "взять ещё одно?" },
        { left: "У нас кофе бесплатный, его можно", right: "пить сколько захочешь" },
        { left: "Завтра у нас ранний поезд. Можно", right: "заказать завтрак в номер на 6:00?" },
        { left: "Студентам каждое воскресенье можно", right: "приходить в галерею бесплатно" },
        { left: "Я уже всё написал. Можно", right: "сдать работу?" },
        { left: "Папа разрешает: в гостиной можно", right: "смотреть телевизор допоздна" },
        { left: "Мама, можно мне", right: "съесть ещё кусочек торта?" }
    ];
    const quizData = [
        { id: "mozh9-w1", promptPrefix: "В&nbsp;воскресенье можно ", promptSuffix: " в&nbsp;Третьяковку. (ходить / сходить)", answers: ["сходить"] },
        { id: "mozh9-w2", promptPrefix: "Бассейном можно ", promptSuffix: " весь день, с&nbsp;8:00 до&nbsp;22:00. (пользоваться / воспользоваться)", answers: ["пользоваться"] },
        { id: "mozh9-w3", promptPrefix: "Можно мне ", promptSuffix: " сигарету на&nbsp;балконе? (курить / выкурить)", answers: ["выкурить"] },
        { id: "mozh9-w4", promptPrefix: "Машину можно ", promptSuffix: " на&nbsp;парковке у&nbsp;офиса каждый день. (оставлять / оставить)", answers: ["оставлять"] },
        { id: "mozh9-w5", promptPrefix: "Можно ", promptSuffix: " у&nbsp;вас эту папку? (оставлять / оставить)", answers: ["оставить"] },
        { id: "mozh9-w6", promptPrefix: "Гиду можно ", promptSuffix: " вопросы всю экскурсию. (задавать / задать)", answers: ["задавать"] },
        { id: "mozh9-w7", promptPrefix: "Я&nbsp;не&nbsp;понял задание. Можно ", promptSuffix: "? (спрашивать / спросить)", answers: ["спросить"] },
        { id: "mozh9-w8", promptPrefix: "До&nbsp;конца экзамена можно ", promptSuffix: " ответы. (исправлять / исправить)", answers: ["исправлять"] },
        { id: "mozh9-w9", promptPrefix: "Спасибо, всё было очень вкусно! Можно ", promptSuffix: " вам убрать со&nbsp;стола? (помогать / помочь)", answers: ["помочь"] },
        { id: "mozh9-w10", promptPrefix: "Летом на&nbsp;даче можно ", promptSuffix: " в&nbsp;озере каждый день. (купаться / искупаться)", answers: ["купаться"] }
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
            card.className = 'fca01-card-container mozh-9-card';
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
        container.querySelectorAll('.mozh-9-card').forEach(card => {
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
                const card    = this.closest('.mozh-9-card');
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
        container.querySelectorAll('.mozh-9-card').forEach((c, i) => {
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
    'panel-mozh-1': () => new DragDropExercise({ rootId: 'ex-dragdrop-mozh-01', exercises: p1exercises }),
    'panel-mozh-2': () => new DragDropExercise({ rootId: 'ex-dragdrop-mozh-02', exercises: p2exercises }),
    'panel-mozh-3': () => new DragDropExercise({ rootId: 'ex-dragdrop-mozh-03', exercises: p3exercises }),
    'panel-mozh-4': () => new FlashcardExercise({ rootId: 'ex-flashcards-mozh-04', cards: p4cards }),
    'panel-mozh-5': () => new FlashcardExercise({ rootId: 'ex-flashcards-mozh-05', cards: p5cards }),
    'panel-mozh-9': () => initPanelMozh9()
};

initPanelManager({ initializers, enableAccessControl: true });
