// تحديث واجهة المستخدم لصفحة "كتبي" عند تحميل المستند
document.addEventListener('DOMContentLoaded', () => {
    // التأكد من أن كائن الحالة (State) متوفر والوظيفة موجودة
    if (typeof State !== 'undefined' && State.renderMyBooksPage) {
        // استدعاء وظيفة عرض الكتب التي تم شراؤها
        State.renderMyBooksPage();
    }
});
