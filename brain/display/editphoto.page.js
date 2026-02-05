import NavEngine from "../tools/nav.engine.js";

const EditPhotoPage = (data) => {
    const img = data?.image || "";

    return `
        <div style="width:100%; height:100%; display:flex; flex-direction:column;">

            <!-- HEADER -->
            <div style="position:relative; height:55px; display:flex; align-items:center;">

                <!-- BACK BUTTON -->
                <div onclick="smartBack()"
                     style="position:absolute; left:15px; top:50%; transform:translateY(-50%);
                            font-size:22px; cursor:pointer;">
                    ◀
                </div>

                <div style="position:absolute; left:50%; top:50%; transform:translate(-50%, -50%);
                            font-size:18px; font-weight:bold;">
                    تنظیم عکس
                </div>

            </div>

            <!-- IMAGE -->
            <div style="flex:1; display:flex; align-items:center; justify-content:center;">
                <img src="${img}" id="editPhotoImage"
                     style="max-width:90%; max-height:70%; border-radius:12px;" />
            </div>

            <!-- TOOLS -->
            <div style="height:120px; border-top:1px solid #ddd; display:flex; justify-content:space-around; align-items:center;">

                <div onclick="zoomIn()" style="font-size:28px; cursor:pointer;">🔍➕</div>
                <div onclick="zoomOut()" style="font-size:28px; cursor:pointer;">🔍➖</div>
                <div onclick="brightnessUp()" style="font-size:28px; cursor:pointer;">🌞</div>
                <div onclick="brightnessDown()" style="font-size:28px; cursor:pointer;">🌚</div>
                <div onclick="savePhoto()" style="font-size:28px; cursor:pointer; color:#ff5722;">💾</div>

            </div>

        </div>
    `;
};

// ------------------------------
// PHOTO EDIT FUNCTIONS
// ------------------------------

let zoom = 1;
let brightness = 1;

window.zoomIn = () => {
    zoom += 0.1;
    document.getElementById("editPhotoImage").style.transform = `scale(${zoom})`;
};

window.zoomOut = () => {
    zoom -= 0.1;
    if (zoom < 0.5) zoom = 0.5;
    document.getElementById("editPhotoImage").style.transform = `scale(${zoom})`;
};

window.brightnessUp = () => {
    brightness += 0.1;
    document.getElementById("editPhotoImage").style.filter = `brightness(${brightness})`;
};

window.brightnessDown = () => {
    brightness -= 0.1;
    if (brightness < 0.3) brightness = 0.3;
    document.getElementById("editPhotoImage").style.filter = `brightness(${brightness})`;
};

window.savePhoto = () => {
    alert("عکس ذخیره شد (فعلاً نمایشی)");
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

export default EditPhotoPage;
