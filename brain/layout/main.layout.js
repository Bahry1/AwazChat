import ThemeController from "../display/theme.controller.js";
import NavEngine from "../tools/nav.engine.js";

import ChatListPage from "../display/chatlist.page.js";
import SettingsPage from "../display/settings.page.js";
import ChatPage from "../display/chat.page.js";
import ProfilePage from "../display/profile.page.js";
import DrawerPage from "../display/drawer.page.js";
import EditProfilePage from "../display/editprofile.page.js";
import EditPhotoPage from "../display/editphoto.page.js";
import ColorPage from "../display/color.page.js";
import UsernamePage from "../display/username.page.js";
import LogoutPage from "../display/logout.page.js";

// ⭐ اضافه شد
import NetStatusComponent from "../display/components/netstatus.component.js";

// Register pages
NavEngine.register("settings", SettingsPage);
NavEngine.register("chat", ChatPage);
NavEngine.register("profile", ProfilePage);
NavEngine.register("chatlist", ChatListPage);
NavEngine.register("editprofile", EditProfilePage);
NavEngine.register("editphoto", EditPhotoPage);
NavEngine.register("color", ColorPage);
NavEngine.register("username", UsernamePage);
NavEngine.register("logout", LogoutPage);

const MainLayout = {
    init() {

        // ⭐ اجرای کامپوننت وضعیت اینترنت
        NetStatusComponent.init();

        // Drawer فقط یک بار
        if (!document.getElementById("drawer-root")) {
            document.body.insertAdjacentHTML("beforeend", DrawerPage());
        }

        ThemeController.init();

        // ⭐ اگر صفحه‌ای ذخیره شده → همان را لود کن
        const last = localStorage.getItem("awaz_last_page");

        if (last && NavEngine.pages[last]) {
            NavEngine.restore();   // ⭐ فقط restore
        } else {
            NavEngine.go("chatlist"); // ⭐ اولین بار فقط chatlist
        }
    }
};

export default MainLayout;
