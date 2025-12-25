// إدارة حالة التطبيق المركزية
// هذا الملف يحتوي على بيانات الكتب والوظائف الأساسية مثل السلة والمفضلة

const BOOKS = [
    { id: 1, title: "Nebula Dreams", author: "A. Stellar", price: 14.99, cover: "N", color: "linear-gradient(135deg, #FF6B6B, #556270)", coverImage: "photo_2025-12-23_14-33-37.jpg" },
    { id: 2, title: "Wicked King", author: "Holly Black", price: 12.50, cover: "W", color: "linear-gradient(135deg, #4ECDC4, #556270)", coverImage: "photo_2025-12-23_14-46-19.jpg" },
    { id: 3, title: "The Tilting House", author: "Tom Llewellyn", price: 18.99, cover: "T", color: "linear-gradient(135deg, #A8E6CE, #DCEDC1)", coverImage: "photo_1_2025-12-23_17-37-43.jpg" },
    { id: 4, title: "Onyx Storm", author: "Rebecca Yarros", price: 9.99, cover: "O", color: "linear-gradient(135deg, #6C5B7B, #C06C84)", coverImage: "photo_2_2025-12-23_17-37-43.jpg" },
    { id: 5, title: "1984", author: "George Orwell", price: 11.99, cover: "G", color: "linear-gradient(135deg, #2C3E50, #4CA1AF)", coverImage: "photo_3_2025-12-23_17-37-43.jpg" },
    { id: 6, title: "Velocity", author: "C. Punk", price: 15.49, cover: "V", color: "linear-gradient(135deg, #00F260, #0575E6)", coverImage: "photo_4_2025-12-23_17-37-43.jpg" },
    { id: 7, title: "Ancient Roots", author: "F. Green", price: 13.75, cover: "A", color: "linear-gradient(135deg, #56ab2f, #a8e063)", coverImage: "photo_5_2025-12-23_17-37-43.jpg" },
    { id: 8, title: "Fourth Wing", author: "Rebecca Yarros", price: 10.99, cover: "F", color: "linear-gradient(135deg, #f857a6, #ff5858)", coverImage: "photo_6_2025-12-23_17-37-43.jpg" },
    { id: 9, title: "Harry Potter", author: "J.K. Rowling", price: 16.99, cover: "H", color: "linear-gradient(135deg, #24C6DC, #514A9D)", coverImage: "photo_7_2025-12-23_17-37-43.jpg" },
    { id: 10, title: "Devils", author: "Unknown", price: 12.00, cover: "D", color: "linear-gradient(135deg, #232526, #414345)", coverImage: "photo_8_2025-12-23_17-37-43.jpg" },
    { id: 11, title: "Solar Flare", author: "H. Heat", price: 14.50, cover: "S", color: "linear-gradient(135deg, #FDC830, #F37335)", coverImage: "photo_9_2025-12-23_17-37-43.jpg" },
    { id: 12, title: "Who's There?", author: "M. Moon", price: 9.50, cover: "W", color: "linear-gradient(135deg, #00c6ff, #0072ff)", coverImage: "photo_10_2025-12-23_17-37-43.jpg" }
];

const State = {
    // الحصول على معلومات كتاب معين بواسطة معرّفه
    getBook: (id) => {
        return BOOKS.find(b => b.id === id);
    },

    // التحقق مما إذا كان المستخدم قد قام بتسجيل الدخول
    isLoggedIn: () => {
        return localStorage.getItem('user_logged_in') === 'true';
    },

    // وظيفة تسجيل الدخول وحفظ اسم المستخدم
    login: (username) => {
        localStorage.setItem('user_logged_in', 'true');
        localStorage.setItem('username', username);
    },

    // وظيفة تسجيل الخروج ومسح بيانات الجلسة
    logout: () => {
        localStorage.removeItem('user_logged_in');
        localStorage.removeItem('username');
        window.location.reload();
    },

    // دالة مساعدة للحصول على مفتاح التخزين الخاص بالمستخدم (للسلة والمفضلة)
    getStorageKey: (baseKey) => {
        const username = localStorage.getItem('username');
        if (username) {
            return `${baseKey}_${username}`;
        }
        return baseKey; // في حالة عدم وجود مستخدم (ضيف)
    },

    // الحصول على محتويات السلة من التخزين المحلي
    getCart: () => {
        const key = State.getStorageKey('cart');
        return JSON.parse(localStorage.getItem(key) || '[]');
    },

    // إضافة كتاب إلى السلة بعد التأكد من تسجيل الدخول وعدم وجوده مسبقاً
    addToCart: (bookId) => {
        if (!State.isLoggedIn()) {
            window.location.href = "login.html#login-required";
            return;
        }
        const key = State.getStorageKey('cart');
        const cart = State.getCart();

        if (!cart.includes(bookId)) {
            cart.push(bookId);
            localStorage.setItem(key, JSON.stringify(cart));
            alert("تمت إضافة الكتاب إلى السلة!");
        } else {
            alert("الكتاب موجود بالفعل في سلتك.");
        }
        State.updateUI();
    },

    // الحصول على الكتب المفضلة
    getFavorites: () => {
        const key = State.getStorageKey('favorites');
        return JSON.parse(localStorage.getItem(key) || '[]');
    },

    // إضافة أو إزالة كتاب من المفضلة
    toggleFavorite: (bookId) => {
        if (!State.isLoggedIn()) {
            window.location.href = "login.html#login-required";
            return;
        }
        const key = State.getStorageKey('favorites');
        let favs = State.getFavorites();

        if (favs.includes(bookId)) {
            favs = favs.filter(id => id !== bookId);
        } else {
            favs.push(bookId);
        }
        localStorage.setItem(key, JSON.stringify(favs));
        State.updateUI();
    },

    // تحديث واجهة المستخدم بناءً على الحالة الحالية
    updateUI: () => {
        // تحديث أيقونات القلب إذا كنا في صفحة المكتبة
        const favs = State.getFavorites();
        favs.forEach(id => {
            const btn = document.querySelector(`.fav-btn[data-id="${id}"]`);
            if (btn) btn.classList.add('active');
        });

        // رندر السلة إذا كنا في صفحة السلة
        if (window.location.pathname.includes('cart.html')) {
            State.renderCartPage();
        }

        // رندر المفضلة إذا كنا في صفحة المفضلة
        if (window.location.pathname.includes('favorites.html')) {
            State.renderFavoritesPage();
        }

        // رندر المكتبة إذا كنا في صفحة المكتبة
        if (window.location.pathname.includes('library.html')) {
            State.renderLibraryPage();
        }

        // رندر "كتبي" إذا كنا في الصفحة الخاصة بها
        if (window.location.pathname.includes('mybooks.html')) {
            State.renderMyBooksPage();
        }
    },

    // بناء وعرض صفحة السلة ديناميكياً
    renderCartPage: () => {
        const cartIds = State.getCart();
        const container = document.getElementById('cart-items');
        const totalEl = document.getElementById('cart-total');

        if (!container) return;

        container.innerHTML = '';
        let total = 0;

        if (cartIds.length === 0) {
            container.innerHTML = '<p class="empty-msg">سلتك فارغة.</p>';
            totalEl.innerText = '$0.00';
            return;
        }

        cartIds.forEach(id => {
            const book = BOOKS.find(b => b.id === id);
            if (book) {
                total += book.price;
                const item = document.createElement('div');
                item.className = 'cart-item';
                item.innerHTML = `
                    <div class="cart-thumb" style="${book.coverImage ? '' : `background: ${book.color}`}">
                        ${book.coverImage ? `<img src="${book.coverImage}" style="width: 100%; height: 100%; object-fit: cover;">` : book.cover}
                    </div>
                    <div class="cart-details">
                        <h4>${book.title}</h4>
                        <p>${book.author}</p>
                    </div>
                    <div class="cart-price">$${book.price.toFixed(2)}</div>
                    <button class="btn-remove" onclick="State.removeFromCart(${book.id})">&times;</button>
                `;
                container.appendChild(item);
            }
        });

        totalEl.innerText = '$' + total.toFixed(2);
    },

    // حذف كتاب من السلة
    removeFromCart: (bookId) => {
        const key = State.getStorageKey('cart');
        let cart = State.getCart();
        cart = cart.filter(id => id !== bookId);
        localStorage.setItem(key, JSON.stringify(cart));
        State.renderCartPage();
    },

    // بناء وعرض صفحة المفضلة
    renderFavoritesPage: () => {
        const favIds = State.getFavorites();
        const container = document.getElementById('favorites-grid');

        if (!container) return;

        container.innerHTML = '';

        if (favIds.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>لا توجد مفضلات بعد.</h3><a href="library.html" class="btn btn-primary">تصفح المكتبة</a></div>';
            return;
        }

        favIds.forEach(id => {
            const book = BOOKS.find(b => b.id === id);
            if (book) {
                const card = document.createElement('div');
                card.className = 'book-card';
                card.innerHTML = `
                   <a href="book-detail.html?id=${book.id}" style="display: block;">
                        <div class="book-cover">
                            <div class="cover-art" style="${book.coverImage ? '' : `background: ${book.color}`}">
                                ${book.coverImage ? `<img src="${book.coverImage}" style="width: 100%; height: 100%; object-fit: cover;">` : book.cover}
                            </div>
                        </div>
                    </a>
                    <div class="book-info">
                        <a href="book-detail.html?id=${book.id}"><h3 class="book-title">${book.title}</h3></a>
                        <p class="book-author">${book.author}</p>
                        <p class="book-price">$${book.price.toFixed(2)}</p>
                    </div>
                    <div class="card-actions">
                         <button class="fav-btn active" onclick="State.toggleFavorite(${book.id}); window.location.reload();">&#9829;</button>
                         <button class="btn btn-primary btn-buy" onclick="State.addToCart(${book.id})">شراء</button>
                    </div>
                `;
                container.appendChild(card);
            }
        });
    },

    // بناء وعرض شبكة الكتب في صفحة المكتبة
    renderLibraryPage: () => {
        const container = document.getElementById('library-grid');
        if (!container) return;

        container.innerHTML = '';
        const favs = State.getFavorites();
        const purchased = State.getPurchased();

        BOOKS.forEach(book => {
            const isFav = favs.includes(book.id);
            const isOwned = purchased.includes(book.id);
            const card = document.createElement('div');
            card.className = 'book-card';
            card.innerHTML = `
                <a href="book-detail.html?id=${book.id}" style="display: block;">
                    <div class="book-cover">
                        <div class="cover-art" style="${book.coverImage ? '' : `background: ${book.color}`}">
                            ${book.coverImage ? `<img src="${book.coverImage}" alt="${book.title}" style="width: 100%; height: 100%; object-fit: cover;">` : book.cover}
                        </div>
                    </div>
                </a>
                <div class="book-info">
                    <a href="book-detail.html?id=${book.id}">
                        <h3 class="book-title">${book.title}</h3>
                    </a>
                    <p class="book-author">${book.author}</p>
                    <p class="book-price">$${book.price.toFixed(2)}</p>
                </div>
                <div class="card-actions">
                    <button class="fav-btn ${isFav ? 'active' : ''}" data-id="${book.id}" onclick="State.toggleFavorite(${book.id})">&#9829;</button>
                    ${isOwned
                    ? `<a href="read.html?id=${book.id}" class="btn btn-primary" style="flex:1; text-align:center;">قراءة</a>`
                    : `<button class="btn btn-primary btn-buy" onclick="State.addToCart(${book.id})">شراء</button>`
                }
                </div>
            `;
            container.appendChild(card);
        });
    },

    // منطق الكتب المشتراة لصفحة "كتبي"
    getPurchased: () => {
        const key = State.getStorageKey('purchased');
        return JSON.parse(localStorage.getItem(key) || '[]');
    },

    hasPurchased: (bookId) => {
        const owned = State.getPurchased();
        return owned.includes(parseInt(bookId));
    },

    // إتمام عملية الشراء وتحويل الكتب من السلة إلى "كتبي"
    completePurchase: () => {
        const key = State.getStorageKey('purchased');
        const cartKey = State.getStorageKey('cart');

        let owned = State.getPurchased();
        let cart = State.getCart();

        // إضافة جميع عناصر السلة إلى قائمة الكتب المشتراة
        cart.forEach(id => {
            if (!owned.includes(id)) {
                owned.push(id);
            }
        });

        // حفظ البيانات ومسح السلة
        localStorage.setItem(key, JSON.stringify(owned));
        localStorage.setItem(cartKey, '[]');

        alert("تم الشراء بنجاح! أضيفت الكتب إلى مكتبتك.");
        window.location.href = 'mybooks.html';
    },

    // بناء وعرض صفحة "كتبي"
    renderMyBooksPage: () => {
        const container = document.getElementById('mybooks-grid');
        if (!container) return;

        const ownedIds = State.getPurchased();
        container.innerHTML = '';

        if (ownedIds.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>لم تقم بشراء أي كتب بعد.</h3><a href="library.html" class="btn btn-primary">تصفح المتجر</a></div>';
            return;
        }

        ownedIds.forEach(id => {
            const book = BOOKS.find(b => b.id === id);
            if (book) {
                const card = document.createElement('div');
                card.className = 'book-card';
                card.innerHTML = `
                    <a href="read.html?id=${book.id}" style="display: block;">
                        <div class="book-cover">
                            <div class="cover-art" style="${book.coverImage ? '' : `background: ${book.color}`}">
                                ${book.coverImage ? `<img src="${book.coverImage}" alt="${book.title}" style="width: 100%; height: 100%; object-fit: cover;">` : book.cover}
                            </div>
                        </div>
                    </a>
                    <div class="book-info">
                        <h3 class="book-title">${book.title}</h3>
                        <p class="book-author">${book.author}</p>
                    </div>
                    <div class="card-actions" style="margin-top: 1rem;">
                         <a href="read.html?id=${book.id}" class="btn btn-primary btn-full">اقرأ الآن</a>
                    </div>
                `;
                container.appendChild(card);
            }
        });
    }
};

// تحديث واجهة المستخدم عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    State.updateUI();
});
