/* msg/messagesettings.page.js */

const MessageSettingsPage = () => {
    return `
    <div class="page settings-page" style="padding:0;">

        <!-- HEADER -->
        <div style="
            position:relative;
            background:#fafafa;
            padding:15px 0;
            text-align:center;
            border-bottom:1px solid #eee;
        ">

            <!-- BACK BUTTON -->
            <button 
                onclick="smartBack()" 
                style="
                    position:absolute;
                    left:15px;
                    top:50%;
                    transform:translateY(-50%);
                    background:#ffffff;
                    border:1px solid #e5e5e5;
                    padding:4px 10px;
                    border-radius:6px;
                    font-size:16px;
                    cursor:pointer;
                    color:#333;
                ">
                ◀
            </button>

            <!-- TITLE -->
            <h2 style="margin:0; font-size:18px; font-weight:bold;">
                تنظیمات گفتگو
            </h2>
        </div>

        <!-- SETTINGS LIST -->
        <div class="settings-list" style="padding:20px;">

            <div class="settings-item" onclick="NavEngine.go('blockedusers')" style="display:flex; justify-content:space-between; padding:12px 0; cursor:pointer;">
                <span>مسدودسازی کاربران</span>
                <span class="arrow">›</span>
            </div>

            <div class="settings-item" onclick="NavEngine.go('chatappearance')" style="display:flex; justify-content:space-between; padding:12px 0; cursor:pointer;">
                <span>ظاهر گفتگو</span>
                <span class="arrow">›</span>
            </div>

            <div class="settings-item" onclick="NavEngine.go('chatbehavior')" style="display:flex; justify-content:space-between; padding:12px 0; cursor:pointer;">
                <span>رفتار گفتگو</span>
                <span class="arrow">›</span>
            </div>

            <div class="settings-item" onclick="NavEngine.go('chattools')" style="display:flex; justify-content:space-between; padding:12px 0; cursor:pointer;">
                <span>ابزارهای گفتگو</span>
                <span class="arrow">›</span>
            </div>

            <div class="settings-item" onclick="NavEngine.go('chatprivacy')" style="display:flex; justify-content:space-between; padding:12px 0; cursor:pointer;">
                <span>حریم خصوصی گفتگو</span>
                <span class="arrow">›</span>
            </div>

            <div class="settings-item" onclick="NavEngine.go('chatcleaner')" style="display:flex; justify-content:space-between; padding:12px 0; cursor:pointer;">
                <span>پاک‌سازی حافظه گفتگو</span>
                <span class="arrow">›</span>
            </div>

        </div>

    </div>
    `;
};

export default MessageSettingsPage;
