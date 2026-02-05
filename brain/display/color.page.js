import NavEngine from "../tools/nav.engine.js";

const ColorPage = () => {

    const profileColor = localStorage.getItem("profile_color") || "#ff5722";
    const chatColor = localStorage.getItem("chat_color") || "#4caf50";

    return `
        <div class="color-page" style="padding:20px; text-align:center; position:relative;">

            <!-- BACK BUTTON -->
            <div onclick="smartBack()"
                 style="position:absolute; left:15px; top:15px; font-size:22px; cursor:pointer;">
                ◀
            </div>

            <!-- PROFILE AVATAR -->
            <div style="width:90px; height:90px; border-radius:50%; margin:40px auto 10px auto;
                        background:${profileColor}; display:flex; align-items:center; justify-content:center;
                        font-size:40px; color:#fff;">
                J
            </div>

            <!-- NAME -->
            <div style="font-size:20px; font-weight:bold; margin-bottom:15px;">
                Jamshid
            </div>

            <!-- TABS -->
            <div style="display:flex; justify-content:center; margin-bottom:20px;">

                <div onclick="switchColorTab('profile')"
                     id="tab_profile"
                     style="padding:8px 20px; border-bottom:3px solid #ff5722; cursor:pointer;">
                    پروفایل
                </div>

                <div onclick="switchColorTab('chat')"
                     id="tab_chat"
                     style="padding:8px 20px; border-bottom:3px solid transparent; cursor:pointer;">
                    چت
                </div>

            </div>

            <!-- PREVIEW AREA -->
            <div id="previewArea" style="margin-bottom:25px;">
                <div id="profilePreview"
                     style="width:90px; height:90px; border-radius:50%; margin:0 auto;
                            background:${profileColor};">
                </div>

                <div id="chatPreview"
                     style="display:none; width:200px; height:120px; margin:0 auto;
                            background:${chatColor}; border-radius:10px;">
                </div>
            </div>

            <!-- COLORS -->
            <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px;">

                ${[
                    "#ff5722","#e91e63","#9c27b0","#673ab7",
                    "#3f51b5","#2196f3","#03a9f4","#00bcd4",
                    "#009688","#4caf50","#8bc34a","#cddc39",
                    "#ffeb3b","#ffc107","#ff9800","#ff5722"
                ].map(c => `
                    <div onclick="selectColor('${c}')"
                         style="width:35px; height:35px; border-radius:50%; background:${c};
                                cursor:pointer; border:2px solid #fff; box-shadow:0 0 3px rgba(0,0,0,0.3);">
                    </div>
                `).join("")}

            </div>

        </div>
    `;
};

// ------------------------------
// GLOBAL FUNCTIONS
// ------------------------------

window.switchColorTab = (tab) => {
    const pTab = document.getElementById("tab_profile");
    const cTab = document.getElementById("tab_chat");

    const pPrev = document.getElementById("profilePreview");
    const cPrev = document.getElementById("chatPreview");

    if (tab === "profile") {
        pTab.style.borderBottom = "3px solid #ff5722";
        cTab.style.borderBottom = "3px solid transparent";

        pPrev.style.display = "block";
        cPrev.style.display = "none";

        window.currentColorMode = "profile";
    } else {
        cTab.style.borderBottom = "3px solid #ff5722";
        pTab.style.borderBottom = "3px solid transparent";

        pPrev.style.display = "none";
        cPrev.style.display = "block";

        window.currentColorMode = "chat";
    }
};

window.currentColorMode = "profile";

window.selectColor = (color) => {
    if (window.currentColorMode === "profile") {
        localStorage.setItem("profile_color", color);
        document.getElementById("profilePreview").style.background = color;
    } else {
        localStorage.setItem("chat_color", color);
        document.getElementById("chatPreview").style.background = color;
    }
};

// ⭐ SMART BACK
window.smartBack = () => {
    const origin = localStorage.getItem("back_origin");

    if (origin === "settings") {
        NavEngine.replace("settings");
    } else {
        NavEngine.replace("profile");
    }
};

export default ColorPage;
