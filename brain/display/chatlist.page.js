// Chat List Page (FINAL LEVEL)

import NavEngine from "../tools/nav.engine.js";

const ChatListPage = () => {

    // شروع چرخه انیمیشن
    setTimeout(() => {
        window.dispatchEvent(new Event("awaz-animation-loop"));
    }, 50);

    return `
        <div class="chatlist-page">

            <!-- HEADER -->
            <div class="chatlist-header"
                 style="position: relative; height: 55px; display: flex; align-items: center;">

                <!-- Search -->
                <div class="search-btn" onclick="toggleSearch()"
                     style="position: absolute; left: 15px; top: 50%; transform: translateY(-50%); font-size: 22px; cursor: pointer;">
                    🔍
                </div>

                <!-- Title -->
                <div id="awazTitle" class="app-title"
                     style="position: absolute; left: 50%; top: 50%;
                            transform: translate(-50%, -50%);
                            font-size: 20px; font-weight: bold; color: #ff5722;">
                    Awaz Chat
                </div>

                <!-- Animation Container -->
                <div id="awazAnim"
                     style="position: absolute; left: 50%; top: 50%;
                            transform: translate(-50%, -50%);
                            width: 20px; height: 20px; display: none;">
                </div>

                <!-- Menu -->
                <div class="menu-btn" onclick="Drawer.open()"
                     style="position: absolute; right: 15px; top: 50%; transform: translateY(-50%);
                            font-size: 24px; cursor: pointer;">
                    ☰
                </div>

            </div>

            <!-- SEARCH BAR -->
            <div id="searchBar" class="search-bar">
                <input type="text" placeholder="جستجو..." oninput="doSearch(this)">
            </div>

            <!-- CHAT LIST -->
            <div class="chat-list">

                <div class="chat-item" onclick="openChat('Ali')">
                    <div class="avatar">A</div>
                    <div class="info">
                        <div class="name">Ali</div>
                        <div class="last">سلام، خوبی؟</div>
                    </div>
                    <div class="time">12:30</div>
                </div>

                <div class="chat-item" onclick="openChat('Sara')">
                    <div class="avatar">S</div>
                    <div class="info">
                        <div class="name">Sara</div>
                        <div class="last">باشه بعداً حرف می‌زنیم</div>
                    </div>
                    <div class="time">09:10</div>
                </div>

            </div>

        </div>
    `;
};

// ------------------------------
// GLOBAL FUNCTIONS
// ------------------------------

window.openChat = function(name) {
    NavEngine.go("chat", { user: name });
};

window.toggleSearch = function() {
    const bar = document.getElementById("searchBar");
    if (bar) bar.classList.toggle("open");
};

window.doSearch = function(text) {
    console.log("search:", text);
};

export default ChatListPage;


// ------------------------------
// ⭐ OLD 3-DOT ATOM — CHATLIST VERSION (YOUR ORIGINAL CODE)
// ⭐ + REAL INTERNET ONLINE/OFFLINE DETECTION
// ------------------------------

window.addEventListener("awaz-animation-loop", () => {
    const title = document.getElementById("awazTitle");
    const anim = document.getElementById("awazAnim");

    if (!title || !anim) return;

    // ⭐ همون انیمیشن خودت بدون تغییر
    anim.innerHTML = `
        <div class="core"></div>
        <div class="dot a"></div>
        <div class="dot b"></div>
        <div class="dot c"></div>
    `;

    const style = document.createElement("style");
    style.innerHTML = `
        #awazAnim {
            position:absolute;
            left:50%;
            top:50%;
            transform:translate(-50%, -62%);
            width:26px;
            height:26px;
            display:none;
        }

        .core {
            width:12px;
            height:12px;
            border-radius:50%;
            background:radial-gradient(circle, #ffb300, #ff6b00);
            position:absolute;
            top:50%;
            left:50%;
            transform:translate(-50%, -50%);
            animation:corePulse 1.4s infinite ease-in-out;
        }

        .dot {
            width:6px;
            height:6px;
            border-radius:50%;
            background:#ffd27f;
            position:absolute;
            animation:dotSpin 1.2s linear infinite;
        }

        .dot.a { top:0; left:50%; transform:translateX(-50%); }
        .dot.b { bottom:0; left:50%; transform:translateX(-50%); animation-duration:1.6s; }
        .dot.c { left:0; top:50%; transform:translateY(-50%); animation-duration:1.9s; }

        @keyframes corePulse {
            0% { transform:translate(-50%, -50%) scale(1); }
            50% { transform:translate(-50%, -50%) scale(1.25); }
            100% { transform:translate(-50%, -50%) scale(1); }
        }

        @keyframes dotSpin {
            0% { transform:rotate(0deg) translateX(10px) rotate(0deg); }
            100% { transform:rotate(360deg) translateX(10px) rotate(-360deg); }
        }
    `;
    document.head.appendChild(style);

    // ------------------------------
    // ⭐ تشخیص واقعی قطع/وصل اینترنت
    // ------------------------------

    function updateUI() {
        if (navigator.onLine) {
            // اینترنت وصل
            anim.style.display = "none";
            title.style.display = "block";
        } else {
            // اینترنت قطع
            anim.style.display = "block";
            title.style.display = "none";
        }
    }

    // اجرای اولیه
    updateUI();

    // رویدادهای واقعی مرورگر
    window.addEventListener("online", updateUI);
    window.addEventListener("offline", updateUI);
});
