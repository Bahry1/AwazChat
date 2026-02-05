import NavEngine from "../tools/nav.engine.js";

const LogoutPage = () => {
    return `
        <div style="padding:20px;">

            <!-- HEADER -->
            <div style="position:relative; height:55px; display:flex; align-items:center;">

                <div onclick="NavEngine.replace('settings')"
                     style="position:absolute; left:15px; top:50%; transform:translateY(-50%);
                            font-size:22px; cursor:pointer;">
                    ◀
                </div>

                <div style="position:absolute; left:50%; top:50%; transform:translate(-50%, -50%);
                            font-size:18px; font-weight:bold;">
                    خروج از حساب
                </div>

            </div>

            <!-- BODY -->
            <div style="padding:20px;">

                <div style="padding:15px; border:1px solid #ccc; border-radius:8px; margin-bottom:20px;
                            cursor:pointer; color:#ff5722;"
                     onclick="clearCache()">
                    پاک کردن حافظه پنهان
                </div>

                <div style="padding:15px; border:1px solid #f44336; border-radius:8px; color:#fff;
                            background:#f44336; cursor:pointer;"
                     onclick="logoutNow()">
                    خروج از حساب کاربری
                </div>

            </div>

        </div>
    `;
};

window.clearCache = () => {
    localStorage.clear();
    alert("حافظه پنهان پاک شد");
};

window.logoutNow = () => {
    alert("خروج انجام شد (فعلاً نمایشی)");
};

export default LogoutPage;
