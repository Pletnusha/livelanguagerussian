import DragDropExercise from '/assets/js/engines/DragDropExercise.js';
import GapTextExercise from '/assets/js/engines/GapTextExercise.js';
import { initPanelManager } from '/assets/js/panel-manager.js';

// ============================================================
// ПОШЁЛ / СХОДИЛ — PASSATO (Giorno 9 della maratona)
// Bozze approvate: ruoli/documenti/didattica/bozze/poshel_skhodil_passato.md
//
// PANEL 1 — DragDrop · public  · Coniugazione ПОЙТИ passato
// PANEL 2 — DragDrop · student · Coniugazione СХОДИТЬ passato
// PANEL 3 — GapText  · paid    · «Лена в аэропорту»
// PANEL 4 — GapText  · public  · «Андрей и банк» (con spiegazioni)
// PANEL 5 — GapText  · student · «Пятница у Кати»
// PANEL 6 — GapText  · paid    · «Тимур и дрон»
// PANEL 7 — Mixed Quiz · public · 30 frasi dai testi 3-6
// ============================================================

// ============================================================
// PANEL 1 — DragDrop · public · Coniugazione ПОЙТИ passato
// (пошёл / пошла / пошло / пошли)
// ============================================================
const P1_INSTR = "Выбери правильную форму глагола ПОЙТИ (passato).";
const P1_WORDS = ["пошёл", "пошла", "пошло", "пошли"];
const p1exercises = [
    { instruction: P1_INSTR, text: "Я (м.) {{1}}", words: P1_WORDS, correctAnswers: { 1: "пошёл" }, explanation: "я, maschile → пошёл." },
    { instruction: P1_INSTR, text: "Я (ж.) {{1}}", words: P1_WORDS, correctAnswers: { 1: "пошла" }, explanation: "я, femminile → пошла." },
    { instruction: P1_INSTR, text: "Ты (м.) {{1}}", words: P1_WORDS, correctAnswers: { 1: "пошёл" }, explanation: "ты, maschile → пошёл." },
    { instruction: P1_INSTR, text: "Ты (ж.) {{1}}", words: P1_WORDS, correctAnswers: { 1: "пошла" }, explanation: "ты, femminile → пошла." },
    { instruction: P1_INSTR, text: "Он {{1}}", words: P1_WORDS, correctAnswers: { 1: "пошёл" }, explanation: "он, maschile singolare → пошёл." },
    { instruction: P1_INSTR, text: "Она {{1}}", words: P1_WORDS, correctAnswers: { 1: "пошла" }, explanation: "она, femminile singolare → пошла." },
    { instruction: P1_INSTR, text: "Оно {{1}}", words: P1_WORDS, correctAnswers: { 1: "пошло" }, explanation: "оно, neutro singolare → пошло." },
    { instruction: P1_INSTR, text: "Мы {{1}}", words: P1_WORDS, correctAnswers: { 1: "пошли" }, explanation: "мы, plurale → пошли." },
    { instruction: P1_INSTR, text: "Вы {{1}}", words: P1_WORDS, correctAnswers: { 1: "пошли" }, explanation: "вы, plurale → пошли." },
    { instruction: P1_INSTR, text: "Они {{1}}", words: P1_WORDS, correctAnswers: { 1: "пошли" }, explanation: "они, plurale → пошли." },
];

// ============================================================
// PANEL 2 — DragDrop · student · Coniugazione СХОДИТЬ passato
// (сходил / сходила / сходили) — senza spiegazioni
// ============================================================
const P2_INSTR = "Выбери правильную форму глагола СХОДИТЬ (passato).";
const P2_WORDS = ["сходил", "сходила", "сходили"];
const p2exercises = [
    { instruction: P2_INSTR, text: "Я (м.) {{1}}", words: P2_WORDS, correctAnswers: { 1: "сходил" } },
    { instruction: P2_INSTR, text: "Я (ж.) {{1}}", words: P2_WORDS, correctAnswers: { 1: "сходила" } },
    { instruction: P2_INSTR, text: "Ты (м.) {{1}}", words: P2_WORDS, correctAnswers: { 1: "сходил" } },
    { instruction: P2_INSTR, text: "Ты (ж.) {{1}}", words: P2_WORDS, correctAnswers: { 1: "сходила" } },
    { instruction: P2_INSTR, text: "Он {{1}}", words: P2_WORDS, correctAnswers: { 1: "сходил" } },
    { instruction: P2_INSTR, text: "Она {{1}}", words: P2_WORDS, correctAnswers: { 1: "сходила" } },
    { instruction: P2_INSTR, text: "Мы {{1}}", words: P2_WORDS, correctAnswers: { 1: "сходили" } },
    { instruction: P2_INSTR, text: "Вы {{1}}", words: P2_WORDS, correctAnswers: { 1: "сходили" } },
    { instruction: P2_INSTR, text: "Они {{1}}", words: P2_WORDS, correctAnswers: { 1: "сходили" } },
];

const GAP_INSTR = "Leggi il racconto e scrivi la forma corretta del verbo (пойти/сходить, идти/ходить) al passato. Clicca sulle parole sottolineate per vedere la traduzione in italiano.";

// ============================================================
// PANEL 3 — GapText · paid · «Лена в аэропорту»
// ============================================================
const p3paragraphs = [
    "В мае Тимур купил всем билеты в Калининград. Обсуждения не было. В чат он прислал [[посадочные талоны::carte d'imbarco]] и два слова: «Не благодарите».",
    "<strong>1.1 Шереметьево</strong>",
    "В аэропорт банда приехала за три часа до вылета — так решил Тимур. Сначала он {{1}} к [[стойке авиакомпании::banco della compagnia aerea]], уточнил время вылета и вернулся довольный: всё по плану. Через полчаса на табло появилось слово «[[задерживается::è in ritardo]]».",
    "— Сорок минут, — сказал Тимур. — Никто никуда не уходит.",
    "Через пять минут Лена {{2}} «посмотреть одну вещь» в [[дьюти-фри::duty free]]. Как обычно.",
    "Потом проголодался Андрей и {{3}} за бургером в другой конец терминала.",
    "Катя {{4}} за чаем с бергамотом и через десять минут уже сидела на месте. Женя {{5}} в [[бизнес-зал::business lounge]], выпил эспрессо и вернулся недовольный: «Там тоже очередь».",
    "<strong>1.2 Новый выход</strong>",
    "Наконец объявили посадку. И сообщили, что [[выход на посадку::gate d'imbarco]] поменяли: не двенадцатый, а тридцать первый.",
    "Тимуру приложение прислало [[уведомление::notifica]]. Андрею — нет: приложений у Андрея нет.",
    "— Где Лена? — спросил Тимур.",
    "— {{6}} в дьюти-фри, — ответила Аня. — Сорок минут назад.",
    "— А Андрей?",
    "— {{7}} за бургером. Тоже сорок минут назад.",
    "Тимур повернулся к Кате:",
    "— Ты {{8}} за чаем. Ты их видела?",
    "— Видела Лену. Она стояла у витрины и [[медитировала на ценник::meditava sul cartellino del prezzo]].",
    "— Ждите здесь, — сказал Тимур и {{9}} их искать.",
    "<strong>1.3 Тимур</strong>",
    "Тимур {{10}} по терминалу очень быстро и [[на ходу::strada facendo]] читал правила авиакомпании: «Посадка заканчивается за двадцать минут до вылета». Андрея он нашёл у двенадцатого выхода — с бургером.",
    "— Андрей! Выход поменяли!",
    "— Как поменяли? Я только {{11}} за бургером!",
    "— Тридцать первый. Иди прямо. Никуда не [[сворачивай::svoltare, deviare]].",
    "Андрей {{12}} к тридцать первому выходу. А Тимур — в дьюти-фри, за Леной.",
    "<strong>1.4 Тридцать первый</strong>",
    "У тридцать первого выхода стояли Катя, Аня и Женя. Андрей пришёл с бургером.",
    "— А где Тимур?",
    "— {{13}} за Леной, — сказала Катя и допила чай.",
    "Женя элегантно поправил часы.",
    "— [[Резюмируем::riassumiamo]]. Тимур сказал: «Никто никуда не уходит». Ушли трое. Вернулся один.",
    "Сотрудница авиакомпании объявила: «Посадка заканчивается».",
    "<strong>1.5 Последняя минута</strong>",
    "Тимур и Лена появились за две минуты до конца посадки. Тимур был красный и молчал. Лена {{14}} медленно, в руках у неё была новая сумка.",
    "— Что за кризис [[разразился::è scoppiato]], пока я {{15}} за сумкой?",
    "В самолёте Тимур прислал в чат новое правило: «В аэропорту никто никуда не ходит один».",
    "Катя прочитала и [[закатила глаза::ha alzato gli occhi al cielo]].",
];
const p3gaps = {
    1:  { answers: ["сходил"] },
    2:  { answers: ["пошла"] },
    3:  { answers: ["пошёл"] },
    4:  { answers: ["сходила"] },
    5:  { answers: ["сходил"] },
    6:  { answers: ["пошла"] },
    7:  { answers: ["пошёл"] },
    8:  { answers: ["ходила"] },
    9:  { answers: ["пошёл"] },
    10: { answers: ["шёл"] },
    11: { answers: ["сходил"] },
    12: { answers: ["пошёл"] },
    13: { answers: ["пошёл"] },
    14: { answers: ["шла"] },
    15: { answers: ["ходила"] },
};

// ============================================================
// PANEL 4 — GapText · public · «Андрей и банк» (con spiegazioni)
// ============================================================
const p4paragraphs = [
    "В марте Тимур нашёл дешёвые билеты в Калининград на [[майские праздники::i ponti di maggio]]. В чат он написал: «Каждый переводит мне 8 400. Сегодня до шести. Иначе билеты [[уйдут::andranno esauriti]]».",
    "<strong>1.1 Чат</strong>",
    "Катя перевела сразу. Лена в обед {{1}} на [[маникюр::manicure]], вернулась в офис и перевела. Аня перевела и {{2}} на танцы. Женя {{3}} пешком в спортбар и перевёл по дороге — это [[базовая физическая нагрузка::attività fisica di base]].",
    "Не перевёл только Андрей. Приложениям он не доверяет. Банкоматам тоже.",
    "Женя написал: «Андрей, давай я переведу, потом отдашь».",
    "«Спасибо, я сам», — ответил Андрей.",
    "<strong>1.2 Первый банк</strong>",
    "Андрей надел куртку и {{4}} в банк. Пешком: банк в десяти минутах от дома. Он {{5}} по улице, ел бургер и был собой доволен. Банк был закрыт: «[[Технический перерыв::pausa tecnica]] до 15:00».",
    "В чате написал Тимур: «Андрей, где деньги? Билеты уйдут».",
    "«Он {{6}} в банк», — ответила Катя.",
    "«Это уже не банк. Это [[преодоление::superamento di sé]], — написал Тимур. — Я пробежал сто миль. Ты можешь скачать приложение».",
    "<strong>1.3 Второй банк</strong>",
    "Андрей {{7}} в другой банк, на соседнюю улицу. Там стояла [[очередь::fila, coda]] — двенадцать человек. Через сорок минут [[операционистка::impiegata allo sportello]] попросила паспорт. Паспорт лежал дома, на столе.",
    "Андрей {{8}} домой за паспортом и вернулся. Пока он {{9}}, его место в очереди заняли.",
    "Женя написал ещё раз: «Андрей, последний раз: давай я переведу, потом отдашь».",
    "Андрей не ответил. Он стоял в очереди. Второй раз.",
    "<strong>1.4 Без восьми шесть</strong>",
    "В 17:52 Андрей перевёл деньги и написал в чат: «Готово. {{10}} в банк».",
    "Тимур ответил через минуту: «Билеты я купил в 15:00. На всех. Не благодарите».",
    "«Андрей, а куда ты {{11}} три часа?» — спросила Лена.",
    "«В банк. Потом в другой банк. Потом домой за паспортом. Потом опять в банк».",
    "Женя поставил лайк:",
    "«Резюмируем: девять тысяч шагов. [[Засчитано::convalidato, vale]]».",
];
const p4gaps = {
    1:  { answers: ["сходила"], explanation: "andata e ritorno: è andata a fare la manicure ed è tornata in ufficio. Voce spuntata dalla lista." },
    2:  { answers: ["пошла"],   explanation: "è partita per la lezione di ballo: vediamo l'inizio, il ritorno non ci interessa." },
    3:  { answers: ["пошёл"],   explanation: "è partito a piedi verso lo sport bar e intanto fa il bonifico: inizio del movimento, nessun ritorno." },
    4:  { answers: ["пошёл"],   explanation: "Andrej esce di casa: è l'inizio della storia, il risultato non è garantito." },
    5:  { answers: ["шёл"],     explanation: "la telecamera: il processo del cammino, mentre mangiava l'hamburger." },
    6:  { answers: ["пошёл"],   explanation: "è partito e non è ancora tornato: Andrej è ancora «là»." },
    7:  { answers: ["пошёл"],   explanation: "una nuova partenza, verso un'altra banca." },
    8:  { answers: ["сходил"],  explanation: "andata e ritorno rapidi: a casa per il passaporto e di nuovo in banca. Missione compiuta." },
    9:  { answers: ["ходил"],   explanation: "пока + la durata del giro (andata e ritorno), mentre succede qualcos'altro." },
    10: { answers: ["сходил"],  explanation: "la voce spuntata dalla lista: fatto, stop." },
    11: { answers: ["ходил"],   explanation: "Lena chiede i dettagli dell'esperienza: dove è stato per tre ore." },
};

// ============================================================
// PANEL 5 — GapText · student · «Пятница у Кати»
// ============================================================
const p5paragraphs = [
    "В пятницу банда, как обычно, смотрела кино у Кати. Фильм выбирала Катя: Феллини, «Восемь с половиной». Начало в восемь.",
    "<strong>1.1 До фильма</strong>",
    "В 19:40 Тимур {{1}} в веганское кафе на соседней улице и вернулся с пиццей. Без сыра, без глютена, без радости. Лена принесла вино, Аня — [[плед::plaid, coperta]].",
    "Женя посмотрел на часы.",
    "— В спортбаре на углу играет «Спартак». Я на минутку.",
    "И Женя {{2}} в спортбар.",
    "<strong>1.2 Пиво</strong>",
    "В 19:55 Андрей встал.",
    "— Пива нет. Пойду куплю.",
    "— Магазин в соседнем доме, — сказала Катя. — Пять минут.",
    "Андрей {{3}} за пивом.",
    "В восемь Катя включила фильм. Жени не было. Андрея тоже.",
    "— Где Женя? — спросила Аня.",
    "— {{4}} в спортбар. На минутку, — ответила Лена.",
    "— А Андрей?",
    "— Сказал, что за пивом, — Катя [[прищурилась::ha socchiuso gli occhi]]. — [[Спорим::scommettiamo]], он {{5}} в тот же бар?",
    "<strong>1.3 Феллини</strong>",
    "Фильм смотрели Катя, Аня и Лена. Тимур уснул на сорок второй минуте.",
    "Аня {{6}} на кухню и принесла всем чай с бергамотом. В середине фильма Лена {{7}} в магазин в соседнем доме — за водой — и вернулась через пять минут.",
    "— Андрея там нет, — сказала она. — Продавщица говорит, он туда не {{8}}.",
    "Катя написала Жене: «Ты где?» Женя ответил: «Второй [[тайм::tempo (di una partita)]]».",
    "Лена второй раз {{9}} на кухню и принесла торт. Следом {{10}} Катя — за бутылкой вина.",
    "<strong>1.4 Титры</strong>",
    "Женя и Андрей вернулись к [[финальным титрам::titoli di coda]]. Женя был спокоен и элегантен. Андрей был счастлив. И без пива.",
    "— Андрей, ты же {{11}} за пивом, — сказала Катя.",
    "— Я {{12}} за пивом, — объяснил Андрей. — {{13}} мимо бара, а там «Спартак».",
    "— «Спартак» выиграл, — добавил Женя и поправил часы. — Ну как Феллини?",
    "Катя [[закатила глаза::ha alzato gli occhi al cielo]].",
];
const p5gaps = {
    1:  { answers: ["сходил"] },
    2:  { answers: ["пошёл"] },
    3:  { answers: ["пошёл"] },
    4:  { answers: ["пошёл"] },
    5:  { answers: ["пошёл"] },
    6:  { answers: ["сходила"] },
    7:  { answers: ["сходила"] },
    8:  { answers: ["ходил"] },
    9:  { answers: ["сходила"] },
    10: { answers: ["пошла"] },
    11: { answers: ["ходил"] },
    12: { answers: ["пошёл"] },
    13: { answers: ["шёл"] },
};

// ============================================================
// PANEL 6 — GapText · paid · «Тимур и дрон»
// ============================================================
const p6paragraphs = [
    "В субботу банда поехала к Кате на дачу. Тимур привёз новую игрушку — дрон.",
    "— Сниму вас сверху. Для истории.",
    "<strong>1.1 Дрон</strong>",
    "Дрон поднялся над дачей, сделал круг над баней, над [[грядками::aiuole dell'orto]], над Андреем с шашлыком. Потом вдруг полетел в сторону леса. Тимур нажимал на все кнопки. Дрон не слушался.",
    "— Он улетел, — сказала Катя.",
    "— Он не улетел. Он [[потерял сигнал::ha perso il segnale]], — ответил Тимур, взял телефон и {{1}} в лес. Один.",
    "В детстве Тимур боялся леса. Об этом знали все.",
    "<strong>1.2 Пока Тимура нет</strong>",
    "Женя {{2}} в баню и вернулся розовый и довольный. Лена {{3}} к соседке за лимонами для чая.",
    "Андрей {{4}} за Тимуром, но дошёл только до [[опушки::margine del bosco]]. Через десять минут он вернулся.",
    "— Там лес, — объяснил он.",
    "— Где Тимур? — спросила Аня.",
    "— {{5}} за дроном, — ответила Катя. — Час назад.",
    "— Я же говорил, — сказал Андрей. — Техника.",
    "Аня {{6}} на опушку и покричала: «Тимур!» Лес молчал.",
    "— Может, он {{7}} за грибами? — предположил Андрей.",
    "<strong>1.3 Возврат домой</strong>",
    "Через полчаса над дачей что-то зажужжало. Дрон! Он сделал круг и [[аккуратно::con cura]] сел на грядку с [[укропом::aneto]].",
    "Лена прочитала [[инструкцию::manuale d'uso]]: у дрона есть функция «[[возврат домой::ritorno a casa (funzione)]]». Если нет сигнала, дрон сам летит туда, откуда [[взлетел::è decollato]].",
    "— Дрон вернулся, — сказала Катя. — А Тимур нет.",
    "Катя написала Тимуру: «Дрон дома. Ты где?» Тимур не ответил: в лесу не было сигнала.",
    "<strong>1.4 Тимур</strong>",
    "А Тимур в это время {{8}} по лесу уже второй час и смотрел в телефон: ни сигнала, ни дрона. Лес был везде. Вдруг он услышал: «Тимур!» Это Аня второй раз {{9}} на опушку кричать. Тимур {{10}} на голос.",
    "<strong>1.5 Вечер</strong>",
    "Тимур вернулся к ужину — в [[иголках::aghi di pino]] и [[паутине::ragnatela]]. На грядке с укропом стоял дрон.",
    "— Тимур, где ты {{11}}? — спросила Лена.",
    "— По лесу.",
    "— А мы думали, ты {{12}} в Москву пешком, — сказал Андрей.",
    "Тимур посмотрел на дрон. Дрон молчал. Тимур тоже.",
    "Женя поправил часы.",
    "— Резюмируем. Тимур {{13}} в лес за дроном. Дрон вернулся сам. Ведущий — дрон.",
    "Вечером Тимур прислал в чат новое расписание: «Воскресенье. 7:00. Лес. Тренировка по [[ориентированию::orienteering]]. Ведущий — Тимур».",
    "Андрей ответил: «Я в лес уже {{14}}. Хватит».",
];
const p6gaps = {
    1:  { answers: ["пошёл"] },
    2:  { answers: ["сходил"] },
    3:  { answers: ["сходила"] },
    4:  { answers: ["пошёл"] },
    5:  { answers: ["пошёл"] },
    6:  { answers: ["сходила"] },
    7:  { answers: ["пошёл"] },
    8:  { answers: ["шёл"] },
    9:  { answers: ["пошла"] },
    10: { answers: ["пошёл"] },
    11: { answers: ["ходил"] },
    12: { answers: ["пошёл"] },
    13: { answers: ["ходил"] },
    14: { answers: ["сходил"] },
};

// ============================================================
// PANEL 7 — Quiz misto (multiple choice + match + write) · public
// 30 frasi dai testi dei pannelli 3-6
// ============================================================
function initPanel7() {
    const panel = document.getElementById('panel-past-ps-07');
    if (!panel) return;

    const container = panel.querySelector('#past-ps-07-cards-container');
    const prevBtn   = panel.querySelector('#past-ps-07-deck-prev');
    const nextBtn   = panel.querySelector('#past-ps-07-deck-next');
    const counterEl = panel.querySelector('#past-ps-07-deck-counter');

    let currentCard = 0;

    const multipleChoiceData = [
        { question: "Сначала Тимур ___ к стойке авиакомпании, уточнил время вылета и вернулся довольный.", options: ["сходил", "пошёл", "шёл"], answer: "сходил" },
        { question: "Через пять минут Лена ___ «посмотреть одну вещь» в дьюти-фри.", options: ["сходила", "пошла", "ходила"], answer: "пошла" },
        { question: "— Ты ___ за чаем. Ты их видела?", options: ["пошла", "шла", "ходила"], answer: "ходила" },
        { question: "Тимур ___ по терминалу очень быстро и на ходу читал правила авиакомпании.", options: ["шёл", "пошёл", "сходил"], answer: "шёл" },
        { question: "Андрей ___ домой за паспортом и вернулся.", options: ["пошёл", "сходил", "шёл"], answer: "сходил" },
        { question: "«Он ___ в банк», — ответила Катя.", options: ["сходил", "ходил", "пошёл"], answer: "пошёл" },
        { question: "Андрей ___ по улице, ел бургер и был собой доволен.", options: ["шёл", "ходил", "пошёл"], answer: "шёл" },
        { question: "— Продавщица говорит, он туда не ___.", options: ["пошёл", "ходил", "шёл"], answer: "ходил" },
        { question: "Андрей ___ за Тимуром, но дошёл только до опушки.", options: ["сходил", "пошёл", "ходил"], answer: "пошёл" },
        { question: "«Я в лес уже ___. Хватит», — ответил Андрей.", options: ["сходил", "пошёл", "шёл"], answer: "сходил" },
    ];
    const matchPairs = [
        { left: "Андрей ___ за бургером в другой конец терминала.", right: "пошёл" },
        { left: "Катя ___ за чаем с бергамотом и через десять минут уже сидела на месте.", right: "сходила" },
        { left: "Женя ___ в бизнес-зал, выпил эспрессо и вернулся недовольный.", right: "сходил" },
        { left: "— Что за кризис разразился, пока я ___ за сумкой?", right: "ходила" },
        { left: "Лена ___ медленно, в руках у неё была новая сумка.", right: "шла" },
        { left: "Аня перевела и ___ на танцы.", right: "пошла" },
        { left: "Пока он ___, его место в очереди заняли.", right: "ходил" },
        { left: "— ___ мимо бара, а там «Спартак».", right: "Шёл" },
        { left: "Это Аня второй раз ___ на опушку кричать.", right: "пошла" },
        { left: "Женя ___ в баню и вернулся розовый и довольный.", right: "сходил" },
    ];
    const quizData = [
        { id: "q01", promptPrefix: "— Ждите здесь, — сказал Тимур и ", promptSuffix: " их искать.", answers: ["пошёл", "пошел"] },
        { id: "q02", promptPrefix: "— Как поменяли? Я только ", promptSuffix: " за бургером!", answers: ["сходил"] },
        { id: "q03", promptPrefix: "Лена в обед ", promptSuffix: " на маникюр, вернулась в офис и перевела.", answers: ["сходила"] },
        { id: "q04", promptPrefix: "«Готово. ", promptSuffix: " в банк», — написал Андрей.", answers: ["Сходил", "сходил"] },
        { id: "q05", promptPrefix: "Андрей ", promptSuffix: " в другой банк, на соседнюю улицу.", answers: ["пошёл", "пошел"] },
        { id: "q06", promptPrefix: "Тимур ", promptSuffix: " в веганское кафе на соседней улице и вернулся с пиццей.", answers: ["сходил"] },
        { id: "q07", promptPrefix: "— Спорим, он ", promptSuffix: " в тот же бар?", answers: ["пошёл", "пошел"] },
        { id: "q08", promptPrefix: "— Андрей, ты же ", promptSuffix: " за пивом, — сказала Катя.", answers: ["ходил"] },
        { id: "q09", promptPrefix: "Тимур ", promptSuffix: " по лесу уже второй час и смотрел в телефон.", answers: ["шёл", "шел"] },
        { id: "q10", promptPrefix: "Лена второй раз ", promptSuffix: " на кухню и принесла торт.", answers: ["сходила"] },
    ];

    const MC_END      = multipleChoiceData.length;
    const MATCH_END   = MC_END + matchPairs.length;
    const TOTAL_CARDS = MATCH_END + quizData.length;

    if (TOTAL_CARDS === 0) return;

    function normalizeInput(str) {
        return str.trim().replace(/\s+/g, ' ');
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
            card.className = 'fca01-card-container past-ps-07-card';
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
                        feedbackEl.textContent = "✨ Esatto!";
                        feedbackEl.className = "fca01-match-feedback correct";
                        selectedMatchCard = null;
                        setTimeout(() => { feedbackEl.textContent = ""; }, 1000);
                        const remaining = matchContainer.querySelectorAll('.fca01-match-card:not(.matched)').length;
                        if (remaining === 0) feedbackEl.textContent = "🎉 Tutto abbinato! 🎉";
                    } else {
                        isProcessingMatch = true;
                        clickedCard.classList.add('wrong');
                        previousCard.classList.add('wrong');
                        feedbackEl.textContent = "Sbagliato";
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
                        <div class="quiz-controls"><button class="btn btn-primary quiz-check-btn">VERIFICA</button></div>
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
        container.querySelectorAll('.past-ps-07-card').forEach(card => {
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
                const card    = this.closest('.past-ps-07-card');
                const idx     = parseInt(card.dataset.index) - MATCH_END;
                const item    = quizData[idx];
                const input   = card.querySelector('.quiz-input');
                const fb      = card.querySelector('.quiz-feedback');
                const userAnswer = normalizeInput(input.value);
                const isCorrect  = item.answers.some(ans => userAnswer === ans);
                if (isCorrect) {
                    input.classList.remove('incorrect');
                    input.classList.add('correct');
                    input.disabled = true;
                    this.disabled  = true;
                    fb.textContent = 'Corretto!';
                    fb.className   = 'quiz-feedback correct';
                } else {
                    input.classList.remove('correct');
                    input.classList.add('incorrect');
                    fb.textContent = 'Sbagliato. Riprova.';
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
        container.querySelectorAll('.past-ps-07-card').forEach((c, i) => {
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
    'panel-past-ps-01': () => new DragDropExercise({ rootId: 'ex-dragdrop-past-ps-01', exercises: p1exercises }),
    'panel-past-ps-02': () => new DragDropExercise({ rootId: 'ex-dragdrop-past-ps-02', exercises: p2exercises }),
    'panel-past-ps-03': () => new GapTextExercise({ rootId: 'ex-gaptext-past-ps-03', instruction: GAP_INSTR, paragraphs: p3paragraphs, gaps: p3gaps, showHints: false }),
    'panel-past-ps-04': () => new GapTextExercise({ rootId: 'ex-gaptext-past-ps-04', instruction: GAP_INSTR, paragraphs: p4paragraphs, gaps: p4gaps, showHints: false }),
    'panel-past-ps-05': () => new GapTextExercise({ rootId: 'ex-gaptext-past-ps-05', instruction: GAP_INSTR, paragraphs: p5paragraphs, gaps: p5gaps, showHints: false }),
    'panel-past-ps-06': () => new GapTextExercise({ rootId: 'ex-gaptext-past-ps-06', instruction: GAP_INSTR, paragraphs: p6paragraphs, gaps: p6gaps, showHints: false }),
    'panel-past-ps-07': () => initPanel7(),
};

initPanelManager({ initializers, enableAccessControl: true });
