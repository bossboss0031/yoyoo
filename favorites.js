// تحديث واجهة المستخدم لصفحة المفضلة عند تحميل المستند
document.addEventListener('DOMContentLoaded', () => {
    // التأكد من أن كائن الحالة (State) متوفر والوظيفة موجودة
    if (typeof State !== 'undefined' && State.renderFavoritesPage) {
        // استدعاء وظيفة عرض الكتب المفضلة
        State.renderFavoritesPage();
    }
});
