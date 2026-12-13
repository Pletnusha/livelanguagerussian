import DragDropExercise from '/assets/js/engines/DragDropExercise.js';
import FlashcardExercise from '/assets/js/engines/FlashcardExercise.js';
import GapTextExercise from '/assets/js/engines/GapTextExercise.js';
import { initPanelManager } from '/assets/js/panel-manager.js';

// ============================================================
// «НОВЫЙ ГОД» (Livello elementare · Azione · Verbi collocativi)
// Alternativa: posizione (где?) ↔ azione (куда?) — стоять/поставить, висеть/повесить,
// лежать/положить, сидеть/посадить. Azione solo perfettiva (decisione PM 13.12.2026);
// НСВ ↔ СВ in una pagina a parte dopo le feste.
// Fonte: testo «Какая ёлка лучше?» (Банда), approvato PM 13.12.2026 —
// ruoli/documenti/didattica/bozze/novyj_god_collocativi_testo.md; frasi ⭐ da
// iCloud Курсы: MICRO/Micro A2_/лексика/НОВЫЙ ГОД И РОЖДЕСТВО/ёлка_1.png.
// Pannelli approvati PM 13.12.2026 (bozze/novyj_god_collocativi_panelli.md).
// PANEL 1 — DragDrop · public  · «ЁЛКА У ДИМЫ» · где? (con spiegazioni)
// PANEL 2 — DragDrop · student · «ВСЁ ПО МЕСТАМ» · куда?
// PANEL 3 — DragDrop · paid    · «ДО И ПОСЛЕ» · где ↔ куда
// PANEL 4 — Flashcard · public  · «ПОСТАВИЛИ — СТОИТ» · azione → risultato
// PANEL 5 — Flashcard · student · «ГЛЮК»
// PANEL 6 — GapText · student · «КАКАЯ ЁЛКА ЛУЧШЕ?» · 20 lacune + glossario
// PANEL 7 — Test · public · 30 scelta multipla
// ============================================================

const INSTR_DD = "Trascina le parole al posto giusto.";

// PANEL 1 — DragDrop · public · «ЁЛКА У ДИМЫ»
const p1exercises = [
    {
        instruction: INSTR_DD,
        text: "Ёлка {{1}} {{2}} у окна.",
        words: ["в углу", "стояла", "лежала", "в угол"],
        correctAnswers: { 1: "стояла", 2: "в углу" },
        explanation: "L'albero è in verticale: стоять. Dove? в углу (prepositivo); в угол risponde a «dove metti?»."
    },
    {
        instruction: INSTR_DD,
        text: "Глюк {{1}} {{2}} и смотрел наверх.",
        words: ["под ёлку", "стоял", "сидел", "под ёлкой"],
        correctAnswers: { 1: "сидел", 2: "под ёлкой" },
        explanation: "Il gatto è seduto: сидеть, anche quando in italiano diciamo «è sotto l'albero». Dove? под ёлкой (strumentale)."
    },
    {
        instruction: INSTR_DD,
        text: "{{1}} {{2}} сорок серебряных шаров.",
        words: ["висели", "В коробку", "лежали", "В коробке"],
        correctAnswers: { 1: "В коробке", 2: "лежали" },
        explanation: "Le palline nella scatola sono una sull'altra, non in piedi: лежать. Dove? в коробке."
    },
    {
        instruction: INSTR_DD,
        text: "Под ёлкой должна {{1}} вата, а на вате {{2}} Дед Мороз и Снегурочка.",
        words: ["стоять", "висят", "стоят", "лежать"],
        correctAnswers: { 1: "лежать", 2: "стоят" },
        explanation: "Il cotone si stende per terra, quindi лежать. Le statuine invece sono in piedi: стоят."
    },
    {
        instruction: INSTR_DD,
        text: "Птички не {{1}}, они {{2}}.",
        words: ["сидят", "лежат", "висят", "сидит"],
        correctAnswers: { 1: "висят", 2: "сидят" },
        explanation: "In russo gli uccellini sono «seduti» sul ramo: сидят, non висят."
    },
    {
        instruction: INSTR_DD,
        text: "Сначала дождик {{1}} {{2}}.",
        words: ["лежал", "висел", "на ёлке", "на ёлку"],
        correctAnswers: { 1: "висел", 2: "на ёлке" },
        explanation: "Il дождик pende dall'albero: висеть. Dove? на ёлке (prepositivo)."
    },
    {
        instruction: INSTR_DD,
        text: "Потом дождик {{1}} {{2}}.",
        words: ["лежал", "на полу", "стоял", "на пол"],
        correctAnswers: { 1: "лежал", 2: "на полу" },
        explanation: "Caduto per terra, il дождик è disteso: лежал на полу."
    },
    {
        instruction: INSTR_DD,
        text: "Два серебряных шара {{1}} {{2}}.",
        words: ["под столом", "под стол", "висели", "лежали"],
        correctAnswers: { 1: "лежали", 2: "под столом" },
        explanation: "Le palline cadute sono a terra, sotto il tavolo: лежали под столом (strumentale)."
    },
    {
        instruction: INSTR_DD,
        text: "{{1}} {{2}} мокрая обугленная вата.",
        words: ["Под ёлку", "стояла", "лежала", "Под ёлкой"],
        correctAnswers: { 1: "Под ёлкой", 2: "лежала" },
        explanation: "Il cotone bruciato è steso sotto l'albero: лежала под ёлкой. Под ёлку risponde a «dove l'hai messo?»."
    },
    {
        instruction: INSTR_DD,
        text: "Справа {{1}} серебряные шары, а на пуху {{2}} Дед Мороз и Снегурочка.",
        words: ["сидели", "лежали", "висели", "стояли"],
        correctAnswers: { 1: "висели", 2: "стояли" },
        explanation: "Le palline pendono (висели), Babbo Natale e Snegurochka sono in piedi (стояли). In italiano per tutto si dice «c'è / ci sono»."
    }
];

// PANEL 2 — DragDrop · student · «ВСЁ ПО МЕСТАМ» (senza spiegazioni)
const p2exercises = [
    {
        instruction: INSTR_DD,
        text: "Ёлку {{1}} {{2}} у окна.",
        words: ["в углу", "поставили", "положили", "в угол"],
        correctAnswers: { 1: "поставили", 2: "в угол" }
    },
    {
        instruction: INSTR_DD,
        text: "Конфеты Тимур {{1}} {{2}}.",
        words: ["на самый верх", "положил", "повесил", "на самом верху"],
        correctAnswers: { 1: "повесил", 2: "на самый верх" }
    },
    {
        instruction: INSTR_DD,
        text: "Лена {{1}} {{2}} деревянную птичку.",
        words: ["повесила", "на ветку", "на ветке", "посадила"],
        correctAnswers: { 1: "посадила", 2: "на ветку" }
    },
    {
        instruction: INSTR_DD,
        text: "Дима взял Глюка и {{1}} его {{2}}.",
        words: ["на диване", "положил", "на диван", "посадил"],
        correctAnswers: { 1: "посадил", 2: "на диван" }
    },
    {
        instruction: INSTR_DD,
        text: "Аня {{1}} {{2}} вату.",
        words: ["под ёлку", "под ёлкой", "положила", "поставила"],
        correctAnswers: { 1: "положила", 2: "под ёлку" }
    },
    {
        instruction: INSTR_DD,
        text: "…и {{1}} {{2}} Деда Мороза и Снегурочку.",
        words: ["повесила", "поставила", "на ней", "на неё"],
        correctAnswers: { 1: "поставила", 2: "на неё" }
    },
    {
        instruction: INSTR_DD,
        text: "Остальные мандарины Лена {{1}} {{2}}.",
        words: ["положила", "в вазе", "поставила", "в вазу"],
        correctAnswers: { 1: "положила", 2: "в вазу" }
    },
    {
        instruction: INSTR_DD,
        text: "Дима {{1}} {{2}} гирлянду с лампочками.",
        words: ["на всей ёлке", "на всю ёлку", "поставил", "повесил"],
        correctAnswers: { 1: "повесил", 2: "на всю ёлку" }
    },
    {
        instruction: INSTR_DD,
        text: "Катя {{1}} {{2}} все двенадцать свечей.",
        words: ["на подоконник", "повесила", "на подоконнике", "поставила"],
        correctAnswers: { 1: "поставила", 2: "на подоконник" }
    },
    {
        instruction: INSTR_DD,
        text: "Свечи Дима {{1}} {{2}}, а коробку поставил в шкаф.",
        words: ["повесил", "в коробке", "положил", "в коробку"],
        correctAnswers: { 1: "положил", 2: "в коробку" }
    }
];

// PANEL 3 — DragDrop · paid · «ДО И ПОСЛЕ» (senza spiegazioni)
const p3exercises = [
    {
        instruction: INSTR_DD,
        text: "Ёлку {{1}} в угол у окна. В одиннадцать вечера ёлка {{2}} в углу.",
        words: ["положили", "поставили", "лежала", "стояла"],
        correctAnswers: { 1: "поставили", 2: "стояла" }
    },
    {
        instruction: INSTR_DD,
        text: "Катя и Женя {{1}} серебряные шары справа. Вечером справа {{2}} серебряные шары.",
        words: ["висели", "стояли", "повесили", "поставили"],
        correctAnswers: { 1: "повесили", 2: "висели" }
    },
    {
        instruction: INSTR_DD,
        text: "Сначала дождик {{1}} на ёлке. Потом Аня {{2}} дождик обратно.",
        words: ["положила", "повесила", "лежал", "висел"],
        correctAnswers: { 1: "висел", 2: "повесила" }
    },
    {
        instruction: INSTR_DD,
        text: "В коробке {{1}} двенадцать белых свечей. Катя {{2}} их на подоконник.",
        words: ["стояли", "положила", "поставила", "лежали"],
        correctAnswers: { 1: "лежали", 2: "поставила" }
    },
    {
        instruction: INSTR_DD,
        text: "Под ёлкой должна {{1}} вата. Аня {{2}} вату под ёлку.",
        words: ["положила", "стоять", "лежать", "поставила"],
        correctAnswers: { 1: "лежать", 2: "положила" }
    },
    {
        instruction: INSTR_DD,
        text: "Дед Мороз и Снегурочка {{1}} рядом — на боку. Аня {{2}} их обратно.",
        words: ["положила", "лежали", "стояли", "поставила"],
        correctAnswers: { 1: "лежали", 2: "поставила" }
    },
    {
        instruction: INSTR_DD,
        text: "Катя положила гирлянду {{1}} — вместо ваты. Теперь {{2}} лежал белый пух.",
        words: ["под ёлку", "на ёлку", "на ёлке", "под ёлкой"],
        correctAnswers: { 1: "под ёлку", 2: "под ёлкой" }
    },
    {
        instruction: INSTR_DD,
        text: "Птичка лежала под диваном. Лена снова {{1}} её на ветку. Теперь птичка {{2}} на ветке.",
        words: ["повесила", "сидела", "висела", "посадила"],
        correctAnswers: { 1: "посадила", 2: "сидела" }
    },
    {
        instruction: INSTR_DD,
        text: "Глюк {{1}} под ёлкой. Дима {{2}} его на диван.",
        words: ["посадил", "поставил", "стоял", "сидел"],
        correctAnswers: { 1: "сидел", 2: "посадил" }
    },
    {
        instruction: INSTR_DD,
        text: "Женя {{1}} под ёлку подарки. В одиннадцать вечера подарки {{2}} под ёлкой.",
        words: ["стояли", "поставил", "положил", "лежали"],
        correctAnswers: { 1: "положил", 2: "лежали" }
    }
];

// PANEL 4 — Flashcard · public · «ПОСТАВИЛИ — СТОИТ»
// Distrattori: senso (altro verbo) + forma (posizione al posto dell'azione / где al posto di куда).
const p4cards = [
    { front: "Ёлку…", back: "поставили в угол у окна.", distractors: ["положили в угол у окна.", "поставили в углу у окна."] },
    { front: "В одиннадцать вечера ёлка…", back: "стояла в углу.", distractors: ["лежала в углу.", "стояла в угол."] },
    { front: "Сверху Катя…", back: "повесила белую гирлянду из снежинок и пуха.", distractors: ["положила белую гирлянду из снежинок и пуха.", "висела белую гирлянду из снежинок и пуха."] },
    { front: "Справа…", back: "висели серебряные шары.", distractors: ["стояли серебряные шары.", "повесили серебряные шары."] },
    { front: "Аня…", back: "положила под ёлку вату.", distractors: ["поставила под ёлку вату.", "положила под ёлкой вату."] },
    { front: "Под ёлкой должна…", back: "лежать вата, как снег.", distractors: ["стоять вата, как снег.", "положить вата, как снег."] },
    { front: "Лена…", back: "посадила на ветку деревянную птичку.", distractors: ["повесила на ветку деревянную птичку.", "посадила на ветке деревянную птичку."] },
    { front: "Птички не висят, они…", back: "сидят.", distractors: ["лежат.", "посадили."] },
    { front: "Аня…", back: "поставила Деда Мороза и Снегурочку обратно.", distractors: ["посадила Деда Мороза и Снегурочку обратно.", "стояла Деда Мороза и Снегурочку обратно."] },
    { front: "На пуху…", back: "стояли чёрные Дед Мороз и Снегурочка.", distractors: ["лежали чёрные Дед Мороз и Снегурочка.", "поставили чёрные Дед Мороз и Снегурочка."] }
];

// PANEL 5 — Flashcard · student · «ГЛЮК»
const p5cards = [
    { front: "Залезть на ёлку Глюк не мог. Сначала дождик…", back: "висел на ёлке.", distractors: ["лежал на ёлке.", "висел на ёлку."] },
    { front: "Потом дождик…", back: "лежал на полу.", distractors: ["висел на полу.", "лежал на пол."] },
    { front: "Дима взял Глюка и…", back: "посадил его на диван.", distractors: ["положил его на диван.", "посадил его на диване."] },
    { front: "Аня…", back: "повесила дождик обратно.", distractors: ["положила дождик обратно.", "висела дождик обратно."] },
    { front: "Через минуту Глюк опять…", back: "сидел под ёлкой.", distractors: ["стоял под ёлкой.", "сидел под ёлку."] },
    { front: "Катя…", back: "поставила на подоконник все двенадцать свечей.", distractors: ["положила на подоконник все двенадцать свечей.", "поставила на подоконнике все двенадцать свечей."] },
    { front: "Под ёлкой…", back: "лежала мокрая обугленная вата.", distractors: ["стояла мокрая обугленная вата.", "положила мокрая обугленная вата."] },
    { front: "Дед Мороз и Снегурочка…", back: "лежали рядом — на боку.", distractors: ["стояли рядом — на боку.", "сидели рядом — на боку."] },
    { front: "Катя сняла с ёлки свою белую гирлянду и…", back: "положила её под ёлку — вместо ваты.", distractors: ["повесила её под ёлку — вместо ваты.", "положила её под ёлкой — вместо ваты."] },
    { front: "Свечи Дима положил в коробку, а коробку…", back: "поставил в шкаф и закрыл.", distractors: ["повесил в шкаф и закрыл.", "поставил в шкафу и закрыл."] }
];

// PANEL 6 — GapText · student · «КАКАЯ ЁЛКА ЛУЧШЕ?»
const p6Instruction = "Leggi il racconto e scrivi la forma corretta del verbo: стоять/поставить, лежать/положить, висеть/повесить, сидеть/посадить. Clicca sulle parole sottolineate per vedere la traduzione in italiano.";
const p6Paragraphs = [
    "Тридцатого декабря Дима написал в чат: «Новый год — у меня. Ёлку [[наряжаем::addobbiamo]] вместе». Это была ошибка.",
    "Тридцать первого утром он написал ещё раз: «Сегодня вечером мы {{1}} ёлку».",
    "<strong>1.1 Ёлка</strong>",
    "В пять вечера Банда пришла к Диме. Ёлку купила Аня — на рынке, у знакомого [[продавца::venditore]]. Аня всегда покупает [[живую::vero, naturale]] ёлку. Тимур каждый год [[протестует::protesta]]. Женя в этом году даже [[пытался::ha provato]] купить [[искусственную::artificiale]] — большую и белую. Не [[успел::ha fatto in tempo]].",
    "— Обычно мы покупаем живую ёлку, искусственная мне не нравится, — сказала Аня.",
    "Ёлку {{2}} в угол у окна. Теперь она стояла там — высокая, зелёная, и [[пахла лесом::profumava di bosco]]. Под ёлкой {{3}} Глюк, [[котёнок::gattino]] Димы, и смотрел наверх. Ёлку он видел первый раз в жизни. Он думал.",
    "<strong>1.2 Три ёлки</strong>",
    "Катя и Женя пришли с одной коробкой. В коробке {{4}} сорок серебряных шаров, белая [[гирлянда из снежинок и пуха::ghirlanda di fiocchi di neve e piumino]] и двенадцать белых [[свечей::candele]].",
    "— Ёлка должна быть как зима, — сказала Катя. — Только серебро и белый. Это [[вопрос вкуса::questione di gusto]].",
    "— Серебро, — [[уточнил::ha precisato]] Женя. — Я проверил: в этом сезоне это [[тренд::tendenza]].",
    "Лена и Тимур пришли с пакетами с [[рождественской ярмарки::mercatino di Natale]]. Лена купила там всё: деревянные игрушки, [[шишки::pigne]], [[сушёные апельсины::arance essiccate]], [[имбирное печенье::biscotti allo zenzero]]. Тимур [[составил таблицу::ha fatto una tabella]]: сколько игрушек нужно на метр ёлки. По таблице [[выходило::risultava]] тридцать две.",
    "— [[Крафтовая::artigianale, fatto a mano]] ёлка, — сказал Тимур. — Всё натуральное. Конфеты и мандарины мы {{5}} [[на ниточках::con dei fili]].",
    "— Конфеты на ёлке? Глюк их [[съест::li mangerà]], — сказал Дима.",
    "— Повесим их [[повыше::più in alto]]. Он не [[допрыгнет::non ci arriverà saltando]].",
    "Аня достала с [[антресолей::ripostiglio pensile (sopra la porta)]] старую коробку, ещё бабушкину. В ней лежали разноцветные шары, [[дождик::«pioggia» di fili argentati]], [[вата::ovatta]] и фигуры [[Деда Мороза::Nonno Gelo (il Babbo Natale russo)]] и [[Снегурочки::Snegurochka, la nipote di Nonno Gelo]].",
    "— [[Ёлка как ёлка::un albero normale, come si deve]], — сказала Аня. — Как у бабушки. Под ёлкой должна {{6}} вата, как снег. А на вате {{7}} Дед Мороз и Снегурочка.",
    "— Вата? Это [[прошлый век::il secolo scorso]], — сказала Катя.",
    "— Это [[традиция::tradizione]], — сказал Дима. Обычно он со всеми [[соглашался::era d'accordo]], но в этот раз был [[за Аню::dalla parte di Anja]].",
    "<strong>1.3 Спор</strong>",
    "Двадцать минут все [[спорили::litigavano, discutevano]]. Потом Дима сказал:",
    "— Ёлка большая. У каждого своя [[сторона::lato]].",
    "Катя и Женя повесили серебряные шары справа. Ровно сорок. Женя посчитал: между шарами ровно двенадцать сантиметров. Сверху Катя {{8}} белую гирлянду из снежинок и пуха. [[Пух::piumino]] был очень похож на снег.",
    "— Это же вата, — сказала Аня.",
    "— Это пух, — сказала Катя.",
    "Лена и Тимур повесили слева шишки, апельсины и мандарины. Конфеты Тимур повесил на самый верх. Лена {{9}} на [[ветку::ramo]] деревянную [[птичку::uccellino]].",
    "— Птички не {{10}}, — объяснила она Тимуру. — Они {{11}}.",
    "— В таблице этого нет, — сказал Тимур.",
    "Аня повесила [[впереди::davanti]] разноцветные шары и дождик. Много дождика. Катю и Женю [[передёрнуло::hanno avuto un brivido (di fastidio)]].",
    "Дима повесил на всю ёлку [[гирлянду с лампочками::le lucine (per l'albero)]]. Она была одна — на всех.",
    "<strong>1.4 Глюк</strong>",
    "План Тимура работал ровно десять минут. Потом Глюк нашёл дождик.",
    "[[Залезть::arrampicarsi]] на ёлку Глюк не мог. [[Зато::in compenso]] он умел прыгать. Сначала дождик {{12}} на ёлке. Потом — на Глюке. Потом дождик {{13}} на полу. Глюк прыгал, [[срывал::strappava]] игрушки и [[дёргал::tirava]] гирлянды. Два серебряных шара лежали под столом, деревянная птичка — под диваном.",
    "— Дождик должен висеть на ёлке, а не лежать на полу! — сказала Аня.",
    "Дима взял Глюка и {{14}} его на диван.",
    "— Сиди здесь.",
    "Аня повесила дождик [[обратно::di nuovo al suo posto]]. Лена снова посадила птичку на ветку.",
    "Через минуту Глюк опять {{15}} под ёлкой. Конфет на ёлке стало меньше. Он [[допрыгнул::ci è arrivato saltando]]. Тимур открыл таблицу и ничего не сказал.",
    "<strong>1.5 Свечи</strong>",
    "Аня положила под ёлку вату и поставила на неё Деда Мороза и Снегурочку. [[Остальные::gli altri, i restanti]] мандарины Лена положила в вазу, а вазу поставила на стол.",
    "Катя {{16}} на [[подоконник::davanzale]], рядом с ёлкой, все двенадцать свечей. Дима [[зажёг::ha acceso]] их и [[выключил свет::ha spento la luce]]. Стало очень красиво. На десять минут.",
    "<strong>1.6 Пожар</strong>",
    "Глюк [[зачарованно::incantato]] смотрел на свечи. Потом прыгнул на подоконник. Свечи [[разлетелись в разные стороны::sono volate da tutte le parti]]. [[К сожалению::purtroppo]], они [[продолжали гореть::continuavano a bruciare]]. Одна свеча [[упала::è caduta]] прямо на вату.",
    "Все [[замерли::sono rimasti immobili]] и смотрели, как [[огонь перешёл::il fuoco è passato]] с ваты на Деда Мороза. Потом [[вспыхнули::hanno preso fuoco]] [[нижние ветки::i rami bassi]].",
    "Тимур взял рюкзак, достал бутылку воды и с [[невозмутимым::impassibile]] лицом [[вылил::ha versato]] её на вату. Воду он всегда носит с собой.",
    "Под ёлкой лежала [[мокрая::bagnata]] [[обугленная::carbonizzata]] вата. Нижние ветки тоже [[обуглились::si sono carbonizzati]]. Дед Мороз и Снегурочка — тоже. Они лежали рядом — [[на боку::su un fianco]]. Глюк сидел под диваном и смотрел [[оттуда::da lì]].",
    "Катя [[молча::in silenzio]] [[сняла::ha tolto]] с ёлки свою белую гирлянду и {{17}} её под ёлку — [[вместо::al posto di]] ваты.",
    "— Как снег, — сказала Катя.",
    "— Как у бабушки, — сказала Аня.",
    "Аня поставила Деда Мороза и Снегурочку обратно. Женя положил под ёлку подарки. Свечи Дима положил в коробку, а коробку поставил в [[шкаф::armadio]] и закрыл.",
    "В одиннадцать вечера ёлка {{18}} в углу. Справа {{19}} серебряные шары, слева — шишки и мандарины, впереди — разноцветные шары и дождик. Нижние ветки были чёрные. Под ёлкой {{20}} белый пух и подарки, на пуху стояли чёрные Дед Мороз и Снегурочка. Рядом с ними сидел Глюк — с одной [[ниточкой::filo]] дождика.",
    "— Ну что, какая ёлка лучше? — спросил Дима.",
    "— Наша! — ответили все. Каждый смотрел на свою сторону.",
    "Тимур добавил в таблицу новую [[строку::riga]]: «Кот».",
    "Глюк смотрел на конфеты."
];
const p6Gaps = {
    1: { answers: ["поставим"] },
    2: { answers: ["поставили"] },
    3: { answers: ["сидел"] },
    4: { answers: ["лежали"] },
    5: { answers: ["повесим"] },
    6: { answers: ["лежать"] },
    7: { answers: ["стоят"] },
    8: { answers: ["повесила"] },
    9: { answers: ["посадила"] },
    10: { answers: ["висят"] },
    11: { answers: ["сидят"] },
    12: { answers: ["висел"] },
    13: { answers: ["лежал"] },
    14: { answers: ["посадил"] },
    15: { answers: ["сидел"] },
    16: { answers: ["поставила"] },
    17: { answers: ["положила"] },
    18: { answers: ["стояла"] },
    19: { answers: ["висели"] },
    20: { answers: ["лежали"] }
};

// PANEL 7 — Test · public · 30 scelta multipla (opzioni mescolate). Struttura dal test di «Уступительные».
function initPanelNg7() {
    const panel = document.getElementById('panel-ng-7');
    if (!panel) return;

    const container = panel.querySelector('#ng-7-cards-container');
    const prevBtn   = panel.querySelector('#ng-7-deck-prev');
    const nextBtn   = panel.querySelector('#ng-7-deck-next');
    const counterEl = panel.querySelector('#ng-7-deck-counter');

    let currentCard = 0;

    const multipleChoiceData = [
        { question: "Сегодня вечером мы ___ ёлку.", options: ["поставим", "положим", "стоим"], answer: "поставим" },
        { question: "Ёлку поставили в угол у окна. Теперь она ___ там.", options: ["стояла", "поставила", "лежала"], answer: "стояла" },
        { question: "Под ёлкой ___ Глюк и смотрел наверх.", options: ["сидел", "посадил", "стоял"], answer: "сидел" },
        { question: "В коробке ___ сорок серебряных шаров.", options: ["лежали", "положили", "висели"], answer: "лежали" },
        { question: "Конфеты и мандарины мы ___ на ниточках.", options: ["повесим", "положим", "висим"], answer: "повесим" },
        { question: "В бабушкиной коробке ___ разноцветные шары, дождик и вата.", options: ["лежали", "стояли", "положили"], answer: "лежали" },
        { question: "Под ёлкой должна ___ вата, как снег.", options: ["лежать", "положить", "стоять"], answer: "лежать" },
        { question: "А на вате ___ Дед Мороз и Снегурочка.", options: ["стоят", "поставят", "сидят"], answer: "стоят" },
        { question: "Катя и Женя ___ серебряные шары справа.", options: ["повесили", "поставили", "висели"], answer: "повесили" },
        { question: "Конфеты Тимур повесил ___.", options: ["на самый верх", "на самом верху", "наверху"], answer: "на самый верх" },
        { question: "Лена ___ на ветку деревянную птичку.", options: ["посадила", "повесила", "сидела"], answer: "посадила" },
        { question: "Птички не висят, они ___.", options: ["сидят", "лежат", "посадили"], answer: "сидят" },
        { question: "Дима повесил ___ гирлянду с лампочками.", options: ["на всю ёлку", "на всей ёлке", "под всю ёлку"], answer: "на всю ёлку" },
        { question: "Сначала дождик ___ на ёлке.", options: ["висел", "повесил", "лежал"], answer: "висел" },
        { question: "Потом дождик ___ на полу.", options: ["лежал", "положил", "висел"], answer: "лежал" },
        { question: "Два серебряных шара лежали ___.", options: ["под столом", "под стол", "на стол"], answer: "под столом" },
        { question: "Дима взял Глюка и посадил его ___.", options: ["на диван", "на диване", "в диван"], answer: "на диван" },
        { question: "Аня ___ дождик обратно.", options: ["повесила", "положила", "висела"], answer: "повесила" },
        { question: "Лена снова ___ птичку на ветку.", options: ["посадила", "повесила", "сидела"], answer: "посадила" },
        { question: "Через минуту Глюк опять ___ под ёлкой.", options: ["сидел", "посадил", "лежал"], answer: "сидел" },
        { question: "Аня положила ___ вату.", options: ["под ёлку", "под ёлкой", "на ёлку"], answer: "под ёлку" },
        { question: "…и поставила ___ Деда Мороза и Снегурочку.", options: ["на неё", "на ней", "под ней"], answer: "на неё" },
        { question: "Остальные мандарины Лена положила ___.", options: ["в вазу", "в вазе", "на вазе"], answer: "в вазу" },
        { question: "…а вазу ___ на стол.", options: ["поставила", "положила", "стояла"], answer: "поставила" },
        { question: "Катя поставила ___ все двенадцать свечей.", options: ["на подоконник", "на подоконнике", "в подоконник"], answer: "на подоконник" },
        { question: "Под ёлкой ___ мокрая обугленная вата.", options: ["лежала", "положила", "стояла"], answer: "лежала" },
        { question: "Дед Мороз и Снегурочка ___ рядом — на боку.", options: ["лежали", "стояли", "положили"], answer: "лежали" },
        { question: "Катя сняла с ёлки гирлянду и ___ её под ёлку.", options: ["положила", "повесила", "лежала"], answer: "положила" },
        { question: "Свечи Дима положил в коробку, а коробку ___ в шкаф.", options: ["поставил", "повесил", "стоял"], answer: "поставил" },
        { question: "Под ёлкой лежали белый пух и подарки, а рядом ___ Глюк.", options: ["сидел", "посадил", "стоял"], answer: "сидел" }
    ];

    const TOTAL_CARDS = multipleChoiceData.length;
    if (TOTAL_CARDS === 0) return;

    function shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function buildCards() {
        container.innerHTML = '';
        multipleChoiceData.forEach((item, i) => {
            const card = document.createElement('div');
            card.className = 'fca01-card-container ng-7-card';
            card.dataset.index = i;
            if (i === 0) card.classList.add('visible');
            card.hidden = (i !== 0);
            const opts = shuffle(item.options).map((o, idx) => `<div class="word-option" data-word="${o}" data-index="${idx}">${o}</div>`).join('');
            const questionText = item.question.replace('___', `<span class="gap" data-gap="1"></span>`);
            card.innerHTML = `
                <h1 class="exercise-counter">Esercizio ${i + 1} di ${TOTAL_CARDS}</h1>
                <div class="instruction">Completa la frase scegliendo la forma corretta</div>
                <div class="exercise-text">${questionText}</div>
                <div class="word-options">${opts}</div>
                <div class="controls">
                    <button class="btn btn-primary verify-btn">Verifica</button>
                    <button class="btn btn-secondary next-btn" style="display:none;">Prossimo</button>
                    <div class="feedback"></div>
                </div>
            `;
            container.appendChild(card);
        });
        attachHandlers();
    }

    function attachHandlers() {
        container.querySelectorAll('.ng-7-card').forEach(card => {
            const cardIndex = parseInt(card.dataset.index, 10);
            let checked = false;
            const gap          = card.querySelector('.gap');
            const wordElements = Array.from(card.querySelectorAll('.word-option'));
            const verifyBtn    = card.querySelector('.verify-btn');
            const nextCardBtn  = card.querySelector('.next-btn');
            const feedback     = card.querySelector('.feedback');

            wordElements.forEach(wordElement => {
                wordElement.addEventListener('click', function() {
                    if (checked) return;
                    wordElements.forEach(w => w.classList.remove('used'));
                    gap.textContent = this.dataset.word;
                    gap.classList.add('filled');
                    gap.dataset.word = this.dataset.word;
                    this.classList.add('used');
                });
            });

            gap.addEventListener('click', function() {
                if (checked || !this.classList.contains('filled')) return;
                this.textContent = '';
                this.classList.remove('filled');
                delete this.dataset.word;
                wordElements.forEach(w => w.classList.remove('used'));
            });

            nextCardBtn.addEventListener('click', () => { if (currentCard < TOTAL_CARDS - 1) showCard(currentCard + 1); });

            verifyBtn.addEventListener('click', function() {
                if (!gap.dataset.word) return;
                checked = true;
                const ok = gap.dataset.word === multipleChoiceData[cardIndex].answer;
                gap.classList.remove('filled');
                gap.classList.add(ok ? 'correct' : 'incorrect');
                feedback.textContent = ok ? 'Corretto: 1 / 1' : `Corretto: 0 / 1 · ${multipleChoiceData[cardIndex].answer}`;
                verifyBtn.style.display = 'none';
                nextCardBtn.style.display = 'inline-block';
            });
        });
    }

    function showCard(idx) {
        currentCard = idx;
        container.querySelectorAll('.ng-7-card').forEach((c, i) => {
            c.classList.toggle('visible', i === idx);
            c.hidden = (i !== idx);
        });
        counterEl.textContent = (idx + 1) + ' / ' + TOTAL_CARDS;
        prevBtn.disabled = (idx === 0);
        nextBtn.disabled = (idx === TOTAL_CARDS - 1);
    }

    prevBtn.addEventListener('click', () => { if (currentCard > 0) showCard(currentCard - 1); });
    nextBtn.addEventListener('click', () => { if (currentCard < TOTAL_CARDS - 1) showCard(currentCard + 1); });

    buildCards();
    showCard(0);
}

// ============================================================
// PANEL MANAGER
// ============================================================
const initializers = {
    'panel-ng-1': () => new DragDropExercise({ rootId: 'ex-dragdrop-ng-01', exercises: p1exercises }),
    'panel-ng-2': () => new DragDropExercise({ rootId: 'ex-dragdrop-ng-02', exercises: p2exercises }),
    'panel-ng-3': () => new DragDropExercise({ rootId: 'ex-dragdrop-ng-03', exercises: p3exercises }),
    'panel-ng-4': () => new FlashcardExercise({ rootId: 'ex-flashcards-ng-04', cards: p4cards }),
    'panel-ng-5': () => new FlashcardExercise({ rootId: 'ex-flashcards-ng-05', cards: p5cards }),
    'panel-ng-6': () => new GapTextExercise({ rootId: 'ex-gaptext-ng-06', instruction: p6Instruction, paragraphs: p6Paragraphs, gaps: p6Gaps, showHints: false }),
    'panel-ng-7': () => initPanelNg7()
};

initPanelManager({ initializers, enableAccessControl: true });
