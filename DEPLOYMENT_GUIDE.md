# دليل نشر Project Nexus - Consultantech Fusions

## نظرة عامة على التطبيق

**Project Nexus** هو نظام متقدم لإدارة جهات الاتصال مع واجهة ثلاثية الأبعاد مدعومة بالذكاء الاصطناعي من Google Gemini.

### المميزات الرئيسية:
- واجهة مستخدم ثلاثية الأبعاد بتقنية Three.js
- تحليل ذكي لجهات الاتصال باستخدام Google Gemini AI
- دعم تنسيقات متعددة (CSV, VCF, JSON, LDIF)
- قاعدة بيانات محلية باستخدام Dexie.js
- تصميم Cyberpunk متقدم مع تأثيرات Neon

### التقنيات المستخدمة:
- **Frontend Framework**: Vite + TypeScript
- **3D Graphics**: Three.js v0.160.0
- **AI Integration**: Google Gemini AI (@google/genai)
- **Database**: Dexie.js (IndexedDB wrapper)
- **Build Tool**: Vite 6.2.0

---

## طرق النشر المجانية

### الخيار 1: Netlify (موصى به) ⭐

#### المميزات:
- استضافة مجانية تمامًا
- SSL مجاني
- CDN عالمي سريع
- دعم متغيرات البيئة
- نشر تلقائي من GitHub

#### خطوات النشر على Netlify:

**الطريقة الأولى: عبر واجهة الويب**

1. **إنشاء حساب**
   - اذهب إلى: https://www.netlify.com
   - سجل دخول باستخدام حساب GitHub الخاص بك

2. **ربط المشروع**
   - اضغط على "Add new site" → "Import an existing project"
   - اختر GitHub
   - ابحث عن repository: `ConsultantechFusions/project-nexus-deploy`
   - اضغط على "Import"

3. **إعدادات البناء**
   ```
   Build command: npm run build
   Publish directory: dist
   ```

4. **إضافة متغيرات البيئة**
   - اذهب إلى: Site settings → Environment variables
   - أضف المتغير التالي:
     - **Key**: `GEMINI_API_KEY`
     - **Value**: مفتاح Gemini API الخاص بك
   - احصل على المفتاح من: https://aistudio.google.com/app/apikey

5. **النشر**
   - اضغط "Deploy site"
   - انتظر حتى ينتهي البناء (2-3 دقائق)
   - ستحصل على رابط مثل: `https://your-site-name.netlify.app`

**الطريقة الثانية: عبر Netlify CLI**

```bash
# تسجيل الدخول
netlify login

# النشر
cd /home/ubuntu/project-nexus
netlify deploy --prod

# اتبع التعليمات:
# - اختر "Create & configure a new site"
# - اختر team
# - أدخل اسم الموقع (اختياري)
# - Publish directory: dist
```

---

### الخيار 2: Vercel

#### المميزات:
- استضافة مجانية ممتازة
- أداء عالي جدًا
- دعم Edge Functions
- تكامل سلس مع GitHub

#### خطوات النشر على Vercel:

1. **إنشاء حساب**
   - اذهب إلى: https://vercel.com
   - سجل دخول بحساب GitHub

2. **استيراد المشروع**
   - اضغط "Add New" → "Project"
   - اختر repository: `ConsultantechFusions/project-nexus-deploy`
   - اضغط "Import"

3. **إعدادات المشروع**
   ```
   Framework Preset: Vite
   Build Command: npm run build
   Output Directory: dist
   ```

4. **متغيرات البيئة**
   - أضف:
     - **Name**: `GEMINI_API_KEY`
     - **Value**: مفتاح Gemini API الخاص بك

5. **النشر**
   - اضغط "Deploy"
   - الرابط: `https://your-project.vercel.app`

---

### الخيار 3: Cloudflare Pages

#### المميزات:
- شبكة CDN عالمية ضخمة
- أداء ممتاز
- مجاني بالكامل
- دعم Functions

#### خطوات النشر:

1. **إنشاء حساب**
   - اذهب إلى: https://pages.cloudflare.com
   - سجل دخول

2. **إنشاء مشروع**
   - اضغط "Create a project"
   - اختر "Connect to Git"
   - اختر repository من GitHub

3. **إعدادات البناء**
   ```
   Framework preset: Vite
   Build command: npm run build
   Build output directory: dist
   ```

4. **متغيرات البيئة**
   - أضف `GEMINI_API_KEY`

5. **النشر**
   - اضغط "Save and Deploy"

---

### الخيار 4: Firebase Hosting

#### المميزات:
- من Google
- CDN سريع
- SSL مجاني
- 10 GB تخزين مجاني

#### خطوات النشر:

```bash
# تثبيت Firebase CLI
npm install -g firebase-tools

# تسجيل الدخول
firebase login

# تهيئة المشروع
cd /home/ubuntu/project-nexus
firebase init hosting

# اختر:
# - Use an existing project أو Create a new project
# - Public directory: dist
# - Single-page app: Yes
# - GitHub integration: No

# بناء المشروع
npm run build

# النشر
firebase deploy --only hosting
```

---

## إعداد مفتاح Gemini API

1. اذهب إلى: https://aistudio.google.com/app/apikey
2. سجل دخول بحساب Google
3. اضغط "Create API Key"
4. انسخ المفتاح
5. أضفه في متغيرات البيئة للمنصة المختارة

---

## نصائح مهمة

### الأمان:
- **لا تضع** مفتاح API مباشرة في الكود
- استخدم **متغيرات البيئة** دائمًا
- لا ترفع ملف `.env.local` إلى GitHub

### الأداء:
- التطبيق يستخدم CDN للمكتبات الخارجية
- حجم البناء النهائي: ~216 KB
- وقت التحميل الأولي: < 2 ثانية

### التحديثات:
- أي تعديل على GitHub سيؤدي لنشر تلقائي
- يمكنك إيقاف النشر التلقائي من إعدادات المنصة

---

## استكشاف الأخطاء

### مشكلة: التطبيق لا يعمل بعد النشر

**الحل:**
1. تأكد من إضافة `GEMINI_API_KEY` في متغيرات البيئة
2. تحقق من سجلات البناء (Build logs)
3. تأكد من أن مجلد النشر هو `dist`

### مشكلة: خطأ في الـ API

**الحل:**
1. تحقق من صحة مفتاح Gemini API
2. تأكد من تفعيل Gemini API في Google Cloud Console
3. تحقق من حدود الاستخدام المجاني

### مشكلة: الصفحة تعرض 404

**الحل:**
1. تأكد من وجود ملف `_redirects` في مجلد `dist`
2. تحقق من إعدادات SPA في المنصة
3. أعد بناء المشروع: `npm run build`

---

## الدعم والمساعدة

### الروابط المفيدة:
- **GitHub Repository**: https://github.com/ConsultantechFusions/project-nexus-deploy
- **Netlify Docs**: https://docs.netlify.com
- **Vercel Docs**: https://vercel.com/docs
- **Vite Docs**: https://vitejs.dev
- **Gemini API Docs**: https://ai.google.dev/gemini-api/docs

### التواصل:
- لأي استفسارات أو مشاكل، افتح Issue على GitHub

---

## الخلاصة

أفضل خيار للنشر السريع والمجاني هو **Netlify** أو **Vercel**. كلاهما يوفران:
- نشر تلقائي من GitHub
- SSL مجاني
- أداء ممتاز
- واجهة سهلة الاستخدام

**الوقت المتوقع للنشر**: 5-10 دقائق فقط!

---

*تم إنشاء هذا الدليل بواسطة Consultantech Fusions*
*آخر تحديث: أكتوبر 2025*
