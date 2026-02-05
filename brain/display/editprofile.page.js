import NavEngine from "../tools/nav.engine.js";

const EditProfilePage = () => {

    // مقدارهای ذخیره‌شده را بخوانیم
    const firstName = localStorage.getItem("awaz_first_name") || "Jamshid";
    const lastName = localStorage.getItem("awaz_last_name") || "Ahmadi";

    return `
        <div class="editprofile-page" style="position:relative;">

            <!-- HEADER -->
            <div style="position:relative; height:55px; display:flex; align-items:center;">

                <!-- Back -->
                <div onclick="smartBack()"
                     style="position:absolute; left:15px; top:50%; transform:translateY(-50%);
                            font-size:22px; cursor:pointer;">
                    ◀
                </div>

                <!-- Title -->
                <div style="position:absolute; left:50%; top:50%; transform:translate(-50%, -50%);
                            font-size:18px; font-weight:bold;">
                    Awaz Chat
                </div>

            </div>

            <!-- BODY -->
            <div style="padding:20px;">

                <!-- Section Title -->
                <div style="font-size:14px; color:#777; margin-bottom:10px;">نام شما</div>

                <!-- First Name -->
                <input id="firstNameInput"
                       value="${firstName}"
                       oninput="saveFirstName(this.value)"
                       style="padding:12px; width:100%; border:1px solid #ccc; border-radius:8px;
                              margin-bottom:15px; font-size:16px;" />

                <!-- Last Name -->
                <input id="lastNameInput"
                       value="${lastName}"
                       oninput="saveLastName(this.value)"
                       style="padding:12px; width:100%; border:1px solid #ccc; border-radius:8px;
                              margin-bottom:15px; font-size:16px;" />

                <!-- Bio -->
                <div style="font-size:14px; color:#777; margin-top:20px; margin-bottom:10px;">بیوگرافی</div>

                <textarea style="width:100%; height:90px; padding:10px; border:1px solid #ccc;
                                 border-radius:8px; resize:none;">در حال ساخت بهترین چت‌اپ دنیا</textarea>

            </div>

        </div>
    `;
};

// ------------------------------
// GLOBAL FUNCTIONS
// ------------------------------

window.saveFirstName = (val) => {
    localStorage.setItem("awaz_first_name", val);
};

window.saveLastName = (val) => {
    localStorage.setItem("awaz_last_name", val);
};

// ------------------------------
// SMART BACK
// ------------------------------
window.smartBack = () => {
    const origin = localStorage.getItem("back_origin");

    if (origin === "settings") {
        NavEngine.replace("settings");
    } else {
        NavEngine.replace("profile");
    }
};

export default EditProfilePage;
