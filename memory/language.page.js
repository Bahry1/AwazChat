// -----------------------------
// MEMORY FUNCTIONS
// -----------------------------
export function saveLanguage(lang) {
    try {
        localStorage.setItem("awaz_lang", lang);
    } catch (e) {
        console.error("Language save error:", e);
    }
}

export function loadLanguage() {
    try {
        return localStorage.getItem("awaz_lang") || "فارسی";
    } catch (e) {
        console.error("Language load error:", e);
        return "فارسی";
    }
}

// -----------------------------
// PAGE UI
// -----------------------------
const LanguageSettingsPage = () => {

    const current = loadLanguage();

    return `
    <div style="background:#000; color:#fff; min-height:100vh;">

        <!-- HEADER -->
        <div style="
            position:relative;
            background:#111;
            padding:15px 0;
            text-align:center;
            border-bottom:1px solid #222;
        ">

            <!-- BACK -->
            <div 
                onclick="smartBack()" 
                style="
                    position:absolute;
                    left:15px;
                    top:50%;
                    transform:translateY(-50%);
                    width:0;
                    height:0;
                    border-top:10px solid transparent;
                    border-bottom:10px solid transparent;
                    border-right:14px solid white;
                    cursor:pointer;
                ">
            </div>

            <h2 style="margin:0; font-size:18px; font-weight:bold;">
                زبان برنامه
            </h2>
        </div>

        <!-- OPTIONS -->
        <div style="padding:20px;">

            <div class="settings-item" onclick="setLang('فارسی')">
                <div>فارسی</div>
                <div style="color:${current === 'فارسی' ? '#ff5722' : '#888'};">›</div>
            </div>

            <div class="settings-item" onclick="setLang('English')">
                <div>English</div>
                <div style="color:${current === 'English' ? '#ff5722' : '#888'};">›</div>
            </div>

            <div class="settings-item" onclick="setLang('Deutsch')">
                <div>Deutsch</div>
                <div style="color:${current === 'Deutsch' ? '#ff5722' : '#888'};">›</div>
            </div>

        </div>

    </div>
    `;
};

// -----------------------------
// GLOBAL HANDLER
// -----------------------------
window.setLang = function(lang) {
    saveLanguage(lang);
    location.reload();
};

export default LanguageSettingsPage;
