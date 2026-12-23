import DragDropExercise from '/assets/js/engines/DragDropExercise.js';
import FlashcardExercise from '/assets/js/engines/FlashcardExercise.js';
import GapTextExercise from '/assets/js/engines/GapTextExercise.js';
import { initPanelManager } from '/assets/js/panel-manager.js';

// Pagina «Тимур — привычки в еде» — gruppo «НСВ — упражнения „Привычки в еде“» (A2), piano PM 23.12.2026.
// Fonte: testo PM «НСВ — привычка — Тимур» (Obsidian: 3 Azione / Вид глагола / A2 / Тексты — несовершенный вид), parola per parola.
// Schema: come «Лена» — 1–3 D&D · 4–5 FC · gap · test panel-tim-9.

// ============================================================
// PANEL MANAGER
// ============================================================
const initializers = {
};

initPanelManager({ initializers, enableAccessControl: true });
