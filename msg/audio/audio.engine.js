// Audio Message Engine (FINAL & CLEAN)

const AudioEngine = {
    audios: [],

    send(url, duration = 0) {
        if (!url) return false;

        const msg = {
            id: Date.now(),
            type: "audio",
            url,
            duration,
            time: Date.now()
        };

        this.audios.push(msg);
        return msg;
    },

    receive(url, duration = 0) {
        if (!url) return false;

        const msg = {
            id: Date.now(),
            type: "audio",
            url,
            duration,
            time: Date.now(),
            incoming: true
        };

        this.audios.push(msg);
        return msg;
    },

    getAll() {
        return this.audios;
    }
};

export default AudioEngine;
