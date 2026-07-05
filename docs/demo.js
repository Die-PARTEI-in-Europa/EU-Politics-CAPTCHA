import { EUCaptcha } from './vendor/eu-captcha/euCaptcha.v2.js';

/**
 * GitHub Pages has no backend, so this page mocks the two endpoints the
 * widget calls (/start-task, /verify). The validation logic below is a
 * direct port of server/validator.js + server/tasks.js from the repo —
 * it just runs in the browser instead of on an Express server, and the
 * "token" it returns on success is an opaque demo string, not a real JWT.
 */

const DEMO_SERVER_URL = 'demo://eu-captcha/verify';

const ANSWER_KEY = [
  { id: 1, type: 'multiple-choice', correctAnswer: 3 },
  { id: 2, type: 'delete-sms', correctDeletions: [1, 3, 5] },
  { id: 3, type: 'lobby-deals', correctAccepts: [2, 4] },
  { id: 4, type: 'drag-truck', correctAction: 'truckMoved' },
  { id: 5, type: 'expense-check', correctSelections: [1, 3, 5] },
  { id: 6, type: 'spot-the-worker', correctPolitician: 3 },
  { id: 7, type: 'multiple-choice', correctAnswer: 1 },
  { id: 8, type: 'multiple-choice', correctAnswer: 1 },
  { id: 9, type: 'drag-truck', correctAction: 'truckMoved' }
];

function getTaskById(id) {
  return ANSWER_KEY.find((t) => t.id === id);
}

function getRandomTask() {
  return ANSWER_KEY[Math.floor(Math.random() * ANSWER_KEY.length)];
}

function setsEqual(a, b) {
  const as = new Set(a || []);
  const bs = new Set(b || []);
  if (as.size !== bs.size) return false;
  for (const v of as) if (!bs.has(v)) return false;
  return true;
}

function validateResponse(task, response) {
  switch (task.type) {
    case 'multiple-choice':
      return response.selectedOption === task.correctAnswer;
    case 'delete-sms':
      return setsEqual(task.correctDeletions, response.deletedMessages);
    case 'lobby-deals':
      return setsEqual(task.correctAccepts, response.acceptedDeals);
    case 'drag-truck':
      return response.truckMoved === true;
    case 'expense-check':
      return setsEqual(task.correctSelections, response.selectedExpenses);
    case 'spot-the-worker':
      return response.selectedPolitician === task.correctPolitician;
    default:
      return false;
  }
}

function getCorrectAnswerInfo(task) {
  switch (task.type) {
    case 'multiple-choice':
      return { type: 'single', correctOption: task.correctAnswer };
    case 'delete-sms':
      return { type: 'multiple', correctIds: task.correctDeletions };
    case 'lobby-deals':
      return { type: 'multiple', correctIds: task.correctAccepts };
    case 'drag-truck':
      return { type: 'action', correctAction: task.correctAction };
    case 'expense-check':
      return { type: 'multiple', correctIds: task.correctSelections };
    case 'spot-the-worker':
      return { type: 'single', correctId: task.correctPolitician };
    default:
      return { type: 'unknown' };
  }
}

function calculateMovementVariation(movements) {
  if (!movements || movements.length < 3) return 0;
  const speeds = [];
  for (let i = 1; i < movements.length; i++) {
    const dx = movements[i].x - movements[i - 1].x;
    const dy = movements[i].y - movements[i - 1].y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const timeDiff = movements[i].time - movements[i - 1].time;
    if (timeDiff > 0) speeds.push(distance / timeDiff);
  }
  if (speeds.length < 2) return 0.5;
  const avg = speeds.reduce((a, b) => a + b, 0) / speeds.length;
  const variance = speeds.reduce((acc, s) => acc + (s - avg) ** 2, 0) / speeds.length;
  return Math.min(1, variance / 100);
}

function calculateHumanScore(timeSpent, mouseMovements, mouseClicks, isTouchDevice) {
  let score = 0.5;
  if (!Array.isArray(mouseMovements)) return 0.1;

  const count = mouseMovements.length;
  if (isTouchDevice) {
    if (count > 15) score += 0.2;
    else if (count > 5) score += 0.15;
    else if (count >= 2) score += 0.1;
    else score -= 0.2;
  } else {
    if (count > 30) score += 0.2;
    else if (count > 10) score += 0.1;
    else if (count < 3) score -= 0.3;
  }

  const minTime = isTouchDevice ? 1500 : 2000;
  if (timeSpent > minTime && timeSpent < 60000) score += 0.2;
  else if (timeSpent < (isTouchDevice ? 800 : 1000)) score -= 0.4;
  else if (timeSpent > 120000) score -= 0.1;

  if (count > 5) score += calculateMovementVariation(mouseMovements) * 0.1;

  if (mouseClicks > 0 && mouseClicks < 20) score += 0.05;
  else if (mouseClicks > 50) score -= 0.1;

  return Math.max(0, Math.min(1, score));
}

function performBotDetection({ timeSpent, mouseMovements, mouseClicks, isTouchDevice = false }) {
  const humanScore = calculateHumanScore(timeSpent, mouseMovements, mouseClicks, isTouchDevice);
  const minTime = isTouchDevice ? 800 : 1000;
  const minMovements = isTouchDevice ? 2 : 5;
  const minHumanScore = isTouchDevice ? 0.25 : 0.3;

  const passed = !(
    timeSpent < minTime ||
    timeSpent > 180000 ||
    !mouseMovements ||
    mouseMovements.length < minMovements ||
    humanScore < minHumanScore
  );

  return { passed, humanScore };
}

function validateCaptcha({ taskId, userResponse, timeSpent, mouseMovements, mouseClicks, isTouchDevice }) {
  const task = getTaskById(taskId);
  if (!task) return { passed: false, messageKey: 'invalidTaskId' };

  const isCorrect = validateResponse(task, userResponse);
  const botChecks = performBotDetection({ timeSpent, mouseMovements, mouseClicks, isTouchDevice });
  const passed = isCorrect && botChecks.passed;

  return {
    passed,
    isCorrect,
    humanScore: botChecks.humanScore,
    messageKey: passed
      ? 'verificationSuccessful'
      : botChecks.passed
        ? 'incorrectAnswer'
        : 'suspiciousBotActivity',
    correctAnswer: getCorrectAnswerInfo(task),
    userResponse
  };
}

const challenges = new Map();

function randomHex(byteLength) {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });
}

async function mockFetch(url, options = {}) {
  // Simulate a bit of network latency so the loading state is visible.
  await new Promise((resolve) => setTimeout(resolve, 300 + Math.random() * 300));

  if (url.endsWith('/start-task')) {
    const task = getRandomTask();
    const challenge = randomHex(32);
    challenges.set(challenge, { taskId: task.id, used: false });
    return jsonResponse({ challenge, taskId: task.id, taskType: task.type, expiresIn: 300000 });
  }

  if (url.endsWith('/verify')) {
    const body = options.body ? JSON.parse(options.body) : {};
    const challengeData = challenges.get(body.challenge);

    if (!challengeData || challengeData.used) {
      return jsonResponse(
        { passed: false, error: 'Invalid challenge', message: 'Challenge token not found or already used' },
        401
      );
    }
    challengeData.used = true;

    const result = validateCaptcha({ taskId: challengeData.taskId, ...body });
    if (result.passed) {
      result.token = `demo.${randomHex(16)}`; // Not a real JWT — demo mode only.
    }
    return jsonResponse(result);
  }

  throw new Error(`Unhandled mock request: ${url}`);
}

const realFetch = window.fetch.bind(window);
window.fetch = (url, options) => {
  if (typeof url === 'string' && url.startsWith('demo://')) {
    return mockFetch(url, options);
  }
  return realFetch(url, options);
};

export function initDemoCaptcha(containerId) {
  return new EUCaptcha(containerId, {
    serverUrl: DEMO_SERVER_URL,
    language: 'en',
    autoHide: false,
    onSuccess: (result) => console.log('[demo mode] verified', result),
    onFailure: (result) => console.log('[demo mode] failed', result)
  });
}
