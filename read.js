// منطق صفحة القراءة والتحقق من صلاحية الوصول
document.addEventListener('DOMContentLoaded', () => {
    // الحصول على معرّف الكتاب من الرابط
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));

    const backLink = document.getElementById('back-link');

    if (id) {
        // التحقق مما إذا كان المستخدم قد اشترى الكتاب فعلاً قبل السماح بالقراءة
        if (!State.hasPurchased(id)) {
            alert('لم تقم بشراء هذا الكتاب. يرجى الشراء أولاً لتتمكن من القراءة.');
            window.location.href = 'book-detail.html?id=' + id;
            return;
        }

        // جلب بيانات الكتاب لتحديث رأس الصفحة (Header)
        const book = State.getBook(id);
        if (book) {
            document.getElementById('book-title-header').innerText = `قراءة: ${book.title}`;
            document.title = `قراءة ${book.title} | KITABI`;
        }
    } else {
        // في حال عدم وجود معرّف، يظهر كعرض تجريبي
        backLink.href = 'library.html';
        document.getElementById('book-title-header').innerText = "عرض تجريبي للقراءة";
    }
});
