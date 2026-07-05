import { getTaskById } from './tasks.js';

/**
 * Get correct answer information based on task type
 * Returns only IDs - client will format with language-specific content
 */
function getCorrectAnswerInfo(task, taskType) {
  switch (taskType) {
    case 'multiple-choice':
      return {
        type: 'single',
        correctOption: task.correctAnswer
      };

    case 'delete-sms':
      return {
        type: 'multiple',
        correctIds: task.correctDeletions
      };

    case 'lobby-deals':
      return {
        type: 'multiple',
        correctIds: task.correctAccepts
      };

    case 'drag-truck':
      return {
        type: 'action',
        correctAction: task.correctAction
      };

    case 'expense-check':
      return {
        type: 'multiple',
        correctIds: task.correctSelections
      };

    case 'spot-the-worker':
      return {
        type: 'single',
        correctId: task.correctPolitician
      };

    default:
      return { type: 'unknown' };
  }
}

/**
 * Validate CAPTCHA response on server
 */
export async function validateCaptcha(data) {
  const {
    taskId,
    taskType,
    userResponse,
    timeSpent,
    mouseMovements, // Array of {x, y, time} objects
    mouseClicks,
    isTouchDevice = false
  } = data;

  // Get task definition
  const task = getTaskById(taskId);
  if (!task) {
    return {
      passed: false,
      messageKey: 'invalidTaskId'
    };
  }

  // Verify task type matches
  if (task.type !== taskType) {
    return {
      passed: false,
      messageKey: 'taskTypeMismatch'
    };
  }

  // Validate based on task type
  let isCorrect = false;

  switch (taskType) {
    case 'multiple-choice':
      isCorrect = validateMultipleChoice(task, userResponse);
      break;

    case 'delete-sms':
      isCorrect = validateDeleteSMS(task, userResponse);
      break;

    case 'lobby-deals':
      isCorrect = validateLobbyDeals(task, userResponse);
      break;

    case 'drag-truck':
      isCorrect = validateDragTruck(task, userResponse);
      break;

    case 'expense-check':
      isCorrect = validateExpenseCheck(task, userResponse);
      break;

    case 'spot-the-worker':
      isCorrect = validateSpotWorker(task, userResponse);
      break;

    default:
      return {
        passed: false,
        messageKey: 'unknownTaskType'
      };
  }

  // Calculate human score and perform bot detection from raw data
  const botChecks = performBotDetection({
    timeSpent,
    mouseMovements,
    mouseClicks,
    isTouchDevice
  });

  const passed = isCorrect && botChecks.passed;

  // Get correct answer information
  const correctAnswerInfo = getCorrectAnswerInfo(task, taskType);

  return {
    passed,
    isCorrect,
    humanScore: botChecks.humanScore,
    messageKey: passed
      ? 'verificationSuccessful'
      : (botChecks.passed ? 'incorrectAnswer' : 'suspiciousBotActivity'),
    correctAnswer: correctAnswerInfo,
    userResponse: userResponse,
    ...botChecks
  };
}

/**
 * Validate multiple choice answer
 */
function validateMultipleChoice(task, response) {
  return response.selectedOption === task.correctAnswer;
}

/**
 * Validate SMS deletion
 */
function validateDeleteSMS(task, response) {
  const { deletedMessages } = response;
  const correctSet = new Set(task.correctDeletions);
  const userSet = new Set(deletedMessages);

  // Check if sets are equal
  if (correctSet.size !== userSet.size) return false;
  for (let item of correctSet) {
    if (!userSet.has(item)) return false;
  }
  return true;
}

/**
 * Validate lobby deals
 */
function validateLobbyDeals(task, response) {
  const { acceptedDeals } = response;
  const correctSet = new Set(task.correctAccepts);
  const userSet = new Set(acceptedDeals);

  // Check if sets are equal
  if (correctSet.size !== userSet.size) return false;
  for (let item of correctSet) {
    if (!userSet.has(item)) return false;
  }
  return true;
}

/**
 * Validate drag truck
 */
function validateDragTruck(task, response) {
  return response.truckMoved === true;
}

/**
 * Validate expense check
 */
function validateExpenseCheck(task, response) {
  const { selectedExpenses } = response;
  const correctSet = new Set(task.correctSelections);
  const userSet = new Set(selectedExpenses);

  // Check if sets are equal
  if (correctSet.size !== userSet.size) return false;
  for (let item of correctSet) {
    if (!userSet.has(item)) return false;
  }
  return true;
}

/**
 * Validate spot the worker
 */
function validateSpotWorker(task, response) {
  return response.selectedPolitician === task.correctPolitician;
}

/**
 * Perform bot detection checks and calculate human score from raw data
 */
function performBotDetection(data) {
  const { timeSpent, mouseMovements, mouseClicks, isTouchDevice = false } = data;

  // Calculate human score from raw behavioral data
  const humanScore = calculateHumanScore(timeSpent, mouseMovements, mouseClicks, isTouchDevice);

  // Suspicious indicators (adjusted for touch devices)
  const minTime = isTouchDevice ? 800 : 1000;
  const minMovements = isTouchDevice ? 2 : 5;
  const minHumanScore = isTouchDevice ? 0.25 : 0.3;

  const isTooFast = timeSpent < minTime;
  const isTooSlow = timeSpent > 180000; // More than 3 minutes
  const notEnoughMouseMovement = (!mouseMovements || mouseMovements.length < minMovements);
  const lowHumanScore = humanScore < minHumanScore;

  const suspiciousFactors = [];

  if (isTooFast) suspiciousFactors.push('Too fast');
  if (isTooSlow) suspiciousFactors.push('Too slow');
  if (notEnoughMouseMovement) suspiciousFactors.push('Insufficient mouse movement');
  if (lowHumanScore) suspiciousFactors.push('Low human score');

  const passed = suspiciousFactors.length === 0;

  return {
    passed,
    humanScore,
    suspiciousFactors,
    isSuspiciousBot: !passed
  };
}

/**
 * Calculate human score from raw behavioral data
 * This is the server-side calculation that cannot be manipulated by the client
 */
function calculateHumanScore(timeSpent, mouseMovements, mouseClicks, isTouchDevice = false) {
  let score = 0.5; // Base score

  // Validate input
  if (!mouseMovements || !Array.isArray(mouseMovements)) {
    return 0.1; // Very low score for invalid data
  }

  const movementCount = mouseMovements.length;

  // Mouse/Touch movement count analysis (adjusted for touch)
  if (isTouchDevice) {
    // Touch devices have fewer but more intentional movements
    if (movementCount > 15) {
      score += 0.2;
    } else if (movementCount > 5) {
      score += 0.15;
    } else if (movementCount >= 2) {
      score += 0.1;
    } else if (movementCount < 2) {
      score -= 0.2;
    }
  } else {
    // Desktop mouse movements
    if (movementCount > 30) {
      score += 0.2;
    } else if (movementCount > 10) {
      score += 0.1;
    } else if (movementCount < 3) {
      score -= 0.3;
    }
  }

  // Time spent analysis (slightly more lenient for touch)
  const minTime = isTouchDevice ? 1500 : 2000;
  const maxTime = 60000;

  if (timeSpent > minTime && timeSpent < maxTime) {
    score += 0.2; // Sweet spot
  } else if (timeSpent < (isTouchDevice ? 800 : 1000)) {
    score -= 0.4; // Too fast, likely bot
  } else if (timeSpent > 120000) {
    score -= 0.1; // Too slow, suspicious
  }

  // Movement variation analysis
  if (movementCount > 5) {
    const variation = calculateMovementVariation(mouseMovements);
    score += variation * 0.1;
  }

  // Click analysis
  if (mouseClicks > 0 && mouseClicks < 20) {
    score += 0.05; // Reasonable number of clicks
  } else if (mouseClicks > 50) {
    score -= 0.1; // Too many clicks, suspicious
  }

  // Ensure score is between 0 and 1
  return Math.max(0, Math.min(1, score));
}

/**
 * Calculate movement variation to detect natural mouse movement
 * Natural human movement has variation in speed and direction
 */
function calculateMovementVariation(movements) {
  if (!movements || movements.length < 3) {
    return 0;
  }

  let totalDistance = 0;
  let totalTime = 0;
  const speeds = [];

  for (let i = 1; i < movements.length; i++) {
    const dx = movements[i].x - movements[i - 1].x;
    const dy = movements[i].y - movements[i - 1].y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const timeDiff = movements[i].time - movements[i - 1].time;

    totalDistance += distance;
    totalTime += timeDiff;

    if (timeDiff > 0) {
      speeds.push(distance / timeDiff);
    }
  }

  // Calculate speed variance (human movement has natural variation)
  if (speeds.length < 2) {
    return 0.5;
  }

  const avgSpeed = speeds.reduce((a, b) => a + b, 0) / speeds.length;
  const variance = speeds.reduce((acc, speed) => acc + Math.pow(speed - avgSpeed, 2), 0) / speeds.length;

  // Normalize variance to 0-1 range
  const normalizedVariance = Math.min(1, variance / 100);

  return normalizedVariance;
}
