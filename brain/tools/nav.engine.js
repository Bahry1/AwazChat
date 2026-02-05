import EditProfilePage from "../display/editprofile.page.js";
import EditPhotoPage from "../display/editphoto.page.js";
import ColorPage from "../display/color.page.js";
import UsernamePage from "../display/username.page.js";
import MessageSettingsPage from "../../msg/messagesettings.page.js";
import NetSettingsPage from "../../net/netsettings.page.js";
import SecSettingsPage from "../../sec/secsettings.page.js";
import LanguageSettingsPage from "../../memory/language.page.js";
import NotificationsPage from "../../notifications/notifications.page.js";
// brain/tools/nav.engine.js
import LoaderPage from "../../loader/loader.page.js";

const NavEngine = {
    stack: [],
    current: null,
    rootId: "app",

    pages: {},

    register(name, renderFn) {
        this.pages[name] = renderFn;
    },

    saveState() {
        localStorage.setItem("awazlastpage", this.current?.name || "");
        localStorage.setItem("awaz_stack", JSON.stringify(this.stack));
    },

    go(name, data = null) {
        if (!this.pages[name]) return false;

        if (this.current) {
            this.stack.push(this.current);
        }

        this.current = { name, data };

        this.saveState();
        this.render();
        return true;
    },

    back() {
        if (this.stack.length === 0) return false;

        this.current = this.stack.pop();

        this.saveState();
        this.render();
        return true;
    },

    replace(name, data = null) {
        if (!this.pages[name]) return false;

        this.current = { name, data };
        this.stack = [];

        this.saveState();
        this.render();
        return true;
    },

    render() {
        const root = document.getElementById(this.rootId);
        if (!root) return;

        const page = this.pages[this.current.name];
        root.innerHTML = page(this.current.data);
    },

    restore() {
        const last = localStorage.getItem("awazlastpage");
        const savedStack = JSON.parse(localStorage.getItem("awaz_stack") || "[]");

        if (last && this.pages[last]) {
            this.current = { name: last, data: null };
            this.stack = savedStack;
        } else {
            const first = Object.keys(this.pages)[0];
            this.current = { name: first, data: null };
            this.stack = [];
        }

        this.render();
    }
};

// ⭐ Register pages AFTER NavEngine is created
NavEngine.register("editprofile", EditProfilePage);
NavEngine.register("editphoto", EditPhotoPage);
NavEngine.register("color", ColorPage);
NavEngine.register("username", UsernamePage);
NavEngine.register("messagesettings", MessageSettingsPage);
NavEngine.register("netsettings", NetSettingsPage);
NavEngine.register("secsettings", SecSettingsPage);
NavEngine.register("languagesettings", LanguageSettingsPage);
NavEngine.register("notifications", NotificationsPage);
NavEngine.register("loader", LoaderPage);

export default NavEngine;
