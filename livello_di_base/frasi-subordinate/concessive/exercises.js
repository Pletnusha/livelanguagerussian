import DragDropExercise from '/assets/js/engines/DragDropExercise.js';
import FlashcardExercise from '/assets/js/engines/FlashcardExercise.js';
import GapTextExercise from '/assets/js/engines/GapTextExercise.js';
import { initPanelManager } from '/assets/js/panel-manager.js';

// ============================================================
// «УСТУПИТЕЛЬНЫЕ ПРИДАТОЧНЫЕ» (Livello di base · B2 · Frasi subordinate) — хотя, несмотря на то что.
// Fonte: articolo PM «„Щелкунчик", или Балет, который не нравился своему автору»
// (Нетривиальная Россия · Cultura · 13.12.2026, Google Drive) + guida PDF «Хотя · несмотря на то что».
// Frasi: 5 originali dell'articolo + frasi costruite sui fatti dell'articolo (permesso PM 13.12.2026).
// PANEL 1 — DragDrop · public · «КАК РОЖДАЛСЯ „ЩЕЛКУНЧИК"» · dove va хотя / несмотря на то что
//           (ostacolo vs risultato). Distrattori: forma con «бы» (calco del congiuntivo) + parte di
//           un'altra coppia. Approvato PM 13.12.2026.
// PANEL 2 — DragDrop · student · «ЧЕРЕЗ СИЛУ» · concessione, causa o contrapposizione?
// PANEL 3 — Flashcard · public · «ОТ ЗАКАЗА ДО ПРЕМЬЕРЫ» · inizio → continuazione
// PANEL 4 — DragDrop · paid · «НЕСМОТРЯ НИ НА ЧТО» · несмотря на / несмотря на то что / несмотря на это
// PANEL 5 — Flashcard · paid · «ДРУГИМИ СЛОВАМИ» · riformulare
// PANEL 6 — GapText · student · l'articolo con 10 lacune (congiunzioni)
// PANEL 7 — Test · public · 30 esercizi
// ============================================================

// ============================================================
// PANEL 1 — DragDrop · public
// ============================================================
const INSTR_1 = "Trascina le due parti al posto giusto.";

const p1exercises = [
    {
        instruction: INSTR_1,
        text: "Хотя {{1}}, {{2}}.",
        words: ["заказ ему не нравился с\u00a0самого начала", "саму сказку Гофмана Чайковский любил\u00a0бы", "ему было трудно писать", "саму сказку Гофмана Чайковский любил"],
        correctAnswers: { 1: "саму сказку Гофмана Чайковский любил", 2: "заказ ему не нравился с\u00a0самого начала" },
        explanation: "«Anche se amava la fiaba di Hoffmann, la commissione non gli piacque»: хотя va con il fatto che non cambia il risultato. Niente «бы»: dopo хотя il verbo resta all'indicativo — любил."
    },
    {
        instruction: INSTR_1,
        text: "В&nbsp;1890 году {{1}}, хотя {{2}}.",
        words: ["у\u00a0Чайковского был подробный план Петипа", "трудности начались почти сразу", "заказ ему не нравился", "у\u00a0Чайковского был\u00a0бы подробный план Петипа"],
        correctAnswers: { 1: "трудности начались почти сразу", 2: "у\u00a0Чайковского был подробный план Петипа" },
        explanation: "Хотя può stare anche dopo la frase principale: «Le difficoltà cominciarono subito, anche se aveva un piano dettagliato». La virgola va prima di хотя."
    },
    {
        instruction: INSTR_1,
        text: "Хотя {{1}}, {{2}}.",
        words: ["план Петипа устарел", "их пришлось переносить из\u00a0первого акта во\u00a0второй", "танцы были\u00a0бы уже готовы", "танцы были уже готовы"],
        correctAnswers: { 1: "танцы были уже готовы", 2: "их пришлось переносить из\u00a0первого акта во\u00a0второй" },
        explanation: "«Anche se le danze erano già pronte, bisognò spostarle»: хотя va con «erano già pronte». Indicativo: были, non «были бы»."
    },
    {
        instruction: INSTR_1,
        text: "В&nbsp;итоге {{1}}, хотя {{2}}.",
        words: ["балет был\u00a0бы ему не\u00a0по\u00a0душе", "Чайковский не\u00a0отказался от\u00a0заказа", "балет был ему не\u00a0по\u00a0душе", "премьеру отложили"],
        correctAnswers: { 1: "Чайковский не\u00a0отказался от\u00a0заказа", 2: "балет был ему не\u00a0по\u00a0душе" },
        explanation: "«Non rifiutò la commissione, anche se il balletto non gli andava a genio»: хотя dopo la virgola, con l'ostacolo. Indicativo: был."
    },
    {
        instruction: INSTR_1,
        text: "Несмотря на&nbsp;то что {{1}}, {{2}}.",
        words: ["к\u00a0лету черновик был готов", "танцы перенесли во\u00a0второй акт", "Чайковский переживал трудный период", "Чайковский переживал\u00a0бы трудный период"],
        correctAnswers: { 1: "Чайковский переживал трудный период", 2: "к\u00a0лету черновик был готов" },
        explanation: "Несмотря на то что = nonostante. «Nonostante stesse attraversando un periodo difficile, per l'estate la bozza era pronta». In italiano c'è il congiuntivo (stesse), in russo l'indicativo: переживал."
    },
    {
        instruction: INSTR_1,
        text: "К&nbsp;лету {{1}}, хотя {{2}}.",
        words: ["у\u00a0Чайковского умерла любимая сестра", "публике было скучно", "черновик был готов", "у\u00a0Чайковского умерла\u00a0бы любимая сестра"],
        correctAnswers: { 1: "черновик был готов", 2: "у\u00a0Чайковского умерла любимая сестра" },
        explanation: "«Per l'estate la bozza era pronta, anche se gli era morta l'amata sorella»: хотя va con il fatto doloroso, non con il risultato. Indicativo: умерла."
    },
    {
        instruction: INSTR_1,
        text: "В&nbsp;Руане {{1}}, несмотря на&nbsp;то что {{2}}.",
        words: ["ему казалось\u00a0бы, что ничего не\u00a0выходит", "Чайковский продолжал писать «Щелкунчика»", "сюита имела успех", "ему казалось, что ничего не\u00a0выходит"],
        correctAnswers: { 1: "Чайковский продолжал писать «Щелкунчика»", 2: "ему казалось, что ничего не\u00a0выходит" },
        explanation: "Несмотря на то что può stare anche dopo la frase principale: «Continuava a scrivere lo Schiaccianoci, nonostante gli sembrasse che non venisse fuori nulla». La virgola va prima di несмотря. In russo: казалось, senza «бы»."
    },
    {
        instruction: INSTR_1,
        text: "Хотя {{1}}, {{2}}.",
        words: ["сам спектакль показался публике скучным", "черновик был готов", "за\u00a0девять месяцев до\u00a0премьеры сюита имела огромный успех", "за\u00a0девять месяцев до\u00a0премьеры сюита имела\u00a0бы огромный успех"],
        correctAnswers: { 1: "за\u00a0девять месяцев до\u00a0премьеры сюита имела огромный успех", 2: "сам спектакль показался публике скучным" },
        explanation: "«Anche se nove mesi prima la suite aveva avuto un enorme successo, lo spettacolo sembrò noioso»: хотя va con il successo, che non ha salvato lo spettacolo. Indicativo: имела."
    },
    {
        instruction: INSTR_1,
        text: "Несмотря на&nbsp;то что {{1}}, {{2}}.",
        words: ["действие происходило\u00a0бы в\u00a0немецком городе на\u00a0Рождество", "в\u00a0России «Щелкунчик» переехал на\u00a0Новый год", "балет назывался «Ёлка»", "действие происходит в\u00a0немецком городе на\u00a0Рождество"],
        correctAnswers: { 1: "действие происходит в\u00a0немецком городе на\u00a0Рождество", 2: "в\u00a0России «Щелкунчик» переехал на\u00a0Новый год" },
        explanation: "«Nonostante l'azione si svolga a Natale in una città tedesca, in Russia lo Schiaccianoci si è trasferito a Capodanno». In italiano c'è il congiuntivo (si svolga), in russo il presente indicativo: происходит."
    },
    {
        instruction: INSTR_1,
        text: "Хотя {{1}}, {{2}}.",
        words: ["Чайковский считал балет неудачей", "Маша — героиня балета", "его ставят каждый декабрь", "Чайковский считал\u00a0бы балет неудачей"],
        correctAnswers: { 1: "Чайковский считал балет неудачей", 2: "его ставят каждый декабрь" },
        explanation: "«Anche se Čajkovskij lo considerava un fallimento, lo mettono in scena ogni dicembre»: хотя va con l'opinione dell'autore; la frase principale dice che cosa succede comunque. Indicativo: считал."
    }
];

// ============================================================
// PANEL 2 — DragDrop · student
// «ЧЕРЕЗ СИЛУ»: concessione (хотя, несмотря на то что), causa (потому что, поэтому) o
// contrapposizione (а)? Distrattori: senso + forma («несмотря на», «хотя бы», «потому», «по этому»).
// Niente spiegazioni (pannello student). Approvato PM 13.12.2026.
// ============================================================
const INSTR_2 = "Trascina la congiunzione giusta.";

const p2exercises = [
    {
        instruction: INSTR_2,
        text: "Чайковский писал балет через силу, {{1}} заказ ему не&nbsp;нравился с&nbsp;самого начала.",
        words: ["хотя", "потому что", "потому"],
        correctAnswers: { 1: "потому что" }
    },
    {
        instruction: INSTR_2,
        text: "{{1}} у&nbsp;Чайковского был подробный план Петипа, трудности начались почти сразу.",
        words: ["Потому что", "Хотя бы", "Хотя"],
        correctAnswers: { 1: "Хотя" }
    },
    {
        instruction: INSTR_2,
        text: "Всеволожский решил, что план устарел, {{1}} готовые танцы пришлось переносить во&nbsp;второй акт.",
        words: ["поэтому", "по этому", "несмотря на то что"],
        correctAnswers: { 1: "поэтому" }
    },
    {
        instruction: INSTR_2,
        text: "Ничего не&nbsp;выходило, {{1}} из&nbsp;Руана Чайковский попросил отложить премьеру.",
        words: ["по этому", "хотя", "поэтому"],
        correctAnswers: { 1: "поэтому" }
    },
    {
        instruction: INSTR_2,
        text: "Чайковский не&nbsp;мог сочинять музыку о&nbsp;королевстве сладостей, {{1}} умерла его любимая сестра.",
        words: ["несмотря на то что", "потому что", "потому"],
        correctAnswers: { 1: "потому что" }
    },
    {
        instruction: INSTR_2,
        text: "{{1}} Чайковский переживал трудный период, к&nbsp;лету черновик был готов.",
        words: ["Несмотря на", "Несмотря на то что", "Потому что"],
        correctAnswers: { 1: "Несмотря на то что" }
    },
    {
        instruction: INSTR_2,
        text: "Сюита имела огромный успех, {{1}} сам спектакль показался публике скучным.",
        words: ["поэтому", "потому", "а"],
        correctAnswers: { 1: "а" }
    },
    {
        instruction: INSTR_2,
        text: "В&nbsp;рукописи балет назывался «Ёлка», {{1}} сегодня все знают его как «Щелкунчик».",
        words: ["а", "несмотря на", "потому что"],
        correctAnswers: { 1: "а" }
    },
    {
        instruction: INSTR_2,
        text: "{{1}} действие происходит в&nbsp;немецком городе на&nbsp;Рождество, в&nbsp;России «Щелкунчик» переехал на&nbsp;Новый год.",
        words: ["Поэтому", "Несмотря на то что", "Несмотря на"],
        correctAnswers: { 1: "Несмотря на то что" }
    },
    {
        instruction: INSTR_2,
        text: "Его ставят каждый декабрь, {{1}} Чайковский считал балет неудачей.",
        words: ["хотя бы", "потому что", "хотя"],
        correctAnswers: { 1: "хотя" }
    }
];

// ============================================================
// PANEL 3 — Flashcard · public
// «ОТ ЗАКАЗА ДО ПРЕМЬЕРЫ»: inizio (хотя / несмотря на то что) → continuazione.
// Distrattori: senso (conseguenza/causa o fatto contro l'articolo) + forma con «бы». Approvato PM 13.12.2026.
// Senza spiegazioni (decisione PM 13.12.2026: pannelli 2 e 3 senza spiegazioni).
// ============================================================
const p3cards = [
    { front: "Хотя саму сказку Гофмана Чайковский любил,", back: "заказ ему не нравился с самого начала", distractors: ["он с радостью писал балет", "заказ ему не нравился бы с самого начала"] },
    { front: "Трудности начались почти сразу, хотя", back: "у Чайковского был подробный план Петипа", distractors: ["Всеволожский решил, что план устарел", "у Чайковского был бы подробный план Петипа"] },
    { front: "Хотя танцы были уже готовы,", back: "их пришлось переносить во второй акт", distractors: ["их оставили в первом акте", "их пришлось бы переносить во второй акт"] },
    { front: "Чайковский не отказался от заказа, хотя", back: "балет был ему не по душе", distractors: ["балет ему очень нравился", "балет был бы ему не по душе"] },
    { front: "Несмотря на то что у Чайковского умерла любимая сестра,", back: "к лету черновик был готов", distractors: ["он не мог сочинять музыку", "к лету черновик был бы готов"] },
    { front: "Несмотря на то что Чайковскому казалось, что ничего не выходит,", back: "он продолжал писать «Щелкунчика»", distractors: ["он попросил отложить премьеру", "он продолжал бы писать «Щелкунчика»"] },
    { front: "Хотя за девять месяцев до премьеры сюита имела огромный успех,", back: "сам спектакль показался публике скучным", distractors: ["публика заставила повторить пять номеров", "сам спектакль показался бы публике скучным"] },
    { front: "Несмотря на то что действие происходит на Рождество,", back: "в России «Щелкунчик» переехал на Новый год", distractors: ["в России его ставят на Рождество", "в России «Щелкунчик» переехал бы на Новый год"] },
    { front: "Хотя Чайковский считал балет неудачей,", back: "его ставят каждый декабрь", distractors: ["его больше никогда не ставили", "его ставили бы каждый декабрь"] },
    { front: "Чайковский считал «Щелкунчика» неудачей, несмотря на то что", back: "публика заставила повторить пять номеров из сюиты", distractors: ["спектакль показался публике скучным", "публика заставила бы повторить пять номеров из сюиты"] }
];

// ============================================================
// PANEL 4 — DragDrop · paid
// «НЕСМОТРЯ НИ НА ЧТО»: несмотря на + accusativo / несмотря на то что + frase / несмотря на это
// (nuova frase). Senza spiegazioni. Approvato PM 13.12.2026.
// ============================================================
const INSTR_4 = "Trascina la forma giusta.";

const p4exercises = [
    {
        instruction: INSTR_4,
        text: "{{1}} трудный период, к&nbsp;лету черновик был готов.",
        words: ["Несмотря на то что", "Несмотря на это", "Несмотря на"],
        correctAnswers: { 1: "Несмотря на" }
    },
    {
        instruction: INSTR_4,
        text: "{{1}} подробный план Петипа, трудности начались почти сразу.",
        words: ["Несмотря на", "Несмотря на это", "Несмотря на то что"],
        correctAnswers: { 1: "Несмотря на" }
    },
    {
        instruction: INSTR_4,
        text: "{{1}} огромный успех сюиты, сам спектакль показался публике скучным.",
        words: ["Несмотря на это", "Несмотря на", "Несмотря на то что"],
        correctAnswers: { 1: "Несмотря на" }
    },
    {
        instruction: INSTR_4,
        text: "{{1}} смерть любимой сестры, Чайковский закончил черновик к&nbsp;лету.",
        words: ["Несмотря на то что", "Несмотря на", "Несмотря на это"],
        correctAnswers: { 1: "Несмотря на" }
    },
    {
        instruction: INSTR_4,
        text: "{{1}} Чайковский считал балет неудачей, его ставят каждый декабрь.",
        words: ["Несмотря на", "Несмотря на то что", "Несмотря на это"],
        correctAnswers: { 1: "Несмотря на то что" }
    },
    {
        instruction: INSTR_4,
        text: "{{1}} балет был Чайковскому не&nbsp;по&nbsp;душе, он не&nbsp;отказался от&nbsp;заказа.",
        words: ["Несмотря на это", "Несмотря на то что", "Несмотря на"],
        correctAnswers: { 1: "Несмотря на то что" }
    },
    {
        instruction: INSTR_4,
        text: "Чайковский продолжал писать «Щелкунчика», {{1}} ему казалось, что ничего не&nbsp;выходит.",
        words: ["несмотря на то что", "несмотря на", "несмотря на это"],
        correctAnswers: { 1: "несмотря на то что" }
    },
    {
        instruction: INSTR_4,
        text: "Действие балета происходит в&nbsp;немецком городе на&nbsp;Рождество. {{1}}, в&nbsp;России «Щелкунчик» переехал на&nbsp;Новый год.",
        words: ["Несмотря на", "Несмотря на это", "Несмотря на то что"],
        correctAnswers: { 1: "Несмотря на это" }
    },
    {
        instruction: INSTR_4,
        text: "Танцы были уже готовы. {{1}}, их пришлось переносить во&nbsp;второй акт.",
        words: ["Несмотря на то что", "Несмотря на это", "Несмотря на"],
        correctAnswers: { 1: "Несмотря на это" }
    },
    {
        instruction: INSTR_4,
        text: "Саму сказку Гофмана Чайковский любил. {{1}}, заказ ему не&nbsp;нравился с&nbsp;самого начала.",
        words: ["Несмотря на это", "Несмотря на то что", "Несмотря на"],
        correctAnswers: { 1: "Несмотря на это" }
    }
];

// ============================================================
// PANEL 5 — Flashcard · paid
// «ДРУГИМИ СЛОВАМИ»: la stessa idea con un'altra costruzione (несмотря на + acc. ↔ хотя ↔
// несмотря на то что ↔ несмотря на это). Distrattori: concessione rovesciata o causa + forma
// («бы», «несмотря на то» senza «что», «несмотря» senza «на»). Senza spiegazioni. Approvato PM 13.12.2026.
// ============================================================
const p5cards = [
    { front: "Несмотря на трудный период, к лету черновик был готов.", back: "Хотя Чайковский переживал трудный период, к лету черновик был готов.", distractors: ["Хотя к лету черновик был готов, Чайковский переживал трудный период.", "Хотя Чайковский переживал бы трудный период, к лету черновик был готов."] },
    { front: "Несмотря на подробный план Петипа, трудности начались почти сразу.", back: "Хотя у Чайковского был подробный план Петипа, трудности начались почти сразу.", distractors: ["Хотя трудности начались почти сразу, у Чайковского был подробный план Петипа.", "Хотя у Чайковского был бы подробный план Петипа, трудности начались почти сразу."] },
    { front: "Несмотря на огромный успех сюиты, сам спектакль показался публике скучным.", back: "Хотя сюита имела огромный успех, сам спектакль показался публике скучным.", distractors: ["Хотя спектакль показался публике скучным, сюита имела огромный успех.", "Хотя сюита имела бы огромный успех, сам спектакль показался публике скучным."] },
    { front: "Несмотря на смерть любимой сестры, Чайковский закончил черновик к лету.", back: "Хотя у Чайковского умерла любимая сестра, он закончил черновик к лету.", distractors: ["Хотя Чайковский закончил черновик к лету, у него умерла любимая сестра.", "Хотя у Чайковского умерла бы любимая сестра, он закончил черновик к лету."] },
    { front: "Хотя Чайковский считал балет неудачей, его ставят каждый декабрь.", back: "Несмотря на то что Чайковский считал балет неудачей, его ставят каждый декабрь.", distractors: ["Несмотря на то что его ставят каждый декабрь, Чайковский считал балет неудачей.", "Несмотря на то что Чайковский считал бы балет неудачей, его ставят каждый декабрь."] },
    { front: "Балет был Чайковскому не по душе. Несмотря на это, он не отказался от заказа.", back: "Хотя балет был Чайковскому не по душе, он не отказался от заказа.", distractors: ["Хотя Чайковский не отказался от заказа, балет был ему не по душе.", "Хотя балет был бы Чайковскому не по душе, он не отказался от заказа."] },
    { front: "Танцы были уже готовы. Несмотря на это, их пришлось переносить во второй акт.", back: "Несмотря на то что танцы были уже готовы, их пришлось переносить во второй акт.", distractors: ["Несмотря на то что танцы пришлось переносить во второй акт, они были уже готовы.", "Несмотря на то, танцы были уже готовы, их пришлось переносить во второй акт."] },
    { front: "Хотя саму сказку Гофмана Чайковский любил, заказ ему не нравился.", back: "Саму сказку Гофмана Чайковский любил. Несмотря на это, заказ ему не нравился.", distractors: ["Заказ ему не нравился. Несмотря на это, саму сказку Гофмана Чайковский любил.", "Саму сказку Гофмана Чайковский любил. Несмотря на то, заказ ему не нравился."] },
    { front: "Несмотря на то что действие происходит на Рождество, в России балет переехал на Новый год.", back: "Несмотря на рождественский сюжет, в России балет переехал на Новый год.", distractors: ["Из-за рождественского сюжета в России балет переехал на Новый год.", "Несмотря рождественский сюжет, в России балет переехал на Новый год."] },
    { front: "Чайковский продолжал писать «Щелкунчика», хотя ему казалось, что ничего не выходит.", back: "Чайковскому казалось, что ничего не выходит. Несмотря на это, он продолжал писать «Щелкунчика».", distractors: ["Чайковский продолжал писать «Щелкунчика». Несмотря на это, ему казалось, что ничего не выходит.", "Чайковскому казалось, что ничего не выходит. Несмотря на это, он продолжал бы писать «Щелкунчика»."] }
];

// ============================================================
// PANEL 6 — GapText · student
// L'articolo della PM, parola per parola; 10 lacune: 5 concessive + 5 altre congiunzioni
// (как, что, а, которая, но). Si accettano tutte le risposte corrette (хотя / несмотря на то что
// nelle lacune concessive). Senza suggerimenti, glossario e spiegazioni. Approvato PM 13.12.2026.
// ============================================================
const p6Instruction = "Leggi il testo e scrivi la congiunzione che manca.";
const p6Paragraphs = [
    "<em>Лето 1891 года. Чайковский пишет: «Не только его волосы редеют и седы как снег, не только зубы валятся и отказываются прожевывать пищу, не только глаза слабеют и легко утомляются, не только ноги начинают скорее волочиться, чем ходить, — но самая его способность к какому-нибудь делу слабеет и улетучивается. […] Балет бесконечно хуже „Спящей красавицы“ — это для меня несомненно».</em>",
    "Балет, о котором он пишет, — «Щелкунчик». Сегодня он такая же часть русского Нового года, {{1}} ёлка и мандарины.",
    "Чайковский писал этот балет через силу, и радовало его тогда мало что. {{2}} саму сказку Гофмана «Щелкунчик и мышиный король» он любил, заказ ему не нравился с самого начала.",
    "В 1890 году директор императорских театров Иван Всеволожский попросил его написать оперу и балет для одного вечера. Сказку взяли во французском пересказе Дюма. Трудности начались почти сразу, {{3}} у Чайковского был подробный план Петипа: какой темп, сколько тактов. Не успел он написать первые сцены, как Всеволожский решил, {{4}} этот план устарел, и уже готовые танцы пришлось переносить из первого акта во второй.",
    "Дальше было только хуже. Париж, потом Руан, впереди турне по Америке. Брату Чайковский признаётся, что ничего не выходит, кроме мерзости, {{5}} «Щелкунчик» превратился в лихорадочный кошмар. Из Руана он просит отложить премьеру, а на следующий день узнаёт, что умерла его любимая сестра. Он пишет, что сейчас совсем не может сочинять музыку о королевстве сладостей.",
    "{{6}} Чайковский переживал трудный период, к лету черновик был готов. Всеволожский в письме признавался, что его мучает совесть: он знает, что этот балет композитору не по душе. И благодарил его за то, что тот не отказал.",
    "Премьера прошла в Мариинском театре 18 декабря 1892 года. {{7}} за девять месяцев до этого сюита из балета имела огромный успех и пять номеров из шести публика заставила повторить, сам спектакль, по словам Чайковского, показался публике скучным.",
    "Чайковский умер меньше чем через год после премьеры, в 1893 году, и судьбы балета уже не увидел. После его смерти «Щелкунчика» ставили снова и снова, и каждый хореограф что-то менял. В 1919 году Александр Горский в Большом театре отдал взрослым артистам роли, которые раньше танцевали дети. А в 1934 году Василий Вайнонен поставил версию, {{8}} идёт до сих пор, и героиню в ней зовут Маша.",
    "А в рукописи балет назывался просто «Ёлка». {{9}} действие происходит в немецком городе на Рождество, в России «Щелкунчик» переехал на Новый год. Вместе с ёлкой.",
    "Чайковский считал этот балет неудачей. {{10}} у «Щелкунчика» оказался свой круг: каждый декабрь в зал приходят те, кого когда-то привели сюда детьми, и приводят своих детей."
];
const p6Gaps = {
    1: { answers: ["как"] },
    2: { answers: ["хотя", "несмотря на то что", "несмотря на то, что"] },
    3: { answers: ["хотя", "несмотря на то что", "несмотря на то, что"] },
    4: { answers: ["что"] },
    5: { answers: ["а", "и"] },
    6: { answers: ["несмотря на то что", "несмотря на то, что", "хотя"] },
    7: { answers: ["хотя", "несмотря на то что", "несмотря на то, что"] },
    8: { answers: ["которая"] },
    9: { answers: ["несмотря на то что", "несмотря на то, что", "хотя"] },
    10: { answers: ["но", "однако"] }
};

// ============================================================
// PANEL 7 — Test · public · 30 esercizi: 10 scelta multipla + 10 abbinamento (italiano ↔ russo)
// + 10 da scrivere (suggerimento italiano). Struttura copiata dal test di «НУЖНО». Approvato PM 13.12.2026.
// ============================================================
function initPanelConc7() {
    const panel = document.getElementById('panel-conc-7');
    if (!panel) return;

    const container = panel.querySelector('#conc-7-cards-container');
    const prevBtn   = panel.querySelector('#conc-7-deck-prev');
    const nextBtn   = panel.querySelector('#conc-7-deck-next');
    const counterEl = panel.querySelector('#conc-7-deck-counter');

    let currentCard = 0;

    const multipleChoiceData = [
        { question: "___ саму сказку Гофмана Чайковский любил, заказ ему не&nbsp;нравился.", options: ["Хотя", "Потому что", "Поэтому"], answer: "Хотя" },
        { question: "___ трудный период, к&nbsp;лету черновик был готов.", options: ["Несмотря на то что", "Несмотря на", "Несмотря на это"], answer: "Несмотря на" },
        { question: "Чайковский не&nbsp;мог сочинять музыку, ___ умерла его любимая сестра.", options: ["хотя", "несмотря на то что", "потому что"], answer: "потому что" },
        { question: "Танцы были уже готовы. ___, их пришлось переносить во&nbsp;второй акт.", options: ["Несмотря на то что", "Несмотря на это", "Хотя"], answer: "Несмотря на это" },
        { question: "Хотя Чайковский ___ балет неудачей, его ставят каждый декабрь.", options: ["считал бы", "считает бы", "считал"], answer: "считал" },
        { question: "Несмотря на&nbsp;то что действие ___ на&nbsp;Рождество, в&nbsp;России балет переехал на&nbsp;Новый год.", options: ["происходит", "происходило бы", "происходит бы"], answer: "происходит" },
        { question: "Сюита имела огромный успех, ___ сам спектакль показался публике скучным.", options: ["потому что", "а", "поэтому"], answer: "а" },
        { question: "Трудности начались почти сразу, ___ у&nbsp;Чайковского был подробный план Петипа.", options: ["поэтому", "хотя бы", "хотя"], answer: "хотя" },
        { question: "___ огромный успех сюиты, спектакль показался публике скучным.", options: ["Хотя", "Несмотря на", "Несмотря на то что"], answer: "Несмотря на" },
        { question: "Ничего не&nbsp;выходило, ___ Чайковский попросил отложить премьеру.", options: ["поэтому", "хотя", "несмотря на то что"], answer: "поэтому" }
    ];
    const matchPairs = [
        { left: "anche se", right: "хотя" },
        { left: "nonostante + frase", right: "несмотря на то что" },
        { left: "nonostante + nome", right: "несмотря на" },
        { left: "ciononostante", right: "несмотря на это" },
        { left: "perciò", right: "поэтому" },
        { left: "controvoglia", right: "через силу" },
        { left: "non gli va a genio", right: "ему не по душе" },
        { left: "lo tormenta la coscienza", right: "его мучает совесть" },
        { left: "rinviare la prima", right: "отложить премьеру" },
        { left: "un incubo febbrile", right: "лихорадочный кошмар" }
    ];
    const quizData = [
        { id: "conc7-w1", promptPrefix: "", promptSuffix: " Чайковский переживал трудный период, черновик был готов. (nonostante)", answers: ["несмотря на то что", "несмотря на то, что"] },
        { id: "conc7-w2", promptPrefix: "", promptSuffix: " трудный период, черновик был готов. (nonostante)", answers: ["несмотря на"] },
        { id: "conc7-w3", promptPrefix: "", promptSuffix: " саму сказку Чайковский любил, заказ ему не&nbsp;нравился. (anche se)", answers: ["хотя"] },
        { id: "conc7-w4", promptPrefix: "Танцы были уже готовы. ", promptSuffix: ", их пришлось переносить. (ciononostante)", answers: ["несмотря на это"] },
        { id: "conc7-w5", promptPrefix: "Чайковский попросил отложить премьеру, ", promptSuffix: " ничего не&nbsp;выходило. (perché)", answers: ["потому что"] },
        { id: "conc7-w6", promptPrefix: "Ничего не&nbsp;выходило, ", promptSuffix: " он попросил отложить премьеру. (perciò)", answers: ["поэтому"] },
        { id: "conc7-w7", promptPrefix: "Сюита имела успех, ", promptSuffix: " спектакль показался скучным. (invece)", answers: ["а"] },
        { id: "conc7-w8", promptPrefix: "Хотя Чайковский ", promptSuffix: " балет неудачей, его ставят каждый декабрь. (considerava · считать)", answers: ["считал"] },
        { id: "conc7-w9", promptPrefix: "Несмотря на&nbsp;то что действие ", promptSuffix: " на&nbsp;Рождество, балет переехал на&nbsp;Новый год. (si svolga · происходить)", answers: ["происходит"] },
        { id: "conc7-w10", promptPrefix: "Несмотря на&nbsp;то что Чайковский ", promptSuffix: " трудный период, черновик был готов. (stesse attraversando · переживать)", answers: ["переживал"] }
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
            card.className = 'fca01-card-container conc-7-card';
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
        container.querySelectorAll('.conc-7-card').forEach(card => {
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
                const card    = this.closest('.conc-7-card');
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
        container.querySelectorAll('.conc-7-card').forEach((c, i) => {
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
    'panel-conc-1': () => new DragDropExercise({ rootId: 'ex-dragdrop-conc-01', exercises: p1exercises }),
    'panel-conc-2': () => new DragDropExercise({ rootId: 'ex-dragdrop-conc-02', exercises: p2exercises }),
    'panel-conc-3': () => new FlashcardExercise({ rootId: 'ex-flashcards-conc-03', cards: p3cards }),
    'panel-conc-4': () => new DragDropExercise({ rootId: 'ex-dragdrop-conc-04', exercises: p4exercises }),
    'panel-conc-5': () => new FlashcardExercise({ rootId: 'ex-flashcards-conc-05', cards: p5cards }),
    'panel-conc-6': () => new GapTextExercise({ rootId: 'ex-gaptext-conc-06', instruction: p6Instruction, paragraphs: p6Paragraphs, gaps: p6Gaps, showHints: false }),
    'panel-conc-7': () => initPanelConc7()
};

initPanelManager({ initializers, enableAccessControl: true });
