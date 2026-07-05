/**
 * Server-side copy of tasks for validation
 * This MUST match the client-side tasks.js
 */

export const tasks = [
  {
    id: 1,
    type: 'multiple-choice',
    correctAnswer: 3
  },
  {
    id: 2,
    type: 'delete-sms',
    correctDeletions: [1, 3, 5]
  },
  {
    id: 3,
    type: 'lobby-deals',
    correctAccepts: [2, 4]
  },
  {
    id: 4,
    type: 'drag-truck',
    correctAction: 'truckMoved'
  },
  {
    id: 5,
    type: 'expense-check',
    correctSelections: [1, 3, 5]
  },
  {
    id: 6,
    type: 'spot-the-worker',
    correctPolitician: 3
  },
  {
    id: 7,
    type: 'multiple-choice',
    correctAnswer: 1
  },
  {
    id: 8,
    type: 'multiple-choice',
    correctAnswer: 1
  },
  {
    id: 9,
    type: 'drag-truck',
    correctAction: 'truckMoved'
  }
];

export function getTaskById(id) {
  return tasks.find(t => t.id === id);
}

export function getRandomTask() {
  const randomIndex = Math.floor(Math.random() * tasks.length);
  return tasks[randomIndex];
}
