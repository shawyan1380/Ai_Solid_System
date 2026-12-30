# SolidAI — پلتفرم پیشرفته چت هوش مصنوعی (Advanced AI Chat System)

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18.3-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=for-the-badge&logo=typescript)
![Iconsax](https://img.shields.io/badge/Icons-Iconsax--React-orange?style=for-the-badge)
![Zustand](https://img.shields.io/badge/State-Zustand-brown?style=for-the-badge)
![i18n](https://img.shields.io/badge/Language-Persian%20%7C%20English-green?style=for-the-badge)

**یک پلتفرم مدرن، سریع و لوکس چت هوش مصنوعی با طراحی Obsidian Glassmorphic الهام‌گرفته از دریبل (Dribbble)، پشتیبانی کامل از زبان‌های فارسی (RTL) و انگلیسی (LTR)، سیستم جستجوی زنده وب (RAG)، ورودی صوتی و دستیار خوانش متن.**

[مشاهده دمو](#راهنمای-نصب-و-اجرا) • [امکانات](#ویژگیهای-برجسته) • [ساختار پروژه](#ساختار-پوشهها) • [مشارکت](#مشارکت)

</div>

---

## 🌟 ویژگی‌های برجسته (Key Features)

### 🎨 طراحی ظاهری مدرن و لوکس (Obsidian Glassmorphic UI)
- طراحی اختصاصی بر اساس ترندهای برتر **Dribbble** با تم تیره ابسیدین (Deep Obsidian Dark).
- اِلمان سه‌بعدی هولوگرافیک متحرک با هاله نوری درخشان (**3D Holographic AI Orb**).
- پشتیبانی کامل از تغییر تم بین **حالت تیره (Dark Mode)** و **حالت روشن (Light Mode)**.
- افکت‌های گلس‌مورفیسم، نور پس‌زمینه نئونی، سایه‌های بنفش و نیلگون و ریزانیمیشن‌های پویا.

### 🔤 پشتیبانی کامل دو زبانه و چینش استاندارد (Bilingual RTL & LTR)
- پشتیبانی کامل از **زبان فارسی (راست‌چین RTL استاندارد)** همراه با فونت‌های بهینه‌شده فارسی.
- پشتیبانی از **زبان انگلیسی (چپ‌چین LTR)** با جابه‌جایی آنی سایدبار و المان‌ها بدون بارگذاری مجدد صفحه.
- ترجمه یکپارچه تمامی اجزای رابط کاربری با استفاده از `react-i18next`.

### 💎 آیکون‌های وکتور Iconsax
- پیاده‌سازی سراسری با بسته حرفه‌ای **Iconsax React (`iconsax-react`)**.
- آیکون‌های اختصاصی برای نوار کناری، ابزارهای ورودی، پیام‌ها، هدر و کارت‌های خوش‌آمدگویی.
- همراه با اسکریپت اختصاصی و خودکار جهت تضمین بارگذاری و سازگاری تمامی ۹۹۰+ آیکون در Next.js.

### 🧠 استدلال عمیق و تفکر مدل (Deep Reasoning / Thinking Mode)
- دکمه اختصاصی فعال‌سازی حالت استدلال هوش مصنوعی (**🧠 Thinking**).
- امکان ارسال پرامپت‌های تحلیلی و دریافت پاسخ‌های گام‌به‌گام منطقی از مدل‌های استدلالی.

### 🌐 جستجوی زنده در وب (Live Web Search RAG)
- سوئیچ جستجوی زنده در اینترنت با نشانگر درخشان و فعال.
- استخراج و نمایش کارت‌های منابع معتبر وب با عنوان، آدرس و خلاصه منبع زیر پاسخ دستیار.

### 🎙️ ورودی صوتی و خوانش متن (Speech-to-Text & Text-to-Speech)
- **تبدیل گفتار به متن (STT)**: ضبط صدای کاربر همراه با انیمیشن امواج صوتی زنده و تبدیل خودکار به متن پیام.
- **تبدیل متن به گفتار (TTS)**: قابلیت پخش صوتی پاسخ‌های هوش مصنوعی با صدای بهینه‌شده فارسی و آیکون کنترل توقف/پخش.

### 🖼️ مدیریت چندرسانه‌ای و لایت‌باکس تصاویر
- امکان پیوست تصاویر و فایل‌ها به پیام‌ها.
- مشاهده پیش‌نمایش در ابعاد تمام‌صفحه با مودال لایت‌باکس (**Image Lightbox**).
- دکمه دانلود اختصاصی تصویر با کیفیت اصلی.

### 💻 قالب‌بندی کد و فرمت Markdown
- رندر هوشمند بلاک‌های کدهای برنامه‌نویسی با تگ زبان و دکمه کپی اختصاصی با بازخورد تصویری.
- پشتیبانی از نقل‌قول‌ها، تیترها و لیست‌های نشانه‌گذاری‌شده.

### 💳 کیف پول، شارژ توکن و پلن‌های اشتراک
- **کیف پول دیجیتال**: نمایش موجودی توکن محاسباتی، معادل ریالی، کارت اعتباری یکپارچه با درگاه شاپرک و بسته‌های شارژ سریع.
- **پلن‌های اشتراک**: مقایسه ۳ پلن (رایگان، حرفه‌ای Pro با نشان ویژه، سازمانی Enterprise).
- **تاریخچه تراکنش‌ها**: لیست رسید پرداخت‌های موفق همراه با کدهای رهگیری شاپرک و تاریخ شمسی/میلادی.
- **کاوش مدل‌ها**: کارت‌های مشخصات مدل‌های زبانی مطرح (GPT-4o, Claude 3.5 Sonnet, Gemini 1.5 Pro, DeepSeek V3).

### 🛠️ پنل مدیریت (Admin Dashboard)
- صفحه مدیریت با آدرس `/admin` برای پیکربندی مدل‌ها، تعریف ارائه‌دهندگان (OpenAI, Anthropic, Google, DeepSeek, Local Ollama)، مدیریت سهمیه کاربران و مشاهده آمار سیستم.

---

## 🚀 تکنولوژی‌های استفاده‌شده (Tech Stack)

| بخش | فناوری | توضیحات |
| :--- | :--- | :--- |
| **Framework** | [Next.js 14 (App Router)](https://nextjs.org/) | رندر سمت سرور و کلاینت فوق‌سریع |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | ایمنی تایپ کامل در تمام کامپوننت‌ها و استورها |
| **Styling** | Vanilla CSS + Design Tokens | کنترل کامل روی انیمیشن‌ها، گلس‌مورفیسم و RTL/LTR |
| **Icons** | [Iconsax React](https://iconsax-react.pages.dev/) | آیکون‌های وکتور مدرن |
| **State Management** | [Zustand](https://github.com/pmndrs/zustand) | مدیریت وضعیت چت، مدل‌ها، کاربر و سایدبار |
| **Localization** | [i18next](https://www.i18next.com/) & [react-i18next](https://react.i18next.com/) | پشتیبانی کامل دوزبانه فارسی / انگلیسی |
| **Speech APIs** | Web Speech API | ورودی صدا (STT) و پخش صوتی مرورگر (TTS) |

---

## 📁 ساختار پوشه‌ها (Project Structure)

```text
ChatAiBase/
├── app/                        # مسیرهای Next.js App Router
│   ├── chat/                   # صفحه اصلی چت کاربری (/chat)
│   ├── admin/                  # پنل مدیریت سیستم و مدل‌ها (/admin)
│   ├── login/                  # صفحه ورود کاربر
│   ├── register/               # صفحه ثبت‌نام کاربر
│   ├── forgot-password/        # صفحه بازیابی کلمه عبور
│   ├── globals.css             # استایل‌های سراسری، توکن‌های رنگی و گلس‌مورفیسم
│   ├── layout.tsx              # لایوت اصلی نرم‌افزار
│   └── page.tsx                # لندینگ پیج و معرفی سرویس
├── src/
│   ├── components/
│   │   ├── chat/               # کامپوننت‌های چت
│   │   │   ├── ChatHeader.tsx   # هدر همراه با سوئیچ مدل، تم و اعلان‌ها
│   │   │   ├── ChatSidebar.tsx  # سایدبار، تاریخچه، کیف پول و پلن‌ها
│   │   │   ├── ChatInput.tsx    # اینپوت ورودی، ویس، عکس و استدلال
│   │   │   ├── ChatHero.tsx     # صفحه خوش‌آمدگویی با کره 3D و پرامپت‌ها
│   │   │   └── MessageBubble.tsx# حباب‌های پیام کاربر و هوش مصنوعی
│   │   ├── common/             # کامپوننت‌های پایه (دکمه، سلکت، مدال)
│   │   └── layout/             # سوئیچر زبان و المان‌های عمومی
│   ├── features/               # استورهای Zustand و منطق تجاری
│   │   ├── chat/               # مدیریت پیام‌ها و تاریخچه گفتگوها
│   │   ├── models/             # مدیریت مدل‌های زبانی و پارامترها
│   │   └── auth/               # مدیریت وضعیت حساب و ورود کاربر
│   ├── locales/                # فایل‌های ترجمه (fa.json و en.json)
│   └── types/                  # تعاریف تایپ‌های داده چت و سیستم
├── public/                     # فایل‌های استاتیک، تصاویر و آیکون‌ها
└── scripts/
    └── fix-iconsax.js          # اسکریپت خودکار تنظیم و خروجی بسته Iconsax
```

---

## 💻 راهنمای نصب و اجرا (Getting Started)

### پیش‌نیازها
- **Node.js** نسخه ۱۸.۱۷ یا بالاتر
- **npm** یا **yarn** یا **pnpm**

### ۱. کلون کردن مخزن
```bash
git clone https://github.com/shawyan1380/Ai_chat_System.git
cd Ai_chat_System
```

### ۲. نصب وابستگی‌ها
```bash
npm install
```
> **نکته**: اسکریپت `postinstall` به شکل خودکار پکیج Iconsax را برای Next.js کامپایل و آماده می‌کند.

### ۳. اجرای محیط توسعه
```bash
npm run dev
```

اکنون مرورگر خود را باز کرده و به آدرس زیر بروید:
```text
http://localhost:3000/chat
```

### ۴. ساخت بیلد نهایی برای پروداکشن
```bash
npm run build
npm start
```

---

## ⚙️ متغیرهای محیطی (Environment Variables)

در صورت اتصال به APIهای واقعی هوش مصنوعی، فایل `.env.local` را در ریشه پروژه ایجاد کنید:

```env
# اختیاری در صورت اتصال مستقیم به کلیدهای API
NEXT_PUBLIC_OPENAI_API_KEY=your_openai_api_key_here
NEXT_PUBLIC_ANTHROPIC_API_KEY=your_anthropic_api_key_here
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```

---

## 🤝 مشارکت (Contributing)

از هرگونه مشارکت، گزارش باگ یا پیشنهاد قابلیت‌های جدید استقبال می‌شود:
1. پروژه را **Fork** کنید.
2. یک برنچ جدید برای قابلیت خود بسازید (`git checkout -b feature/AmazingFeature`).
3. تغییرات خود را ثبت کنید (`git commit -m 'Add some AmazingFeature'`).
4. برنچ را Push کنید (`git push origin feature/AmazingFeature`).
5. یک **Pull Request** ارسال نمایید.

---

## 📄 لایسنس (License)

این پروژه تحت مجوز **MIT** منتشر شده است. برای اطلاعات بیشتر فایل `LICENSE` را مطالعه کنید.

<div align="center">

ساخته شده با ❤️ و افتخار برای تجربه برتر تعامل با هوش مصنوعی.

</div>
# Ai_Solid_System
#   A i _ S o l i d _ S y s t e m  
 