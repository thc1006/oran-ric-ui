/**
 * Status Badge Component
 * Version: 2.0.0
 * Reusable status badge for showing component states
 */

class StatusBadge {
    /**
     * Create a status badge element
     * @param {string} status - Status type: 'running', 'pending', 'error', 'unknown'
     * @param {string} text - Display text
     * @returns {HTMLElement} Badge element
     */
    static create(status, text) {
        const badge = document.createElement('span');
        badge.className = `status-badge status-${status.toLowerCase()}`;
        badge.textContent = text || status;

        return badge;
    }

    /**
     * Create a Kubernetes pod status badge
     * @param {string} phase - Pod phase (Running, Pending, Failed, etc.)
     * @returns {HTMLElement} Badge element
     */
    static forPodPhase(phase) {
        const statusMap = {
            'Running': 'running',
            'Pending': 'pending',
            'Failed': 'error',
            'Succeeded': 'running',
            'Unknown': 'unknown'
        };

        const status = statusMap[phase] || 'unknown';
        return this.create(status, phase);
    }

    /**
     * Create a signal quality badge
     * @param {number} value - Signal value (RSRP or SINR)
     * @param {string} type - Signal type: 'rsrp' or 'sinr'
     * @returns {HTMLElement} Badge element
     */
    static forSignalQuality(value, type) {
        let quality, text;

        if (type === 'rsrp') {
            if (value > -80) {
                quality = 'excellent';
                text = 'Excellent';
            } else if (value > -90) {
                quality = 'good';
                text = 'Good';
            } else if (value > -100) {
                quality = 'fair';
                text = 'Fair';
            } else {
                quality = 'poor';
                text = 'Poor';
            }
        } else if (type === 'sinr') {
            if (value > 20) {
                quality = 'excellent';
                text = 'Excellent';
            } else if (value > 13) {
                quality = 'good';
                text = 'Good';
            } else if (value > 0) {
                quality = 'fair';
                text = 'Fair';
            } else {
                quality = 'poor';
                text = 'Poor';
            }
        } else {
            quality = 'unknown';
            text = 'Unknown';
        }

        const badge = document.createElement('span');
        badge.className = `signal-quality-badge signal-${quality}`;
        badge.textContent = text;

        return badge;
    }
}

// Export for Node.js and browser
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StatusBadge;
}
