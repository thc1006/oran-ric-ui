/**
 * Stat Card Component
 * Version: 2.0.0
 * Reusable statistic card for dashboards
 */

class StatCard {
    /**
     * Create a stat card element
     * @param {Object} options - Card options
     * @param {string} options.title - Card title
     * @param {string|number} options.value - Main value
     * @param {string} options.icon - Material icon name
     * @param {string} options.color - Icon color (CSS color or variable)
     * @param {string} options.subtitle - Optional subtitle
     * @returns {HTMLElement} Card element
     */
    static create(options) {
        const {
            title,
            value,
            icon,
            color = 'var(--oran-primary)',
            subtitle
        } = options;

        const card = document.createElement('div');
        card.className = 'oran-card stat-card';

        card.innerHTML = `
            <div class="stat-icon material-icons" style="color: ${color};">${icon}</div>
            <div class="stat-value">${value}</div>
            <div class="stat-label">${title}</div>
            ${subtitle ? `<div class="stat-subtitle">${subtitle}</div>` : ''}
        `;

        return card;
    }

    /**
     * Update card value
     * @param {HTMLElement} card - Card element
     * @param {string|number} newValue - New value
     */
    static updateValue(card, newValue) {
        const valueElement = card.querySelector('.stat-value');
        if (valueElement) {
            valueElement.textContent = newValue;
        }
    }

    /**
     * Create a grid of stat cards
     * @param {Array<Object>} cards - Array of card options
     * @param {number} columns - Number of columns (default: 4)
     * @returns {HTMLElement} Container element
     */
    static createGrid(cards, columns = 4) {
        const container = document.createElement('div');
        container.className = 'row';

        cards.forEach(cardOptions => {
            const col = document.createElement('div');
            col.className = `col-md-${12 / columns}`;
            col.appendChild(this.create(cardOptions));
            container.appendChild(col);
        });

        return container;
    }
}

// Export for Node.js and browser
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StatCard;
}
