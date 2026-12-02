# تطبيق الميثاق للموبايل – مرحلة التأسيس

- اسم التطبيق: ALMITHAQ LEGAL
- Android application ID: `com.almithaq.legal`
- التقنية المقترحة: Capacitor 7 لعرض نظام الويب الحالي كتطبيق Android.
- عنوان النظام المرتبط حاليًا: `https://almithaq-legal-lawyer-cairo-abdelhalim.pages.dev`

## الحالة الحالية
تم إعداد تعريف التطبيق وإعدادات Capacitor الأولية. لم يتم إنتاج APK في هذه المرحلة؛ بيئة العمل الحالية لا تحتوي Android SDK أو Gradle، كما لم يتم استلام ملف Firebase `google-services.json`. لا يجوز اعتبار إشعارات الهاتف عند إغلاق التطبيق مفعّلة قبل ربط FCM واختبارها على جهاز Android حقيقي.

راجع `PUSH_SETUP.md` لاستكمال الربط والبناء على جهاز عليه Android Studio.
