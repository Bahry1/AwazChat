// RealTime Engine (WebSocket Simulation) - FINAL & CLEAN

const RealTimeEngine = {
    socket: null,
    connected: false,
    listeners: {},

    connect(url) {
        try {
            this.socket = new WebSocket(url);

            this.socket.onopen = () => {
                this.connected = true;
            };

            this.socket.onmessage = (event) => {
                const data = JSON.parse(event.data);
                if (this.listeners[data.type]) {
                    this.listeners[data.type](data.payload);
                }
            };

            this.socket.onclose = () => {
                this.connected = false;
            };

        } catch (e) {
            this.connected = false;
        }
    },

    send(type, payload) {
        if (!this.connected) return false;

        const msg = JSON.stringify({ type, payload });
        this.socket.send(msg);
        return true;
    },

    on(type, callback) {
        this.listeners[type] = callback;
    }
};

export default RealTimeEngine;
