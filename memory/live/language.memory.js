// Language Live Memory (FINAL)

const LanguageMemory = {
    key: "awaz_lang",

    state: {
        current: "fa"
    },

    init() {
        try {
            const saved = localStorage.getItem(this.key);
            this.state.current = saved ? saved : "fa";
        } catch (e) {
            this.state.current = "fa";
        }
    },

    set(lang) {
        this.state.current = lang;
        try {
            localStorage.setItem(this.key, lang);
        } catch (e) {}
    },

    get() {
        return this.state.current;
    },

    toggle() {
        const next = this.state.current === "fa" ? "en" : "fa";
        this.set(next);
        return next;
    },

    isRTL() {
        return this.state.current === "fa";
    }
};

export default LanguageMemory;
