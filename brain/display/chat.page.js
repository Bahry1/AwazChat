import NavEngine from "../tools/nav.engine.js";

const ChatPage = (data) => {
    const user = data?.user || "کاربر";

    return `
        <div class="chat-page">

            <!-- HEADER -->
            <div class="chat-header">
                <div class="back-btn" onclick="NavEngine.back()">←</div>
                <div class="chat-title">${user}</div>
            </div>

            <!-- MESSAGES -->
            <div id="chatMessages" class="chat-messages">
                <div class="msg msg-in">سلام، خوبی؟</div>
                <div class="msg msg-out">مرسی، تو خوبی؟</div>
            </div>

            <!-- INPUT BAR -->
            <div class="chat-input-bar">
                <input id="chatInput" type="text" placeholder="پیام بنویس..." />
                <button onclick="sendMessage()">ارسال</button>
            </div>

        </div>
    `;
};

// ------------------------------
// GLOBAL FUNCTION (OUTSIDE TEMPLATE)
// ------------------------------
window.sendMessage = function () {
    const input = document.getElementById("chatInput");
    const text = input.value.trim();
    if (!text) return;

    const box = document.getElementById("chatMessages");

    box.innerHTML += '<div class="msg msg-out">' + text + '</div>';
    input.value = "";

    box.scrollTop = box.scrollHeight;
};

export default ChatPage;
