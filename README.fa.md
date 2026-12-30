<div dir="rtl">

# SolidAI

یک وب‌اپ چت هوش مصنوعی با Next.js 14، تایپ‌اسکریپت، Zustand و CSS خام. از فارسی (RTL) و انگلیسی (LTR)، تم تیره و روشن، ورودی و خروجی صدا، نمایش منابع وب و پنل ادمین برای تنظیم مدل‌ها پشتیبانی می‌کند.

[English](README.md) | [فارسی](README.fa.md)

## امکانات

- **دوزبانه (فارسی / انگلیسی):** تغییر آنی بین فارسی (RTL) و انگلیسی (LTR) با `react-i18next` بدون رفرش صفحه.
- **تم تیره و روشن:** پیاده‌سازی‌شده با CSS Variables و افکت شیشه‌ای.
- **آیکون‌ها:** استفاده از `iconsax-react` همراه با اسکریپت `postinstall` (`scripts/fix-iconsax.js`) برای سازگاری کامل با Next.js.
- **حالت استدلال (Thinking Mode):** امکان فعال‌کردن پاسخ‌دهی تحلیلی و گام‌به‌گام.
- **جستجوی وب:** سوئیچ اختیاری برای نمایش کارت منابع (عنوان، لینک و خلاصه) زیر پاسخ دستیار.
- **صدا (STT / TTS):** استفاده از Web Speech API مرورگر برای تبدیل صدا به متن و خواندن پاسخ‌ها.
- **تصاویر و مارک‌داون:** پیوست عکس با مودال لایت‌باکس و دانلود، رندر مارک‌داون و بلاک کد با دکمه کپی.
- **کیف پول و پلن‌ها:** رابط کاربری موجودی توکن، بسته‌های شارژ، پلن‌های اشتراک (رایگان، Pro، Enterprise) و تاریخچه تراکنش‌ها.
- **پنل ادمین (`/admin`):** مدیریت مدل‌ها، ارائه‌دهندگان (OpenAI، Anthropic، Google، DeepSeek، Ollama)، سهمیه کاربران و آمار.

## تکنولوژی‌ها

- **فریم‌ورک:** Next.js 14 (App Router)، React 18، TypeScript
- **مدیریت وضعیت:** Zustand
- **استایل:** Vanilla CSS
- **ترجمه:** `i18next` و `react-i18next`
- **آیکون:** `iconsax-react`
- **صدا:** Web Speech API

## ساختار پروژه

</div>

```text
ChatAiBase/
├── app/
│   ├── chat/             # صفحه چت (/chat)
│   ├── admin/            # پنل ادمین (/admin)
│   ├── login/            # ورود
│   ├── register/         # ثبت‌نام
│   ├── forgot-password/  # بازیابی رمز عبور
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── src/
│   ├── components/
│   │   ├── chat/         # ChatHeader, ChatSidebar, ChatInput, ChatHero, MessageBubble
│   │   ├── common/
│   │   └── layout/
│   ├── features/         # استورهای Zustand (chat, models, auth, notifications)
│   ├── locales/          # en/common.json, fa/common.json
│   └── types/
├── public/
└── scripts/
    └── fix-iconsax.js
```

<div dir="rtl">

## نصب و اجرا

نیاز به **Node.js 18.17+** دارید:

</div>

```bash
git clone https://github.com/shawyan1380/Ai_Solid_System.git
cd Ai_Solid_System
npm install
npm run dev
```

<div dir="rtl">

سپس آدرس `http://localhost:3000/chat` را در مرورگر باز کنید.

اسکریپت `scripts/fix-iconsax.js` هنگام `npm install` به‌صورت خودکار اجرا می‌شود.

برای بیلد پروداکشن:

</div>

```bash
npm run build
npm start
```

<div dir="rtl">

## متغیرهای محیطی

در صورت اتصال به APIهای واقعی، فایل `.env.local` را در ریشه پروژه بسازید:

</div>

```env
NEXT_PUBLIC_OPENAI_API_KEY=your_openai_api_key
NEXT_PUBLIC_ANTHROPIC_API_KEY=your_anthropic_api_key
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
```

<div dir="rtl">

## لایسنس

MIT — جزئیات در فایل `LICENSE`.

ساخته‌شده توسط shayan.

</div>
