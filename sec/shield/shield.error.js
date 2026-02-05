// Security Shield + Error Handler - FINAL

const Shield = {
    errors: [],

    logError(source, message, extra = null) {
        const item = {
            time: Date.now(),
            source,
            message,
            extra
        };
        this.errors.push(item);
        console.error("[Shield]", item);
    },

    getErrors() {
        return this.errors;
    },

    clearErrors() {
        this.errors = [];
    },

    guard(fn, source = "unknown") {
        try {
            return fn();
        } catch (e) {
            this.logError(source, e.message || "Unknown error", e);
            return null;
        }
    }
};

export default Shield;
