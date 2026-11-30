import DragDropExercise from '/assets/js/engines/DragDropExercise.js';
import FlashcardExercise from '/assets/js/engines/FlashcardExercise.js';
import { initPanelManager } from '/assets/js/panel-manager.js';

// ============================================================
// «НУЖЕН, НУЖНА, НУЖНЫ» (A1) — piano approvato PM 30.11.2026.
// Si allenano due casi: нет + genitivo (нет вина) e dativo di chi ha bisogno (нам нужно вино).
// Un tema per pannello: ospiti (cibo), trasloco e lavori (casa), valigia (vestiti); FC 4–6 = coppie brevi dei pannelli 1–3.
// Pannelli: 1–3 DragDrop (public / student / paid), 4–6 Flashcard (public / student / paid), 7 test (public).
// I pannelli vengono riempiti uno alla volta, dopo il «да» della PM.
// ============================================================

// PANEL 1 — DragDrop · public · «К НАМ ИДУТ ГОСТИ»
// PANEL 2 — DragDrop · student · «ПЕРЕЕЗД И РЕМОНТ»
// PANEL 3 — DragDrop · paid · «СОБИРАЕМ ЧЕМОДАН В ОТПУСК»
// PANEL 4 — Flashcard · public · «К НАМ ИДУТ ГОСТИ»
// PANEL 5 — Flashcard · student · «ПЕРЕЕЗД И РЕМОНТ»
// PANEL 6 — Flashcard · paid · «СОБИРАЕМ ЧЕМОДАН В ОТПУСК»
// PANEL 7 — Test · public · 10 scelta multipla + 10 abbinamento + 10 da scrivere

// ============================================================
// PANEL 1 — DragDrop · public · «К НАМ ИДУТ ГОСТИ»
// Due gap per frase: (1) нет + genitivo, (2) dativo di chi ha bisogno. Pool di 6: risposta + nominativo + altro caso.
// Il distrattore del dativo è spesso il genitivo della stessa persona (у Кати → Кате). Approvato PM 30.11.2026.
// ============================================================
const p1exercises = [
    {
        instruction: "Trascina le forme giuste.",
        text: "К&nbsp;нам идут гости, а&nbsp;у&nbsp;нас нет {{1}}. Лена пьёт только красное. → {{2}} нужно красное вино.",
        words: ["вино", "Нам", "вину", "Мы", "вина", "Нас"],
        correctAnswers: { 1: "вина", 2: "Нам" },
        explanation: "вино → нет вина; мы → нам. Нет + genitivo (ciò che manca); chi ha bisogno → dativo; нужен / нужна / нужно / нужны concorda con ciò che serve."
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Папа пьёт вино только с&nbsp;сыром, а&nbsp;у&nbsp;нас нет {{1}}. → {{2}} нужен сыр.",
        words: ["Папе", "сыр", "Папы", "сыра", "Папа", "сыру"],
        correctAnswers: { 1: "сыра", 2: "Папе" },
        explanation: "сыр → нет сыра; папа → папе. Нет + genitivo (ciò che manca); chi ha bisogno → dativo; нужен / нужна / нужно / нужны concorda con ciò che serve."
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Катя не&nbsp;пьёт вино, а&nbsp;у&nbsp;Кати нет {{1}}. → {{2}} нужна вода.",
        words: ["вода", "Кати", "воды", "Кате", "воду", "Катя"],
        correctAnswers: { 1: "воды", 2: "Кате" },
        explanation: "вода → нет воды; у&nbsp;Кати (genitivo) → Кате (dativo). Нет + genitivo (ciò che manca); chi ha bisogno → dativo; нужен / нужна / нужно / нужны concorda con ciò che serve."
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Бабушка ест суп только с&nbsp;хлебом, а&nbsp;у&nbsp;нас нет {{1}}. → {{2}} нужен хлеб.",
        words: ["хлебу", "Бабушка", "хлеба", "Бабушки", "хлеб", "Бабушке"],
        correctAnswers: { 1: "хлеба", 2: "Бабушке" },
        explanation: "хлеб → нет хлеба; бабушка → бабушке. Нет + genitivo (ciò che manca); chi ha bisogno → dativo; нужен / нужна / нужно / нужны concorda con ciò che serve."
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Мама делает салат, а&nbsp;у&nbsp;нас нет {{1}}. → {{2}} нужны помидоры.",
        words: ["Маме", "помидорам", "Мама", "помидоров", "Мамы", "помидоры"],
        correctAnswers: { 1: "помидоров", 2: "Маме" },
        explanation: "помидоры → нет помидоров (genitivo plurale); мама → маме. Нет + genitivo (ciò che manca); chi ha bisogno → dativo; нужен / нужна / нужно / нужны concorda con ciò che serve."
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "На&nbsp;ужин рыба, а&nbsp;Андрей не&nbsp;ест рыбу. У&nbsp;нас нет {{1}}. → {{2}} нужно мясо.",
        words: ["мясо", "Андрея", "мяса", "Андрей", "мясу", "Андрею"],
        correctAnswers: { 1: "мяса", 2: "Андрею" },
        explanation: "мясо → нет мяса; Андрей → Андрею. Нет + genitivo (ciò che manca); chi ha bisogno → dativo; нужен / нужна / нужно / нужны concorda con ciò che serve."
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Лена не&nbsp;ест мясо, а&nbsp;у&nbsp;нас нет {{1}}. → {{2}} нужна рыба.",
        words: ["Лене", "рыбу", "Лена", "рыба", "Лены", "рыбы"],
        correctAnswers: { 1: "рыбы", 2: "Лене" },
        explanation: "рыба → нет рыбы; Лена → Лене. Нет + genitivo (ciò che manca); chi ha bisogno → dativo; нужен / нужна / нужно / нужны concorda con ciò che serve."
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "На&nbsp;десерт у&nbsp;нас нет {{1}}. → {{2}} нужны фрукты.",
        words: ["Детей", "фрукты", "Детям", "фруктов", "Дети", "фруктам"],
        correctAnswers: { 1: "фруктов", 2: "Детям" },
        explanation: "фрукты → нет фруктов (genitivo plurale); дети → детям. Нет + genitivo (ciò che manca); chi ha bisogno → dativo; нужен / нужна / нужно / нужны concorda con ciò che serve."
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Маша пьёт кофе только с&nbsp;молоком, а&nbsp;у&nbsp;нас нет {{1}}. → {{2}} нужно молоко.",
        words: ["молоко", "Маша", "молока", "Маше", "молоку", "Маши"],
        correctAnswers: { 1: "молока", 2: "Маше" },
        explanation: "молоко → нет молока; Маша → Маше. Нет + genitivo (ciò che manca); chi ha bisogno → dativo; нужен / нужна / нужно / нужны concorda con ciò che serve."
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Торт будет с&nbsp;малиной, а&nbsp;у&nbsp;нас нет {{1}}. → {{2}} нужна малина.",
        words: ["Нас", "малину", "Нам", "Мы", "малины", "малина"],
        correctAnswers: { 1: "малины", 2: "Нам" },
        explanation: "малина → нет малины; мы → нам. Нет + genitivo (ciò che manca); chi ha bisogno → dativo; нужен / нужна / нужно / нужны concorda con ciò che serve."
    }
];

// ============================================================
// PANEL 2 — DragDrop · student · «ПЕРЕЕЗД И РЕМОНТ»
// Due gap: (1) нет + genitivo, (2) dativo. Lessico da «НУЖЕН НУЖНА НУЖНО НУЖНЫ.pdf» + ремонт. кровать → кровати, genitivo plurale zero (штор, брюк). Nessuna spiegazione (student). Approvato PM 30.11.2026.
// ============================================================
const p2exercises = [
    {
        instruction: "Trascina le forme giuste.",
        text: "Мы переехали в&nbsp;новую квартиру, а&nbsp;у&nbsp;нас нет {{1}}. → {{2}} нужен диван.",
        words: ["Мы", "диван", "Нас", "дивану", "Нам", "дивана"],
        correctAnswers: { 1: "дивана", 2: "Нам" }
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "В&nbsp;спальне пусто: у&nbsp;Лены нет {{1}}. → {{2}} нужна кровать.",
        words: ["кровати", "Лены", "кровать", "Лене", "кроваты", "Лена"],
        correctAnswers: { 1: "кровати", 2: "Лене" }
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Бабушка переезжает в&nbsp;новый дом, а&nbsp;у&nbsp;неё нет {{1}}. → {{2}} нужен новый холодильник.",
        words: ["Бабушке", "холодильник", "Бабушки", "холодильника", "Бабушка", "холодильнику"],
        correctAnswers: { 1: "холодильника", 2: "Бабушке" }
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Маша красится утром, а&nbsp;в&nbsp;ванной у&nbsp;неё нет {{1}}. → {{2}} нужно зеркало.",
        words: ["зеркалу", "Маша", "зеркала", "Маши", "зеркало", "Маше"],
        correctAnswers: { 1: "зеркала", 2: "Маше" }
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Окна у&nbsp;соседей большие, а&nbsp;у&nbsp;них нет {{1}}. → {{2}} нужны шторы.",
        words: ["Соседи", "шторов", "Соседям", "штор", "Соседей", "шторы"],
        correctAnswers: { 1: "штор", 2: "Соседям" }
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Папа красит стены, а&nbsp;у&nbsp;него нет {{1}}. → {{2}} нужна краска.",
        words: ["краску", "Папе", "краска", "Папа", "краски", "Папы"],
        correctAnswers: { 1: "краски", 2: "Папе" }
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Друг остаётся у&nbsp;нас ночевать, а&nbsp;у&nbsp;нас нет {{1}}. → {{2}} нужна подушка.",
        words: ["Друга", "подушки", "Друг", "подушка", "Другу", "подушку"],
        correctAnswers: { 1: "подушки", 2: "Другу" }
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Дети переезжают в&nbsp;свою комнату, а&nbsp;у&nbsp;них нет {{1}}. → {{2}} нужен стол.",
        words: ["стола", "Их", "стол", "Им", "столу", "Они"],
        correctAnswers: { 1: "стола", 2: "Им" }
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Книги лежат на&nbsp;полу: у&nbsp;Андрея нет {{1}}. → {{2}} нужна полка.",
        words: ["Андрею", "полку", "Андрей", "полки", "Андрея", "полка"],
        correctAnswers: { 1: "полки", 2: "Андрею" }
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "После переезда у&nbsp;мужа нет {{1}} для&nbsp;работы. → {{2}} нужны брюки.",
        words: ["брюки", "Мужа", "брюков", "Муж", "брюк", "Мужу"],
        correctAnswers: { 1: "брюк", 2: "Мужу" }
    }
];

// ============================================================
// PANEL 3 — DragDrop · paid · «СОБИРАЕМ ЧЕМОДАН В ОТПУСК»
// Due gap: (1) нет + genitivo, (2) dativo. Pluralia tantum (очков, кроссовок), neutro in -е (полотенца). Nessuna spiegazione (paid). Approvato PM 30.11.2026.
// ============================================================
const p3exercises = [
    {
        instruction: "Trascina le forme giuste.",
        text: "Мы едем на&nbsp;море, а&nbsp;у&nbsp;нас нет {{1}}. → {{2}} нужен чемодан.",
        words: ["чемодану", "Нас", "чемодан", "Нам", "чемодана", "Мы"],
        correctAnswers: { 1: "чемодана", 2: "Нам" }
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Маша хочет плавать, а&nbsp;у&nbsp;неё нет {{1}}. → {{2}} нужен купальник.",
        words: ["Маше", "купальника", "Маша", "купальнику", "Маши", "купальник"],
        correctAnswers: { 1: "купальника", 2: "Маше" }
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "На&nbsp;юге жарко, а&nbsp;у&nbsp;Андрея нет {{1}}. → {{2}} нужна кепка.",
        words: ["кепка", "Андрей", "кепку", "Андрею", "кепки", "Андрея"],
        correctAnswers: { 1: "кепки", 2: "Андрею" }
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Солнце яркое, а&nbsp;у&nbsp;Лены нет {{1}}. → {{2}} нужны солнечные очки.",
        words: ["Лены", "очков", "Лене", "очки", "Лена", "очкам"],
        correctAnswers: { 1: "очков", 2: "Лене" }
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Сын любит пляж, а&nbsp;у&nbsp;сына нет {{1}}. → {{2}} нужно полотенце.",
        words: ["полотенце", "Сыну", "полотенцу", "Сына", "полотенца", "Сын"],
        correctAnswers: { 1: "полотенца", 2: "Сыну" }
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Бабушка едет с&nbsp;нами, а&nbsp;у&nbsp;бабушки нет {{1}} от&nbsp;солнца. → {{2}} нужен крем от&nbsp;солнца.",
        words: ["Бабушка", "крему", "Бабушке", "крем", "Бабушки", "крема"],
        correctAnswers: { 1: "крема", 2: "Бабушке" }
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Дедушка любит читать на&nbsp;пляже, а&nbsp;у&nbsp;него нет {{1}}. → {{2}} нужна книга.",
        words: ["книги", "Дедушки", "книга", "Дедушка", "книгу", "Дедушке"],
        correctAnswers: { 1: "книги", 2: "Дедушке" }
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Вечером у&nbsp;моря холодно, а&nbsp;у&nbsp;Кати нет {{1}}. → {{2}} нужна куртка.",
        words: ["Кате", "куртку", "Катя", "куртки", "Кати", "куртка"],
        correctAnswers: { 1: "куртки", 2: "Кате" }
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Мы будем гулять в&nbsp;горах, а&nbsp;у&nbsp;мужа нет {{1}}. → {{2}} нужны кроссовки.",
        words: ["кроссовков", "Мужа", "кроссовок", "Мужу", "кроссовки", "Муж"],
        correctAnswers: { 1: "кроссовок", 2: "Мужу" }
    },
    {
        instruction: "Trascina le forme giuste.",
        text: "Подруга летит с&nbsp;нами, а&nbsp;у&nbsp;неё нет {{1}}. → {{2}} нужен билет.",
        words: ["Она", "билет", "Ей", "билету", "Её", "билета"],
        correctAnswers: { 1: "билета", 2: "Ей" }
    }
];

// ============================================================
// PANEL 4 — Flashcard · public · «К НАМ ИДУТ ГОСТИ»
// Coppie brevi: у кого нет чего → кому нужно что (situazioni del pannello 1). Distrattori: caso della persona / caso o genere della cosa (dove нужно + genitivo è norma, errore di genere). Approvato PM 30.11.2026.
// ============================================================
const p4cards = [
    { front: "У нас нет вина", back: "Нам нужно вино", distractors: ["Нас нужно вино", "Нам нужен вино"], explanation: "мы → нам; вина → вино (n., нужно). У кого нет + genitivo → a chi serve: dativo; ciò che serve: nominativo." },
    { front: "У папы нет сыра", back: "Папе нужен сыр", distractors: ["Папа нужен сыр", "Папе нужен сыра"], explanation: "папы → папе; сыра → сыр. У кого нет + genitivo → a chi serve: dativo; ciò che serve: nominativo." },
    { front: "У Кати нет воды", back: "Кате нужна вода", distractors: ["Кати нужна вода", "Кате нужна воды"], explanation: "Кати → Кате; воды → вода. У кого нет + genitivo → a chi serve: dativo; ciò che serve: nominativo." },
    { front: "У бабушки нет хлеба", back: "Бабушке нужен хлеб", distractors: ["Бабушка нужен хлеб", "Бабушке нужен хлеба"], explanation: "бабушки → бабушке; хлеба → хлеб. У кого нет + genitivo → a chi serve: dativo; ciò che serve: nominativo." },
    { front: "У мамы нет помидоров", back: "Маме нужны помидоры", distractors: ["Мамы нужны помидоры", "Маме нужны помидоров"], explanation: "мамы → маме; помидоров → помидоры. У кого нет + genitivo → a chi serve: dativo; ciò che serve: nominativo." },
    { front: "У Андрея нет мяса", back: "Андрею нужно мясо", distractors: ["Андрей нужно мясо", "Андрею нужна мясо"], explanation: "Андрея → Андрею; мяса → мясо (n., нужно). У кого нет + genitivo → a chi serve: dativo; ciò che serve: nominativo." },
    { front: "У Лены нет рыбы", back: "Лене нужна рыба", distractors: ["Лены нужна рыба", "Лене нужна рыбу"], explanation: "Лены → Лене; рыбы → рыба (nominativo, non accusativo come dopo хочу). У кого нет + genitivo → a chi serve: dativo; ciò che serve: nominativo." },
    { front: "У детей нет фруктов", back: "Детям нужны фрукты", distractors: ["Детей нужны фрукты", "Детям нужны фруктов"], explanation: "детей → детям; фруктов → фрукты. У кого нет + genitivo → a chi serve: dativo; ciò che serve: nominativo." },
    { front: "У Маши нет молока", back: "Маше нужно молоко", distractors: ["Маша нужно молоко", "Маше нужен молоко"], explanation: "Маши → Маше; молока → молоко (n., нужно). У кого нет + genitivo → a chi serve: dativo; ciò che serve: nominativo." },
    { front: "У нас нет малины", back: "Нам нужна малина", distractors: ["Мы нужна малина", "Нам нужна малину"], explanation: "мы → нам; малины → малина (nominativo, non accusativo come dopo хочу). У кого нет + genitivo → a chi serve: dativo; ciò che serve: nominativo." }
];

// ============================================================
// PANEL 5 — Flashcard · student · «ПЕРЕЕЗД И РЕМОНТ»
// Coppie brevi dal pannello 2: у кого нет чего → кому нужно что. Nessuna spiegazione (student). Approvato PM 30.11.2026.
// ============================================================
const p5cards = [
    { front: "У нас нет дивана", back: "Нам нужен диван", distractors: ["Нас нужен диван", "Нам нужен дивана"] },
    { front: "У Лены нет кровати", back: "Лене нужна кровать", distractors: ["Лены нужна кровать", "Лене нужна кровати"] },
    { front: "У бабушки нет холодильника", back: "Бабушке нужен холодильник", distractors: ["Бабушки нужен холодильник", "Бабушке нужен холодильника"] },
    { front: "У Маши нет зеркала", back: "Маше нужно зеркало", distractors: ["Маша нужно зеркало", "Маше нужен зеркало"] },
    { front: "У соседей нет штор", back: "Соседям нужны шторы", distractors: ["Соседей нужны шторы", "Соседям нужны штор"] },
    { front: "У папы нет краски", back: "Папе нужна краска", distractors: ["Папа нужна краска", "Папе нужна краску"] },
    { front: "У друга нет подушки", back: "Другу нужна подушка", distractors: ["Друга нужна подушка", "Другу нужна подушки"] },
    { front: "У детей нет стола", back: "Детям нужен стол", distractors: ["Дети нужен стол", "Детям нужен стола"] },
    { front: "У Андрея нет полки", back: "Андрею нужна полка", distractors: ["Андрея нужна полка", "Андрею нужна полку"] },
    { front: "У мужа нет брюк", back: "Мужу нужны брюки", distractors: ["Муж нужны брюки", "Мужу нужны брюк"] }
];

// ============================================================
// PANEL 6 — Flashcard · paid · «СОБИРАЕМ ЧЕМОДАН В ОТПУСК»
// Coppie brevi dal pannello 3: у кого нет чего → кому нужно что. Nessuna spiegazione (paid). Approvato PM 30.11.2026.
// ============================================================
const p6cards = [
    { front: "У нас нет чемодана", back: "Нам нужен чемодан", distractors: ["Нас нужен чемодан", "Нам нужен чемодана"] },
    { front: "У Маши нет купальника", back: "Маше нужен купальник", distractors: ["Маши нужен купальник", "Маше нужен купальника"] },
    { front: "У Андрея нет кепки", back: "Андрею нужна кепка", distractors: ["Андрей нужна кепка", "Андрею нужна кепку"] },
    { front: "У Лены нет очков", back: "Лене нужны очки", distractors: ["Лены нужны очки", "Лене нужны очков"] },
    { front: "У сына нет полотенца", back: "Сыну нужно полотенце", distractors: ["Сына нужно полотенце", "Сыну нужен полотенце"] },
    { front: "У бабушки нет крема", back: "Бабушке нужен крем", distractors: ["Бабушка нужен крем", "Бабушке нужен крема"] },
    { front: "У дедушки нет книги", back: "Дедушке нужна книга", distractors: ["Дедушки нужна книга", "Дедушке нужна книгу"] },
    { front: "У Кати нет куртки", back: "Кате нужна куртка", distractors: ["Катя нужна куртка", "Кате нужна куртки"] },
    { front: "У мужа нет кроссовок", back: "Мужу нужны кроссовки", distractors: ["Мужа нужны кроссовки", "Мужу нужны кроссовок"] },
    { front: "У подруги нет билета", back: "Подруге нужен билет", distractors: ["Подруги нужен билет", "Подруге нужен билета"] }
];

// ============================================================
// PANEL 9 — Quiz misto (multiple choice + match + write) · public — ripasso di tutto
// 0-(MC_END-1):          multiple choice
// MC_END-(MATCH_END-1):  match game
// MATCH_END onwards:     text input
// ============================================================
function initPanelNuzhPr9() {
    const panel = document.getElementById('panel-nuzh-pr-9');
    if (!panel) return;

    const container = panel.querySelector('#nuzh-pr-9-cards-container');
    const prevBtn   = panel.querySelector('#nuzh-pr-9-deck-prev');
    const nextBtn   = panel.querySelector('#nuzh-pr-9-deck-next');
    const counterEl = panel.querySelector('#nuzh-pr-9-deck-counter');

    let currentCard = 0;

    const multipleChoiceData = [
        { question: "К&nbsp;нам идут гости, а&nbsp;у&nbsp;нас нет ___.", options: ["вино", "вина", "вину"], answer: "вина" },
        { question: "У&nbsp;Лены нет кровати. → ___ нужна кровать.", options: ["Лена", "Лены", "Лене"], answer: "Лене" },
        { question: "У&nbsp;папы нет ___. → Папе нужна краска.", options: ["краски", "краска", "краску"], answer: "краски" },
        { question: "У&nbsp;соседей нет штор. → ___ нужны шторы.", options: ["Соседям", "Соседей", "Соседи"], answer: "Соседям" },
        { question: "Мы едем на&nbsp;море, а&nbsp;у&nbsp;нас нет ___.", options: ["чемодан", "чемодану", "чемодана"], answer: "чемодана" },
        { question: "У&nbsp;Андрея нет мяса. → ___ нужно мясо.", options: ["Андрея", "Андрею", "Андрей"], answer: "Андрею" },
        { question: "У&nbsp;мужа нет ___. → Мужу нужны кроссовки.", options: ["кроссовков", "кроссовки", "кроссовок"], answer: "кроссовок" },
        { question: "У&nbsp;Кати нет куртки. → Кате ___ куртка.", options: ["нужна", "нужен", "нужны"], answer: "нужна" },
        { question: "У&nbsp;детей нет ___. → Детям нужны фрукты.", options: ["фрукты", "фруктов", "фруктам"], answer: "фруктов" },
        { question: "У&nbsp;бабушки нет холодильника. → Бабушке ___ холодильник.", options: ["нужна", "нужно", "нужен"], answer: "нужен" }
    ];
    const matchPairs = [
        { left: "У Маши нет молока", right: "Маше нужно молоко" },
        { left: "У дедушки нет книги", right: "Дедушке нужна книга" },
        { left: "У нас нет дивана", right: "Нам нужен диван" },
        { left: "У Лены нет очков", right: "Лене нужны очки" },
        { left: "У сына нет полотенца", right: "Сыну нужно полотенце" },
        { left: "У друга нет подушки", right: "Другу нужна подушка" },
        { left: "У мамы нет помидоров", right: "Маме нужны помидоры" },
        { left: "У подруги нет билета", right: "Подруге нужен билет" },
        { left: "У Кати нет воды", right: "Кате нужна вода" },
        { left: "У мужа нет брюк", right: "Мужу нужны брюки" }
    ];
    // Due campi per frase: (1) нет + genitivo, (2) dativo. Il compito è giusto solo se lo sono entrambi.
    const quizData = [
        { id: "nuzh-pr9-w1", promptPrefix: "У&nbsp;нас нет ", promptMiddle: " (вино). → ", promptSuffix: " (мы) нужно вино.", answers: ["вина"], answers2: ["нам"] },
        { id: "nuzh-pr9-w2", promptPrefix: "У&nbsp;Маши нет ", promptMiddle: " (зеркало). → ", promptSuffix: " (Маша) нужно зеркало.", answers: ["зеркала"], answers2: ["Маше"] },
        { id: "nuzh-pr9-w3", promptPrefix: "У&nbsp;бабушки нет ", promptMiddle: " (хлеб). → ", promptSuffix: " (бабушка) нужен хлеб.", answers: ["хлеба"], answers2: ["бабушке"] },
        { id: "nuzh-pr9-w4", promptPrefix: "У&nbsp;соседей нет ", promptMiddle: " (шторы). → ", promptSuffix: " (соседи) нужны шторы.", answers: ["штор"], answers2: ["соседям"] },
        { id: "nuzh-pr9-w5", promptPrefix: "У&nbsp;Андрея нет ", promptMiddle: " (кепка). → ", promptSuffix: " (Андрей) нужна кепка.", answers: ["кепки"], answers2: ["Андрею"] },
        { id: "nuzh-pr9-w6", promptPrefix: "У&nbsp;сына нет ", promptMiddle: " (полотенце). → ", promptSuffix: " (сын) нужно полотенце.", answers: ["полотенца"], answers2: ["сыну"] },
        { id: "nuzh-pr9-w7", promptPrefix: "У&nbsp;Лены нет ", promptMiddle: " (рыба). → ", promptSuffix: " (Лена) нужна рыба.", answers: ["рыбы"], answers2: ["Лене"] },
        { id: "nuzh-pr9-w8", promptPrefix: "У&nbsp;дедушки нет ", promptMiddle: " (книга). → ", promptSuffix: " (дедушка) нужна книга.", answers: ["книги"], answers2: ["дедушке"] },
        { id: "nuzh-pr9-w9", promptPrefix: "У&nbsp;мужа нет ", promptMiddle: " (брюки). → ", promptSuffix: " (муж) нужны брюки.", answers: ["брюк"], answers2: ["мужу"] },
        { id: "nuzh-pr9-w10", promptPrefix: "У&nbsp;нас нет ", promptMiddle: " (малина). → ", promptSuffix: " (мы) нужна малина.", answers: ["малины"], answers2: ["нам"] }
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
            card.className = 'fca01-card-container nuzh-pr-9-card';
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
                        <div class="quiz-prompt">${item.promptPrefix}<input type="text" class="quiz-input" data-index="${i - MATCH_END}">${item.answers2 ? item.promptMiddle + '<input type="text" class="quiz-input" data-index="' + (i - MATCH_END) + '">' : ''}${item.promptSuffix}</div>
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
        container.querySelectorAll('.nuzh-pr-9-card').forEach(card => {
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
                const card    = this.closest('.nuzh-pr-9-card');
                const idx     = parseInt(card.dataset.index) - MATCH_END;
                const item    = quizData[idx];
                const inputs  = Array.from(card.querySelectorAll('.quiz-input'));
                const fb      = card.querySelector('.quiz-feedback');
                const lists   = [item.answers, item.answers2].filter(Boolean);
                const oks     = inputs.map((inp, k) => lists[k].some(ans => normalizeInput(inp.value) === normalizeInput(ans)));
                oks.forEach((ok, k) => {
                    inputs[k].classList.toggle('correct', ok);
                    inputs[k].classList.toggle('incorrect', !ok);
                });
                const isCorrect = oks.every(Boolean);
                if (isCorrect) {
                    inputs.forEach(inp => { inp.disabled = true; });
                    this.disabled  = true;
                    fb.textContent = 'Правильно!';
                    fb.className   = 'quiz-feedback correct';
                } else {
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
        container.querySelectorAll('.nuzh-pr-9-card').forEach((c, i) => {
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
    'panel-nuzh-pr-1': () => new DragDropExercise({ rootId: 'ex-dragdrop-nuzh-pr-01', exercises: p1exercises }),
    'panel-nuzh-pr-2': () => new DragDropExercise({ rootId: 'ex-dragdrop-nuzh-pr-02', exercises: p2exercises }),
    'panel-nuzh-pr-3': () => new DragDropExercise({ rootId: 'ex-dragdrop-nuzh-pr-03', exercises: p3exercises }),
    'panel-nuzh-pr-4': () => new FlashcardExercise({ rootId: 'ex-flashcards-nuzh-pr-04', cards: p4cards }),
    'panel-nuzh-pr-5': () => new FlashcardExercise({ rootId: 'ex-flashcards-nuzh-pr-05', cards: p5cards }),
    'panel-nuzh-pr-6': () => new FlashcardExercise({ rootId: 'ex-flashcards-nuzh-pr-06', cards: p6cards }),
    'panel-nuzh-pr-9': () => initPanelNuzhPr9()
};

initPanelManager({ initializers, enableAccessControl: true });
