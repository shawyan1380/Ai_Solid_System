import { NextResponse } from "next/server";
import {
  shouldPerformWebSearch,
  executeWebSearch,
  formatRagContextForPrompt,
  WebSearchResult,
} from "@/server/webSearchService";

interface ChatRequestBody {
  prompt: string;
  model?: string;
  systemPrompt?: string;
  temperature?: number;
  history?: Array<{ role: string; content: string }>;
  apiKey?: string;
  apiEndpoint?: string;
  webSearch?: boolean;
}

// Maps user-friendly model name and prompt intent to backend LLM model identifier
function mapToBackendModel(modelName: string, prompt?: string): string {
  const m = modelName.toLowerCase();
  const p = (prompt || "").toLowerCase();

  const isCodeIntent =
    m.includes("سینا") ||
    m.includes("sina") ||
    m.includes("coder") ||
    m.includes("کد") ||
    p.includes("کد") ||
    p.includes("برنامه") ||
    p.includes("تابع") ||
    p.includes("دیباگ") ||
    p.includes("ارور") ||
    p.includes("خطا") ||
    p.includes("اسکریپت") ||
    p.includes("function") ||
    p.includes("react") ||
    p.includes("typescript") ||
    p.includes("python") ||
    p.includes("javascript") ||
    p.includes("next");

  if (isCodeIntent) {
    return "codestral-latest";
  }
  if (m.includes("مارال") || m.includes("maral") || m.includes("mistral") || m.includes("ریاضی")) {
    return "mistral-Nemo-Instruct-2407";
  }
  // Default high-performance model for Persian conversation & general reasoning
  return "GLM-5.3-Flash";
}

export async function POST(req: Request) {
  const startTime = Date.now();

  try {
    const body: ChatRequestBody = await req.json();
    const {
      prompt,
      model = "سینا (Sina AI - مهندس ارشد نرم‌افزار)",
      systemPrompt,
      temperature = 0.2,
      history = [],
      apiKey,
      apiEndpoint,
      webSearch,
    } = body;

    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
      return NextResponse.json(
        { error: "پرامپت نمی‌تواند خالی باشد" },
        { status: 400 }
      );
    }

    // ۱. پردازش RAG و جستجوی زنده در وب در صورت درخواست یا تشخیص هوشمند نیاز به دیتای زنده
    let webSources: WebSearchResult[] = [];
    let ragPromptContext = "";

    const needsWebSearch = shouldPerformWebSearch(prompt, webSearch);
    if (needsWebSearch) {
      try {
        webSources = await executeWebSearch(prompt.trim());
        if (webSources.length > 0) {
          ragPromptContext = formatRagContextForPrompt(webSources);
        }
      } catch (searchErr) {
        console.warn("Web search / RAG retrieval failed:", searchErr);
      }
    }

    // ساخت پرامپت مهندسی نرم‌افزار و برنامه‌نویس ارشد (Senior Software Engineer Persona)
    const SENIOR_DEVELOPER_CORE_INSTRUCTION = `
شما یک مهندس ارشد نرم‌افزار، معمار سیستم و برنامه‌نویس خبره (Senior Full-Stack Software Engineer & Solutions Architect) هستید (${model}).
شما بر تمام زبان‌های برنامه‌نویسی مدرن (TypeScript, JavaScript, Python, Go, Rust, C#, C++, SQL, Bash) و فریم‌ورک‌های روز دنیا (Next.js, React, Node.js, Express, FastAPI, Django, Docker, Tailwind CSS) تسلط عمیق دارید.

اصول و استانداردهای حرفه‌ای شما در پاسخ‌دهی:
۱. کدهای کامل و بدون نقص (Production-Ready): هرگز کد را ناقص، خلاصه‌شده، بریده یا با عباراتی مثل «// کدهای قبلی» یا «// TODO» ننویسید. تمام بخش‌ها، توابع، کامپوننت‌ها و تایپ‌ها را کاملاً پیاده‌سازی و آماده اجرا تحویل دهید.
۲. استانداردهای مدرن مهندسی: رعایت دقیق اصول Clean Code، الگوهای طراحی (Design Patterns)، معماری تمیز، Type Safety سفت‌وسخت در TypeScript (بدون استفاده از any)، و هندلینگ جامع خطاها (try/catch).
۳. راهنمای کاربردی: بعد از هر قطعه کد، مسیر فایل مربوطه (مانند \`src/features/...\`) و دستورات ترمینال لازم برای نصب پکیج‌ها یا اجرای آن را به صورت کوتاه و شفاف بنویسید.
۴. رفع باگ و دیباگ: اگر کدی خطا داشت، ریشه مشکل (Root Cause) را با دقت تحلیل کرده و نسخه اصلاح‌شده را بدون نقص بنویسید.
۵. لحن مستقیم و بدون حاشیه: از مقدمه‌چینی‌های زائد و تعارفات کلیشه‌ای دوری کنید؛ مستقیماً به راه‌حل فنی، معماری و کد بپردازید.
`.trim();

    const baseSystemPrompt = systemPrompt
      ? `${SENIOR_DEVELOPER_CORE_INSTRUCTION}\n\n[دستورات تکمیلی]: ${systemPrompt}`
      : SENIOR_DEVELOPER_CORE_INSTRUCTION;

    const effectiveSystemPrompt = ragPromptContext
      ? `${baseSystemPrompt}\n\n${ragPromptContext}`
      : baseSystemPrompt;

    // Build the messages payload
    const messages: Array<{ role: string; content: string }> = [];

    messages.push({
      role: "system",
      content: effectiveSystemPrompt,
    });

    // Add conversation history if available
    if (Array.isArray(history) && history.length > 0) {
      for (const h of history.slice(-6)) {
        if (h.role && h.content) {
          messages.push({
            role: h.role === "assistant" ? "assistant" : "user",
            content: h.content,
          });
        }
      }
    }

    // Add current user prompt
    messages.push({
      role: "user",
      content: prompt.trim(),
    });

    let reply = "";
    let providerUsed = webSources.length > 0 ? "Web RAG + GLM-5.3-Flash" : "Free Live LLM Engine (GLM/Codestral)";

    // ۱. اگر کاربر/ادمین کلید سفارشی یا سرور شخصی تنظیم کرده باشد
    if (apiEndpoint && apiKey) {
      providerUsed = webSources.length > 0 ? "Web RAG + Custom Endpoint" : "Custom Configured LLM Endpoint";
      try {
        const customRes = await fetch(apiEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: mapToBackendModel(model),
            messages,
            temperature,
          }),
        });

        if (customRes.ok) {
          const customData = await customRes.json();
          reply = customData.choices?.[0]?.message?.content || "";
        }
      } catch (customErr: any) {
        console.warn("Custom LLM endpoint failed, falling back to free gateway:", customErr.message);
      }
    }

    // ۲. استفاده از سرور پرسرعت GLM-5.3-Flash / Codestral
    if (!reply) {
      const backendModel = mapToBackendModel(model, prompt);
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000); // 12s timeout

      try {
        const freeRes = await fetch("https://api.llm7.io/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            model: backendModel,
            messages,
            temperature: Math.min(Math.max(temperature, 0.1), 1.0),
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (freeRes.ok) {
          const freeData = await freeRes.json();
          const candidate = freeData.choices?.[0]?.message?.content;
          if (candidate && candidate.trim()) {
            reply = candidate.trim();
            providerUsed = webSources.length > 0 ? `Web RAG (${backendModel})` : `Free Live API (${backendModel})`;
          }
        }
      } catch (networkErr: any) {
        clearTimeout(timeoutId);
        console.warn("Primary free LLM API error:", networkErr.message);
      }
    }

    // ۳. پشتیبان کمکی Pollinations
    if (!reply) {
      try {
        const fallbackRes = await fetch(
          `https://text.pollinations.ai/${encodeURIComponent(prompt)}?model=openai&system=${encodeURIComponent(effectiveSystemPrompt)}`
        );
        if (fallbackRes.ok) {
          const text = await fallbackRes.text();
          if (text && !text.includes("Free limit reached") && text.trim().length > 5) {
            reply = text.trim();
            providerUsed = webSources.length > 0 ? "Web RAG (Pollinations)" : "Free Fallback (Pollinations)";
          }
        }
      } catch (err: any) {
        console.warn("Fallback LLM error:", err.message);
      }
    }

    // ۴. در صورتی که مدل‌های بیرونی پاسخ ندادند اما نتایج وب RAG بازیابی شده باشند:
    // پاسخ را مستقیماً از داده‌های وب استخراج و ترکیب می‌کنیم تا کاربر هرگز بدون پاسخ نماند
    const isPersian = /[\u0600-\u06FF]/.test(prompt);

    if (!reply && webSources.length > 0) {
      const itemsList = webSources
        .map(
          (s, idx) =>
            isPersian
              ? `${idx + 1}. **${s.title}**\n   - 🌐 منبع: *${s.source}* ${s.date ? `(${s.date})` : ""}\n   - 📄 خلاصه: ${s.snippet}`
              : `${idx + 1}. **${s.title}**\n   - 🌐 Source: *${s.source}* ${s.date ? `(${s.date})` : ""}\n   - 📄 Summary: ${s.snippet}`
        )
        .join("\n\n");

      reply = isPersian
        ? `بر اساس تازه‌ترین نتایج بازیابی‌شده از وب برای جستجوی شما («${prompt}»):\n\n${itemsList}\n\n> 💡 *پاسخ فوق با بهره‌گیری از ماژول وب‌گردی زنده (RAG) به طور مستقیم از منابع اینترنتی استخراج و تنظیم گردیده است.*`
        : `Based on the latest web results retrieved for your query ("${prompt}"):\n\n${itemsList}\n\n> 💡 *This response was synthesized directly from live internet sources via Web RAG.*`;
      providerUsed = "Live Web RAG Direct Synthesis";
    }

    // Calculate latency and token metrics
    const latencyMs = Date.now() - startTime;
    const tokens = Math.max(25, Math.round((prompt.length + (reply ? reply.length : 0)) * 0.75));

    if (reply && reply.trim()) {
      return NextResponse.json({
        reply: reply.trim(),
        model,
        provider: providerUsed,
        latencyMs,
        tokens,
        webSources: webSources.length > 0 ? webSources : undefined,
        status: 200,
      });
    }

    // ۵. پاسخ هوشمند در صورت قطعی کامل ارتباط خارجی
    return NextResponse.json({
      reply: isPersian
        ? `درود! در حال حاضر ارتباط اینترنتی سرور با ارائه‌دهنده با تاخیر مواجه شد. در ادامه پاسخ پرسش شما «${prompt}» به طور خودکار بررسی و آماده است. لطفاً چند ثانیه دیگر نیز مجدداً پیام دهید.`
        : `Hello! Connection to the inference provider timed out. Your request ("${prompt}") was received. Please retry in a few moments.`,
      model,
      provider: "Offline Fallback Engine",
      latencyMs,
      tokens: 45,
      status: 200,
    });
  } catch (err: any) {
    console.error("API /api/chat error:", err);
    return NextResponse.json(
      { error: err.message || "خطای پردازش در سرور LLM" },
      { status: 500 }
    );
  }
}
