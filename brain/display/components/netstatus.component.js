// brain/display/components/netstatus.component.js

const NetStatusComponent = {
    title: null,

    init() {
        // صبر می‌کنیم تا صفحه chatlist لود شود
        setTimeout(() => {
            this.title = document.querySelector(".app-title");
            if (!this.title) return;

            this._injectStyles();
            this._animate();
        }, 500);
    },

    _injectStyles() {
        const style = document.createElement("style");
        style.innerHTML = `
            .app-title {
                transition: 0.45s ease;
                opacity: 1;
            }

            .app-title.fade-out {
                opacity: 0;
            }

            .app-title.down {
                transform: translate(-50%, 40px);
            }
        `;
        document.head.appendChild(style);
    },

    _animate() {
        // 1) محو شدن
        setTimeout(() => {
            this.title.classList.add("fade-out");
        }, 1000);

        // 2) پایین رفتن
        setTimeout(() => {
            this.title.classList.add("down");
        }, 1800);

        // 3) ظاهر شدن دوباره
        setTimeout(() => {
            this.title.classList.remove("fade-out");
        }, 2600);

        // 4) برگشتن بالا
        setTimeout(() => {
            this.title.classList.remove("down");
        }, 3400);
    }
};

export default NetStatusComponent;
