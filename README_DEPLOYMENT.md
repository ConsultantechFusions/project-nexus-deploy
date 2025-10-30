# 🚀 Project Nexus - Consultantech Fusions

<div align="center">

![Project Nexus](https://img.shields.io/badge/Project-Nexus-00f3ff?style=for-the-badge)
![Vite](https://img.shields.io/badge/Vite-6.2.0-646CFF?style=for-the-badge&logo=vite)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-3178C6?style=for-the-badge&logo=typescript)
![Three.js](https://img.shields.io/badge/Three.js-0.160.0-000000?style=for-the-badge&logo=three.js)
![License](https://img.shields.io/badge/License-MIT-00ff9f?style=for-the-badge)

**نظام متقدم لإدارة جهات الاتصال مع واجهة ثلاثية الأبعاد مدعومة بالذكاء الاصطناعي**

[🌐 Demo](#) | [📖 Documentation](./DEPLOYMENT_GUIDE.md) | [🐛 Report Bug](https://github.com/ConsultantechFusions/project-nexus-deploy/issues)

</div>

---

## ✨ المميزات

- 🎨 **واجهة Cyberpunk ثلاثية الأبعاد** - تصميم مستقبلي مع تأثيرات Neon متقدمة
- 🤖 **ذكاء اصطناعي متكامل** - تحليل ذكي لجهات الاتصال باستخدام Google Gemini
- 📊 **دعم تنسيقات متعددة** - CSV, VCF, JSON, LDIF
- 💾 **قاعدة بيانات محلية** - تخزين آمن باستخدام IndexedDB
- 🔍 **كشف التكرارات** - اكتشاف تلقائي لجهات الاتصال المكررة
- 📱 **تصميم متجاوب** - يعمل على جميع الأجهزة
- 🎙️ **تحكم صوتي** - أوامر صوتية متقدمة
- 📤 **تصدير متعدد** - تصدير بتنسيقات مختلفة

---

## 🛠️ التقنيات المستخدمة

| التقنية | الإصدار | الوصف |
|---------|---------|--------|
| **Vite** | 6.2.0 | أداة بناء سريعة للغاية |
| **TypeScript** | 5.8.2 | لغة برمجة قوية ومكتوبة |
| **Three.js** | 0.160.0 | مكتبة رسومات ثلاثية الأبعاد |
| **Google Gemini AI** | Latest | نموذج ذكاء اصطناعي متقدم |
| **Dexie.js** | 3.2.4 | واجهة IndexedDB سهلة |
| **PapaParse** | 5.4.1 | محلل CSV قوي |

---

## 🚀 البدء السريع

### المتطلبات الأساسية

- Node.js (الإصدار 18 أو أحدث)
- npm أو pnpm
- مفتاح Gemini API ([احصل عليه من هنا](https://aistudio.google.com/app/apikey))

### التثبيت المحلي

```bash
# استنساخ المشروع
git clone https://github.com/ConsultantechFusions/project-nexus-deploy.git
cd project-nexus-deploy

# تثبيت التبعيات
npm install

# إعداد متغيرات البيئة
echo "GEMINI_API_KEY=your_api_key_here" > .env.local

# تشغيل التطبيق
npm run dev
```

التطبيق سيعمل على: `http://localhost:3000`

---

## 📦 البناء للإنتاج

```bash
# بناء المشروع
npm run build

# معاينة البناء
npm run preview
```

الملفات المبنية ستكون في مجلد `dist/`

---

## 🌐 النشر المجاني

### الخيار 1: Netlify (موصى به) ⭐

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/ConsultantechFusions/project-nexus-deploy)

**خطوات سريعة:**
1. اضغط على الزر أعلاه
2. سجل دخول بحساب GitHub
3. أضف `GEMINI_API_KEY` في Environment Variables
4. اضغط Deploy!

### الخيار 2: Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/ConsultantechFusions/project-nexus-deploy)

**خطوات سريعة:**
1. اضغط على الزر أعلاه
2. سجل دخول بحساب GitHub
3. أضف `GEMINI_API_KEY` في Environment Variables
4. اضغط Deploy!

### خيارات أخرى:

- **Cloudflare Pages** - [دليل النشر](./DEPLOYMENT_GUIDE.md#الخيار-3-cloudflare-pages)
- **Firebase Hosting** - [دليل النشر](./DEPLOYMENT_GUIDE.md#الخيار-4-firebase-hosting)
- **GitHub Pages** - يتطلب إعدادات إضافية

📖 **للتفاصيل الكاملة**: اقرأ [دليل النشر الشامل](./DEPLOYMENT_GUIDE.md)

---

## 🔑 إعداد Gemini API

1. اذهب إلى [Google AI Studio](https://aistudio.google.com/app/apikey)
2. سجل دخول بحساب Google
3. اضغط "Create API Key"
4. انسخ المفتاح
5. أضفه في متغيرات البيئة

**ملاحظة مهمة:** لا تشارك مفتاح API مع أحد!

---

## 📖 الاستخدام

### 1. رفع الملفات
- اسحب وأفلت ملفات جهات الاتصال
- أو اضغط "Browse Files"
- الصيغ المدعومة: CSV, VCF, JSON, LDIF

### 2. عرض البيانات
- **Dashboard**: إحصائيات شاملة
- **Contacts**: جدول تفاعلي
- **3D View**: تصور ثلاثي الأبعاد
- **Analysis**: تحليل ذكي بالـ AI

### 3. التحكم الصوتي
اضغط على زر الميكروفون وقل:
- "Show dashboard"
- "Show contacts"
- "Analyze data"
- "Export to CSV"

### 4. التصدير
- CSV
- JSON
- VCF (vCard)
- PDF Report

---

## 🏗️ بنية المشروع

```
project-nexus/
├── components/          # مكونات React
│   ├── ui/             # مكونات واجهة المستخدم
│   └── *.tsx           # مكونات الصفحات
├── services/           # خدمات التطبيق
│   ├── parserService.ts    # محلل الملفات
│   ├── analysisService.ts  # خدمة التحليل
│   └── exportService.ts    # خدمة التصدير
├── assets/             # الأصول الثابتة
├── hooks/              # React Hooks مخصصة
├── index.html          # HTML الرئيسي
├── index.tsx           # نقطة الدخول
├── vite.config.ts      # إعدادات Vite
└── package.json        # التبعيات
```

---

## 🎨 التخصيص

### الألوان

يمكنك تعديل الألوان في `index.html`:

```css
:root {
    --neon-blue: #00f3ff;
    --neon-green: #00ff9f;
    --neon-purple: #b400ff;
    --neon-pink: #ff00ff;
    --dark-bg: #0a0e27;
    --darker-bg: #050812;
}
```

### الخطوط

الخط الافتراضي: **Orbitron** (Google Fonts)

---

## 🐛 استكشاف الأخطاء

### التطبيق لا يعمل بعد النشر؟
- تحقق من إضافة `GEMINI_API_KEY`
- راجع سجلات البناء (Build logs)
- تأكد من أن مجلد النشر هو `dist`

### خطأ في الـ API؟
- تحقق من صحة مفتاح Gemini API
- تأكد من تفعيل Gemini API في Google Cloud
- تحقق من حدود الاستخدام المجاني

### صفحة 404؟
- تأكد من وجود ملف `_redirects` في `dist/`
- تحقق من إعدادات SPA في المنصة
- أعد بناء المشروع

📖 **المزيد من الحلول**: [دليل استكشاف الأخطاء](./DEPLOYMENT_GUIDE.md#استكشاف-الأخطاء)

---

## 📊 الأداء

- ⚡ **حجم البناء**: ~216 KB (مضغوط: ~43 KB)
- 🚀 **وقت التحميل الأولي**: < 2 ثانية
- 📦 **عدد الوحدات**: 5 modules
- 🎯 **Lighthouse Score**: 95+

---

## 🤝 المساهمة

المساهمات مرحب بها! إذا كنت تريد المساهمة:

1. Fork المشروع
2. أنشئ فرع للميزة (`git checkout -b feature/AmazingFeature`)
3. Commit التغييرات (`git commit -m 'Add some AmazingFeature'`)
4. Push للفرع (`git push origin feature/AmazingFeature`)
5. افتح Pull Request

---

## 📄 الترخيص

هذا المشروع مرخص تحت رخصة MIT - انظر ملف [LICENSE](LICENSE) للتفاصيل.

---

## 👥 الفريق

**Consultantech Fusions**
- 🌐 Website: [consultantechfusions.com](#)
- 📧 Email: contact@consultantechfusions.com
- 💼 LinkedIn: [Consultantech Fusions](#)

---

## 🙏 شكر وتقدير

- [Vite](https://vitejs.dev) - أداة البناء السريعة
- [Three.js](https://threejs.org) - مكتبة الرسومات ثلاثية الأبعاد
- [Google Gemini](https://ai.google.dev) - الذكاء الاصطناعي
- [Dexie.js](https://dexie.org) - واجهة IndexedDB
- [PapaParse](https://www.papaparse.com) - محلل CSV

---

## 📞 الدعم

إذا واجهت أي مشاكل أو كان لديك أسئلة:

- 🐛 [افتح Issue](https://github.com/ConsultantechFusions/project-nexus-deploy/issues)
- 💬 [ابدأ Discussion](https://github.com/ConsultantechFusions/project-nexus-deploy/discussions)
- 📧 راسلنا على: support@consultantechfusions.com

---

<div align="center">

**صنع بـ ❤️ بواسطة Consultantech Fusions**

⭐ إذا أعجبك المشروع، لا تنسى إعطائه نجمة على GitHub!

</div>
