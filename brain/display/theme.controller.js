// Theme Controller (FINAL LEVEL)

import ThemeEngine from "../tools/theme.engine.js";

const ThemeController = {
    active: null,

    init() {
        ThemeEngine.init();
        this.active = ThemeEngine.getActive();
        this.apply();
    },

    apply() {
        if (!this.active) return;

        document.documentElement.style.setProperty("--bg", this.active.background);
        document.documentElement.style.setProperty("--text", this.active.text);
        document.documentElement.style.setProperty("--header", this.active.header);
        document.documentElement.style.setProperty("--bubble-out", this.active.bubble_out);
        document.documentElement.style.setProperty("--bubble-in", this.active.bubble_in);
        document.documentElement.style.setProperty("--accent", this.active.accent);
    },

    setTheme(name) {
        ThemeEngine.setTheme(name);
        this.active = ThemeEngine.getActive();
        this.apply();
    },

    setAccent(color) {
        ThemeEngine.setAccent(color);
        this.active = ThemeEngine.getActive();
        this.apply();
    },

    setBackground(color) {
        ThemeEngine.setBackground(color);
        this.active = ThemeEngine.getActive();
        this.apply();
    },

    get() {
        return this.active;
    }
};

export default ThemeController;
