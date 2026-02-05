import NavEngine from "../tools/nav.engine.js";

const UsernamePage = () => {

    const savedUsername = localStorage.getItem("username") || "";

    return `
        <div class="username-page" style="padding:20px;">

            <!-- BACK BUTTON -->
            <div onclick="smartBack()"
                 style="position:absolute; left:15px; top:15px; font-size:22px; cursor:pointer;">
                ◀
            </div>

            <!-- SAVE BUTTON -->
            <div onclick="saveUsername()"
                 style="position:absolute; right:15px; top:15px; font-size:20px; color:#4caf50; cursor:pointer;">
                ✔
            </div>

            <!-- TITLE -->
            <div style="text-align:center; margin-top:40px; font-size:22px; font-weight:bold;">
                Awaz Chat
            </div>

            <div style="text-align:center; margin-top:5px; font-size:16px; color:#ff5722;">
                تنظیم نام کاربری
            </div>

            <!-- USERNAME BOX -->
            <div style="margin-top:30px; display:flex; justify-content:center;">
                <div style="display:flex; align-items:center; border:1px solid #ccc; border-radius:10px;
                            padding:10px 15px; width:260px; position:relative;">

                    <span style="color:#777; font-size:14px;">Avaz.me/</span>

                    <input id="usernameInput"
                           type="text"
                           value="${savedUsername}"
                           placeholder="نام کاربری"
                           oninput="checkUsername(this.value)"
                           style="flex:1; border:none; outline:none; margin-left:5px; font-size:14px;">
                </div>
            </div>

            <!-- STATUS MESSAGE -->
            <div id="usernameStatus"
                 style="text-align:center; margin-top:15px; font-size:14px; color:#777;">
                ${savedUsername ? "نام کاربری ذخیره شده است" : "نام کاربری موجود نیست و می‌تونی بسازی"}
            </div>

        </div>
    `;
};

// ------------------------------
// GLOBAL FUNCTIONS
// ------------------------------

window.smartBack = () => {
    const origin = localStorage.getItem("back_origin");

    if (origin === "settings") {
        NavEngine.replace("settings");
    } else {
        NavEngine.replace("profile");
    }
};

window.checkUsername = (value) => {
    const status = document.getElementById("usernameStatus");

    if (!value.trim()) {
        status.innerHTML = "نام کاربری موجود نیست و می‌تونی بسازی";
        status.style.color = "#777";
        return;
    }

    status.innerHTML = "این نام کاربری آزاد است";
    status.style.color = "#4caf50";
};

window.saveUsername = () => {
    const input = document.getElementById("usernameInput");
    const status = document.getElementById("usernameStatus");

    const username = input.value.trim();

    if (!username) {
        status.innerHTML = "نام کاربری نمی‌تواند خالی باشد";
        status.style.color = "#e91e63";
        return;
    }

    localStorage.setItem("username", username);

    status.innerHTML = "نام کاربری با موفقیت ذخیره شد";
    status.style.color = "#4caf50";
};

export default UsernamePage;
