// Language Smart Recall (FINAL)

import LanguageMemory from "../live/language.memory.js";
import LanguageArchive from "../archive/language.archive.js";
import LanguageCache from "../cache/language.cache.js";

const LanguageRecall = {
    init() {
        LanguageMemory.init();
        const lang = LanguageMemory.get();
        LanguageCache.set(lang);
        LanguageArchive.saveHistory(lang);
    },

    get() {
        return LanguageCache.get() || LanguageMemory.get();
    },

    set(lang) {
        LanguageMemory.set(lang);
        LanguageCache.set(lang);
        LanguageArchive.saveHistory(lang);
    },

    toggle() {
        const next = LanguageMemory.toggle();
        LanguageCache.set(next);
        LanguageArchive.saveHistory(next);
        return next;
    }
};

export default LanguageRecall;
