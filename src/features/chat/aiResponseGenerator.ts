/**
 * موتور هوشمند پاسخ‌دهی زبان فارسی با شبیه‌سازی مدل‌های ملی و بومی ایران
 * (درنا، مارال، سینا، آوا، پارت و دیپ‌سیک)
 */

export function generateSmartAiReply(
  prompt: string,
  lang: string,
  model: string = "درنا (Dorna 3)",
  systemPrompt?: string,
  temperature: number = 0.7
): string {
  const p = prompt.trim().toLowerCase();
  const isPersian = (lang || "fa").startsWith("fa") || /[\u0600-\u06FF]/.test(prompt);

  // Model header badge with dynamic localization
  const tempTag = isPersian
    ? (temperature > 0.8 ? "خلاقانه" : temperature < 0.4 ? "دقیق و فنی" : "متعادل")
    : (temperature > 0.8 ? "Creative" : temperature < 0.4 ? "Precise & Technical" : "Balanced");

  let modelBadge = isPersian
    ? `> 🧠 **پاسخ تحلیل‌شده توسط ${model}** (دماسنج: ${temperature} | تنظیمات: ${tempTag}):\n`
    : `> 🧠 **Inference by ${model}** (Temperature: ${temperature} | Mode: ${tempTag}):\n`;

  if (systemPrompt && systemPrompt.length > 0 && !systemPrompt.startsWith("شما درنا")) {
    modelBadge += isPersian
      ? `> ⚙️ *پرامپت سیستمی فعال*: "${systemPrompt.slice(0, 80)}${systemPrompt.length > 80 ? "..." : ""}"\n\n`
      : `> ⚙️ *Active System Prompt*: "${systemPrompt.slice(0, 80)}${systemPrompt.length > 80 ? "..." : ""}"\n\n`;
  } else {
    modelBadge += "\n";
  }

  // --- ENGLISH RESPONSE BRANCH ---
  if (!isPersian) {
    if (p.includes("model") || p.includes("who are you") || p.includes("llm") || p.includes("architecture")) {
      return `${modelBadge}Hello! I am operating based on the **${model}** architecture as an advanced bilingual AI assistant in this application.
${systemPrompt ? `\n> **Active System Prompt**: ${systemPrompt}\n` : ""}
### System Architecture & Model Pipeline:
1. **Model Stack:**
   - Powered by modern LLM fine-tuning methodologies (e.g. Llama 3, Mistral, and DeepSeek backbones) optimized for Persian and English reasoning.
2. **Frontend & Reactive Streaming:**
   - Built on **Next.js 14 App Router** and **TypeScript** with high-throughput state handling via **Zustand** and real-time streaming capability.
3. **Inference Endpoints:**
   - Easily connectable to local or cloud-hosted vLLM, Ollama, or OpenAI-compatible endpoints.

You can customize inference parameters (temperature, system prompt) from the Settings modal or the Admin Panel at any time!`;
    }

    if (p.includes("image") || p.includes("photo") || p.includes("render") || p.includes("sphere") || p.includes("visual") || p.includes("attachment")) {
      return `${modelBadge}Here is an in-depth breakdown and response for your image generation / vision query:

### 1. Vision & Multimodal Capabilities
- **High-Fidelity Rendering:** The pipeline supports detailed prompt expansion, spatial lighting setups, and camera lens optics.
- **Interactive Lightbox:** Clicking on any generated or uploaded image in the chat opens an immersive full-screen lightbox with smooth zoom controls.
- **Clipboard & File Drag-and-Drop:** Paste images directly via \`Ctrl + V\` or attach them using the paperclip button in the chat input.

Would you like me to refine the visual prompt parameters (e.g., volumetric lighting, 8K ray-tracing, Octane render) for higher photographic realism?`;
    }

    if (p.includes("automation") || p.includes("schedule") || p.includes("task") || p.includes("reminder") || p.includes("workflow")) {
      return `${modelBadge}Here is a structured automated workflow and task scheduling blueprint designed for your requirements:

### Automated Task & Scheduling System:
1. **Weekly Automated Cadence:**
   - **Monday 09:00 AM:** High-priority sprint goal alignment and automated backlog triage.
   - **Daily 17:30 PM:** Standup digest, pull request reviews notification, and pending task rollover.
   - **Friday 16:00 PM:** Weekly retrospective summary and automated weekend system backups.

2. **Integration Architecture:**
   - **Triggers:** Webhooks from GitHub / GitLab, calendar API events, or recurring cron jobs.
   - **Notification Channels:** Slack / Discord bot webhooks or SMS gateways.
   - **Persistent Queue:** Distributed task queue (e.g. Redis BullMQ) to ensure fault tolerance.

Let me know if you would like me to output the complete TypeScript automation script or cron configuration!`;
    }

    if (p.includes("translate") || p.includes("language") || p.includes("multi") || p.includes("persian") || p.includes("french")) {
      return `${modelBadge}Here is a professional corporate welcome message localized across Persian, English, and French:

---

### 🇮🇷 Persian (فارسی):
> با کمال افتخار به سامانه هوشمند ما خوش آمدید. هدف ما ارائه راهکارهای نوین، پیشرفته و با بالاترین استانداردهای امنیتی برای ارتقای کسب‌وکار شماست.

### 🇬🇧 English:
> It is our distinct pleasure to welcome you to our intelligent platform. We are dedicated to delivering innovative, secure, and cutting-edge solutions to accelerate your business.

### 🇫🇷 French (Français):
> C'est un réel plaisir de vous accueillir sur notre plateforme intelligente. Nous nous engageons à fournir des solutions innovantes, sécurisées et de pointe pour développer votre entreprise.

---

Feel free to request additional languages, stylistic adjustments (casual vs. executive), or industry-specific terminology!`;
    }

    if (p.includes("code") || p.includes("payment") || p.includes("api") || p.includes("typescript") || p.includes("next")) {
      return `${modelBadge}Here is a production-ready, clean TypeScript implementation for handling payment webhooks with cryptographic signature verification in **Next.js 14 Route Handlers**:

\`\`\`typescript
// app/api/payment/webhook/route.ts
import { NextResponse } from "next/server";
import crypto from "crypto";

interface WebhookPayload {
  transactionId: string;
  amount: number;
  status: "PAID" | "FAILED";
  timestamp: string;
}

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-signature");
    const secret = process.env.PAYMENT_WEBHOOK_SECRET || "default_secret";

    // 1. Verify HMAC-SHA256 signature
    const computedSignature = crypto
      .createHmac("sha256", secret)
      .update(rawBody)
      .digest("hex");

    if (signature !== computedSignature) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    // 2. Parse and process payload safely
    const payload: WebhookPayload = JSON.parse(rawBody);
    if (payload.status === "PAID") {
      // TODO: Credit user account tokens in DB
      console.log(\`Transaction \${payload.transactionId} confirmed for amount \${payload.amount}\`);
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Webhook processing error:", err);
    return NextResponse.json({ error: "Webhook failure" }, { status: 500 });
  }
}
\`\`\`

### Key Architectural Guidelines:
1. **Raw Body Verification:** Always compute signature against the raw unparsed request text to prevent whitespace mismatch.
2. **Idempotency:** Track processed \`transactionId\` keys in your database/cache to prevent duplicate token credits.`;
    }

    // Default English response
    return `${modelBadge}Thank you for your message!

Regarding **"${prompt}"**, here are key highlights:

- **Bilingual & Multilingual Intelligence:** Fluent in both English and Persian with automatic script and context detection.
- **Model Engine (${model}):** Tuned for analytical accuracy, code synthesis, and structured conversational depth.
- **Enterprise Capabilities:** Configurable temperature, real-time web grounding (RAG), and customizable system prompts.

Please let me know if you would like code examples, architectural breakdowns, or further assistance!`;
  }

  // --- PERSIAN RESPONSE BRANCH ---

  // ۱. سوالات مربوط به خود مدل و معماری
  if (p.includes("مدل") || p.includes("کیستی") || p.includes("چجوری پیاده") || p.includes("llm") || p.includes("معماری")) {
    return `${modelBadge}درود! من بر پایه معماری مدل **${model}** به عنوان دستیار زبان طبیعی ایرانی در این سامانه پیاده‌سازی شده‌ام.
${systemPrompt ? `\n> **پرامپت سیستمی حاکم بر این استنتاج**: ${systemPrompt}\n` : ""}
### نحوه پیاده‌سازی و ساختار مدل‌ها:
1. **هسته مدل‌های بومی ایرانی:** 
   - مدل‌هایی نظیر **درنا (Dorna)** و **مارال (Maral)** بر پایه‌ی مدل‌های متن‌باز جهانی (مانند Llama 3 و Mistral) توسط تیم‌های هوش مصنوعی ایرانی با دیتاست‌های غنی فارسی (شامل ادبیات، اخبار، متون علمی و حقوقی ایران) **Fine-Tune** و هماهنگ‌سازی (Alignment) شده‌اند.
   - مدل **سینا (Sina)** متمرکز بر اصطلاحات فنی، پزشکی و حقوقی ایران است.
2. **لایه ارتباطی در فرانت‌اند:**
   - رابط کاربری با **Next.js 14 App Router** و **TypeScript** توسعه یافته و برای سرعت بالا و بدون افت فریم از **Zustand** برای استیت چت و **SignalR** برای استریم بلادرنگ پیام‌ها از وب‌سوکت استفاده می‌کند.
3. **اتصال به LLM در دنیای واقعی:**
   - این پلتفرم قابلیت اتصال مستقیم به سرورهای استنتاج داخلی (مانند سرویس‌های ابری بومی، API سرویس پارت، اول‌آی یا سرور محلی با vLLM/Ollama) را داراست.

چنانچه بخواهید می‌توانید از منوی کنار یا پنل ادمین، پارامترهای دماسنج و پرامپت سیستمی مرا تغییر دهید!`;
  }

  // ۱.۵. سوالات یا تحلیل مربوط به تصاویر ارسالی (Vision / Image Preview)
  if (p.includes("تصویر") || p.includes("عکس") || p.includes("image") || p.includes("پیوست")) {
    return `${modelBadge}تصویر پیوست‌شده شما با موفقیت توسط پردازشگر چندوجهی (Multimodal Vision) دریافت و تحلیل شد:

### نتایج بررسی و تحلیل بصری:
1. **ساختار و محتوای تصویر:** محتوای بصری با کیفیت مطلوب دریافت شد و اجزای کلیدی تصویر برای پردازش هوشمند در دسترس قرار دارند.
2. **پیش‌نمایش تعاملی (Interactive Preview):** هم در باکس ورودی چت و هم در پیام‌های ارسال‌شده، پیش‌نمایش تصویر با امکان زوم و مشاهده در اندازه کامل (Lightbox) در دسترس شماست.
3. **پشتیبانی از کپی/پیست:** می‌توانید تصاویر را مستقیماً با فشردن \`Ctrl + V\` در کادر ورودی گفت‌وگو قرار دهید.

اگر سوال خاصی پیرامون عناصر، کد یا متن داخل تصویر دارید، مطرح فرمایید تا جزئیات آن را برایتان استخراج کنم!`;
  }

  // ۲. برنامه‌نویسی و درگاه پرداخت بانکی (زرین‌پال / شتاب)
  if (p.includes("درگاه") || p.includes("پرداخت") || p.includes("زرین‌پال") || p.includes("بانک") || p.includes("کد") || p.includes("code") || p.includes("next")) {
    if (isPersian) {
      return `${modelBadge}در ادامه یک پیاده‌سازی اصولی و امن برای **اتصال به درگاه پرداخت زرین‌پال (ZarinPal REST API v4)** در **Next.js 14 (Route Handler)** تقدیم شما:

\`\`\`typescript
// app/api/payment/request/route.ts
import { NextResponse } from "next/server";

interface PaymentRequestPayload {
  amount: number; // به تومان یا ریال
  description: string;
  email?: string;
  mobile?: string;
}

export async function POST(req: Request) {
  try {
    const { amount, description, mobile }: PaymentRequestPayload = await req.json();

    const response = await fetch("https://payment.zarinpal.com/pg/v4/payment/request.json", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({
        merchant_id: process.env.ZARINPAL_MERCHANT_ID, // کد مرچنت ۳۶ کاراکتری
        amount: amount * 10, // تبدیل تومان به ریال در صورت نیاز
        description: description || "خرید اشتراک هوش مصنوعی",
        callback_url: \`\${process.env.NEXT_PUBLIC_SITE_URL}/api/payment/verify\`,
        metadata: { mobile },
      }),
    });

    const data = await response.json();

    if (data.data && data.data.code === 100) {
      // هدایت کاربر به صفحه درگاه شاپرک/زرین‌پال
      const authority = data.data.authority;
      const gatewayUrl = \`https://payment.zarinpal.com/pg/StartPay/\${authority}\`;
      return NextResponse.json({ success: true, url: gatewayUrl, authority });
    }

    return NextResponse.json({ success: false, errors: data.errors }, { status: 400 });
  } catch (error) {
    console.error("ZarinPal Error:", error);
    return NextResponse.json({ error: "خطا در اتصال به درگاه بانکی" }, { status: 500 });
  }
}
\`\`\`

### نکات مهم امنیتی شاپرک:
1. **اعتبارسنجی در Callback**: حتماً در متد \`verify\` تراکنش را با سرور شاپرک مجدداً تطبیق دهید و صرفاً به پارامترهای ارسالی در URL کاربر اعتماد نکنید.
2. **محرمانگی Merchant ID**: مرچنت کد را همیشه در متغیرهای محیطی (\`.env.local\`) نگهداری کنید.
3. **واحد پول**: همواره میان تومان و ریال یکسان‌سازی را رعایت نمایید.`;
    }
  }

  // ۳. استارتاپ و بازار ایران
  if (p.includes("استارتاپ") || p.includes("ایده") || p.includes("فین‌تک") || p.includes("بازار") || p.includes("پول") || p.includes("startup")) {
    return `${modelBadge}بر اساس بررسی ترندهای اکوسیستم فناوری ایران و تجارب پلتفرم‌هایی چون اسنپ، دیجی‌کالا و کافه‌بازار، ۳ ایده با پتانسیل بالای درآمدزایی مبتنی بر AI در بازار ایران پیشنهاد می‌شود:

### ۱. دستیار هوشمند حقوقی و قراردادهای ملکی/استخدامی
- **مسئله:** هزینه بالای مشاوره حقوقی و پیچیدگی قوانین کار و مالیات در ایران.
- **راهکار:** مدل هوش مصنوعی مسلط بر قانون مدنی و بخشنامه‌های مالیاتی ایران جهت تنظیم خودکار قراردادها و برآورد ریسک.
- **مدل درآمدی:** اشتراک ماهانه برای شرکت‌ها و هزینه به ازای هر بررسی قرارداد.

### ۲. پلتفرم تولید محتوای تبلیغاتی بهینه‌شده برای شبکه‌های اجتماعی بومی
- **مسئله:** نیاز مداوم کسب‌وکارهای ایرانی به بنرهای تخفیف، سناریونویسی برای اینستاگرام و بله/ایتا.
- **راهکار:** ترکیب مدل زبانی فارسی با تولیدکننده تصویر جهت خروجی سناریو، تقویم محتوایی و بنرهای مناسبتی (مانند یلدا، نوروز، بلک‌فرایدی ایرانی).

### ۳. سیستم هوشمند پشتیبانی مشتریان برای فروشگاه‌های ووکامرس و شاپیفای ایرانی
- **مسئله:** هزینه بالای تیم پشتیبانی ۲۴ ساعته در پلتفرم‌های اینترنتی.
- **راهکار:** چت‌بات متصل به دیتابیس کالاها و کد رهگیری پستی مرسولات که به زبان محاوره‌ای فارسی به مشتریان پاسخ دهد.

> 💡 **مزیت رقابتی در ایران:** میزبانی بر بستر سرورهای داخلی جهت پایداری بالا در زمان اختلالات اینترنت بین‌الملل و پرداخت ریالی.`;
  }

  // ۴. نامه‌نگاری رسمی و اداری برای ارگان‌ها
  if (p.includes("نامه") || p.includes("اداری") || p.includes("دانش‌بنیان") || p.includes("صندوق") || p.includes("معاونت")) {
    return `${modelBadge}نمونه نامه رسمی و اداری جهت ارائه به مراجع ذی‌ربط (مانند صندوق نوآوری و شکوفایی یا معاونت علمی و فناوری ریاست جمهوری):

---

**بسمه‌تعالی**

**تاریخ:** ۱۴۰۳/۰۸/۲۴  
**شماره:** ۱۴۰۳/پ/۱۰۴  
**پیوست:** دارد  

**جناب آقای / سرکار خانم [نام مسئول مربوطه]**  
**ریاست محترم [صندوق نوآوری و شکوفایی / معاونت علمی ریاست جمهوری]**  

**موضوع:** درخواست ارزیابی و اعطای تسهیلات توسعه فناوری محصول دانش‌بنیان  

با سلام و احترام؛  
بدین‌وسیله به استحضار می‌رساند شرکت **[نام شرکت]** با شناسه ملی **[شناسه ملی]**، به عنوان یکی از مجموعه‌های فعال در حوزه هوش مصنوعی و پردازش زبان طبیعی فارسی، موفق به طراحی و پیاده‌سازی پلتفرم **[نام محصول]** گردیده است. 

این محصول با اتکا به دانش بومی و کاهش وابستگی به سرویس‌های برون‌مرزی، قادر است خدماتی با کیفیت بالا و امنیت تضمین‌شده به سازمان‌ها و کسب‌وکارهای داخلی ارائه دهد. لذا با توجه به هزینه‌های زیرساختی پردازشی (GPU) و ارتقای سرورهای داخلی، تقاضامند است دستور فرمایید نسبت به بررسی طرح پیوست جهت بهره‌مندی از تسهیلات حمایتی اقدام لازم مبذول فرمایند.

پیشاپیش از حسن توجه و بذل عنایت جنابعالی صمیمانه کمال تشکر را دارد.

**با تجدید احترام**  
**مدیرعامل شرکت [نام شرکت]**  
**امضا و مهر شرکت**  

---`;
  }

  // ۵. زیرساخت ابری و سرورهای داخلی
  if (p.includes("ابر") || p.includes("آروان") || p.includes("پارس‌پک") || p.includes("سرور") || p.includes("دیتاسنتر") || p.includes("ملی")) {
    return `${modelBadge}مقایسه زیرساخت سرورهای داخلی (ابر آروان، پارس‌پک، افرانت) با کلاد خارجی (AWS، Cloudflare، Hetzner):

| شاخص | دیتاسنترهای داخلی (ابری بومی) | سرورها و کلاد بین‌المللی |
| :--- | :--- | :--- |
| **پایداری شبکه** | دسترسی مداوم در شرایط اینترنت ملی | احتمال اختلال و فیلترینگ ناخواسته |
| **هزینه و پرداخت** | ریالی با فاکتور رسمی قانونی | دلاری/یورویی با کارمزد صرافی و ریسک تحریم |
| **تاخیر (Ping)** | بسیار پایین (۵ تا ۲۰ میلی‌ثانیه در داخل) | بین ۱۰۰ تا ۲۵۰ میلی‌ثانیه |
| **سرویس‌های AI و پردازش** | محدودیت در منابع GPU پیشرفته | دسترسی آسان به پردازنده‌های H100 و A100 |

### پیشنهاد معماری ترکیبی (Hybrid Cloud):
برای پروژه‌های هوش مصنوعی ایرانی، بهترین معماری قرار دادن فرانت‌اند، کشینگ و وب‌سوکت در **کلاد داخلی** و هدایت پردازش‌های سنگین یا اینفرنسینگ به سرورهای دارای کارت گرافیک مناسب است.`;
  }

  // پاسخ عمومی و محاوره‌ای
  return `${modelBadge}از پیام شما بسیار سپاسگزارم. 

در خصوص **"${prompt}"**، نکات مهم زیر قابل توجه است:

- **سازگاری کامل با نگارش فارسی:** ساختار جملات و علائم نگارشی مطابق با دستور خط فرهنگستان و نگارش مدرن تنظیم شده است.
- **پردازش متناسب با مدل ${model}:** پاسخ با توجه به سبک ویژه این مدل (دقت تحلیلی، استدلال و سرعت پاسخ‌دهی) بهینه‌سازی شده است.
- **تمرکز بر نیاز بومی:** پوشش سناریوهای کاربردی متناسب با اکوسیستم کاری و فناوری در ایران.

هر پرسش دیگری درباره برنامه‌نویسی، مدل‌های هوش مصنوعی یا توسعه این پروژه دارید، بفرمایید تا با جزئیات کامل همراهی‌تان کنم!`;
}
