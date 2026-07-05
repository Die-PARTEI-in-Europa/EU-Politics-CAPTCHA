/**
 * Task Renderers
 * Defines how each task type is rendered and handles user interactions
 */

import { t } from './i18n.js';

export const TaskRenderers = {
  /**
   * Multiple Choice Task
   */
  'multiple-choice': {
    render(task) {
      return `
        <div class="task-question">
          <p>${task.question}</p>
        </div>
        <div class="task-options">
          ${task.options.map((option, index) => `
            <button class="task-option" data-index="${index}">
              ${option}
            </button>
          `).join('')}
        </div>
      `;
    },

    attachListeners(task, captcha) {
      const buttons = captcha.container.querySelectorAll('.task-option');
      buttons.forEach((button, index) => {
        button.addEventListener('click', () => {
          buttons.forEach(btn => btn.disabled = true);
          button.classList.add('selected');
          captcha.submitResponse({ selectedOption: index });
        });
      });
    }
  },

  /**
   * Delete SMS Task (von der Leyen)
   */
  'delete-sms': {
    render(task) {
      return `
        <div class="task-instruction">${task.instruction}</div>
        <div class="sms-messages">
          ${task.messages.map(msg => `
            <div class="sms-message" data-id="${msg.id}" data-should-delete="${msg.shouldDelete}">
              <div class="sms-header">
                <strong>${msg.from}</strong>
                <span class="sms-delete-icon">🗑️</span>
              </div>
              <div class="sms-body">${msg.text}</div>
            </div>
          `).join('')}
        </div>
        <button class="submit-button" style="margin-top: 16px;">${t('done')}</button>
      `;
    },

    attachListeners(task, captcha) {
      const messages = captcha.container.querySelectorAll('.sms-message');
      const deletedIds = new Set();

      messages.forEach(msg => {
        msg.addEventListener('click', () => {
          const id = parseInt(msg.dataset.id);
          if (msg.classList.contains('deleted')) {
            msg.classList.remove('deleted');
            deletedIds.delete(id);
          } else {
            msg.classList.add('deleted');
            deletedIds.add(id);
          }
        });
      });

      const submitBtn = captcha.container.querySelector('.submit-button');
      submitBtn.addEventListener('click', () => {
        submitBtn.disabled = true;
        captcha.submitResponse({ deletedMessages: Array.from(deletedIds) });
      });
    }
  },

  /**
   * Lobby Deals Task
   */
  'lobby-deals': {
    render(task) {
      return `
        <div class="task-instruction">${task.instruction}</div>
        <div class="lobby-deals">
          ${task.deals.map(deal => `
            <div class="lobby-deal" data-id="${deal.id}">
              <div class="deal-header">
                <strong>${deal.from}</strong>
              </div>
              <div class="deal-offer">${deal.offer}</div>
              <div class="deal-buttons">
                <button class="accept-btn" data-id="${deal.id}">✅ ${t('accept')}</button>
                <button class="reject-btn" data-id="${deal.id}">❌ ${t('reject')}</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    },

    attachListeners(task, captcha) {
      const acceptedIds = new Set();
      const deals = captcha.container.querySelectorAll('.lobby-deal');

      deals.forEach(deal => {
        const id = parseInt(deal.dataset.id);
        const acceptBtn = deal.querySelector('.accept-btn');
        const rejectBtn = deal.querySelector('.reject-btn');

        acceptBtn.addEventListener('click', () => {
          acceptBtn.disabled = true;
          rejectBtn.disabled = true;
          deal.classList.add('accepted');
          acceptedIds.add(id);
          checkIfAllAnswered();
        });

        rejectBtn.addEventListener('click', () => {
          acceptBtn.disabled = true;
          rejectBtn.disabled = true;
          deal.classList.add('rejected');
          checkIfAllAnswered();
        });
      });

      function checkIfAllAnswered() {
        const allAnswered = Array.from(deals).every(deal =>
          deal.classList.contains('accepted') || deal.classList.contains('rejected')
        );

        if (allAnswered) {
          setTimeout(() => {
            captcha.submitResponse({ acceptedDeals: Array.from(acceptedIds) });
          }, 500);
        }
      }
    }
  },

  /**
   * Drag Truck Task (Strasbourg Shuffle)
   */
  'drag-truck': {
    render(task) {
      return `
        <div class="task-instruction">${task.instruction}</div>
        <div class="drag-task-container">
          <div class="city-container" data-city="Brussels">
            <div class="city-label">${task.startLocation}</div>
            <div class="truck" draggable="true" style="touch-action: none; user-select: none; -webkit-user-select: none;">🚚</div>
          </div>
          <div class="arrow">→</div>
          <div class="city-container drop-zone" data-city="Strasbourg">
            <div class="city-label">${task.endLocation}</div>
          </div>
        </div>
      `;
    },

    attachListeners(task, captcha) {
      const truck = captcha.container.querySelector('.truck');
      const dropZone = captcha.container.querySelector('.drop-zone');
      let completed = false;

      // Desktop drag-and-drop
      truck.addEventListener('dragstart', (e) => {
        e.dataTransfer.effectAllowed = 'move';
        truck.classList.add('dragging');
      });

      truck.addEventListener('dragend', () => {
        truck.classList.remove('dragging');
      });

      dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('drag-over');
      });

      dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('drag-over');
      });

      dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-over');

        if (!completed) {
          dropZone.appendChild(truck);
          truck.draggable = false;
          completed = true;

          setTimeout(() => {
            captcha.submitResponse({
              truckMoved: true,
              from: task.startLocation,
              to: task.endLocation
            });
          }, 500);
        }
      });

      // Touch support for mobile - simplified tap-to-move
      let truckSelected = false;

      // Make truck tappable on mobile
      truck.addEventListener('touchstart', (e) => {
        if (completed) return;
        e.preventDefault();
        e.stopPropagation();

        if (!truckSelected) {
          // First tap: select the truck
          truck.classList.add('selected-truck');
          truckSelected = true;
        }
      }, { passive: false });

      // Make drop zone tappable
      dropZone.addEventListener('touchstart', (e) => {
        if (completed) return;
        e.preventDefault();
        e.stopPropagation();

        if (truckSelected) {
          // Second tap: move truck to drop zone
          truck.classList.remove('selected-truck');
          dropZone.classList.add('drop-success');
          dropZone.appendChild(truck);
          truck.draggable = false;
          completed = true;
          truckSelected = false;

          setTimeout(() => {
            captcha.submitResponse({
              truckMoved: true,
              from: task.startLocation,
              to: task.endLocation
            });
          }, 500);
        }
      }, { passive: false });
    }
  },

  /**
   * Expense Check Task
   */
  'expense-check': {
    render(task) {
      return `
        <div class="task-instruction">${task.instruction}</div>
        <div class="expense-list">
          ${task.expenses.map(expense => `
            <div class="expense-item" data-id="${expense.id}">
              <label>
                <input type="checkbox" data-id="${expense.id}">
                <span>${expense.item}</span>
              </label>
            </div>
          `).join('')}
        </div>
        <button class="submit-button" style="margin-top: 16px;">${t('submit')}</button>
      `;
    },

    attachListeners(task, captcha) {
      const submitBtn = captcha.container.querySelector('.submit-button');

      submitBtn.addEventListener('click', () => {
        const checkboxes = captcha.container.querySelectorAll('input[type="checkbox"]');
        const selectedIds = Array.from(checkboxes)
          .filter(cb => cb.checked)
          .map(cb => parseInt(cb.dataset.id));

        submitBtn.disabled = true;
        captcha.submitResponse({ selectedExpenses: selectedIds });
      });
    }
  },

  /**
   * Spot the Worker Task
   */
  'spot-the-worker': {
    render(task) {
      return `
        <div class="task-instruction">${task.instruction}</div>
        <div class="politicians-grid">
          ${task.politicians.map(pol => `
            <div class="politician-card" data-id="${pol.id}">
              <div class="politician-icon">${pol.image}</div>
              <div class="politician-name">${pol.name}</div>
            </div>
          `).join('')}
        </div>
      `;
    },

    attachListeners(task, captcha) {
      const cards = captcha.container.querySelectorAll('.politician-card');

      cards.forEach(card => {
        card.addEventListener('click', () => {
          const selectedId = parseInt(card.dataset.id);
          cards.forEach(c => c.classList.add('disabled'));
          card.classList.add('selected');

          setTimeout(() => {
            captcha.submitResponse({ selectedPolitician: selectedId });
          }, 300);
        });
      });
    }
  }
};
