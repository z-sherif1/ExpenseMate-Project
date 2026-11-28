/* ==========================================================================
   ExpenseMate - Arabic translation (frontend only)
   Runs only when <html lang="ar">. It replaces English interface text with
   Arabic by matching it against a dictionary. Text that is not in the
   dictionary (user data, AI replies, backend messages) is left unchanged.
   ========================================================================== */

(function () {
    "use strict";

    if (document.documentElement.getAttribute("lang") !== "ar") {
        return;
    }

    /* ----------------------------------------------------------------------
       Dictionary (exact text -> Arabic)
       ---------------------------------------------------------------------- */
    var DICT = {
        /* Layout and navigation */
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
        "Close": "إغلاق",

        /* Common */
        "Cancel": "إلغاء",
        "Edit": "تعديل",
        "Delete": "حذف",
        "Update": "تحديث",
        "Actions": "الإجراءات",
        "Yes, Delete": "نعم، احذف",
        "Confirm Delete": "تأكيد الحذف",
        "Save Changes": "حفظ التغييرات",
        "Are you sure?": "هل أنت متأكد؟",
        "This action cannot be undone.": "لا يمكن التراجع عن هذا الإجراء.",
        "Are you sure you want to delete": "هل أنت متأكد أنك تريد حذف",
        "Are you sure you want to delete the budget for": "هل أنت متأكد أنك تريد حذف ميزانية",
        "Are you sure you want to delete this transaction?": "هل أنت متأكد أنك تريد حذف هذه المعاملة؟",
        "?": "؟",

        /* Types and amounts */
        "Income": "الدخل",
        "Expense": "المصروف",
        "Expenses": "المصروفات",
        "Category": "التصنيف",
        "Type": "النوع",
        "Amount": "المبلغ",
        "Date": "التاريخ",
        "Description": "الوصف",
        "No Category": "بدون تصنيف",
        "Uncategorized": "غير مصنف",

        /* Transactions */
        "My Transactions": "معاملاتي",
        "Track every income and expense in one place.": "تابع كل دخل ومصروف في مكان واحد.",
        "Add Transaction": "إضافة معاملة",
        "Add your first transaction": "أضف أول معاملة لك",
        "You don't have any transactions yet.": "ليس لديك أي معاملات بعد.",
        "Add New Transaction": "إضافة معاملة جديدة",
        "Record a new income or expense.": "سجّل دخلاً أو مصروفاً جديداً.",
        "Back to Transactions": "العودة إلى المعاملات",
        "Save Transaction": "حفظ المعاملة",
        "Edit Transaction": "تعديل المعاملة",
        "Update the details of this income or expense.": "حدّث تفاصيل هذا الدخل أو المصروف.",
        "Update Transaction": "تحديث المعاملة",
        "Delete Transaction": "حذف المعاملة",

        /* Categories */
        "My Categories": "تصنيفاتي",
        "Organize your income and expenses with custom categories.": "نظّم دخلك ومصروفاتك بتصنيفات مخصصة.",
        "Add Category": "إضافة تصنيف",
        "Add your first category": "أضف أول تصنيف لك",
        "You don't have any categories yet.": "ليس لديك أي تصنيفات بعد.",
        "Add New Category": "إضافة تصنيف جديد",
        "Create a category to organize your income and expenses.": "أنشئ تصنيفاً لتنظيم دخلك ومصروفاتك.",
        "Back to Categories": "العودة إلى التصنيفات",
        "Save Category": "حفظ التصنيف",
        "Edit Category": "تعديل التصنيف",
        "Update the name or type of this category.": "حدّث اسم هذا التصنيف أو نوعه.",
        "Update Category": "تحديث التصنيف",
        "Delete Category": "حذف التصنيف",

        /* Dashboard */
        "Financial Dashboard": "لوحة التحكم المالية",
        "Total Income": "إجمالي الدخل",
        "Total Expenses": "إجمالي المصروفات",
        "Monthly Balance": "الرصيد الشهري",
        "Monthly Budget": "الميزانية الشهرية",
        "Budget Amount": "مبلغ الميزانية",
        "Remaining": "المتبقي",
        "Budget Usage": "استخدام الميزانية",
        "You haven't created a budget for this month yet.": "لم تنشئ ميزانية لهذا الشهر بعد.",
        "Create Budget": "إنشاء ميزانية",
        "Add Goal": "إضافة هدف",
        "You don't have any savings goals yet.": "ليس لديك أي أهداف ادخار بعد.",
        "Recent Transactions": "أحدث المعاملات",
        "View All Transactions": "عرض كل المعاملات",
        "No transactions this month.": "لا توجد معاملات هذا الشهر.",

        /* Budgets */
        "My Budgets": "ميزانياتي",
        "Monthly Budgets": "الميزانيات الشهرية",
        "Set spending limits and watch your progress each month.": "حدّد حدود الإنفاق وتابع تقدمك كل شهر.",
        "Add Budget": "إضافة ميزانية",
        "Add your first budget": "أضف أول ميزانية لك",
        "You don't have any budgets yet.": "ليس لديك أي ميزانيات بعد.",
        "Budget Period": "فترة الميزانية",
        "Budget": "الميزانية",
        "Over budget": "تجاوز الميزانية",
        "Near limit": "قريب من الحد",
        "Create Monthly Budget": "إنشاء ميزانية شهرية",
        "Set a spending limit for the month.": "حدّد حد الإنفاق للشهر.",
        "Back to Budgets": "العودة إلى الميزانيات",
        "Save Budget": "حفظ الميزانية",
        "Update Budget": "تحديث الميزانية",
        "Adjust the spending limit for this month.": "عدّل حد الإنفاق لهذا الشهر.",
        "Delete Budget": "حذف الميزانية",
        "Create Budget Title": "إنشاء ميزانية",

        /* Savings goals */
        "My Savings Goals": "أهداف الادخار الخاصة بي",
        "Track your progress toward everything you're saving for.": "تابع تقدمك نحو كل ما تدّخر من أجله.",
        "Create Goal": "إنشاء هدف",
        "Create your first goal": "أنشئ أول هدف لك",
        "Active": "نشط",
        "Completed": "مكتمل",
        "Target Amount": "المبلغ المستهدف",
        "Saved Amount": "المبلغ المدخر",
        "Current Savings": "المدخرات الحالية",
        "Target Date": "التاريخ المستهدف",
        "Progress": "التقدم",
        "Add Savings": "إضافة مدخرات",
        "Put money toward this goal and move closer to your target.": "ضع مبلغاً نحو هذا الهدف واقترب من هدفك.",
        "Create Savings Goal": "إنشاء هدف ادخار",
        "Set a target and start saving toward it.": "حدّد هدفاً وابدأ الادخار من أجله.",
        "Back to Goals": "العودة إلى الأهداف",
        "Update Savings Goal": "تحديث هدف الادخار",
        "Adjust the details of this goal.": "عدّل تفاصيل هذا الهدف.",
        "Delete Savings Goal": "حذف هدف الادخار",
        "Update Goal": "تحديث الهدف",
        "Delete Goal": "حذف الهدف",

        /* Accounts */
        "Login": "تسجيل الدخول",
        "Welcome back to ExpenseMate!": "مرحباً بعودتك إلى ExpenseMate!",
        "Username": "اسم المستخدم",
        "Password": "كلمة المرور",
        "Invalid username or password.": "اسم المستخدم أو كلمة المرور غير صحيحة.",
        "Don't have an account?": "ليس لديك حساب؟",
        "Register": "إنشاء حساب",
        "Create Account": "إنشاء حساب",
        "Please fill in this form to create an account.": "يرجى ملء هذا النموذج لإنشاء حساب.",
        "Email": "البريد الإلكتروني",
        "Confirm Password": "تأكيد كلمة المرور",
        "Already have an account?": "لديك حساب بالفعل؟",
        "Your account details and personal information.": "تفاصيل حسابك ومعلوماتك الشخصية.",
        "Edit Profile": "تعديل الملف الشخصي",
        "Bio": "نبذة تعريفية",
        "No bio added yet.": "لم تتم إضافة نبذة بعد.",
        "Update Profile": "تحديث الملف الشخصي",
        "Change your bio or profile picture.": "غيّر نبذتك أو صورتك الشخصية.",
        "Back to Profile": "العودة إلى الملف الشخصي",
        "Avatar": "الصورة الشخصية",
        "Profile Picture": "الصورة الشخصية",

        /* AI assistant */
        "ExpenseMate AI Assistant": "مساعد ExpenseMate الذكي",
        "Ask me anything about managing your money.": "اسألني أي شيء عن إدارة أموالك.",
        "ExpenseMate AI": "ExpenseMate الذكي",
        "AI Response": "رد المساعد",
        "Your Question": "سؤالك",
        "Ask AI": "اسأل المساعد",
        "Example: How can I reduce my monthly expenses?": "مثال: كيف يمكنني تقليل مصروفاتي الشهرية؟",

        /* Common Django form labels (best effort; real labels come from forms.py) */
        "Name": "الاسم",
        "Category type": "نوع التصنيف",
        "Month": "الشهر",
        "Year": "السنة",
        "Title": "العنوان",
        "Target amount": "المبلغ المستهدف",
        "Current amount": "المبلغ الحالي",
        "Target date": "التاريخ المستهدف",
        "Is completed": "مكتمل"
    };

    /* Case-insensitive index, so "Target amount" also matches "Target Amount" */
    var LOWER = {};
    Object.keys(DICT).forEach(function (key) {
        LOWER[key.toLowerCase()] = DICT[key];
    });

    /* ----------------------------------------------------------------------
       Patterns for text that contains dynamic values
       ---------------------------------------------------------------------- */
    var PATTERNS = [
        [/^Welcome, (.+)$/, "مرحباً، $1"],
        [
            /^Welcome back, (.+?)! Here's your financial summary for this month\.$/,
            "مرحباً بعودتك، $1! إليك ملخصك المالي لهذا الشهر."
        ],
        [
            /^Hi (.+?)! Ask me anything about managing your money, such as budgeting, saving or reducing your expenses\.$/,
            "مرحباً $1! اسألني أي شيء عن إدارة أموالك، مثل الميزانية والادخار أو تقليل مصروفاتك."
        ],
        [/^([\d.,\-]+)% Used$/, "$1% مستخدم"],
        [/^(.+) EGP$/, "$1 ج.م"],
        [/^Are you sure you want to delete (.+)\?$/, "هل أنت متأكد أنك تريد حذف $1؟"]
    ];

    /* ----------------------------------------------------------------------
       Translate one string. Returns null when there is no match.
       ---------------------------------------------------------------------- */
    function translate(text) {
        var core = text.replace(/\s+/g, " ").replace(/\u2019/g, "'").trim();

        if (!core) {
            return null;
        }

        if (Object.prototype.hasOwnProperty.call(DICT, core)) {
            return DICT[core];
        }

        var lower = core.toLowerCase();

        if (Object.prototype.hasOwnProperty.call(LOWER, lower)) {
            return LOWER[lower];
        }

        // Django labels end with a colon: "Amount:"
        if (core.charAt(core.length - 1) === ":") {
            var bare = core.slice(0, -1).trim().toLowerCase();

            if (Object.prototype.hasOwnProperty.call(LOWER, bare)) {
                return LOWER[bare] + ":";
            }
        }

        for (var i = 0; i < PATTERNS.length; i++) {
            if (PATTERNS[i][0].test(core)) {
                return core.replace(PATTERNS[i][0], PATTERNS[i][1]);
            }
        }

        return null;
    }

    /* ----------------------------------------------------------------------
       Apply to the page
       ---------------------------------------------------------------------- */
    var SKIP = "script, style, textarea, code, pre, [data-no-translate]";

    function translateTextNodes() {
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
        var nodes = [];
        var node;

        while ((node = walker.nextNode())) {
            if (node.parentElement && !node.parentElement.closest(SKIP)) {
                nodes.push(node);
            }
        }

        nodes.forEach(function (textNode) {
            var parts = textNode.nodeValue.match(/^(\s*)([\s\S]*?)(\s*)$/);
            var result = translate(parts[2]);

            if (result !== null) {
                textNode.nodeValue = parts[1] + result + parts[3];
            }
        });
    }

    function translateAttributes() {
        var attributes = ["placeholder", "title", "aria-label", "alt"];

        document.querySelectorAll("[placeholder], [title], [aria-label], [alt]").forEach(function (element) {
            if (element.closest("[data-no-translate]")) {
                return;
            }

            attributes.forEach(function (name) {
                var value = element.getAttribute(name);

                if (value) {
                    var result = translate(value);

                    if (result !== null) {
                        element.setAttribute(name, result);
                    }
                }
            });
        });
    }

    function translateDocumentTitle() {
        var parts = document.title.split(" | ");
        var result = translate(parts[0]);

        if (result !== null) {
            parts[0] = result;
            document.title = parts.join(" | ");
        }
    }

    function run() {
        try {
            translateTextNodes();
            translateAttributes();
            translateDocumentTitle();
        } catch (e) {
            /* Never break the page if translation fails. */
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", run);
    } else {
        run();
    }
})();