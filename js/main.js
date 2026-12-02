
const courses = [


    {
        title: "تعلم HTML و CSS",
        category: "programming",
        categoryName: "البرمجة",
        description: "تعلم بناء صفحات الويب وتنسيقها من الصفر.",
        icon: "💻",
        cover: "cover-blue",
        lessons: 24,
        level: "مبتدئ"
    },

    {
        title: "JavaScript للمبتدئين",
        category: "programming",
        categoryName: "البرمجة",
        description: "تعلم البرمجة والتفاعل في صفحات الويب.",
        icon: "⚡",
        cover: "cover-purple",
        lessons: 30,
        level: "متوسط"
    },

    {
        title: "أساسيات التصميم الجرافيكي",
        category: "design",
        categoryName: "التصميم",
        description: "تعرف على مبادئ الألوان والتصميم الإبداعي.",
        icon: "🎨",
        cover: "cover-pink",
        lessons: 18,
        level: "مبتدئ"
    },

    {
        title: "إدارة المشاريع",
        category: "business",
        categoryName: "الإدارة",
        description: "تعلم تخطيط المشاريع وإدارة الوقت والموارد.",
        icon: "📊",
        cover: "cover-orange",
        lessons: 20,
        level: "متوسط"
    },

    {
        title: "قواعد البيانات SQL",
        category: "technology",
        categoryName: "التكنولوجيا",
        description: "تعلم إنشاء قواعد البيانات وإدارة المعلومات.",
        icon: "🗄️",
        cover: "cover-green",
        lessons: 22,
        level: "متوسط"
    },

    {
        title: "الأمن السيبراني",
        category: "technology",
        categoryName: "التكنولوجيا",
        description: "تعرف على أساسيات حماية الأنظمة والشبكات.",
        icon: "🔐",
        cover: "cover-dark",
        lessons: 16,
        level: "مبتدئ"
    }

];


// ======================================
// 2. تحديد عناصر الصفحة
// ======================================

const coursesGrid = document.getElementById("coursesGrid");

const courseSearch = document.getElementById("courseSearch");

const filterButtons = document.querySelectorAll(".filter-btn");

const noResults = document.getElementById("noResults");

const themeToggle = document.getElementById("themeToggle");

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");
if(coursesGrid){




// ======================================
// 3. عرض الدورات
// ======================================

function displayCourses(courseList) {

    coursesGrid.innerHTML = "";

    courseList.forEach(function(course) {

        const courseCard = document.createElement("article");

        courseCard.className = "course-card";

        courseCard.innerHTML = `

            <div class="course-cover ${course.cover}">
                ${course.icon}
            </div>

            <div class="course-info">

                <span class="course-category">
                    ${course.categoryName}
                </span>

                <h3>${course.title}</h3>

                <p>${course.description}</p>

                <div class="course-meta">

                    <span>📖 ${course.lessons} درس</span>

                    <span>🎯 ${course.level}</span>

                </div>

                <a href="register.html" class="course-link">
                    التسجيل في الدورة
                </a>

            </div>

        `;

        coursesGrid.appendChild(courseCard);

    });

    noResults.hidden = courseList.length !== 0;

}


// ======================================
// 4. تشغيل عرض الدورات أول مرة
// ======================================

displayCourses(courses);


// ======================================
// 5. البحث والتصفية
// ======================================

let selectedCategory = "all";


function filterCourses() {

    const searchText = courseSearch.value
        .trim()
        .toLowerCase();

    const filteredCourses = courses.filter(function(course) {

        const matchesCategory =
            selectedCategory === "all" ||
            course.category === selectedCategory;

        const matchesSearch =
            course.title.toLowerCase().includes(searchText) ||
            course.description.toLowerCase().includes(searchText) ||
            course.categoryName.includes(searchText);

        return matchesCategory && matchesSearch;

    });

    displayCourses(filteredCourses);

}


// عند الكتابة في مربع البحث
courseSearch.addEventListener("input", filterCourses);


// عند الضغط على تصنيف معين
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterCourses();

    });

});


// ======================================
// 6. الوضع الليلي والنهاري
// ======================================

function applyTheme(isDark) {

    document.body.classList.toggle("dark-mode", isDark);

    themeToggle.textContent = isDark ? "☀" : "◐";

}


// قراءة الوضع المحفوظ
const savedTheme = localStorage.getItem("eduzone-theme");

applyTheme(savedTheme === "dark");


// تغيير الوضع عند الضغط
themeToggle.addEventListener("click", function() {

    const isDark = !document.body.classList.contains("dark-mode");

    applyTheme(isDark);

    localStorage.setItem(
        "eduzone-theme",
        isDark ? "dark" : "light"
    );

    showToast(
        isDark ? "تم تفعيل الوضع الليلي" : "تم تفعيل الوضع النهاري"
    );

});


// ======================================
// 7. قائمة الهاتف
// ======================================

menuToggle.addEventListener("click", ()=> {

    navLinks.classList.toggle("active");

});


// إغلاق القائمة بعد اختيار رابط
navLinks.querySelectorAll("a").forEach(link =>{

    link.addEventListener("click", () =>{

        navLinks.classList.remove("active");

    

    });

});


// ======================================
// 8. الرسائل التفاعلية
// ======================================

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(function() {

        toast.classList.remove("show");

    }, 2500);

}


// ======================================
// 9. السنة الحالية تلقائيًا
// ======================================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// ======================================
// 10. رسالة تشغيل الموقع
// ======================================

console.log("EduZone is running successfully!");
}
// ======================================
// 11. وظيفة تسجيل الدخول
// ======================================
/* =================================
   نظام الحسابات التجريبي EduZone
================================= */

// قراءة الحسابات المحفوظة
function getUsers() {
    return JSON.parse(localStorage.getItem("eduzoneUsers") || "[]");
}


// إنشاء حساب جديد
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim().toLowerCase();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("registerMessage");

        if (name.length < 3) {
            message.textContent = "الاسم يجب أن يتكون من 3 أحرف على الأقل.";
            message.style.color = "red";
            return;
        }

        if (password.length < 6) {
            message.textContent = "كلمة المرور يجب أن تكون 6 أحرف على الأقل.";
            message.style.color = "red";
            return;
        }

        if (password !== confirmPassword) {
            message.textContent = "كلمتا المرور غير متطابقتين.";
            message.style.color = "red";
            return;
        }

        const users = getUsers();

        const existingUser = users.find(function(user) {
            return user.email === email;
        });

        if (existingUser) {
            message.textContent = "هذا البريد الإلكتروني مسجل بالفعل.";
            message.style.color = "red";
            return;
        }

        users.push({
            name: name,
            email: email,
            password: password
        });

        localStorage.setItem("eduzoneUsers", JSON.stringify(users));

        message.textContent = "تم إنشاء حسابك بنجاح! يمكنك تسجيل الدخول الآن.";
        message.style.color = "green";

        registerForm.reset();

    });

}


// تسجيل الدخول
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        if (password.length < 6) {
            message.textContent = "كلمة المرور يجب أن تكون 6 أحرف على الأقل.";
            message.style.color = "red";
            return;
        }

        const users = getUsers();

        const foundUser = users.find(function(user) {
            return user.email === email && user.password === password;
        });

        if (!foundUser) {
            message.textContent = "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
            message.style.color = "red";
            return;
        }

        sessionStorage.setItem("eduzoneCurrentUser", JSON.stringify({
            name: foundUser.name,
            email: foundUser.email
        }));

        message.textContent = "مرحباً بك يا " + foundUser.name + "! تم تسجيل الدخول بنجاح.";
        message.style.color = "green";
        setTimeout(Function(){
            window.location.href="dashboard.html";
        },1000);

    });

}
// إظهار وإخفاء كلمة المرور
const passwordButtons = document.querySelectorAll(".toggle-password");

passwordButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        const targetId = button.getAttribute("data-target");
        const passwordInput = document.getElementById(targetId);

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            button.textContent = "🙈";
            button.setAttribute("aria-label", "إخفاء كلمة المرور");
        } else {
            passwordInput.type = "password";
            button.textContent = "👁";
            button.setAttribute("aria-label", "إظهار كلمة المرور");
        }

    });
});

// عرض اسم المستخدم والبريد الإلكتروني في لوحة التحكم
const dashboardName = document.getElementById("dashboardName");
const dashboardEmail = document.getElementById("dashboardEmail");

if (dashboardName && dashboardEmail) {
    const currentUser = sessionStorage.getItem("eduzoneCurrentUser");

    if (currentUser) {
        const user = JSON.parse(currentUser);

        dashboardName.textContent = user.name;
        dashboardEmail.textContent = user.email;
    }
}