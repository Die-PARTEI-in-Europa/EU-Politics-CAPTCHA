/**
 * EU Parliament CAPTCHA Tasks
 * Different interactive task types for bot detection
 * Supports all 24 EU languages via tasksI18n.js
 */

import { getTaskTranslation } from './tasksI18n.js';
import { getCurrentLanguage } from './i18n.js';

/**
 * Build tasks with current language
 */
function buildTasks(language) {
  const t = (taskId) => getTaskTranslation(taskId, language);

  return [
    // Type 1: Multiple Choice
    {
      id: 1,
      type: 'multiple-choice',
      ...t(1),
      difficulty: 'easy'
    },

    // Type 2: SMS Delete Task (von der Leyen scandal)
    {
      id: 2,
      type: 'delete-sms',
      ...t(2),
      messages: t(2).messages.map((msg, idx) => ({
        id: idx + 1,
        from: msg.from,
        text: msg.text
      })),
      difficulty: 'medium'
    },

    // Type 3: Lobby Deal Selection
    {
      id: 3,
      type: 'lobby-deals',
      ...t(3),
      deals: t(3).deals.map((deal, idx) => ({
        id: idx + 1,
        from: deal.from,
        offer: deal.offer
      })),
      difficulty: 'hard'
    },

    // Type 4: Strasbourg Shuffle (Drag the truck)
    {
      id: 4,
      type: 'drag-truck',
      ...t(4),
      difficulty: 'easy'
    },

    // Type 5: Expense Report
    {
      id: 5,
      type: 'expense-check',
      ...t(5),
      expenses: t(5).expenses.map((item, idx) => ({
        id: idx + 1,
        item: item
      })),
      difficulty: 'medium'
    },

    // Type 6: Spot the Working Politician
    {
      id: 6,
      type: 'spot-the-worker',
      ...t(6),
      politicians: [
        { id: 1, name: t(6).politicians[0].name, status: "sleeping", image: "😴" },
        { id: 2, name: t(6).politicians[1].name, status: "on phone", image: "📱" },
        { id: 3, name: t(6).politicians[2].name, status: "working", image: "📝" },
        { id: 4, name: t(6).politicians[3].name, status: "absent", image: "👻" },
        { id: 5, name: t(6).politicians[4].name, status: "police", image: "👮" }
      ],
      difficulty: 'easy'
    },

    // Type 7: Multiple Choice - Strasbourg Cost
    {
      id: 7,
      type: 'multiple-choice',
      ...t(7),
      difficulty: 'medium'
    },

    // Type 8: Multiple Choice - Qatargate
    {
      id: 8,
      type: 'multiple-choice',
      ...t(8),
      difficulty: 'medium'
    },

    // Type 9: Brussels Return (Drag the truck back)
    {
      id: 9,
      type: 'drag-truck',
      ...t(9),
      difficulty: 'easy'
    }
  ];
}

// Cache for tasks
let cachedTasks = null;
let cachedLanguage = null;

/**
 * Get tasks array (with caching)
 */
export const tasks = new Proxy({}, {
  get(target, prop) {
    const currentLang = getCurrentLanguage();

    // Rebuild tasks if language changed
    if (!cachedTasks || cachedLanguage !== currentLang) {
      cachedTasks = buildTasks(currentLang);
      cachedLanguage = currentLang;
    }

    // Array methods
    if (prop === 'length') return cachedTasks.length;
    if (prop === 'map') return cachedTasks.map.bind(cachedTasks);
    if (prop === 'filter') return cachedTasks.filter.bind(cachedTasks);
    if (prop === 'find') return cachedTasks.find.bind(cachedTasks);
    if (prop === Symbol.iterator) return cachedTasks[Symbol.iterator].bind(cachedTasks);

    return cachedTasks[prop];
  }
});

/**
 * Get a random task
 */
export function getRandomTask() {
  const currentLang = getCurrentLanguage();
  const taskList = buildTasks(currentLang);
  const randomIndex = Math.floor(Math.random() * taskList.length);
  return taskList[randomIndex];
}

/**
 * Get a task by type
 */
export function getTaskByType(type) {
  const currentLang = getCurrentLanguage();
  const taskList = buildTasks(currentLang);
  const filtered = taskList.filter(t => t.type === type);
  if (filtered.length === 0) return getRandomTask();
  return filtered[Math.floor(Math.random() * filtered.length)];
}

/**
 * Get a task by difficulty
 */
export function getTaskByDifficulty(difficulty = 'easy') {
  const currentLang = getCurrentLanguage();
  const taskList = buildTasks(currentLang);
  const filtered = taskList.filter(t => t.difficulty === difficulty);
  if (filtered.length === 0) return getRandomTask();
  return filtered[Math.floor(Math.random() * filtered.length)];
}
