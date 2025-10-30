# 🚀 البدء السريع - Project Nexus

## النشر على Netlify (الأسرع والأسهل)

### الطريقة 1: عبر واجهة الويب (5 دقائق)

1. **افتح Netlify**
   ```
   https://app.netlify.com
   ```

2. **سجل دخول بـ GitHub**

3. **أضف موقع جديد**
   - اضغط "Add new site" → "Import an existing project"
   - اختر GitHub
   - ابحث عن: `ConsultantechFusions/project-nexus-deploy`

4. **إعدادات البناء**
   ```
   Build command: npm run build
   Publish directory: dist
   ```

5. **أضف مفتاح API**
   - اذهب إلى: Site settings → Environment variables
   - أضف:
     - Key: GEMINI_API_KEY
     - Value: [احصل عليه من هنا](https://aistudio.google.com/app/apikey)

6. **انشر!**
   - اضغط "Deploy site"
   - انتظر 2-3 دقائق
   - ✅ موقعك جاهز!

---

## النشر على Vercel (بديل ممتاز)

### الطريقة السريعة (5 دقائق)

1. **افتح Vercel**
   ```
   https://vercel.com/new
   ```

2. **سجل دخول بـ GitHub**

3. **استورد المشروع**
   - اختر: `ConsultantechFusions/project-nexus-deploy`
   - اضغط "Import"

4. **أضف مفتاح API**
   - في Environment Variables:
     - Name: GEMINI_API_KEY
     - Value: [مفتاحك من هنا](https://aistudio.google.com/app/apikey)

5. **انشر!**
   - اضغط "Deploy"
   - ✅ موقعك جاهز!

---

## الحصول على مفتاح Gemini API

1. افتح: https://aistudio.google.com/app/apikey
2. سجل دخول بحساب Google
3. اضغط "Create API Key"
4. انسخ المفتاح
5. استخدمه في الخطوة 5 أعلاه

**مجاني تمامًا!** ✨

---

## استكشاف الأخطاء السريع

### ❌ التطبيق لا يعمل؟
- تأكد من إضافة `GEMINI_API_KEY`
- تحقق من سجلات البناء

### ❌ خطأ في API؟
- تحقق من صحة مفتاح Gemini
- تأكد من تفعيل API

### ❌ صفحة 404؟
- أعد بناء المشروع
- تحقق من إعدادات SPA

---

## روابط مفيدة

- 📖 [الدليل الشامل](./DEPLOYMENT_GUIDE.md)
- 🐛 [الإبلاغ عن مشكلة](https://github.com/ConsultantechFusions/project-nexus-deploy/issues)
- 💬 [المناقشات](https://github.com/ConsultantechFusions/project-nexus-deploy/discussions)

---

**وقت النشر الكلي: 5-10 دقائق فقط!** ⚡

*Consultantech Fusions © 2025*
