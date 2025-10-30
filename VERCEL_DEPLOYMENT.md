# 🚀 دليل النشر على Vercel - Project Nexus

## الطريقة الأسهل والأسرع (5 دقائق)

### الخطوة 1: افتح Vercel

اذهب إلى: **https://vercel.com/new**

### الخطوة 2: سجل دخول

- اضغط "Continue with GitHub"
- سجل دخول بحساب GitHub الخاص بك
- امنح Vercel الصلاحيات المطلوبة

### الخطوة 3: استورد المشروع

1. في صفحة "Import Git Repository"
2. ابحث عن: **ConsultantechFusions/project-nexus-deploy**
3. اضغط "Import"

### الخطوة 4: إعدادات المشروع

Vercel سيكتشف الإعدادات تلقائيًا من ملف `vercel.json`:

```
✅ Framework Preset: Vite
✅ Build Command: npm run build
✅ Output Directory: dist
✅ Install Command: npm install
```

**لا تحتاج لتغيير أي شيء!**

### الخطوة 5: إضافة متغيرات البيئة ⚠️ (مهم جدًا)

في قسم "Environment Variables":

1. اضغط على "Add" أو "Environment Variables"
2. أضف المتغير التالي:

```
Name:  VITE_GEMINI_API_KEY
Value: AIzaSyBE8dIwGnIa9ahbylu1DYMn_WHlM1xTfls
```

3. اختر: **Production, Preview, and Development**
4. اضغط "Add"

### الخطوة 6: انشر! 🎉

1. اضغط على زر **"Deploy"**
2. انتظر 1-2 دقيقة حتى ينتهي البناء
3. ✅ موقعك سيكون جاهز!

---

## ما سيحدث بعد النشر

### ستحصل على:

- 🌐 **رابط مباشر**: مثل `project-nexus-xyz.vercel.app`
- 🔒 **SSL مجاني**: HTTPS تلقائي
- 🚀 **CDN عالمي**: سرعة فائقة في كل مكان
- 🔄 **نشر تلقائي**: كل push على GitHub = نشر جديد

### لوحة التحكم:

- شاهد سجلات البناء (Build Logs)
- راقب الأداء (Analytics)
- أضف نطاق مخصص (Custom Domain)
- عدّل متغيرات البيئة

---

## استكشاف الأخطاء

### ❌ خطأ: "Build failed"

**الحل:**
1. تحقق من سجلات البناء (Build Logs)
2. تأكد من إضافة `VITE_GEMINI_API_KEY`
3. تحقق من أن المفتاح صحيح

### ❌ خطأ: "API not working"

**الحل:**
1. تأكد من أن اسم المتغير هو `VITE_GEMINI_API_KEY` بالضبط
2. تحقق من أن المفتاح مفعّل في Google AI Studio
3. أعد بناء المشروع من Vercel Dashboard

### ❌ صفحة 404 عند التنقل

**الحل:**
- ملف `vercel.json` موجود ويحتوي على rewrites
- إذا لم يعمل، أعد النشر

---

## نصائح إضافية

### تحديث مفتاح API:

1. اذهب إلى: Vercel Dashboard → Your Project → Settings
2. اضغط "Environment Variables"
3. عدّل قيمة `VITE_GEMINI_API_KEY`
4. أعد بناء المشروع (Redeploy)

### إضافة نطاق مخصص:

1. اذهب إلى: Settings → Domains
2. أضف نطاقك (مثل: `projectnexus.com`)
3. اتبع التعليمات لتحديث DNS

### مراقبة الأداء:

1. اذهب إلى: Analytics
2. شاهد عدد الزيارات
3. راقب سرعة التحميل

---

## الأوامر المفيدة (اختياري)

إذا كنت تريد النشر من Terminal:

### تثبيت Vercel CLI:

```bash
npm install -g vercel
```

### تسجيل الدخول:

```bash
vercel login
```

### النشر:

```bash
vercel --prod
```

---

## معلومات مهمة

### مفتاح Gemini API الخاص بك:

```
AIzaSyBE8dIwGnIa9ahbylu1DYMn_WHlM1xTfls
```

**⚠️ ملاحظة أمنية:**
- لا تشارك هذا المفتاح مع أحد
- لا ترفعه على GitHub في ملف `.env`
- استخدمه فقط في متغيرات البيئة في Vercel

### الحصول على مفتاح جديد:

إذا احتجت مفتاح جديد:
1. اذهب إلى: https://aistudio.google.com/app/apikey
2. اضغط "Create API Key"
3. انسخ المفتاح الجديد

---

## الدعم

### إذا واجهت مشاكل:

- 📖 [وثائق Vercel](https://vercel.com/docs)
- 💬 [مجتمع Vercel](https://github.com/vercel/vercel/discussions)
- 🐛 [الإبلاغ عن مشكلة](https://github.com/ConsultantechFusions/project-nexus-deploy/issues)

---

## الخلاصة

**الوقت الكلي:** 5 دقائق فقط!

**الخطوات:**
1. ✅ افتح Vercel
2. ✅ سجل دخول بـ GitHub
3. ✅ استورد المشروع
4. ✅ أضف `VITE_GEMINI_API_KEY`
5. ✅ اضغط Deploy

**وبس! موقعك هيكون شغال! 🎉**

---

*Consultantech Fusions © 2025*
*Project Nexus - AI-Powered Contact Management System*
