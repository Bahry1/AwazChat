// Text Message Engine (FINAL & CLEAN)

const TextEngine = {
    messages: [],

    send(text) {
        if (!text || text.trim() === "") return false;

        const msg = {
            id: Date.now(),
            type: "text",
            text,
            time: Date.now()
        };

        this.messages.push(msg);
        return msg;
    },

    receive(text) {
        if (!text) return false;

        const msg = {
            id: Date.now(),
            type: "text",
            text,
            time: Date.now(),
            incoming: true
        };

        this.messages.push(msg);
        return msg;
    },

    getAll() {
        return this.messages;
    }
};

export default TextEngine;
