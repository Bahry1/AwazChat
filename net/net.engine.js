// net/net.engine.js

const NetEngine = {
    _isOnline: navigator.onLine,
    _listeners: {
        online: [],
        offline: [],
        change: []
    },

    init() {
        window.addEventListener("online", () => {
            this._setStatus(true);
        });

        window.addEventListener("offline", () => {
            this._setStatus(false);
        });

        // شروع اولیه
        this._setStatus(this._isOnline);
    },

    _setStatus(isOnline) {
        if (this._isOnline === isOnline) return;
        this._isOnline = isOnline;

        const type = isOnline ? "online" : "offline";
        this._emit(type, this._isOnline);
        this._emit("change", this._isOnline);
    },

    on(event, callback) {
        if (!this._listeners[event]) return;
        this._listeners[event].push(callback);
    },

    _emit(event, payload) {
        if (!this._listeners[event]) return;
        this._listeners[event].forEach(fn => {
            try { fn(payload); } catch (e) {}
        });
    },

    isOnline() {
        return this._isOnline;
    }
};

export default NetEngine;
