import { tasks } from './tasks.js';
import { TaskRenderers } from './taskRenderers.js';
import { t, detectLanguage } from './i18n.js';

/**
 * EU Politics CAPTCHA v2
 * Supports multiple interactive task types with server-side validation
 */
export class EUCaptcha {
  constructor(containerId, options = {}) {
    this.container = document.getElementById(containerId);
    if (!this.container) {
      throw new Error(`Container #${containerId} not found`);
    }

    // Detect language if not specified
    if (!options.language) {
      detectLanguage();
    }

    // Detect if mobile/touch device
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    // Options
    this.options = {
      onSuccess: options.onSuccess || (() => console.log('CAPTCHA successful!')),
      onFailure: options.onFailure || (() => console.log('CAPTCHA failed!')),
      onDataSent: options.onDataSent || null, // Optional callback for demo purposes
      serverUrl: options.serverUrl || 'http://localhost:3000/verify',
      language: options.language || 'en',
      autoHide: options.autoHide !== undefined ? options.autoHide : true, // Auto-hide on success
      autoHideDelay: options.autoHideDelay || 2000, // Delay before hiding (ms)
      isTouchDevice: isTouchDevice,
      ...options
    };

    // State
    this.currentTask = null;
    this.startTime = null;
    this.mouseMovements = [];
    this.mouseClicks = 0;
    this.userResponse = null;
    this.taskState = {};
    this.verifiedToken = null; // Store signed token from server
    this.challengeToken = null; // Store challenge token for verification

    this.init();
  }

  /**
   * Get the verified token (for form submission)
   */
  getToken() {
    return this.verifiedToken;
  }

  /**
   * Check if CAPTCHA is verified
   */
  isVerified() {
    return this.verifiedToken !== null;
  }

  /**
   * Initialize CAPTCHA
   */
  async init() {
    this.container.className = 'eu-captcha';
    this.startTime = Date.now();
    this.mouseMovements = [];
    this.mouseClicks = 0;
    this.userResponse = null;
    this.taskState = {};
    this.challengeToken = null;
    this.currentTask = null;

    // Request challenge token and task from server
    try {
      await this.requestChallenge();
    } catch (error) {
      console.error('Failed to get challenge token:', error);
      this.showError('Failed to initialize CAPTCHA. Please refresh the page.');
      return;
    }

    this.render();
    this.attachGlobalEventListeners();
  }

  /**
   * Request challenge token from server
   * Server now selects the task and returns taskId/taskType
   */
  async requestChallenge() {
    const serverUrl = this.options.serverUrl.replace('/verify', '/start-task');

    const response = await fetch(serverUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({})
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();
    this.challengeToken = data.challenge;

    // Server tells us which task to use
    const taskId = data.taskId;

    // Find the task in our local tasks array
    this.currentTask = tasks.find(t => t.id === taskId);

    if (!this.currentTask) {
      throw new Error(`Task ${taskId} not found`);
    }
  }

  /**
   * Show error message
   */
  showError(messageOrKey) {
    // Try to translate if it looks like a key
    const message = t(messageOrKey) !== messageOrKey ? t(messageOrKey) : messageOrKey;

    this.container.innerHTML = `
      <div class="eu-captcha-result failure">
        <div class="result-icon">❌</div>
        <h4>${t('failure')}</h4>
        <p>${message}</p>
      </div>
    `;
  }

  /**
   * Render CAPTCHA UI based on task type
   */
  render() {
    const renderer = TaskRenderers[this.currentTask.type];

    if (!renderer) {
      console.error(`No renderer found for task type: ${this.currentTask.type}`);
      return;
    }

    this.container.innerHTML = `
      <div class="eu-captcha-header">
        <div class="eu-flag">🇪🇺</div>
        <div class="eu-captcha-header-text">
          <h3>${t('title')}</h3>
          <p class="eu-captcha-subtitle">${t('subtitle')}</p>
        </div>
      </div>

      <div class="eu-captcha-task-container">
        <div class="task-title">${this.currentTask.title || 'Task'}</div>
        ${this.currentTask.description ? `<div class="task-description">${this.currentTask.description}</div>` : ''}
        ${renderer.render(this.currentTask, this)}
      </div>

      <div class="eu-captcha-footer">
        <small>🔒 ${t('footer')}</small>
      </div>
    `;

    // Attach task-specific event listeners
    if (renderer.attachListeners) {
      renderer.attachListeners(this.currentTask, this);
    }
  }

  /**
   * Attach global event listeners (mouse tracking)
   */
  attachGlobalEventListeners() {
    // Mouse movement tracking
    const mouseMoveHandler = (e) => {
      this.mouseMovements.push({
        x: e.clientX,
        y: e.clientY,
        time: Date.now() - this.startTime
      });
    };

    this.container.addEventListener('mousemove', mouseMoveHandler);

    // Touch movement tracking (for mobile)
    const touchMoveHandler = (e) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        this.mouseMovements.push({
          x: touch.clientX,
          y: touch.clientY,
          time: Date.now() - this.startTime
        });
      }
    };

    this.container.addEventListener('touchmove', touchMoveHandler);

    // Click tracking
    const clickHandler = () => {
      this.mouseClicks++;
    };

    this.container.addEventListener('click', clickHandler);

    // Touch tap tracking
    const touchEndHandler = () => {
      this.mouseClicks++;
    };

    this.container.addEventListener('touchend', touchEndHandler);

    // Store handlers for cleanup
    this._mouseMoveHandler = mouseMoveHandler;
    this._touchMoveHandler = touchMoveHandler;
    this._clickHandler = clickHandler;
    this._touchEndHandler = touchEndHandler;
  }

  /**
   * Submit user response for verification
   */
  async submitResponse(response) {
    this.userResponse = response;
    const timeSpent = Date.now() - this.startTime;

    // Show loading state
    this.showLoading();

    // Check if we have a challenge token
    if (!this.challengeToken) {
      this.showResult({
        passed: false,
        error: 'No challenge token',
        message: 'Security validation failed. Please refresh the page.',
        messageKey: null
      });
      return;
    }

    try {
      // Prepare data to send
      // NOTE: taskId and taskType are NOT sent - server gets them from challenge token
      const dataToSend = {
        userResponse: response,
        timeSpent,
        mouseMovements: this.mouseMovements, // Send all movement data
        mouseClicks: this.mouseClicks,
        challenge: this.challengeToken, // Server will extract taskId/taskType from this
        isTouchDevice: this.options.isTouchDevice // Send device type for adjusted thresholds
        // Server will calculate humanScore from raw data
      };

      // Call onDataSent callback if provided (for demo purposes)
      if (this.options.onDataSent) {
        this.options.onDataSent(dataToSend);
      }

      // Send raw data to server for analysis and verification
      const result = await this.verifyOnServer(dataToSend);

      this.showResult(result);
    } catch (error) {
      console.error('Verification error:', error);
      this.showResult({
        passed: false,
        error: 'Server verification failed',
        message: error.message,
        messageKey: null
      });
    }
  }

  /**
   * Verify on server
   */
  async verifyOnServer(data) {
    const response = await fetch(this.options.serverUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    return await response.json();
  }

  /**
   * Calculate human score based on mouse behavior
   */
  calculateHumanScore(timeSpent) {
    let score = 0.5;

    // Mouse movements
    const movementCount = this.mouseMovements.length;
    if (movementCount > 30) score += 0.2;
    else if (movementCount > 10) score += 0.1;
    else if (movementCount < 3) score -= 0.3;

    // Time spent
    if (timeSpent > 2000 && timeSpent < 60000) score += 0.2;
    else if (timeSpent < 1000) score -= 0.4;
    else if (timeSpent > 120000) score -= 0.1;

    // Movement variation
    if (movementCount > 5) {
      const variation = this.calculateMovementVariation();
      score += variation * 0.1;
    }

    return Math.max(0, Math.min(1, score));
  }

  /**
   * Calculate movement variation
   */
  calculateMovementVariation() {
    if (this.mouseMovements.length < 3) return 0;

    const movements = this.mouseMovements;
    let totalChange = 0;

    for (let i = 1; i < movements.length; i++) {
      const dx = movements[i].x - movements[i - 1].x;
      const dy = movements[i].y - movements[i - 1].y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      totalChange += distance;
    }

    return Math.min(1, totalChange / 1000);
  }

  /**
   * Show loading state
   */
  showLoading() {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'eu-captcha-loading';
    loadingDiv.innerHTML = `
      <div class="spinner"></div>
      <p>${t('verifying')}</p>
    `;
    this.container.appendChild(loadingDiv);
  }

  /**
   * Show result
   */
  showResult(result) {
    // Remove loading
    const loading = this.container.querySelector('.eu-captcha-loading');
    if (loading) loading.remove();

    const resultDiv = document.createElement('div');
    resultDiv.className = `eu-captcha-result ${result.passed ? 'success' : 'failure'}`;

    if (result.passed) {
      // Store the verified token
      this.verifiedToken = result.token;

      // Translate message if messageKey is provided
      const message = result.messageKey ? t(result.messageKey) : (result.message || t('successMessage'));

      resultDiv.innerHTML = `
        <div class="result-icon">✅</div>
        <h4>${t('success')}</h4>
        <p>${message}</p>
        <small>${t('humanScore')}: ${(result.humanScore * 100).toFixed(0)}%</small>
        ${this.formatCorrectAnswer(result)}
      `;
      this.options.onSuccess(result);

      // Auto-hide task area after delay (keep success message visible)
      if (this.options.autoHide) {
        setTimeout(() => {
          // Always hide only the task container, not the entire CAPTCHA
          const taskContainer = this.container.querySelector('.eu-captcha-task-container');
          if (taskContainer) {
            taskContainer.style.display = 'none';
          }
        }, this.options.autoHideDelay);
      }
    } else {
      // Translate message if messageKey is provided
      const message = result.messageKey ? t(result.messageKey) : (result.message || t('failureMessage'));

      resultDiv.innerHTML = `
        <div class="result-icon">❌</div>
        <h4>${t('failure')}</h4>
        <p>${message}</p>
        ${this.formatCorrectAnswer(result)}
        <button class="retry-button">${t('tryAgain')}</button>
      `;

      const retryBtn = resultDiv.querySelector('.retry-button');
      retryBtn.addEventListener('click', () => {
        this.reset();
      });

      this.options.onFailure(result);
    }

    this.container.appendChild(resultDiv);
  }

  /**
   * Format correct answer display
   */
  formatCorrectAnswer(result) {
    if (!result.correctAnswer) return '';

    const { correctAnswer, userResponse, isCorrect } = result;
    let html = '<div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.3);">';

    // Show correct answer based on type
    switch (correctAnswer.type) {
      case 'single':
        // For multiple-choice or spot-the-worker
        if (correctAnswer.correctOption !== undefined) {
          const correctText = this.currentTask.options?.[correctAnswer.correctOption];
          if (correctText) {
            html += `<small style="display: block; margin-top: 6px;"><strong>${t('correctAnswerLabel')}:</strong> ${correctText}</small>`;
          }
          if (!isCorrect && userResponse && userResponse.selectedOption !== undefined) {
            const userText = this.currentTask.options?.[userResponse.selectedOption];
            if (userText) {
              html += `<small style="display: block; margin-top: 4px; opacity: 0.8;">${t('yourAnswerLabel')}: ${userText}</small>`;
            }
          }
        } else if (correctAnswer.correctId !== undefined) {
          // For spot-the-worker
          const correctPolitician = this.currentTask.politicians?.find(p => p.id === correctAnswer.correctId);
          if (correctPolitician) {
            html += `<small style="display: block; margin-top: 6px;"><strong>${t('correctAnswerLabel')}:</strong> ${correctPolitician.name}</small>`;
          }
        }
        break;

      case 'multiple':
        if (correctAnswer.correctIds && correctAnswer.correctIds.length > 0) {
          html += `<small style="display: block; margin-top: 6px;"><strong>${t('correctAnswersLabel')}:</strong></small>`;
          html += '<ul style="margin: 4px 0; padding-left: 20px; font-size: 11px;">';

          // Lookup items from currentTask based on task type
          correctAnswer.correctIds.forEach(id => {
            let item, text;

            if (this.currentTask.messages) {
              // delete-sms task
              item = this.currentTask.messages.find(m => m.id === id);
              text = item ? item.text : null;
            } else if (this.currentTask.deals) {
              // lobby-deals task
              item = this.currentTask.deals.find(d => d.id === id);
              text = item ? item.offer : null;
            } else if (this.currentTask.expenses) {
              // expense-check task
              item = this.currentTask.expenses.find(e => e.id === id);
              text = item ? item.item : null;
            }

            if (text) {
              html += `<li>${text}</li>`;
            }
          });
          html += '</ul>';
        }
        break;

      case 'action':
        // For drag-truck tasks
        if (this.currentTask.startLocation && this.currentTask.endLocation) {
          html += `<small style="display: block; margin-top: 6px;"><strong>${t('correctActionLabel')}:</strong> ${this.currentTask.startLocation} → ${this.currentTask.endLocation}</small>`;
        }
        break;
    }

    html += '</div>';
    return html;
  }

  /**
   * Reset CAPTCHA
   */
  async reset() {
    this.verifiedToken = null;
    this.challengeToken = null;
    await this.init();
  }

  /**
   * Destroy CAPTCHA
   */
  destroy() {
    this.container.removeEventListener('mousemove', this._mouseMoveHandler);
    this.container.removeEventListener('touchmove', this._touchMoveHandler);
    this.container.removeEventListener('click', this._clickHandler);
    this.container.removeEventListener('touchend', this._touchEndHandler);
    this.container.innerHTML = '';
    this.container.className = '';
  }
}
