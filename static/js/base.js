/* ==========================================================================
   ExpenseMate - Base JavaScript
   Theme (light/dark), language (English/Arabic), show/hide password,
   sidebar collapse (desktop) and navigation drawer (mobile).
   No external libraries required.
   ========================================================================== */

(function () {
    "use strict";

    var THEME_KEY = "expensemate.theme";
    var LANG_KEY = "expensemate.lang";
    var SIDEBAR_KEY = "expensemate.sidebar";
    var DESKTOP_MIN_WIDTH = 992;

    var root = document.documentElement;
    var body = document.body;

    /* ----------------------------------------------------------------------
       Storage helpers (never throw if storage is blocked)
       ---------------------------------------------------------------------- */
    function readStorage(key) {
        try {
            return localStorage.getItem(key);
        } catch (e) {
            return null;
        }
    }

    function writeStorage(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch (e) {
            /* Storage unavailable (private mode, blocked): ignore. */
        }
    }

    /* ----------------------------------------------------------------------
       Small label dictionary for the buttons this file controls.
       Page text is translated separately by static/js/i18n.js.
       ---------------------------------------------------------------------- */
    var LABELS = {
        en: {
            darkMode: "Switch to dark mode",
            lightMode: "Switch to light mode",
            switchLang: "Switch language",
            showPassword: "Show password",
            hidePassword: "Hide password",
            collapse: "Collapse Sidebar",
            expand: "Expand Sidebar",
            openNav: "Open navigation",
            closeNav: "Close navigation"
        },
        ar: {
            darkMode: "التبديل إلى الوضع الداكن",
            lightMode: "التبديل إلى الوضع الفاتح",
            switchLang: "تغيير اللغة",
            showPassword: "إظهار كلمة المرور",
            hidePassword: "إخفاء كلمة المرور",
            collapse: "طي الشريط الجانبي",
            expand: "توسيع الشريط الجانبي",
            openNav: "فتح القائمة",
            closeNav: "إغلاق القائمة"
        }
    };

    function currentLang() {
        return root.getAttribute("lang") === "ar" ? "ar" : "en";
    }

    function label(key) {
        return LABELS[currentLang()][key];
    }

    function setLabel(element, text) {
        element.setAttribute("aria-label", text);
        element.setAttribute("title", text);
    }

    /* ----------------------------------------------------------------------
       Theme (light / dark)
       The saved theme is applied before first paint by a script in base.html.
       ---------------------------------------------------------------------- */
    function currentTheme() {
        return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    }

    function syncThemeButtons() {
        var dark = currentTheme() === "dark";

        document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
            var icon = button.querySelector("i");

            setLabel(button, dark ? label("lightMode") : label("darkMode"));
            button.setAttribute("aria-pressed", dark ? "true" : "false");

            if (icon) {
                icon.classList.toggle("bi-sun", dark);
                icon.classList.toggle("bi-moon-stars", !dark);
            }
        });
    }

    function applyTheme(theme) {
        root.setAttribute("data-theme", theme);
        root.setAttribute("data-bs-theme", theme);
        syncThemeButtons();
    }

    document.addEventListener("click", function (event) {
        if (!event.target.closest("[data-theme-toggle]")) {
            return;
        }

        var next = currentTheme() === "dark" ? "light" : "dark";

        writeStorage(THEME_KEY, next);
        applyTheme(next);
    });

    // Follow the device setting while the user has not chosen a theme.
    if (window.matchMedia) {
        var systemQuery = window.matchMedia("(prefers-color-scheme: dark)");
        var onSystemChange = function (event) {
            var saved = readStorage(THEME_KEY);

            if (saved !== "light" && saved !== "dark") {
                applyTheme(event.matches ? "dark" : "light");
            }
        };

        if (systemQuery.addEventListener) {
            systemQuery.addEventListener("change", onSystemChange);
        } else if (systemQuery.addListener) {
            systemQuery.addListener(onSystemChange);
        }
    }

    // Keep several open tabs in sync.
    window.addEventListener("storage", function (event) {
        if (event.key === THEME_KEY && (event.newValue === "light" || event.newValue === "dark")) {
            applyTheme(event.newValue);
        }

        if (event.key === LANG_KEY && (event.newValue === "en" || event.newValue === "ar")) {
            window.location.reload();
        }
    });

    /* ----------------------------------------------------------------------
       Language (English / Arabic)
       The pre-paint script in base.html sets lang, dir and the Bootstrap RTL
       stylesheet. Switching saves the choice and reloads the page, which
       applies direction and translation from a clean state.
       ---------------------------------------------------------------------- */
    function syncLanguageButtons() {
        var arabic = currentLang() === "ar";

        document.querySelectorAll("[data-lang-toggle]").forEach(function (button) {
            var text = button.querySelector("[data-lang-label]");

            setLabel(button, label("switchLang"));

            if (text) {
                text.textContent = arabic ? "English" : "العربية";
            }
        });
    }

    document.addEventListener("click", function (event) {
        if (!event.target.closest("[data-lang-toggle]")) {
            return;
        }

        writeStorage(LANG_KEY, currentLang() === "ar" ? "en" : "ar");
        window.location.reload();
    });

    /* ----------------------------------------------------------------------
       Show / hide password (works on every page, including login and register)
       Usage: <button type="button" data-toggle-password="input_id">
       ---------------------------------------------------------------------- */
    document.addEventListener("click", function (event) {
        var button = event.target.closest("[data-toggle-password]");

        if (!button) {
            return;
        }

        var input = document.getElementById(button.getAttribute("data-toggle-password"));

        if (!input) {
            return;
        }

        var show = input.type === "password";
        var icon = button.querySelector("i");

        input.type = show ? "text" : "password";
        button.setAttribute("aria-pressed", show ? "true" : "false");
        setLabel(button, show ? label("hidePassword") : label("showPassword"));

        if (icon) {
            icon.classList.toggle("bi-eye", !show);
            icon.classList.toggle("bi-eye-slash", show);
        }
    });

    function syncPasswordButtons() {
        document.querySelectorAll("[data-toggle-password]").forEach(function (button) {
            setLabel(button, label("showPassword"));
        });
    }

    /* ----------------------------------------------------------------------
       Initial state for the buttons above
       ---------------------------------------------------------------------- */
    syncThemeButtons();
    syncLanguageButtons();
    syncPasswordButtons();

    /* ----------------------------------------------------------------------
       Sidebar (authenticated pages only)
       ---------------------------------------------------------------------- */
    var sidebar = document.getElementById("appSidebar");
    var desktopToggle = document.getElementById("sidebarToggle");
    var mobileToggle = document.getElementById("mobileMenuBtn");
    var overlay = document.getElementById("sidebarOverlay");

    // Guest pages (login, register) have no sidebar, so there is nothing more to do.
    if (!sidebar) {
        return;
    }

    function isDesktop() {
        return window.innerWidth >= DESKTOP_MIN_WIDTH;
    }

    /* Desktop: collapse / expand */
    function syncDesktopToggle() {
        if (!desktopToggle) {
            return;
        }

        var collapsed = body.classList.contains("sidebar-collapsed");

        desktopToggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
        desktopToggle.setAttribute("title", collapsed ? label("expand") : label("collapse"));
    }

    function toggleCollapsed() {
        var collapsed = body.classList.toggle("sidebar-collapsed");

        writeStorage(SIDEBAR_KEY, collapsed ? "collapsed" : "expanded");
        syncDesktopToggle();
    }

    /* Mobile: drawer open / close */
    function syncMobileToggle() {
        if (!mobileToggle) {
            return;
        }

        var open = body.classList.contains("sidebar-open");

        mobileToggle.setAttribute("aria-expanded", open ? "true" : "false");
        mobileToggle.setAttribute("aria-label", open ? label("closeNav") : label("openNav"));
    }

    function openDrawer() {
        body.classList.add("sidebar-open");
        syncMobileToggle();
    }

    function closeDrawer() {
        body.classList.remove("sidebar-open");
        syncMobileToggle();
    }

    function toggleDrawer() {
        if (body.classList.contains("sidebar-open")) {
            closeDrawer();
        } else {
            openDrawer();
        }
    }

    /* Events */
    if (desktopToggle) {
        desktopToggle.addEventListener("click", toggleCollapsed);
    }

    if (mobileToggle) {
        mobileToggle.addEventListener("click", toggleDrawer);
    }

    if (overlay) {
        overlay.addEventListener("click", closeDrawer);
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && body.classList.contains("sidebar-open")) {
            closeDrawer();

            if (mobileToggle) {
                mobileToggle.focus();
            }
        }
    });

    sidebar.addEventListener("click", function (event) {
        if (event.target.closest("a") && !isDesktop()) {
            closeDrawer();
        }
    });

    var wasDesktop = isDesktop();

    window.addEventListener("resize", function () {
        var nowDesktop = isDesktop();

        if (nowDesktop === wasDesktop) {
            return;
        }

        wasDesktop = nowDesktop;

        if (nowDesktop) {
            closeDrawer();
            body.classList.toggle("sidebar-collapsed", readStorage(SIDEBAR_KEY) === "collapsed");
        } else {
            body.classList.remove("sidebar-collapsed");
        }

        syncDesktopToggle();
    });

    /* Initial sidebar state */
    if (!isDesktop()) {
        body.classList.remove("sidebar-collapsed");
    }

    syncDesktopToggle();
    syncMobileToggle();
})();