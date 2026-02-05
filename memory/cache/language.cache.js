// Language Cache (FINAL)

const LanguageCache = {
    cached: null,

    set(lang) {
        this.cached = lang;
    },

    get() {
        return this.cached;
    },

    clear() {
        this.cached = null;
    }
};

export default LanguageCache;
