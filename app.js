import MainLayout from "./brain/layout/main.layout.js";
import NavEngine from "./brain/tools/nav.engine.js";

// ⭐ صفحات
import ChatListPage from "./brain/display/chatlist.page.js";
import ChatPage from "./brain/display/chat.page.js";
import ProfilePage from "./brain/display/profile.page.js";
import EditProfilePage from "./brain/display/editprofile.page.js";
import EditPhotoPage from "./brain/display/editphoto.page.js";
import ColorPage from "./brain/display/color.page.js";
import UsernamePage from "./brain/display/username.page.js";
import SettingsPage from "./brain/display/settings.page.js";

// ⭐ لودر
import LoaderPage from "./loader/loader.page.js";

// ⭐ اینترنت
import NetEngine from "./net/net.engine.js";

// ⭐ انیمیشن عنوان (فقط همین خط اضافه شد)
import NetStatusComponent from "./brain/display/components/netstatus.component.js";

window.NavEngine = NavEngine; // ⭐ حیاتی

// ⭐ ثبت صفحات
NavEngine.register("loader", LoaderPage);
NavEngine.register("chatlist", ChatListPage);
NavEngine.register("chat", ChatPage);
NavEngine.register("profile", ProfilePage);
NavEngine.register("editprofile", EditProfilePage);
NavEngine.register("editphoto", EditPhotoPage);
NavEngine.register("color", ColorPage);
NavEngine.register("username", UsernamePage);
NavEngine.register("settings", SettingsPage);

// ⭐ شروع برنامه
document.addEventListener("DOMContentLoaded", () => {

    NetEngine.init();   // ⭐ فقط همین خط برای اینترنت

    MainLayout.init();

    // ⭐ اجرای انیمیشن عنوان (فقط همین خط اضافه شد)
    NetStatusComponent.init();

    NavEngine.replace("loader");

    setTimeout(() => {
        NavEngine.replace("chatlist");
    }, 3000);
});
