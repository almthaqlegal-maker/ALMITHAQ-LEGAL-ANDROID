# إعداد إشعارات Android عبر Firebase Cloud Messaging

هذا مجلد تأسيسي لتطبيق Capacitor Android. لا يحتوي APK جاهزًا بعد.

## المطلوب قبل بناء APK النهائي
1. في Firebase Console افتح مشروع ALMITHAQ LEGAL ثم أضف تطبيق Android بمعرّف `com.almithaq.legal`.
2. نزّل `google-services.json` وضعه داخل `android/app/` بعد إنشاء مجلد Android بالأمر `npx cap add android`.
3. فعّل Firebase Cloud Messaging في المشروع.
4. ثبّت الحزم: `npm install` ثم `npx cap add android`.
5. افتح Android Studio عبر `npx cap open android`، ثم نفّذ المزامنة والبناء.
6. يجب ربط رموز أجهزة FCM بحسابات المستخدمين على الخادم وإرسال الرسائل من Worker/خدمة موثوقة. لا تضع مفاتيح Firebase الخاصة بالخادم داخل التطبيق.

## تنبيه تقني
الموقع الحالي يحفظ تذكيرات الجلسات في قاعدة البيانات بواسطة Cloudflare Worker. هذا وحده لا يرسل Push للهاتف. يلزم تطوير endpoint آمن لتسجيل FCM token، وتعديل عامل التذكيرات لإرسال FCM قبل الجلسة بـ24 ساعة، مع احترام `visible_to_client`.
