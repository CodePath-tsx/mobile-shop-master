# 🖥️ دليل تحويل المشروع إلى تطبيق سطح مكتب

## المتطلبات
- [Node.js](https://nodejs.org/) (v18 أو أحدث)
- [Git](https://git-scm.com/)

---

## الخطوات

### 1️⃣ استنسخ المشروع من GitHub
```bash
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>
```

### 2️⃣ ثبّت مكتبات الواجهة وابنِ المشروع
```bash
npm install
npm run build
```
> هذا ينشئ مجلد `dist/` الذي يحتوي على الموقع الجاهز

### 3️⃣ ثبّت مكتبات Electron
```bash
cd electron
npm install
```

### 4️⃣ جرّب التطبيق محلياً
```bash
npm start
```
> سيفتح التطبيق كبرنامج سطح مكتب!

### 5️⃣ أنشئ ملف التثبيت (Windows Installer)
```bash
npm run dist:win
```
> ستجد ملف التثبيت `.exe` في مجلد `release/`

---

## 📁 هيكل الملفات

```
المشروع/
├── src/                    ← كود الواجهة (React)
├── dist/                   ← الملفات المبنية (بعد npm run build)
├── electron/
│   ├── main.js             ← ملف Electron الرئيسي
│   ├── package.json        ← إعدادات Electron + البناء
│   └── icons/
│       ├── icon.png        ← أيقونة التطبيق (512x512)
│       ├── icon.ico        ← أيقونة Windows
│       └── README.md       ← تعليمات الأيقونات
└── release/                ← ملفات التثبيت (بعد البناء)
```

---

## ⚙️ تخصيص معلومات التطبيق

عدّل الملف `electron/package.json`:

```json
{
  "name": "اسم-التطبيق-بالانجليزية",
  "version": "1.0.0",
  "description": "وصف التطبيق",
  "author": "اسمك",
  "build": {
    "appId": "com.yourcompany.appname",
    "productName": "اسم التطبيق الذي يظهر للمستخدم",
    "nsis": {
      "shortcutName": "اسم الاختصار على سطح المكتب"
    }
  }
}
```

---

## 🖼️ أين أضع صورة/أيقونة التطبيق؟

ضعها في مجلد `electron/icons/`:
- **`icon.png`** → 512x512 بكسل (PNG)
- **`icon.ico`** → لنظام Windows (حوّل من PNG)
- **`icon.icns`** → لنظام macOS (اختياري)

---

## 📦 ملف التثبيت

بعد تنفيذ `npm run dist:win` ستجد في مجلد `release/`:
- `Mobile Shop Manager Setup X.X.X.exe` ← ملف التثبيت
- مجلد `win-unpacked/` ← النسخة المحمولة (Portable)

---

## ❓ ملاحظات مهمة

1. **البيانات**: التطبيق يحفظ البيانات في `localStorage` الخاص بـ Electron (مسار ثابت على الجهاز)
2. **التحديث**: لتحديث التطبيق، أعد البناء وأنشئ ملف تثبيت جديد
3. **الطباعة**: الطباعة تعمل بنفس طريقة المتصفح
4. **بدون إنترنت**: التطبيق يعمل بالكامل بدون اتصال بالإنترنت
