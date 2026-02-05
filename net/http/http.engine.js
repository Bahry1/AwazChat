// HTTP Engine (FINAL & CLEAN)

const HttpEngine = {
    async get(url) {
        try {
            const res = await fetch(url);
            return await res.json();
        } catch (e) {
            return { error: true, message: e.message };
        }
    },

    async post(url, data = {}) {
        try {
            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });
            return await res.json();
        } catch (e) {
            return { error: true, message: e.message };
        }
    }
};

export default HttpEngine;
