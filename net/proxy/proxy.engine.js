// Proxy / Fallback Engine (FINAL & CLEAN)

const ProxyEngine = {
    proxies: [
        "https://server1.example.com",
        "https://server2.example.com",
        "https://backup.example.com"
    ],

    current: 0,

    getActive() {
        return this.proxies[this.current];
    },

    next() {
        this.current++;
        if (this.current >= this.proxies.length) {
            this.current = 0;
        }
        return this.getActive();
    },

    failover() {
        return this.next();
    }
};

export default ProxyEngine;
