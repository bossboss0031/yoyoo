// معالجة عرض تفاصيل الكتاب بناءً على المعرف (ID) في الرابط
document.addEventListener('DOMContentLoaded', () => {
    // الحصول على معرّف الكتاب من عنوان URL (مثلاً ?id=1)
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));

    // التحقق من وجود المعرّف
    if (!id) {
        document.getElementById('book-title').innerText = "الكتاب غير موجود";
        return;
    }

    // جلب بيانات الكتاب من الحالة المركزية (State)
    const book = State.getBook(id);
    if (book) {
        // تحديث عنوان الصفحة وعناصر واجهة المستخدم ببيانات الكتاب
        document.title = `KITABI Library | ${book.title}`;
        document.getElementById('book-title').innerText = book.title;
        document.getElementById('book-author').innerText = book.author;
        document.getElementById('tab-author-name').innerText = book.author;
        document.getElementById('book-price').innerText = '$' + book.price.toFixed(2);

        // عرض صورة الغلاف إذا كانت متوفرة، أو استخدام تدرج لوني وحرف
        if (book.coverImage) {
            const front = document.getElementById('book-cover-front');
            front.style.background = 'none';
            front.innerHTML = `<img src="${book.coverImage}" alt="${book.title}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 4px;">`;
        } else {
            document.getElementById('book-cover-front').innerText = book.cover;
            document.getElementById('book-cover-front').style.background = book.color;
        }

        // دالة لتحديث شكل زر المفضلة بناءً على حالة الكتاب (مضاف أم لا)
        const updateFavBtn = () => {
            const favs = State.getFavorites();
            const btn = document.getElementById('btn-fav');
            if (favs.includes(book.id)) {
                btn.innerText = "حذف من المفضلة";
                btn.style.background = "#ff4757";
                btn.style.borderColor = "#ff4757";
            } else {
                btn.innerText = "أضف إلى المفضلة";
                btn.style.background = ""; // إعادة التنسيق الافتراضي
                btn.style.borderColor = "";
            }
        };

        // التحقق الأولي من حالة المفضلة
        updateFavBtn();

        // ربط الأزرار بالوظائف المخصصة لها
        document.getElementById('btn-buy').onclick = () => State.addToCart(book.id);
        document.getElementById('btn-read').onclick = () => window.location.href = `read.html?id=${book.id}`;
        document.getElementById('btn-fav').onclick = () => {
            State.toggleFavorite(book.id);
            updateFavBtn();
        };
    } else {
        // عرض رسالة خطأ إذا لم يتم العثور على الكتاب
        document.getElementById('book-title').innerText = "الكتاب غير موجود";
    }
});
