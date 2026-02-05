const NotificationsPage = () => {

    const get = (k) => localStorage.getItem(k) === "on";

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

            <div onclick="smartBack()" 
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
                اعلان‌ها
            </h2>
        </div>

        <div style="padding:20px;">

            <!-- پیام‌ها -->
            <div style="margin:20px 0 10px; color:#888; font-size:14px;">پیام‌ها</div>

            ${notif("notif_msg", "پیام جدید")}
            ${notif("notif_important", "پیام مهم")}
            ${notif("notif_pinned", "پیام پین‌شده")}

            <!-- تماس‌ها -->
            <div style="margin:20px 0 10px; color:#888; font-size:14px;">تماس‌ها</div>

            ${notif("notif_call_audio", "تماس صوتی")}
            ${notif("notif_call_video", "تماس ویدیویی")}
            ${notif("notif_call_unknown", "تماس ناشناس")}

            <!-- گروه‌ها -->
            <div style="margin:20px 0 10px; color:#888; font-size:14px;">گروه‌ها</div>

            ${notif("notif_group_msg", "پیام گروه")}
            ${notif("notif_group_mention", "منشن @")}
            ${notif("notif_group_reply", "ریپلای به پیام شما")}

            <!-- سیستم -->
            <div style="margin:20px 0 10px; color:#888; font-size:14px;">سیستم</div>

            ${notif("notif_net_online", "اتصال اینترنت")}
            ${notif("notif_net_offline", "قطع اینترنت")}
            ${notif("notif_security", "خطاهای امنیتی")}

            <!-- دستگاه -->
            <div style="margin:20px 0 10px; color:#888; font-size:14px;">رفتار دستگاه</div>

            ${notif("notif_vibrate", "ویبره")}
            ${notif("notif_sound", "صدای اعلان")}
            ${notif("notif_dnd", "مزاحم نشوید")}

        </div>

    </div>
    `;
};

function notif(key, label) {
    const on = localStorage.getItem(key) === "on";
    return `
        <div class="settings-item" onclick="toggleNotif('${key}')">
            <div>${label}</div>
            <div>${on ? "🟢" : "⚪"}</div>
        </div>
    `;
}

window.toggleNotif = (key) => {
    const current = localStorage.getItem(key);
    localStorage.setItem(key, current === "on" ? "off" : "on");
    NavEngine.refresh();
};

export default NotificationsPage;
