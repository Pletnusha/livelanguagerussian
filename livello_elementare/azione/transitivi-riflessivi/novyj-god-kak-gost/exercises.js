import DragDropExercise from '/assets/js/engines/DragDropExercise.js';
import FlashcardExercise from '/assets/js/engines/FlashcardExercise.js';
import { initPanelManager } from '/assets/js/panel-manager.js';

// ============================================================
// «НОВЫЙ ГОД КАК ГОСТЬ» (Azione · Verbi transitivi e riflessivi) — A2
// Pagina collegata all'articolo «Новый год как гость» (Grammatica, N° 7, 27.12.2026).
// Frasi approvate PM 27.12.2026: ruoli/documenti/didattica/bozze/novyj_god_kak_gost_panelli.md
// Solo НСВ. Panelli 1-3 DragDrop, 4-7 Flashcard, 9 = test (30).
// ============================================================

// ============================================================
// PANEL 1 — DragDrop · public
// «Весь день»
// ============================================================
const p1exercises = [
    {
        instruction: "Trascina la forma giusta.",
        text: "Утром 31 декабря мы убираем {{1}}.",
        words: ["праздник", "квартиру", "квартира"],
        correctAnswers: { 1: "квартиру" },
        explanation: "Убирать che cosa? Accusativo: квартира → квартиру."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Обычно мы {{1}} ёлку вместе с детьми.",
        words: ["накрываем", "наряжаемся", "наряжаем"],
        correctAnswers: { 1: "наряжаем" },
        explanation: "Addobbare l'albero = наряжать ёлку. Con -ся (наряжаться) vuol dire «mettersi elegante»."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Вчера папа резал для новогоднего салата {{1}} и колбасу.",
        words: ["картошку", "картошка", "рубашку"],
        correctAnswers: { 1: "картошку" },
        explanation: "Резать che cosa? Accusativo: картошка → картошку."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Вчера я заворачивала для брата {{1}} и клала подарок под ёлку.",
        words: ["книгу", "комнату", "книга"],
        correctAnswers: { 1: "книгу" },
        explanation: "Заворачивать che cosa? Accusativo: книга → книгу."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Вечером мама {{1}} праздничный стол: ставит тарелки и бокалы.",
        words: ["надевает", "накрывается", "накрывает"],
        correctAnswers: { 1: "накрывает" },
        explanation: "Apparecchiare la tavola = накрывать стол. Надевать si usa per i vestiti."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "На Новый год сестра всегда надевает {{1}}.",
        words: ["вечернего платья", "вечернее платье", "праздничный стол"],
        correctAnswers: { 1: "вечернее платье" },
        explanation: "Надевать che cosa? Al neutro l'accusativo è uguale al nominativo: вечернее платье."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "На прошлый Новый год папа {{1}} белую рубашку и костюм.",
        words: ["надевал", "накрывал", "надевался"],
        correctAnswers: { 1: "надевал" },
        explanation: "Mettersi un vestito = надевать. Накрывать si usa per la tavola: накрывать стол."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Раньше на Новый год мы {{1}} бабушке открытку и книгу.",
        words: ["поздравляли", "дарились", "дарили"],
        correctAnswers: { 1: "дарили" },
        explanation: "Regalare qualcosa a qualcuno = дарить кому? что? Поздравлять funziona in un altro modo: поздравлять бабушку с праздником."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Новый год мы всегда {{1}} дома, с семьёй.",
        words: ["провожаем", "отмечаем", "отмечаемся"],
        correctAnswers: { 1: "отмечаем" },
        explanation: "Festeggiare = отмечать, senza -ся. Провожать si dice dell'anno vecchio: провожать старый год."
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Завтра мы будем {{1}} подарки в красивую бумагу.",
        words: ["накрывать", "заворачиваться", "заворачивать"],
        correctAnswers: { 1: "заворачивать" },
        explanation: "Incartare un regalo = заворачивать подарок. C'è un complemento oggetto, quindi senza -ся."
    }
];

// ============================================================
// PANEL 2 — DragDrop · student
// «Гость или год?»
// ============================================================
const p2exercises = [
    {
        instruction: "Trascina la forma giusta.",
        text: "Каждый год 31 декабря в полночь мы встречаем {{1}}.",
        words: ["Нового года", "старый год", "Новый год"],
        correctAnswers: { 1: "Новый год" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Вечером 31 декабря брат едет на вокзал: он встречает {{1}} с поезда.",
        words: ["старого друга", "старый друг", "старый год"],
        correctAnswers: { 1: "старого друга" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "До полуночи русские провожают {{1}}.",
        words: ["Новый год", "старый год", "старого года"],
        correctAnswers: { 1: "старый год" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Завтра гости прилетят к нам на Новый год. Я буду {{1}} их в аэропорту.",
        words: ["отмечать", "встречать", "встречаться"],
        correctAnswers: { 1: "встречать" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Второго января сестра уезжала домой, и мы {{1}} её на поезд.",
        words: ["встречали", "провожались", "провожали"],
        correctAnswers: { 1: "провожали" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Утром первого января я встречаю на лестнице {{1}} и поздравляю его с праздником.",
        words: ["нового соседа", "Новый год", "новый сосед"],
        correctAnswers: { 1: "нового соседа" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Старый год уже {{1}}, а новый приходит.",
        words: ["приходит", "уходят", "уходит"],
        correctAnswers: { 1: "уходит" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Новый год приходит ровно в полночь: этот поезд никогда не {{1}}.",
        words: ["опаздывает", "провожает", "опаздываем"],
        correctAnswers: { 1: "опаздывает" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Первого января в три часа ночи мы провожали {{1}} до метро.",
        words: ["гостей", "гости", "праздники"],
        correctAnswers: { 1: "гостей" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Раньше мы {{1}} на даче все новогодние каникулы.",
        words: ["провожали", "проводили", "проводились"],
        correctAnswers: { 1: "проводили" }
    }
];

// ============================================================
// PANEL 3 — DragDrop · paid
// «Куда все идут?»
// ============================================================
const p3exercises = [
    {
        instruction: "Trascina la forma giusta.",
        text: "На Новый год мы ездим {{1}} в деревню.",
        words: ["к бабушке", "у бабушки", "к бабушку"],
        correctAnswers: { 1: "к бабушке" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Вчера вся семья встречала Новый год {{1}}.",
        words: ["к бабушке", "у бабушке", "у бабушки"],
        correctAnswers: { 1: "у бабушки" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Вечером 31 декабря сестра идёт {{1}} к друзьям.",
        words: ["в гостях", "в гости", "в гостей"],
        correctAnswers: { 1: "в гости" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "На прошлый Новый год брат был {{1}} у друзей.",
        words: ["в гости", "в гостей", "в гостях"],
        correctAnswers: { 1: "в гостях" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "В новогоднюю ночь папа тихо кладёт подарки {{1}}.",
        words: ["под ёлку", "под ёлкой", "под ёлке"],
        correctAnswers: { 1: "под ёлку" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Утром первого января подарки уже лежат {{1}}.",
        words: ["под ёлку", "под ёлка", "под ёлкой"],
        correctAnswers: { 1: "под ёлкой" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "31 декабря часов в десять все садятся {{1}}.",
        words: ["за столом", "за стол", "за столе"],
        correctAnswers: { 1: "за стол" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "До полуночи мы сидели {{1}} и провожали старый год.",
        words: ["за столом", "за стол", "за столе"],
        correctAnswers: { 1: "за столом" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "После полуночи соседи будут гулять {{1}} и поздравлять друг друга.",
        words: ["на улицу", "на улице", "на улицей"],
        correctAnswers: { 1: "на улице" }
    },
    {
        instruction: "Trascina la forma giusta.",
        text: "Раньше мы каждый Новый год ездили {{1}}.",
        words: ["на дачу", "на даче", "в дачу"],
        correctAnswers: { 1: "на дачу" }
    }
];

// ============================================================
// PANEL 4 — Flashcard · public
// «Друг с другом»
// ============================================================
const p4cards = [
    { front: "31 декабря приходят гости. Мама", back: "обнимает бабушку.", distractors: ["обнимается бабушку.", "обнимает бабушка."], explanation: "Обнимать кого? Accusativo: бабушка → бабушку. Обниматься, con -ся, non ha complemento oggetto." },
    { front: "В полночь мама и папа", back: "обнимаются и целуются.", distractors: ["обнимают и целуют.", "обнимается и целуется."], explanation: "Si abbracciano e si baciano a vicenda: обниматься, целоваться. Мама и папа = они → -ются." },
    { front: "Вчера в полночь дети", back: "целовали маму и папу.", distractors: ["целовались маму и папу.", "целовали мама и папа."], explanation: "Целовать кого? Accusativo: мама → маму, папа → папу." },
    { front: "Вчера, 31 декабря, брат ездил на вокзал и", back: "встречал старого друга.", distractors: ["встречался старого друга.", "встречал старый друг."], explanation: "Встречать кого? Una persona: друг → друга. Встречаться invece vuole с + strumentale." },
    { front: "После полуночи мы на улице", back: "встречаемся с соседями.", distractors: ["встречаем с соседями.", "встречаемся с соседи."], explanation: "Incontrarsi con qualcuno = встречаться с + strumentale: соседи → с соседями." },
    { front: "На Новый год бабушка всегда", back: "собирает дома друзей.", distractors: ["собирается дома друзей.", "собирает дома друзья."], explanation: "Riunire qualcuno = собирать кого? друзья → друзей. Собираться = riunirsi, senza complemento oggetto." },
    { front: "Раньше на Новый год мы всегда", back: "собирались вместе.", distractors: ["собирали вместе.", "собиралась вместе."], explanation: "Riunirsi = собираться, con -ся. Мы → собирались." },
    { front: "Бьют куранты, и все", back: "поздравляют друг друга.", distractors: ["поздравляют друг с другом.", "поздравляют друг другу."], explanation: "Поздравлять кого? Accusativo: друг друга." },
    { front: "Вчера в полночь все", back: "дарили друг другу подарки.", distractors: ["дарили друг с другом подарки.", "дарили друг друга подарки."], explanation: "Дарить кому? Dativo: друг другу." },
    { front: "Завтра в полночь мы", back: "будем поздравлять соседей с Новым годом.", distractors: ["будем встречать соседей с Новым годом.", "будем поздравлять соседей с Новый год."], explanation: "Fare gli auguri = поздравлять кого? с чем? С + strumentale: с Новым годом." }
];

// ============================================================
// PANEL 5 — Flashcard · student
// «Встречаем и провожаем»
// ============================================================
const p5cards = [
    { front: "До полуночи вся семья за столом", back: "провожает старый год.", distractors: ["встречает старый год.", "провожает старого года."] },
    { front: "Ровно в полночь вся страна", back: "встречает Новый год.", distractors: ["провожает Новый год.", "встречает Нового года."] },
    { front: "31 декабря, восемь вечера. Звонок в дверь! Мама", back: "встречает гостей.", distractors: ["провожает гостей.", "встречает гости."] },
    { front: "Первое января, три часа ночи. Все едут домой, и мы", back: "провожаем гостей.", distractors: ["встречаем гостей.", "провожаем гости."] },
    { front: "Вчера в одиннадцать вечера соседи ещё", back: "провожали старый год.", distractors: ["встречали старый год.", "провожали старого года."] },
    { front: "Вчера в двенадцать часов ночи мы на улице", back: "встречали Новый год.", distractors: ["провожали Новый год.", "встречали Нового года."] },
    { front: "31 декабря к нам приехала бабушка. Папа", back: "встречал её с поезда.", distractors: ["провожал её с поезда.", "встречал ей с поезда."] },
    { front: "Второго января бабушка уезжала домой. Папа", back: "провожал её на поезд.", distractors: ["встречал её на поезд.", "провожал ей на поезд."] },
    { front: "Завтра в полночь мы с друзьями", back: "будем встречать Новый год.", distractors: ["будем провожать Новый год.", "будем встречаем Новый год."] },
    { front: "Старый год уходит, а новый", back: "приходит ровно в полночь.", distractors: ["уходит ровно в полночь.", "приходят ровно в полночь."] }
];

// ============================================================
// PANEL 6 — Flashcard · paid
// «Куда или где?»
// ============================================================
const p6cards = [
    { front: "Завтра мы с друзьями", back: "будем отмечать Новый год на даче.", distractors: ["будем отмечать Новый год на дачу.", "будем отмечать Новый год в даче."] },
    { front: "После полуночи все", back: "выходят на улицу.", distractors: ["выходят на улице.", "выходят в улицу."] },
    { front: "Вчера дети всю новогоднюю ночь", back: "гуляли на улице.", distractors: ["гуляли на улицу.", "гуляли в улице."] },
    { front: "31 декабря приезжает бабушка. Папа", back: "едет на вокзал.", distractors: ["едет на вокзале.", "едет на вокзала."] },
    { front: "Вчера, 31 декабря, папа целый час", back: "ждал бабушку на вокзале.", distractors: ["ждал бабушку на вокзал.", "ждал бабушку на вокзалу."] },
    { front: "Первого января мы всегда", back: "ходим в гости к друзьям.", distractors: ["ходим в гостях к друзьям.", "ходим в гости к друзей."] },
    { front: "Вчера в полночь мы", back: "были в гостях у друзей.", distractors: ["были в гости у друзей.", "были в гостях у друзьям."] },
    { front: "31 декабря часов в десять все", back: "садятся за стол.", distractors: ["садятся за столом.", "садятся за столу."] },
    { front: "В новогоднюю ночь кот", back: "сидит под ёлкой.", distractors: ["сидит под ёлку.", "сидит под ёлке."] },
    { front: "Раньше в новогоднюю ночь бабушка всегда", back: "клала подарки под ёлку.", distractors: ["клала подарки под ёлкой.", "клала подарки под ёлка."] }
];

// ============================================================
// PANEL 7 — Flashcard · public
// «Новогодняя ночь»
// ============================================================
const p7cards = [
    { front: "31 декабря дети", back: "наряжают ёлку.", distractors: ["накрывают ёлку.", "наряжают ёлка."], explanation: "Addobbare l'albero = наряжать ёлку. Accusativo: ёлка → ёлку. Накрывать si usa per la tavola." },
    { front: "Вечером мама ставит тарелки и", back: "накрывает стол.", distractors: ["надевает стол.", "накрывает стола."], explanation: "Apparecchiare = накрывать стол. Стол è una cosa: l'accusativo è uguale al nominativo." },
    { front: "На праздник сестра", back: "надевает вечернее платье.", distractors: ["накрывает вечернее платье.", "надевает вечернего платья."], explanation: "Mettersi un vestito = надевать что? Вечернее платье. Накрывать si usa per la tavola." },
    { front: "31 декабря мы всей семьёй", back: "едем к родителям.", distractors: ["едем у родителей.", "едем к родителей."], explanation: "Куда? Da una persona: к + dativo → к родителям. У родителей risponde a «где?»." },
    { front: "Одиннадцать вечера. Все сидят за столом и", back: "провожают старый год.", distractors: ["встречают старый год.", "провожают старого года."], explanation: "Prima di mezzanotte si saluta l'anno vecchio: провожать старый год. L'anno è una cosa: год resta год." },
    { front: "Вчера в полночь вся страна", back: "встречала Новый год.", distractors: ["провожала Новый год.", "встречала Нового года."], explanation: "A mezzanotte si accoglie l'anno nuovo: встречать Новый год. Гость → гостя, ma год → год." },
    { front: "В детском саду дети", back: "водили хоровод вокруг ёлки.", distractors: ["водили хоровод под ёлку.", "водили хоровод вокруг ёлка."], explanation: "Intorno a = вокруг + genitivo: ёлка → вокруг ёлки." },
    { front: "После полуночи мы выходим на улицу и", back: "обнимаем соседей.", distractors: ["обнимаемся соседей.", "обнимаем соседи."], explanation: "Обнимать кого? соседи → соседей. Обниматься, con -ся, non ha complemento oggetto." },
    { front: "Сегодня новогодняя ночь! Мы", back: "не будем ложиться спать до утра.", distractors: ["не будем садиться спать до утра.", "не будем ложиться спать до утро."], explanation: "До + genitivo: утро → до утра. Andare a dormire = ложиться спать." },
    { front: "Вчера в полночь папа", back: "дарил маме подарок.", distractors: ["поздравлял маме подарок.", "дарил маму подарок."], explanation: "Дарить кому? Dativo: мама → маме. Поздравлять vuole l'accusativo: поздравлять маму." }
];

// ============================================================
// PANEL 9 — Quiz misto (multiple choice + match + write) · public — ripasso di tutto
// 0-(MC_END-1):          multiple choice
// MC_END-(MATCH_END-1):  match game
// MATCH_END onwards:     text input
// ============================================================
function initPanelGst9() {
    const panel = document.getElementById('panel-gst-9');
    if (!panel) return;

    const container = panel.querySelector('#gst-9-cards-container');
    const prevBtn   = panel.querySelector('#gst-9-deck-prev');
    const nextBtn   = panel.querySelector('#gst-9-deck-next');
    const counterEl = panel.querySelector('#gst-9-deck-counter');

    let currentCard = 0;

    const multipleChoiceData = [
        { question: "На Новый год мама ___ вечернее платье.", options: ["накрывает", "надевает", "надевается"], answer: "надевает" },
        { question: "Завтра, 31 декабря, мы будем встречать на вокзале ___.", options: ["гостя", "гость", "год"], answer: "гостя" },
        { question: "Как вы обычно встречаете ___?", options: ["Нового года", "Новому году", "Новый год"], answer: "Новый год" },
        { question: "Второго января мы провожали ___ на поезд.", options: ["дедушку", "старый год", "дедушка"], answer: "дедушку" },
        { question: "Бабушка живёт в деревне. На Новый год мы едем ___.", options: ["у неё", "к ней", "к неё"], answer: "к ней" },
        { question: "Вчера в полночь игрушки для детей уже лежали ___.", options: ["под ёлку", "под ёлка", "под ёлкой"], answer: "под ёлкой" },
        { question: "В полночь дети будут ___ маму и папу.", options: ["обниматься", "обнимать", "обнимают"], answer: "обнимать" },
        { question: "На Новый год мы всегда ___ с друзьями.", options: ["собираемся", "собираем", "собираются"], answer: "собираемся" },
        { question: "Вчера в полночь соседи поздравляли нас ___.", options: ["праздник", "с праздник", "с праздником"], answer: "с праздником" },
        { question: "До полуночи все сидят ___ и провожают старый год.", options: ["за стол", "за столом", "за столу"], answer: "за столом" }
    ];
    const matchPairs = [
        { left: "Ёлка уже стоит в комнате. Дети", right: "наряжают её." },
        { left: "Вечером мама ставит тарелки и", right: "накрывает стол." },
        { left: "Для новогоднего салата папа", right: "режет картошку и колбасу." },
        { left: "Подарки ещё без бумаги. Сестра", right: "заворачивает их." },
        { left: "Скоро праздник, а я в джинсах! Я", right: "надеваю вечернее платье." },
        { left: "В детском саду дети", right: "водили хоровод вокруг ёлки." },
        { left: "Друг едет к нам на Новый год. Завтра мы", right: "будем встречать его с поезда." },
        { left: "Старый год уходит. До полуночи мы", right: "провожаем его за столом." },
        { left: "Вчера в полночь сосед", right: "поздравлял нас с Новым годом." },
        { left: "После полуночи ты всегда", right: "выходишь на улицу." }
    ];
    const quizData = [
        { id: "gst9-w1", promptPrefix: "Новый год уже здесь! Все поздравляют друг друга с Новым ", promptSuffix: ".", answers: ["годом"] },
        { id: "gst9-w2", promptPrefix: "Гость придёт в восемь вечера. Мама весь день ждёт ", promptSuffix: ".", answers: ["гостя", "его"] },
        { id: "gst9-w3", promptPrefix: "Старый год уходит. Русские провожают старый ", promptSuffix: ".", answers: ["год"] },
        { id: "gst9-w4", promptPrefix: "Праздники кончились, старый друг едет домой. Я провожаю старого ", promptSuffix: " на поезд.", answers: ["друга"] },
        { id: "gst9-w5", promptPrefix: "Бабушка живёт на даче. На Новый год мы едем к ", promptSuffix: ".", answers: ["бабушке", "ней"] },
        { id: "gst9-w6", promptPrefix: "Подарки лежат под ёлкой. Ночью папа клал их под ", promptSuffix: ".", answers: ["ёлку", "елку"] },
        { id: "gst9-w7", promptPrefix: "После полуночи соседи гуляют на улице. Мы встречаемся с ", promptSuffix: ".", answers: ["соседями", "ними"] },
        { id: "gst9-w8", promptPrefix: "Полночь! Я обнимаю сестру, а сестра обнимает меня. Мы ", promptSuffix: ".", answers: ["обнимаемся"] },
        { id: "gst9-w9", promptPrefix: "Бьют куранты. Мама целует папу, а папа целует маму. Они ", promptSuffix: ".", answers: ["целуются"] },
        { id: "gst9-w10", promptPrefix: "Под ёлкой подарок для брата и подарок для сестры. Они дарят подарки друг ", promptSuffix: ".", answers: ["другу"] }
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
            card.className = 'fca01-card-container gst-9-card';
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
        container.querySelectorAll('.gst-9-card').forEach(card => {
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
                const card    = this.closest('.gst-9-card');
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
        container.querySelectorAll('.gst-9-card').forEach((c, i) => {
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
    'panel-gst-1': () => new DragDropExercise({ rootId: 'ex-dragdrop-gst-01', exercises: p1exercises }),
    'panel-gst-2': () => new DragDropExercise({ rootId: 'ex-dragdrop-gst-02', exercises: p2exercises }),
    'panel-gst-3': () => new DragDropExercise({ rootId: 'ex-dragdrop-gst-03', exercises: p3exercises }),
    'panel-gst-4': () => new FlashcardExercise({ rootId: 'ex-flashcards-gst-04', cards: p4cards }),
    'panel-gst-5': () => new FlashcardExercise({ rootId: 'ex-flashcards-gst-05', cards: p5cards }),
    'panel-gst-6': () => new FlashcardExercise({ rootId: 'ex-flashcards-gst-06', cards: p6cards }),
    'panel-gst-7': () => new FlashcardExercise({ rootId: 'ex-flashcards-gst-07', cards: p7cards }),
    'panel-gst-9': () => initPanelGst9()
};

initPanelManager({ initializers, enableAccessControl: true });
