# SolidAI

A Next.js 14 AI chat app built with TypeScript, Zustand, and vanilla CSS. Supports English (LTR) and Persian (RTL), dark/light themes, voice input/output, web search sources, and an admin panel for configuring models.

[English](README.md) | [فارسی](README.fa.md)

## Features

- **Bilingual UI (EN / FA):** Switch between English (LTR) and Persian (RTL) at runtime with `react-i18next`.
- **Themes:** Dark and light modes built with CSS variables and glassmorphic surfaces.
- **Icons:** Uses `iconsax-react` with a `postinstall` script (`scripts/fix-iconsax.js`) to make all exports work cleanly with Next.js.
- **Thinking Mode:** Toggle to send prompts in step-by-step reasoning mode.
- **Web Search:** Optional toggle that attaches retrieved source cards (title, link, snippet) under assistant replies.
- **Voice (STT / TTS):** Browser Web Speech API for recording prompts and reading responses aloud.
- **Images & Markdown:** Attach images with a full-screen lightbox viewer and download option. Renders markdown, lists, quotes, and code blocks with a copy button.
- **Wallet & Plans:** Token balance, top-up packages, subscription tiers (Free / Pro / Enterprise), and transaction history UI.
- **Admin Panel (`/admin`):** Manage models, providers (OpenAI, Anthropic, Google, DeepSeek, Ollama), user quotas, and basic stats.

## Stack

- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **State:** Zustand
- **Styling:** Vanilla CSS + design tokens
- **i18n:** `i18next`, `react-i18next`
- **Icons:** `iconsax-react`
- **Speech:** Web Speech API

## Structure

```text
ChatAiBase/
├── app/
│   ├── chat/             # Main chat page (/chat)
│   ├── admin/            # Admin dashboard (/admin)
│   ├── login/            # Login
│   ├── register/         # Register
│   ├── forgot-password/  # Password reset
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── src/
│   ├── components/
│   │   ├── chat/         # ChatHeader, ChatSidebar, ChatInput, ChatHero, MessageBubble
│   │   ├── common/
│   │   └── layout/
│   ├── features/         # Zustand stores (chat, models, auth, notifications)
│   ├── locales/          # en/common.json, fa/common.json
│   └── types/
├── public/
└── scripts/
    └── fix-iconsax.js
```

## Getting Started

Requires **Node.js 18.17+**.

```bash
git clone https://github.com/shawyan1380/Ai_Solid_System.git
cd Ai_Solid_System
npm install
npm run dev
```

Open `http://localhost:3000/chat`.

`npm install` automatically runs `scripts/fix-iconsax.js` via `postinstall`.

For a production build:

```bash
npm run build
npm start
```

## Environment Variables

If you want to wire up live provider APIs, create `.env.local` in the root:

```env
NEXT_PUBLIC_OPENAI_API_KEY=your_openai_api_key
NEXT_PUBLIC_ANTHROPIC_API_KEY=your_anthropic_api_key
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
```

## License

MIT — see `LICENSE` for details.

Made by shayan.
