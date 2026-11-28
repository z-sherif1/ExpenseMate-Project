
/* ==========================================================================
   ExpenseMate - Internationalization (i18n)
   Supports English and Arabic.
   No external libraries required.
   ========================================================================== */

(function () {
    "use strict";

    var STORAGE_KEY = "expensemate.lang";
    var DEFAULT_LANGUAGE = "en";

    /* ----------------------------------------------------------------------
       Translation dictionary
       ---------------------------------------------------------------------- */

    var translations = {
        en: {
            "ExpenseMate": "ExpenseMate",
            "Main Menu": "Main Menu",
            "Financial Planning": "Financial Planning",
            "Account": "Account",
            "Dashboard": "Dashboard",
            "Transactions": "Transactions",
            "Categories": "Categories",
            "Budgets": "Budgets",
            "Savings Goals": "Savings Goals",
            "My Profile": "My Profile",
            "Logout": "Logout",
            "Financial Management": "Financial Management",
            "AI Assistant": "AI Assistant",
            "Welcome": "Welcome",
            "Welcome, ": "Welcome, ",
            "Close": "Close",

            "Login": "Login",
            "Register": "Register",
            "Sign In": "Sign In",
            "Sign Up": "Sign Up",
            "Username": "Username",
            "Email": "Email",
            "Password": "Password",
            "Confirm Password": "Confirm Password",
            "Remember me": "Remember me",
            "Forgot Password?": "Forgot Password?",
            "Don't have an account?": "Don't have an account?",
            "Already have an account?": "Already have an account?",

            "Income": "Income",
            "Expense": "Expense",
            "Total Income": "Total Income",
            "Total Expenses": "Total Expenses",
            "Monthly Balance": "Monthly Balance",
            "Amount": "Amount",
            "Date": "Date",
            "Description": "Description",
            "Title": "Title",
            "Category": "Category",
            "Type": "Type",
            "Actions": "Actions",
            "Status": "Status",
            "Search": "Search",
            "Filter": "Filter",
            "All": "All",
            "Save": "Save",
            "Cancel": "Cancel",
            "Create": "Create",
            "Add": "Add",
            "Edit": "Edit",
            "Delete": "Delete",
            "Update": "Update",
            "Submit": "Submit",
            "Back": "Back",
            "View": "View",
            "Details": "Details",

            "Monthly Budget": "Monthly Budget",
            "Remaining Budget": "Remaining Budget",
            "Budget": "Budget",
            "Savings": "Savings",
            "Goal": "Goal",
            "Target Amount": "Target Amount",
            "Current Amount": "Current Amount",
            "Progress": "Progress",
            "Recent Transactions": "Recent Transactions",
            "No transactions found.": "No transactions found.",
            "No categories found.": "No categories found.",
            "No budgets found.": "No budgets found.",
            "No savings goals found.": "No savings goals found.",

            "Pending": "Pending",
            "In Progress": "In Progress",
            "Completed": "Completed",
            "Active": "Active",
            "Inactive": "Inactive",

            "Profile": "Profile",
            "Update Profile": "Update Profile",
            "Change Password": "Change Password",
            "First Name": "First Name",
            "Last Name": "Last Name",
            "Phone": "Phone",
            "Bio": "Bio",
            "Avatar": "Avatar",

            "Show password": "Show password",
            "Hide password": "Hide password",
            "Open navigation": "Open navigation",
            "Close navigation": "Close navigation",
            "Collapse Sidebar": "Collapse Sidebar",
            "Expand Sidebar": "Expand Sidebar",
            "Switch to dark mode": "Switch to dark mode",
            "Switch to light mode": "Switch to light mode",
            "Switch language": "Switch language",

            "Welcome back!": "Welcome back!",
            "Something went wrong.": "Something went wrong.",
            "Are you sure?": "Are you sure?",
            "This field is required.": "This field is required."
        },

        ar: {
            "ExpenseMate": "إكسبنس ميت",
            "Main Menu": "القائمة الرئيسية",
            "Financial Planning": "التخطيط المالي",
            "Account": "الحساب",
            "Dashboard": "لوحة التحكم",
            "Transactions": "المعاملات",
            "Categories": "التصنيفات",
            "Budgets": "الميزانيات",
            "Savings Goals": "أهداف الادخار",
            "My Profile": "ملفي الشخصي",
            "Logout": "تسجيل الخروج",
            "Financial Management": "الإدارة المالية",
            "AI Assistant": "المساعد الذكي",
            "Welcome": "مرحباً",
            "Welcome, ": "مرحباً، ",
            "Close": "إغلاق",

            "Login": "تسجيل الدخول",
            "Register": "إنشاء حساب",
            "Sign In": "دخول",
            "Sign Up": "إنشاء حساب",
            "Username": "اسم المستخدم",
            "Email": "البريد الإلكتروني",
            "Password": "كلمة المرور",
            "Confirm Password": "تأكيد كلمة المرور",
            "Remember me": "تذكرني",
            "Forgot Password?": "هل نسيت كلمة المرور؟",
            "Don't have an account?": "ليس لديك حساب؟",
            "Already have an account?": "لديك حساب بالفعل؟",

            "Income": "الدخل",
            "Expense": "المصروفات",
            "Total Income": "إجمالي الدخل",
            "Total Expenses": "إجمالي المصروفات",
            "Monthly Balance": "الرصيد الشهري",
            "Amount": "المبلغ",
            "Date": "التاريخ",
            "Description": "الوصف",
            "Title": "العنوان",
            "Category": "التصنيف",
            "Type": "النوع",
            "Actions": "الإجراءات",
            "Status": "الحالة",
            "Search": "بحث",
            "Filter": "تصفية",
            "All": "الكل",
            "Save": "حفظ",
            "Cancel": "إلغاء",
            "Create": "إنشاء",
            "Add": "إضافة",
            "Edit": "تعديل",
            "Delete": "حذف",
            "Update": "تحديث",
            "Submit": "إرسال",
            "Back": "رجوع",
            "View": "عرض",
            "Details": "التفاصيل",

            "Monthly Budget": "الميزانية الشهرية",
            "Remaining Budget": "الميزانية المتبقية",
            "Budget": "الميزانية",
            "Savings": "المدخرات",
            "Goal": "الهدف",
            "Target Amount": "المبلغ المستهدف",
            "Current Amount": "المبلغ الحالي",
            "Progress": "التقدم",
            "Recent Transactions": "أحدث المعاملات",
            "No transactions found.": "لم يتم العثور على معاملات.",
            "No categories found.": "لم يتم العثور على تصنيفات.",
            "No budgets found.": "لم يتم العثور على ميزانيات.",
            "No savings goals found.": "لم يتم العثور على أهداف ادخار.",

            "Pending": "قيد الانتظار",
            "In Progress": "قيد التنفيذ",
            "Completed": "مكتمل",
            "Active": "نشط",
            "Inactive": "غير نشط",

            "Profile": "الملف الشخصي",
            "Update Profile": "تحديث الملف الشخصي",
            "Change Password": "تغيير كلمة المرور",
            "First Name": "الاسم الأول",
            "Last Name": "اسم العائلة",
            "Phone": "رقم الهاتف",
            "Bio": "نبذة شخصية",
            "Avatar": "الصورة الشخصية",

            "Show password": "إظهار كلمة المرور",
            "Hide password": "إخفاء كلمة المرور",
            "Open navigation": "فتح القائمة",
            "Close navigation": "إغلاق القائمة",
            "Collapse Sidebar": "طي القائمة الجانبية",
            "Expand Sidebar": "توسيع القائمة الجانبية",
            "Switch to dark mode": "التبديل إلى الوضع الداكن",
            "Switch to light mode": "التبديل إلى الوضع الفاتح",
            "Switch language": "تغيير اللغة",

            "Welcome back!": "مرحباً بعودتك!",
            "Something went wrong.": "حدث خطأ ما.",
            "Are you sure?": "هل أنت متأكد؟",
            "This field is required.": "هذا الحقل مطلوب."
        }
    };

    /* ----------------------------------------------------------------------
       Language helpers
       ---------------------------------------------------------------------- */

    function getLanguage() {
        try {
            var savedLanguage = localStorage.getItem(STORAGE_KEY);

            if (savedLanguage === "ar" || savedLanguage === "en") {
                return savedLanguage;
            }
        } catch (e) {
            // Ignore storage errors.
        }

        return document.documentElement.getAttribute("lang") || DEFAULT_LANGUAGE;
    }

    function translateText(text, language) {
        var dictionary = translations[language] || translations.en;
        var trimmedText = text.trim();

        if (!trimmedText) {
            return text;
        }

        // Exact translation.
        if (Object.prototype.hasOwnProperty.call(dictionary, trimmedText)) {
            return text.replace(trimmedText, dictionary[trimmedText]);
        }

        // Preserve dynamic username after "Welcome, ".
        if (language === "ar" && trimmedText.indexOf("Welcome, ") === 0) {
            return text.replace("Welcome, ", "مرحباً، ");
        }

        return text;
    }

    /* ----------------------------------------------------------------------
       Translate text nodes
       ---------------------------------------------------------------------- */

    function translateTextNodes(language) {
        var walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode: function (node) {
                    var parent = node.parentElement;

                    if (!parent) {
                        return NodeFilter.FILTER_REJECT;
                    }

                    var ignoredTags = [
                        "SCRIPT",
                        "STYLE",
                        "NOSCRIPT",
                        "TEXTAREA",
                        "INPUT",
                        "CODE",
                        "PRE"
                    ];

                    if (ignoredTags.indexOf(parent.tagName) !== -1) {
                        return NodeFilter.FILTER_REJECT;
                    }

                    if (parent.closest("[data-no-translate]")) {
                        return NodeFilter.FILTER_REJECT;
                    }

                    return NodeFilter.FILTER_ACCEPT;
                }
            }
        );

        var nodes = [];
        var node;

        while ((node = walker.nextNode())) {
            nodes.push(node);
        }

        nodes.forEach(function (textNode) {
            var originalText = textNode.textContent;

            if (!textNode.__expenseMateOriginal) {
                textNode.__expenseMateOriginal = originalText;
            }

            textNode.textContent = translateText(
                textNode.__expenseMateOriginal,
                language
            );
        });
    }

    /* ----------------------------------------------------------------------
       Translate attributes
       ---------------------------------------------------------------------- */

    function translateAttributes(language) {
        var dictionary = translations[language] || translations.en;

        var attributes = [
            "placeholder",
            "title",
            "aria-label"
        ];

        document.querySelectorAll("*").forEach(function (element) {
            attributes.forEach(function (attribute) {
                var value = element.getAttribute(attribute);

                if (!value) {
                    return;
                }

                var originalKey = "expenseMateOriginal" +
                    attribute.replace(/-([a-z])/g, function (_, letter) {
                        return letter.toUpperCase();
                    });

                if (!element.dataset[originalKey]) {
                    element.dataset[originalKey] = value;
                }

                var originalValue = element.dataset[originalKey];

                if (Object.prototype.hasOwnProperty.call(dictionary, originalValue)) {
                    element.setAttribute(attribute, dictionary[originalValue]);
                } else if (language === "en") {
                    element.setAttribute(attribute, originalValue);
                }
            });
        });
    }

    /* ----------------------------------------------------------------------
       Translate elements using data-i18n attributes
       ---------------------------------------------------------------------- */

    function translateMarkedElements(language) {
        var dictionary = translations[language] || translations.en;

        document.querySelectorAll("[data-i18n]").forEach(function (element) {
            var key = element.getAttribute("data-i18n");

            if (!key || !Object.prototype.hasOwnProperty.call(dictionary, key)) {
                return;
            }

            if (!element.dataset.i18nOriginal) {
                element.dataset.i18nOriginal = element.textContent;
            }

            element.textContent = dictionary[key];
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
            var key = element.getAttribute("data-i18n-placeholder");

            if (key && Object.prototype.hasOwnProperty.call(dictionary, key)) {
                element.setAttribute("placeholder", dictionary[key]);
            }
        });
    }

    /* ----------------------------------------------------------------------
       Update language button labels
       ---------------------------------------------------------------------- */

    function updateLanguageButtons(language) {
        document.querySelectorAll("[data-lang-label]").forEach(function (label) {
            label.textContent = language === "en" ? "العربية" : "English";
        });

        document.querySelectorAll("[data-lang-toggle]").forEach(function (button) {
            var label = language === "en"
                ? "Switch language"
                : "تغيير اللغة";

            button.setAttribute("aria-label", label);
            button.setAttribute("title", label);
        });
    }

    /* ----------------------------------------------------------------------
       Apply language
       ---------------------------------------------------------------------- */

    function applyLanguage(language) {
        if (language !== "ar" && language !== "en") {
            language = DEFAULT_LANGUAGE;
        }

        var root = document.documentElement;

        root.setAttribute("lang", language);
        root.setAttribute("dir", language === "ar" ? "rtl" : "ltr");

        var bootstrapCss = document.getElementById("bootstrapCss");

        if (bootstrapCss) {
            bootstrapCss.href = language === "ar"
                ? "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css"
                : "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
        }

        try {
            localStorage.setItem(STORAGE_KEY, language);
        } catch (e) {
            // Ignore storage errors.
        }

        translateTextNodes(language);
        translateAttributes(language);
        translateMarkedElements(language);
        updateLanguageButtons(language);

        document.dispatchEvent(
            new CustomEvent("expensemate:language-changed", {
                detail: { language: language }
            })
        );
    }

    /* ----------------------------------------------------------------------
       Public API - used by base.js
       ---------------------------------------------------------------------- */

    window.ExpenseMateI18n = {
        getLanguage: getLanguage,
        setLanguage: applyLanguage,
        translate: function (key, language) {
            language = language || getLanguage();

            return (translations[language] || translations.en)[key] || key;
        },
        translatePage: function () {
            applyLanguage(getLanguage());
        },
        translations: translations
    };

    /* ----------------------------------------------------------------------
       Initial setup
       ---------------------------------------------------------------------- */

    document.addEventListener("DOMContentLoaded", function () {
        applyLanguage(getLanguage());
    });

})();
