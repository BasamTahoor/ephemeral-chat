// BehaviorMetrics.js

class BehaviorMetrics {
    constructor() {
        this.metrics = {};
    }

    trackEvent(eventName, details) {
        if (!this.metrics[eventName]) {
            this.metrics[eventName] = [];
        }
        this.metrics[eventName].push({
            timestamp: new Date().toISOString(),
            details: details
        });
    }

    getMetrics() {
        return this.metrics;
    }

    resetMetrics() {
        this.metrics = {};
    }
}

module.exports = BehaviorMetrics;
