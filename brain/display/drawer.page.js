import NavEngine from "../tools/nav.engine.js";

const Drawer = {
    open() {
        document.body.classList.add("drawer-open");
    },
    close() {
        document.body.classList.remove("drawer-open");
    }
};

window.Drawer = Drawer;

// ⭐ نسخهٔ درست: اول کشو بسته می‌شود، بعد ناوبری انجام می‌شود
window.openProfile = () => {
    Drawer.close();
    NavEngine.go("profile");
};

window.openSettings = () => {
    Drawer.close();
    NavEngine.go("settings");
};

// ⭐ گزینه‌های جدید
window.openSavedMessages = () => {
    Drawer.close();
    console.log("Saved messages page coming soon...");
};

window.openContacts = () => {
    Drawer.close();
    console.log("Contacts page coming soon...");
};

window.openNewGroup = () => {
    Drawer.close();
    console.log("New group page coming soon...");
};

window.toggleAccounts = () => {
    const list = document.getElementById("accountsList");
    if (list) list.classList.toggle("open");
};

const DrawerPage = () => {
    return `
        <div id="drawer-backdrop" onclick="Drawer.close()"></div>

        <div id="drawer-panel">

            <div class="drawer-profile">
                <div class="drawer-avatar">J</div>
                <div class="drawer-name">Jamshid</div>

                <div class="drawer-accounts" onclick="toggleAccounts()">
                    حساب‌های من ▼
                </div>

                <div id="accountsList" class="accounts-list">
                    <div class="acc-item">+49 123 456 789</div>
                    <div class="acc-item">+98 912 345 6789</div>
                </div>
            </div>

            <!-- ترتیب نهایی با شکلک‌ها -->
            <div class="drawer-item" onclick="openProfile()">👤 پروفایل</div>
            <div class="drawer-item" onclick="openSavedMessages()">💾 پیام‌های ذخیره‌شده</div>
            <div class="drawer-item" onclick="openContacts()">📇 مخاطبین</div>
            <div class="drawer-item" onclick="openNewGroup()">👥 گروه جدید</div>
            <div class="drawer-item" onclick="openSettings()">⚙️ تنظیمات</div>
            <div class="drawer-item">ℹ️ درباره</div>

        </div>
    `;
};

export default DrawerPage;
