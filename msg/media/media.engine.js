// Media Message Engine (Image / Video) - FINAL & CLEAN

const MediaEngine = {
    medias: [],

    send(url, kind = "image") {
        if (!url) return false;

        const msg = {
            id: Date.now(),
            type: "media",
            kind,   // image | video
            url,
            time: Date.now()
        };

        this.medias.push(msg);
        return msg;
    },

    receive(url, kind = "image") {
        if (!url) return false;

        const msg = {
            id: Date.now(),
            type: "media",
            kind,
            url,
            time: Date.now(),
            incoming: true
        };

        this.medias.push(msg);
        return msg;
    },

    getAll() {
        return this.medias;
    }
};

export default MediaEngine;
