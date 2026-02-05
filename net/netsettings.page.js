const NetSettingsPage = () => {
    return `
    <div class="page settings-page" style="background:#000; color:#fff; min-height:100vh;">

        <!-- HEADER -->
        <div style="
            position:relative;
            background:#111;
            padding:15px 0;
            text-align:center;
            border-bottom:1px solid #222;
        ">

            <!-- BACK TRIANGLE (فقط مثلث سفید) -->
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
                اینترنت و اتصال
            </h2>
        </div>

        <!-- SETTINGS LIST -->
        <div style="padding:20px;">

            <div onclick="NavEngine.go('httpsettings')" 
                 style="display:flex; justify-content:space-between; padding:12px 0; cursor:pointer;">
                <span>اتصال HTTP</span>
                <span style="color:#888;">›</span>
            </div>

            <div onclick="NavEngine.go('proxysettings')" 
                 style="display:flex; justify-content:space-between; padding:12px 0; cursor:pointer;">
                <span>پروکسی</span>
                <span style="color:#888;">›</span>
            </div>

            <div onclick="NavEngine.go('realtimesettings')" 
                 style="display:flex; justify-content:space-between; padding:12px 0; cursor:pointer;">
                <span>اتصال لحظه‌ای (Realtime)</span>
                <span style="color:#888;">›</span>
            </div>

        </div>

    </div>
    `;
};

export default NetSettingsPage;
