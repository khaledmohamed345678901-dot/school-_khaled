document.addEventListener("DOMContentLoaded", function () {

    // التعامل مع جميع النماذج في كل الصفحات
    const forms = document.querySelectorAll("form");

    forms.forEach(function (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            // التأكد من صحة البيانات
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            // معرفة اسم الصفحة
            const pageTitle = document.title;

            let message = "تم استلام طلبك بنجاح، شكرًا لاستخدام نظام مدرسة خالد.";

            // رسائل خاصة بكل صفحة
            if (pageTitle.includes("الالتحاق")) {
                message = "تم إرسال طلب الالتحاق بنجاح، وسيتم مراجعة البيانات.";
            }

            else if (pageTitle.includes("الانتقال")) {
                message = "تم إرسال طلب الانتقال بنجاح.";
            }

            else if (pageTitle.includes("متابعة")) {
                message = "تم تسجيل بيانات المتابعة بنجاح.";
            }

            else if (pageTitle.includes("إعادة القيد")) {
                message = "تم إرسال طلب إعادة القيد بنجاح.";
            }

            else if (pageTitle.includes("الشكاوى") || pageTitle.includes("التظلم")) {
                message = "تم إرسال الشكوى أو التظلم بنجاح.";
            }

            else if (pageTitle.includes("المصروفات")) {
                message = "تم تسجيل بيانات الدفع بنجاح.";
            }

            else if (pageTitle.includes("الطبية")) {
                message = "تم تسجيل طلبك الطبي بنجاح، وسيتم الرد عليك في أقرب وقت.";
            }

            else if (pageTitle.includes("الأنشطة")) {
                message = "تم تسجيل اشتراكك في النشاط بنجاح.";
            }

            else if (pageTitle.includes("الإبداع")) {
                message = "تم إرسال مشاركتك الإبداعية بنجاح.";
            }

            alert(message);

            // تفريغ البيانات بعد الإرسال
            form.reset();

        });

    });


    // رسالة ترحيب في الصفحة الرئيسية
    const homeTitle = document.querySelector("header h1");

    if (homeTitle && homeTitle.textContent.includes("مدرسة خالد")) {
        console.log("مرحبًا بك في نظام مدرسة خالد");
    }


    // التأكد من وجود رابط للعودة للصفحة الرئيسية
    console.log("تم تشغيل JavaScript بنجاح");

});

