// دالة التنقل بين التابات الـ 10 بسلاسة
function openTab(tabId, element) {
    // إخفاء جميع الأقسام
    const sections = document.querySelectorAll('.tab-section');
    sections.forEach(sec => sec.classList.remove('active'));

    // إزالة حالة التفعيل من جميع روابط القائمة
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => link.classList.remove('active'));

    // إظهار القسم المطلوب
    const targetSection = document.getElementById(tabId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // تفعيل الزر في القائمة الجانبية
    if (element) {
        element.classList.add('active');
    } else {
        // في حالة الضغط على زر من داخل الصفحة الرئيسية
        const matchingLink = document.querySelector(`.nav-link[data-tab="${tabId}"]`);
        if (matchingLink) matchingLink.classList.add('active');
    }

    // إغلاق القائمة تلقائياً في شاشات الموبايل
    if (window.innerWidth <= 992) {
        document.getElementById('sidebar').classList.remove('open');
    }

    // الصعود لأعلى الصفحة بنعومة
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// فتح وغلق القائمة الجانبية في الموبايل
function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
}