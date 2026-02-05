// Language Archive Storage (FINAL)

const LanguageArchive = {
    key: "awaz_lang_archive",

    saveHistory(lang) {
        try {
            const list = JSON.parse(localStorage.getItem(this.key)) || [];
            list.push({
                lang,
                time: Date.now()
            });
            localStorage.setItem(this.key, JSON.stringify(list));
        } catch (e) {}
    },

    getHistory() {
        try {
            return JSON.parse(localStorage.getItem(this.key)) || [];
        } catch (e) {
            return [];
        }
    }
};

export default LanguageArchive;
