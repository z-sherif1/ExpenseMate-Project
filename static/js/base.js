
/* ==========================================================================
   ExpenseMate - Base JavaScript
   Theme, language, password visibility and sidebar controls.
   No external libraries required.
   ========================================================================== */

(function () {
    "use strict";

    /* ======================================================================
       1. THEME: LIGHT / DARK
       ====================================================================== */

    var THEME_STORAGE_KEY = "expensemate.theme";
    var root = document.documentElement;

    function getSavedTheme() {
        try {
            var saved = localStorage.getItem(THEME_STORAGE_KEY);

            if (saved === "light" || saved === "dark") {
                return saved;
            }
        } catch (e) {
            // Ignore storage errors.
        }

        if (
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
        ) {
            return "dark";
        }

        return "light";
    }

    function updateThemeButtons(theme) {
        document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
            var icon = button.querySelector("i");
            var isDark = theme === "dark";

            button.setAttribute(
                "aria-label",
                isDark ? "Switch to light mode" : "Switch to dark mode"
            );

            button.setAttribute(
                "title",
                isDark ? "Switch to light mode" : "Switch to dark mode"
            );

            if (icon) {
                icon.classList.toggle("bi-moon-stars", !isDark);
                icon.classList.toggle("bi-sun", isDark);
            }
        });
    }

    function applyTheme(theme) {
        if (theme !== "light" && theme !== "dark") {
            theme = "light";
        }

        root.setAttribute("data-theme", theme);
        root.setAttribute("data-bs-theme", theme);

        try {
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch (e) {
            // Ignore storage errors.
        }

        updateThemeButtons(theme);

        document.dispatchEvent(
            new CustomEvent("expensemate:theme-changed", {
                detail: { theme: theme }
            })
        );
    }

    document.addEventListener("click", function (event) {
        var button = event.target.closest("[data-theme-toggle]");

        if (!button) {
            return;
        }

        var currentTheme = root.getAttribute("data-theme") || "light";
        var newTheme = currentTheme === "dark" ? "light" : "dark";

        applyTheme(newTheme);
    });

    /* ======================================================================
       2. LANGUAGE: ENGLISH / ARABIC
       ====================================================================== */

    function getCurrentLanguage() {
        if (window.ExpenseMateI18n) {
            return window.ExpenseMateI18n.getLanguage();
        }

        return root.getAttribute("lang") || "en";
    }

    function toggleLanguage() {
        if (!window.ExpenseMateI18n) {
            console.error(
                "ExpenseMate: i18n.js is not loaded. Check the script order."
            );
            return;
        }

        var currentLanguage = getCurrentLanguage();

        var newLanguage = currentLanguage === "en" ? "ar" : "en";

        window.ExpenseMateI18n.setLanguage(newLanguage);
    }

    document.addEventListener("click", function (event) {
        var button = event.target.closest("[data-lang-toggle]");

        if (!button) {
            return;
        }

        toggleLanguage();
    });

    /* ======================================================================
       3. INITIAL THEME AND LANGUAGE BUTTONS
       ====================================================================== */

    document.addEventListener("DOMContentLoaded", function () {
        applyTheme(getSavedTheme());

        if (window.ExpenseMateI18n) {
            updateLanguageButtons(getCurrentLanguage());
        }
    });

    /* ======================================================================
       4. SHOW / HIDE PASSWORD
       ====================================================================== */

    document.addEventListener("click", function (event) {
        var button = event.target.closest("[data-toggle-password]");

        if (!button) {
            return;
        }

        var input = document.getElementById(
            button.getAttribute("data-toggle-password")
        );

        if (!input) {
            return;
        }

        var show = input.type === "password";
        var icon = button.querySelector("i");

        input.type = show ? "text" : "password";

        button.setAttribute("aria-pressed", show ? "true" : "false");
        button.setAttribute(
            "aria-label",
            show ? "Hide password" : "Show password"
        );
        button.setAttribute(
            "title",
            show ? "Hide password" : "Show password"
        );

        if (icon) {
            icon.classList.toggle("bi-eye", !show);
            icon.classList.toggle("bi-eye-slash", show);
        }
    });

    /* ======================================================================
       5. SIDEBAR
       ====================================================================== */

    var SIDEBAR_STORAGE_KEY = "expensemate.sidebar";
    var DESKTOP_MIN_WIDTH = 992;

    var body = document.body;
    var sidebar = document.getElementById("appSidebar");
    var desktopToggle = document.getElementById("sidebarToggle");
    var mobileToggle = document.getElementById("mobileMenuBtn");
    var overlay = document.getElementById("sidebarOverlay");

    // Guest pages have no sidebar.
    if (!sidebar) {
        return;
    }

    function isDesktop() {
        return window.innerWidth >= DESKTOP_MIN_WIDTH;
    }

    function readSavedSidebarState() {
        try {
            return localStorage.getItem(SIDEBAR_STORAGE_KEY);
        } catch (e) {
            return null;
        }
    }

    function saveSidebarState(value) {
        try {
            localStorage.setItem(SIDEBAR_STORAGE_KEY, value);
        } catch (e) {
            // Ignore storage errors.
        }
    }

    /* Desktop sidebar */

    function syncDesktopToggle() {
        if (!desktopToggle) {
            return;
        }

        var collapsed = body.classList.contains("sidebar-collapsed");

        desktopToggle.setAttribute(
            "aria-expanded",
            collapsed ? "false" : "true"
        );

        desktopToggle.setAttribute(
            "title",
            collapsed ? "Expand Sidebar" : "Collapse Sidebar"
        );
    }

    function toggleCollapsed() {
        var collapsed = body.classList.toggle("sidebar-collapsed");

        saveSidebarState(collapsed ? "collapsed" : "expanded");

        syncDesktopToggle();
    }

    /* Mobile navigation drawer */

    function syncMobileToggle() {
        if (!mobileToggle) {
            return;
        }

        var open = body.classList.contains("sidebar-open");

        mobileToggle.setAttribute(
            "aria-expanded",
            open ? "true" : "false"
        );

        mobileToggle.setAttribute(
            "aria-label",
            open ? "Close navigation" : "Open navigation"
        );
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

    /* Sidebar events */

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
        if (
            event.key === "Escape" &&
            body.classList.contains("sidebar-open")
        ) {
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

    /* Handle screen resizing */

    var wasDesktop = isDesktop();

    window.addEventListener("resize", function () {
        var nowDesktop = isDesktop();

        if (nowDesktop === wasDesktop) {
            return;
        }

        wasDesktop = nowDesktop;

        if (nowDesktop) {
            closeDrawer();

            body.classList.toggle(
                "sidebar-collapsed",
                readSavedSidebarState() === "collapsed"
            );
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
