// معالجة نموذج إرسال الآراء (Feedback Form) في الصفحة الرئيسية
document.getElementById('feedbackForm').addEventListener('submit', function (e) {
    // منع الصفحة من إعادة التحميل عند إرسال النموذج
    e.preventDefault();

    // الحصول على اسم المستخدم من الحقل
    const name = document.getElementById('fb-name').value;

    // عرض رسالة شكر للمستخدم
    alert(`شكراً لك يا ${name}! تم استلام رأيك بنجاح.`);

    // إعادة تعيين الحقول في النموذج لتصبح فارغة
    this.reset();
});
