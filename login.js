// منع المستخدم المسجل دخوله من إعادة زيارة صفحة تسجيل الدخول
(function () {
    // التحقق من وجود مستخدم في الذاكرة المحلية
    const user = localStorage.getItem('kitabi_user');
    if (user) {
        // إعادة توجيه المستخدم إلى الصفحة الرئيسية إذا كان مسجلاً دخوله بالفعل
        window.location.href = 'index.html';
    }
})();
