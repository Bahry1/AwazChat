// AwazChat Theme Engine (FINAL LEVEL)

const ThemeEngine = {
    key: "awaz_theme",

    themes: {
        light: {
            name: "light",
            background: "#FFFFFF",
            text: "#000000",
            header: "#F5F5F5",
            bubble_out: "#DCF8C6",
            bubble_in: "#FFFFFF",
            accent: "#0088FF"
        },

        dark: {
            name: "dark",
            background: "#0D0D0D",
            text: "#FFFFFF",
            header: "#1A1A1A",
            bubble_out: "#1F2C34",
            bubble_in: "#121212",
            accent: "#4DA3FF"
        }
    },

    state: {
        current: "dark",
        customAccent: null,
        customBackground: null
    },

    init() {
        try {
            const saved = JSON.parse(localStorage.getItem(this.key));
            if (saved) {
                this.state = saved;
            } else {
                this.save();
            }
        } catch (e) {
            this.save();
        }
    },

    save() {
        try {
            localStorage.setItem(this.key, JSON.stringify(this.state));
        } catch (e) {}
    },

    setTheme(name) {
        if (!this.themes[name]) return false;
        this.state.current = name;
        this.save();
        return true;
    },

    setAccent(color) {
        this.state.customAccent = color;
        this.save();
    },

    setBackground(color) {
        this.state.customBackground = color;
        this.save();
    },

    getActive() {
        const base = this.themes[this.state.current];
        return {
            ...base,
            accent: this.state.customAccent || base.accent,
            background: this.state.customBackground || base.background
        };
    }
};

export default ThemeEngine;
