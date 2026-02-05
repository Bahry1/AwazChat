import NavEngine from "../tools/nav.engine.js";

const SettingsPage = () => {

    const phone = localStorage.getItem("awaz_phone") || "+49 •••• ••••";
    const username = localStorage.getItem("awaz_username") || "@username";
    const bio = localStorage.getItem("awaz_bio") || "بیوگرافی تنظیم نشده";
    const lang = localStorage.getItem("awaz_lang") || "فارسی";

    return `
        <div style="padding:20px;">

            <!-- HEADER -->
            <div style="position:relative; height:55px; display:flex; align-items:center;">

                <div onclick="NavEngine.replace('chatlist')"
                     style="position:absolute; left:15px; top:50%; transform:translateY(-50%);
                            font-size:22px; cursor:pointer;">
                    ◀
                </div>

                <div style="position:absolute; left:50%; top:50%; transform:translate(-50%, -50%);
                            font-size:18px; font-weight:bold;">
                    تنظیمات
                </div>

            </div>

            <!-- ACCOUNT SECTION -->
            <div style="margin-top:20px; font-size:14px; color:#777;">حساب کاربری</div>

            <div class="settings-item" onclick="openEditPhone()">
                <div>شماره تلفن</div>
                <div style="color:#ff5722;">${phone}</div>
            </div>

            <div class="settings-item" onclick="openUsernameSettings()">
                <div>نام کاربری</div>
                <div style="color:#ff5722;">${username}</div>
            </div>

            <div class="settings-item" onclick="openBioSettings()">
                <div>بیوگرافی</div>
                <div style="color:#555; max-width:200px; overflow:hidden; text-overflow:ellipsis;">
                    ${bio}
                </div>
            </div>

            <!-- CORE SECTION -->
            <div style="margin-top:30px; font-size:14px; color:#777;">هستهٔ برنامه</div>

            <div class="settings-item" onclick="NavEngine.go('messagesettings')">
                <div>تنظیمات گفتگو</div>
                <div>💬</div>
            </div>

            <div class="settings-item" onclick="NavEngine.go('netsettings')">
                <div>اینترنت و اتصال</div>
                <div>🌐</div>
            </div>

            <!-- ⭐ زبان (جای درست‌شده) -->
            <div class="settings-item" onclick="NavEngine.go('languagesettings')">
                <div>زبان</div>
                <div>🌍</div>
            </div>

            <div class="settings-item" onclick="NavEngine.go('notifications')">
                <div>اعلان‌ها</div>
                <div>🔔</div>
           </div>

        </div>
    `;
};

// ------------------------------
// GLOBAL FUNCTIONS
// ------------------------------

window.openEditPhone = () => {
    localStorage.setItem("back_origin", "settings");
    NavEngine.go("editphone");
};

window.openUsernameSettings = () => {
    localStorage.setItem("back_origin", "settings");
    NavEngine.go("username");
};

window.openBioSettings = () => {
    localStorage.setItem("back_origin", "settings");
    NavEngine.go("editprofile");
};

window.openLanguageSettings = () => {
    localStorage.setItem("back_origin", "settings");
    NavEngine.go("languagesettings");
};

window.openNetworkCore = () => {
    localStorage.setItem("back_origin", "settings");
    NavEngine.go("networksettings");
};

window.openSecurityCore = () => {
    localStorage.setItem("back_origin", "settings");
    NavEngine.go("securitysettings");
};

window.openNotifications = () => {
    localStorage.setItem("back_origin", "settings");
    NavEngine.go("notifications");
};

export default SettingsPage;
