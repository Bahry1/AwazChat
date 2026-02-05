import NavEngine from "../tools/nav.engine.js";

const ProfilePage = () => {

    return `
        <div class="profile-page" onclick="closeAllMenus(event)">

            <!-- ⭐ Hidden Photo Picker -->
            <input id="photoPicker"
                   type="file"
                   accept="image/*"
                   capture="environment"
                   style="display:none"
                   onchange="loadSelectedPhoto(event)">

            <!-- Header -->
            <div class="profile-header"
                 style="position: relative; height: 55px; display: flex; align-items: center;">

                <!-- Back Button -->
                <div onclick="goBackFromProfile()"
                     style="position: absolute; left: 15px; top: 50%; transform: translateY(-50%);
                     font-size: 22px; cursor: pointer;">
                    ◀
                </div>

                <!-- Title -->
                <div style="position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
                            font-size: 18px; font-weight: bold;">
                    پروفایل
                </div>

                <!-- Edit Button -->
                <div onclick="openEditProfile(); event.stopPropagation();"
                     style="position: absolute; right: 55px; top: 50%; transform: translateY(-50%);
                            font-size: 20px; cursor: pointer;">
                    ✏️
                </div>

                <!-- Menu Button -->
                <div onclick="toggleProfileMenu(); event.stopPropagation();"
                     style="position: absolute; right: 15px; top: 50%; transform: translateY(-50%);
                            font-size: 22px; cursor: pointer; color:#ff5722;">
                    ⋮
                </div>

                <!-- Dropdown Menu -->
                <div id="profileMenu"
                     style="display:none; position:absolute; right:10px; top:55px; background:#fff;
                            border:1px solid #ccc; border-radius:8px; padding:8px; width:180px;
                            box-shadow:0 2px 8px rgba(0,0,0,0.15); z-index:10; color:#ff5722;">

                    <div style="padding:6px; cursor:pointer; display:flex; justify-content:space-between;"
                         onclick="openEditProfile(); event.stopPropagation();">
                        ویرایش اطلاعات <span>✏️</span>
                    </div>

                    <div style="padding:6px; cursor:pointer; display:flex; justify-content:space-between;"
                         onclick="openChangePhoto(); event.stopPropagation();">
                        تنظیم عکس پروفایل <span>🖼️</span>
                    </div>

                    <div style="padding:6px; cursor:pointer; display:flex; justify-content:space-between;"
                         onclick="openChangeColor(); event.stopPropagation();">
                        تغییر رنگ پروفایل <span>🎨</span>
                    </div>

                    <div style="padding:6px; cursor:pointer; display:flex; justify-content:space-between; align-items:center;"
                          onclick="openUsernamePage(); event.stopPropagation();">
                           <span>تغییر نام کاربری</span>
                           <span style="font-size:18px;">🆔</span>
                    </div>

                    <div style="padding:6px; cursor:pointer; display:flex; justify-content:space-between;"
                         onclick="copyProfileLink(); event.stopPropagation();">
                        کپی لینک <span>🔗</span>
                    </div>

                </div>

            </div>

            <!-- Body -->
            <div style="padding:20px; text-align:center;">

                <div style="width:90px; height:90px; border-radius:50%; background:#ddd; margin:0 auto;
                            font-size:40px; display:flex; align-items:center; justify-content:center;">
                    J
                </div>

                <div style="margin-top:10px; font-size:20px; font-weight:bold;">Jamshid</div>

                <div style="margin-top:10px; font-size:15px; cursor:pointer; color:#333;"
                     onclick="togglePhoneMenu(); event.stopPropagation();">
                    +49 •••• ••••
                </div>
                <div id="phoneMenu"
                     style="display:none; margin-top:5px; background:#fff; border:1px solid #ccc;
                            border-radius:8px; padding:8px; width:180px; margin-left:auto; margin-right:auto;
                            box-shadow:0 2px 8px rgba(0,0,0,0.15); color:#ff5722;">

                    <div style="padding:6px; cursor:pointer; display:flex; justify-content:space-between;"
                         onclick="copyPhone(); event.stopPropagation();">
                        کپی شماره <span>📋</span>
                    </div>

                    <div style="padding:6px; cursor:pointer; display:flex; justify-content:space-between;"
                         onclick="openEditPhone(); event.stopPropagation();">
                        ویرایش شماره <span>✏️</span>
                    </div>

                </div>

                <div style="margin-top:10px; font-size:15px; cursor:pointer; color:#333;"
                     onclick="toggleUsernameMenu(); event.stopPropagation();">
                    @jamshid
                </div>

                <div id="usernameMenu"
                     style="display:none; margin-top:5px; background:#fff; border:1px solid #ccc;
                            border-radius:8px; padding:8px; width:180px; margin-left:auto; margin-right:auto;
                            box-shadow:0 2px 8px rgba(0,0,0,0.15); color:#ff5722;">

                    <div style="padding:6px; cursor:pointer; display:flex; justify-content:space-between;"
                         onclick="copyUsername(); event.stopPropagation();">
                        کپی نام کاربری <span>📋</span>
                    </div>

                    <div style="padding:6px; cursor:pointer; display:flex; justify-content:space-between;"
                         onclick="openChangeUsername(); event.stopPropagation();">
                        ویرایش نام کاربری <span>✏️</span>
                    </div>

                </div>

                <div style="margin-top:10px; font-size:15px; cursor:pointer; color:#333;"
                     onclick="toggleBirthMenu(); event.stopPropagation();">
                    🎂 1998-04-12
                </div>

                <div id="birthMenu"
                     style="display:none; margin-top:5px; background:#fff; border:1px solid #ccc;
                            border-radius:8px; padding:8px; width:180px; margin-left:auto; margin-right:auto;
                            box-shadow:0 2px 8px rgba(0,0,0,0.15); color:#ff5722;">

                    <div style="padding:6px; cursor:pointer; display:flex; justify-content:space-between;"
                         onclick="copyBirth(); event.stopPropagation();">
                        کپی تاریخ <span>📋</span>
                    </div>

                    <div style="padding:6px; cursor:pointer; display:flex; justify-content:space-between;"
                         onclick="editBirth(); event.stopPropagation();">
                        ویرایش تاریخ <span>✏️</span>
                    </div>

                    <div style="padding:6px; cursor:pointer; display:flex; justify-content:space-between;"
                         onclick="deleteBirth(); event.stopPropagation();">
                        حذف تاریخ <span>🗑️</span>
                    </div>

                </div>

            </div>

        </div>
    `;
};

// ------------------------------
// GLOBAL FUNCTIONS
// ------------------------------

// ⭐ Back to chatlist
window.goBackFromProfile = () => NavEngine.replace("chatlist");

// ⭐ Open Edit Profile (اصلاح اصلی)
window.openEditProfile = () => {
    localStorage.setItem("back_origin", "profile");
    NavEngine.go("editprofile");
};

// ⭐ Toggle menus
function toggle(id) {
    const m = document.getElementById(id);
    m.style.display = m.style.display === "none" ? "block" : "none";
}

window.toggleProfileMenu = () => toggle("profileMenu");
window.togglePhoneMenu = () => toggle("phoneMenu");
window.toggleUsernameMenu = () => toggle("usernameMenu");
window.toggleBirthMenu = () => toggle("birthMenu");

// ⭐ Close all menus when clicking outside
window.closeAllMenus = (e) => {
    const ids = ["profileMenu", "phoneMenu", "usernameMenu", "birthMenu"];
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (el && !el.contains(e.target)) el.style.display = "none";
    });
};

// ⭐ Open gallery / camera
window.openChangePhoto = () => {
    document.getElementById("photoPicker").click();
};

// ⭐ Load selected photo and go to editphoto page
window.loadSelectedPhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        localStorage.setItem("back_origin", "profile");
        NavEngine.go("editphoto", { image: reader.result });
    };
    reader.readAsDataURL(file);
};

// ⭐ Open color page
window.openChangeColor = () => {
    localStorage.setItem("back_origin", "profile");
    NavEngine.go("color");
};

// ⭐ Open username page
window.openUsernamePage = () => {
    localStorage.setItem("back_origin", "profile");
    NavEngine.go("username");
};

// ⭐ Placeholder for future pages
window.openEditPhone = () => console.log("Edit phone page coming soon...");
window.editBirth = () => console.log("Edit birthdate page coming soon...");

// ⭐ Copy actions
window.copyProfileLink = () => navigator.clipboard.writeText("https://awaz.me/jamshid");
window.copyUsername = () => navigator.clipboard.writeText("@jamshid");
window.copyPhone = () => navigator.clipboard.writeText("+49 •••• ••••");
window.copyBirth = () => navigator.clipboard.writeText("1998-04-12");

// ⭐ Delete birthdate
window.deleteBirth = () => alert("تاریخ تولد حذف شد");

export default ProfilePage;
