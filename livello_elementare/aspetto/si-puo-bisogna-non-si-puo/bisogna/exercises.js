import DragDropExercise from '/assets/js/engines/DragDropExercise.js';
import FlashcardExercise from '/assets/js/engines/FlashcardExercise.js';
import { initPanelManager } from '/assets/js/panel-manager.js';

// ============================================================
// «НУЖНО» (Elementare · Aspetto · Нужно · можно · нельзя) — piano approvato PM 08.12.2026.
// Tutta la pagina segue una storia: «Андрей дома один» (materiali PM) con lessico affine.
// Нужно + perfettivo: una cosa da fare, con scadenza o risultato.
// Чтобы + scopo: un passo solo → perfettivo; un percorso lungo → imperfettivo.
// Нужно + imperfettivo: regolarità, processo.
// PANEL 1 — DragDrop · public · «ОДИН ДЕНЬ С ЛЕНОЙ» · нужно + СВ
// PANEL 2 — DragDrop · student · «КАК ВСЁ УСПЕТЬ?» · чтобы…, нужно + СВ / НСВ
// PANEL 3 — DragDrop · paid · «ЦЕЛАЯ НЕДЕЛЯ» · нужно + НСВ
// PANEL 4 — Flashcard · public · «ГОРЯЧАЯ ЛИНИЯ» · misto
// PANEL 5 — Test · public · 30 esercizi (id panel-nuzh-9)
// ============================================================

// ============================================================
// PANEL 1 — DragDrop · public
// «ОДИН ДЕНЬ С ЛЕНОЙ»: нужно + СВ, dalla mattina alla sera, con spiegazioni. Approvato PM 08.12.2026.
// ============================================================
const p1exercises = [
    {
        instruction: "Trascina la forma giusta.",
        text: "В&nbsp;десять придёт Катя. До&nbsp;этого Андрею нужно {{1}} Лену.",
        words: ["будить", "разбудить", "разбудит"],
        correctAnswers: { 1: "разбудить" },
        explanation: "«До этого» = scadenza, un risultato → perfettivo: нужно разбудить."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Лена проснётся через полчаса. К&nbsp;этому времени нужно {{1}} кашу.",
        words: ["сварить", "варить", "сварит"],
        correctAnswers: { 1: "сварить" },
        explanation: "«К этому времени» = la pappa deve essere pronta → perfettivo: нужно сварить."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "У&nbsp;Андрея только десять минут. За&nbsp;это время нужно {{1}} всю посуду.",
        words: ["помоет", "мыть", "помыть"],
        correctAnswers: { 1: "помыть" },
        explanation: "«За это время» + «всю» = finire tutto → perfettivo: нужно помыть."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Катя будет ждать внизу через пять минут. За&nbsp;это время нужно {{1}} Лену.",
        words: ["одеть", "оденет", "одевать"],
        correctAnswers: { 1: "одеть" },
        explanation: "«За это время» = risultato in cinque minuti → perfettivo: нужно одеть."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Холодильник пустой. До&nbsp;обеда нужно {{1}} продукты.",
        words: ["покупать", "купит", "купить"],
        correctAnswers: { 1: "купить" },
        explanation: "«До обеда» = scadenza → perfettivo: нужно купить."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Сегодня по&nbsp;дороге домой нужно {{1}} в&nbsp;аптеку.",
        words: ["зайдёт", "заходить", "зайти"],
        correctAnswers: { 1: "зайти" },
        explanation: "«Сегодня» = una volta sola → perfettivo: нужно зайти."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Лена спит только час. За&nbsp;это время нужно {{1}} бельё и&nbsp;развесить его на&nbsp;балконе.",
        words: ["стирать", "постирать", "постирает"],
        correctAnswers: { 1: "постирать" },
        explanation: "Prima un risultato, poi l'altro → due perfettivi: постирать и развесить."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Мама ждёт фото. Нужно {{1}} ей одну фотографию прямо сейчас.",
        words: ["отправить", "отправлять", "отправит"],
        correctAnswers: { 1: "отправить" },
        explanation: "Una foto, una volta → perfettivo: нужно отправить."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Гости придут через час. До&nbsp;этого нужно {{1}} все игрушки.",
        words: ["уберёт", "убрать", "убирать"],
        correctAnswers: { 1: "убрать" },
        explanation: "«До этого» + «все» = finire prima degli ospiti → perfettivo: нужно убрать."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Уже девять вечера. К&nbsp;десяти нужно {{1}} Лену спать.",
        words: ["укладывать", "уложит", "уложить"],
        correctAnswers: { 1: "уложить" },
        explanation: "«К десяти» = scadenza → perfettivo: нужно уложить."
    }
];

// ============================================================
// PANEL 2 — DragDrop · student
// «КАК ВСЁ УСПЕТЬ?»: чтобы + scopo, нужно + СВ (un passo) / НСВ (percorso lungo), 5 + 5, senza spiegazioni. Approvato PM 08.12.2026.
// ============================================================
const p2exercises = [
    {
        instruction: "Trascina la forma giusta.",
        text: "Чтобы всё успеть, Андрею нужно один раз {{1}} график на&nbsp;всю неделю.",
        words: ["составлять", "составит", "составить"],
        correctAnswers: { 1: "составить" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Чтобы рано вставать, нужно каждый вечер рано {{1}}.",
        words: ["ложиться", "лечь", "ложится"],
        correctAnswers: { 1: "ложиться" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Чтобы убедить Лену позавтракать, нужно полчаса её {{1}}.",
        words: ["уговорить", "уговаривать", "уговаривает"],
        correctAnswers: { 1: "уговаривать" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Чтобы приготовить обед, сегодня нужно {{1}} в&nbsp;магазин и&nbsp;купить продукты.",
        words: ["ходить", "сходить", "сходит"],
        correctAnswers: { 1: "сходить" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Чтобы приготовить хороший бульон, нужно {{1}} курицу два&nbsp;часа.",
        words: ["варить", "варит", "сварить"],
        correctAnswers: { 1: "варить" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Чтобы сварить суп, нужно ещё {{1}} одну морковку.",
        words: ["почистит", "чистить", "почистить"],
        correctAnswers: { 1: "почистить" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Чтобы отдохнуть хотя&nbsp;бы час, нужно сначала {{1}} Лену спать.",
        words: ["уложить", "укладывать", "уложит"],
        correctAnswers: { 1: "уложить" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Чтобы жить в&nbsp;чистой квартире, нужно {{1}} каждый день.",
        words: ["убраться", "убирается", "убираться"],
        correctAnswers: { 1: "убираться" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Чтобы попросить о&nbsp;помощи, нужно {{1}} Кате одно сообщение.",
        words: ["напишет", "писать", "написать"],
        correctAnswers: { 1: "написать" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Чтобы научить Лену плавать, нужно {{1}} с&nbsp;ней несколько месяцев.",
        words: ["позаниматься", "заниматься", "занимается"],
        correctAnswers: { 1: "заниматься" }
    }
];

// ============================================================
// PANEL 3 — DragDrop · paid
// «ЦЕЛАЯ НЕДЕЛЯ»: нужно + НСВ (regolarità, processo), senza spiegazioni. Approvato PM 08.12.2026.
// ============================================================
const p3exercises = [
    {
        instruction: "Trascina la forma giusta.",
        text: "Теперь Андрею нужно каждый день рано {{1}}.",
        words: ["встать", "вставать", "встаёт"],
        correctAnswers: { 1: "вставать" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Нужно постоянно {{1}}, во&nbsp;что играть с&nbsp;Леной.",
        words: ["придумывает", "придумать", "придумывать"],
        correctAnswers: { 1: "придумывать" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Родителям нужно {{1}} детям каждый вечер.",
        words: ["звонить", "позвонить", "звонит"],
        correctAnswers: { 1: "звонить" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Лене нужно {{1}} зубы два&nbsp;раза в&nbsp;день.",
        words: ["почистить", "чистит", "чистить"],
        correctAnswers: { 1: "чистить" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Нужно постоянно {{1}}, что осталось в&nbsp;холодильнике.",
        words: ["контролирует", "контролировать", "проконтролировать"],
        correctAnswers: { 1: "контролировать" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Каждый день с&nbsp;Леной нужно {{1}} по&nbsp;два часа утром и&nbsp;вечером.",
        words: ["погулять", "гулять", "гуляет"],
        correctAnswers: { 1: "гулять" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Андрею нужно {{1}} ужин каждый день.",
        words: ["готовить", "готовит", "приготовить"],
        correctAnswers: { 1: "готовить" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Кате нужно целый день {{1}} на&nbsp;сообщения Андрея.",
        words: ["ответить", "отвечает", "отвечать"],
        correctAnswers: { 1: "отвечать" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Каждый вечер нужно {{1}} Лене сказки.",
        words: ["читать", "прочитать", "читает"],
        correctAnswers: { 1: "читать" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "И&nbsp;каждый вечер нужно {{1}} Лену спать в&nbsp;девять.",
        words: ["уложить", "укладывать", "укладывает"],
        correctAnswers: { 1: "укладывать" }
    }
];

// ============================================================
// PANEL 4 — Flashcard · public
// «ГОРЯЧАЯ ЛИНИЯ»: fronte = inizio della frase con нужно, retro = infinito + seguito. СВ e НСВ mescolati (5 + 5), con spiegazioni. Approvato PM 08.12.2026.
// ============================================================
const p4cards = [
    { front: "Сегодня родители возвращаются. Андрею нужно", back: "приготовить ужин к семи часам", distractors: ["готовить ужин к семи часам", "приготовит ужин к семи часам"], explanation: "«К семи часам» = scadenza → perfettivo: нужно приготовить." },
    { front: "Лена ест очень много. Тимуру нужно", back: "проверять холодильник каждое утро", distractors: ["проверить холодильник каждое утро", "проверяет холодильник каждое утро"], explanation: "«Каждое утро» = ripetizione → imperfettivo: нужно проверять." },
    { front: "Родители волнуются. Им нужно", back: "позвонить Андрею и узнать, всё ли в порядке", distractors: ["звонить Андрею и узнать, всё ли в порядке", "позвонят Андрею и узнать, всё ли в порядке"], explanation: "Una telefonata per sapere una cosa → due perfettivi: позвонить и узнать." },
    { front: "Андрей не умеет готовить. Кате нужно", back: "объяснять ему рецепты по три раза в день", distractors: ["объяснить ему рецепты по три раза в день", "объясняет ему рецепты по три раза в день"], explanation: "«По три раза в день» = ripetizione → imperfettivo: нужно объяснять." },
    { front: "Дел очень много. Друзьям нужно", back: "распределить их до понедельника", distractors: ["распределять их до понедельника", "распределят их до понедельника"], explanation: "«До понедельника» = scadenza → perfettivo: нужно распределить." },
    { front: "Теперь у друзей есть график. Жене нужно", back: "ходить за продуктами три раза в неделю", distractors: ["сходить за продуктами три раза в неделю", "ходит за продуктами три раза в неделю"], explanation: "«Три раза в неделю» = ripetizione → imperfettivo: нужно ходить." },
    { front: "У Лены болит живот. Андрею нужно", back: "записать её к врачу на завтра", distractors: ["записывать её к врачу на завтра", "запишет её к врачу на завтра"], explanation: "Un appuntamento, una volta → perfettivo: нужно записать." },
    { front: "Лена скучает по маме. Ане нужно", back: "играть с ней в куклы весь вечер", distractors: ["поиграть с ней в куклы весь вечер", "играет с ней в куклы весь вечер"], explanation: "«Весь вечер» = processo → imperfettivo: нужно играть." },
    { front: "Тимур уже в магазине. Ему нужно", back: "купить хлеб и вернуться через десять минут", distractors: ["покупать хлеб и вернуться через десять минут", "купит хлеб и вернуться через десять минут"], explanation: "Prima un risultato, poi l'altro → due perfettivi: купить и вернуться." },
    { front: "Сообщения приходят каждые пять минут. Андрею нужно", back: "заряжать телефон два раза в день", distractors: ["зарядить телефон два раза в день", "заряжает телефон два раза в день"], explanation: "«Два раза в день» = ripetizione → imperfettivo: нужно заряжать." }
];

// ============================================================
// PANEL 5 — Quiz misto (multiple choice + match + write) · public — ripasso di tutto
// 0-(MC_END-1):          multiple choice
// MC_END-(MATCH_END-1):  match game
// MATCH_END onwards:     text input
// ============================================================
function initPanelNuzh9() {
    const panel = document.getElementById('panel-nuzh-9');
    if (!panel) return;

    const container = panel.querySelector('#nuzh-9-cards-container');
    const prevBtn   = panel.querySelector('#nuzh-9-deck-prev');
    const nextBtn   = panel.querySelector('#nuzh-9-deck-next');
    const counterEl = panel.querySelector('#nuzh-9-deck-counter');

    let currentCard = 0;

    const multipleChoiceData = [
        { question: "Через час придут гости. До&nbsp;этого нужно ___ всю квартиру.", options: ["пылесосить", "пропылесосить", "пропылесосит"], answer: "пропылесосить" },
        { question: "Лену нужно ___ четыре раза в&nbsp;день.", options: ["накормить", "кормит", "кормить"], answer: "кормить" },
        { question: "Лене нужно ___ витамины каждое утро.", options: ["давать", "дать", "даёт"], answer: "давать" },
        { question: "Чтобы приготовить салат, нужно ___ ещё два&nbsp;помидора.", options: ["купить", "купит", "покупать"], answer: "купить" },
        { question: "Лена спит только час. За&nbsp;это время нужно ___ всё бельё.", options: ["погладит", "гладить", "погладить"], answer: "погладить" },
        { question: "Чтобы научить Лену читать, нужно ___ с&nbsp;ней каждый день.", options: ["позаниматься", "заниматься", "занимается"], answer: "заниматься" },
        { question: "Ведро полное. До&nbsp;ужина нужно ___ мусор.", options: ["выносить", "вынесет", "вынести"], answer: "вынести" },
        { question: "Посуды много: Андрею нужно ___ её три&nbsp;раза в&nbsp;день.", options: ["мыть", "помыть", "моет"], answer: "мыть" },
        { question: "Чтобы уложить Лену спать, нужно целый час ___ ей песни.", options: ["спеть", "петь", "поёт"], answer: "петь" },
        { question: "Завтра идём в&nbsp;бассейн. До&nbsp;вечера нужно ___ рюкзак.", options: ["соберёт", "собрать", "собирать"], answer: "собрать" }
    ];
    const matchPairs = [
        { left: "Холодильник пустой.", right: "Нужно сходить в магазин." },
        { left: "Лена проснулась и хочет есть.", right: "Нужно накормить её завтраком." },
        { left: "На улице холодно.", right: "Нужно надеть Лене шапку." },
        { left: "Телефон разрядился.", right: "Нужно его зарядить." },
        { left: "Лена боится спать одна.", right: "Каждый вечер нужно сидеть рядом с ней." },
        { left: "Чтобы рано вставать,", right: "нужно рано ложиться." },
        { left: "Чтобы приготовить бульон,", right: "нужно варить курицу два часа." },
        { left: "Чтобы открыть дверь,", right: "нужно найти ключи." },
        { left: "Чтобы хорошо плавать,", right: "нужно регулярно ходить в бассейн." },
        { left: "Чтобы попасть к врачу,", right: "нужно записаться на приём." }
    ];
    const quizData = [
        { id: "nuzh9-w1", promptPrefix: "В&nbsp;десять придёт Катя. До&nbsp;этого нужно ", promptSuffix: " Лену. (будить / разбудить)", answers: ["разбудить"] },
        { id: "nuzh9-w2", promptPrefix: "Мама ждёт фото. Нужно ", promptSuffix: " ей одну фотографию прямо сейчас. (отправлять / отправить)", answers: ["отправить"] },
        { id: "nuzh9-w3", promptPrefix: "Родителям нужно ", promptSuffix: " детям каждый вечер. (звонить / позвонить)", answers: ["звонить"] },
        { id: "nuzh9-w4", promptPrefix: "Чтобы всё успеть, нужно один раз ", promptSuffix: " график на&nbsp;всю неделю. (составлять / составить)", answers: ["составить"] },
        { id: "nuzh9-w5", promptPrefix: "Нужно постоянно ", promptSuffix: ", во&nbsp;что играть с&nbsp;Леной. (придумывать / придумать)", answers: ["придумывать"] },
        { id: "nuzh9-w6", promptPrefix: "Чтобы убедить Лену позавтракать, нужно полчаса её ", promptSuffix: ". (уговаривать / уговорить)", answers: ["уговаривать"] },
        { id: "nuzh9-w7", promptPrefix: "Уже девять вечера. К&nbsp;десяти нужно ", promptSuffix: " Лену спать. (укладывать / уложить)", answers: ["уложить"] },
        { id: "nuzh9-w8", promptPrefix: "Андрею нужно ", promptSuffix: " ужин каждый день. (готовить / приготовить)", answers: ["готовить"] },
        { id: "nuzh9-w9", promptPrefix: "Кате нужно целый день ", promptSuffix: " на&nbsp;сообщения Андрея. (отвечать / ответить)", answers: ["отвечать"] },
        { id: "nuzh9-w10", promptPrefix: "Катя будет ждать внизу через пять минут. За&nbsp;это время нужно ", promptSuffix: " Лену. (одевать / одеть)", answers: ["одеть"] }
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
            card.className = 'fca01-card-container nuzh-9-card';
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
        container.querySelectorAll('.nuzh-9-card').forEach(card => {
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
                const card    = this.closest('.nuzh-9-card');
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
        container.querySelectorAll('.nuzh-9-card').forEach((c, i) => {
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
    'panel-nuzh-1': () => new DragDropExercise({ rootId: 'ex-dragdrop-nuzh-01', exercises: p1exercises }),
    'panel-nuzh-2': () => new DragDropExercise({ rootId: 'ex-dragdrop-nuzh-02', exercises: p2exercises }),
    'panel-nuzh-3': () => new DragDropExercise({ rootId: 'ex-dragdrop-nuzh-03', exercises: p3exercises }),
    'panel-nuzh-4': () => new FlashcardExercise({ rootId: 'ex-flashcards-nuzh-04', cards: p4cards }),
    'panel-nuzh-9': () => initPanelNuzh9()
};

initPanelManager({ initializers, enableAccessControl: true });
