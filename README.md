<div align="center">

# SolidAI — Advanced AI Chat System

**A modern, fast, and luxurious AI chat platform featuring an Obsidian Glassmorphic UI, full Bilingual (English LTR & Persian RTL) support, Live Web Search (RAG), Voice Input, and Text-to-Speech.**

[English](README.md) • [فارسی](README.fa.md)

![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18.3-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=for-the-badge&logo=typescript)
![Iconsax](https://img.shields.io/badge/Icons-Iconsax--React-orange?style=for-the-badge)
![Zustand](https://img.shields.io/badge/State-Zustand-brown?style=for-the-badge)
![i18n](https://img.shields.io/badge/Language-English%20%7C%20Persian-green?style=for-the-badge)

[Getting Started](#-getting-started) • [Features](#-key-features) • [Project Structure](#-project-structure) • [Contributing](#-contributing)

</div>

---

## 🌟 Key Features

### 🎨 Modern & Luxurious UI (Obsidian Glassmorphic)
- Custom design inspired by top **Dribbble** trends with a Deep Obsidian Dark theme.
- Animated **3D Holographic AI Orb** with glowing ambient aura.
- Full support for switching between **Dark Mode** and **Light Mode**.
- Glassmorphism effects, neon ambient lighting, purple/indigo shadows, and smooth micro-interactions.

### 🔤 Full Bilingual Support (RTL & LTR)
- Full **Persian (RTL)** support with optimized Persian typography.
- Full **English (LTR)** support with instant sidebar and layout mirroring without page reload.
- Unified translation of all UI elements using `react-i18next`.

### 💎 Iconsax Vector Icons
- Implemented globally with **Iconsax React** (`iconsax-react`).
- Custom icons for the sidebar, input toolbar, messages, header, and welcome cards.
- Includes an automated post-install script ensuring all **990+ icons** work seamlessly in Next.js.

### 🧠 Deep Reasoning / Thinking Mode
- Dedicated toggle to enable AI reasoning mode (**🧠 Thinking**).
- Send analytical prompts and receive step-by-step logical responses from reasoning models.

### 🌐 Live Web Search (RAG)
- Live internet search switch with an active glowing indicator.
- Extracts and displays verified web source cards with title, URL, and snippet beneath assistant responses.

### 🎙️ Speech-to-Text & Text-to-Speech
- **Speech-to-Text (STT)**: Record voice input with live waveform animation and automatic transcription.
- **Text-to-Speech (TTS)**: Audio playback of AI responses with play/stop controls.

### 🖼️ Media Management & Image Lightbox
- Attach images and files directly to messages.
- Full-screen preview via the **Image Lightbox** modal.
- One-click original-quality image download button.

### 💻 Code Highlighting & Markdown
- Smart rendering of fenced code blocks with language tags and a copy button with visual feedback.
- Supports quotes, headings, and formatted lists.

### 💳 Wallet, Token Credits & Subscription Plans
- **Digital Wallet**: Displays compute token balance, fiat equivalent, integrated Shaparak payment card, and quick top-up packages.
- **Subscription Plans**: Side-by-side comparison of 3 tiers (Free, **Pro** with featured badge, **Enterprise**).
- **Transaction History**: List of successful payment receipts with tracking codes and Jalali/Gregorian dates.
- **Model Explorer**: Spec cards for leading LLMs (`GPT-4o`, `Claude 3.5 Sonnet`, `Gemini 1.5 Pro`, `DeepSeek V3`).

### 🛠️ Admin Dashboard
- Dedicated `/admin` dashboard to configure models, define providers (`OpenAI`, `Anthropic`, `Google`, `DeepSeek`, `Local Ollama`), manage user quotas, and monitor system stats.

---

## 🚀 Tech Stack

| Category | Technology | Description |
| :--- | :--- | :--- |
| **Framework** | [Next.js 14 (App Router)](https://nextjs.org/) | Fast SSR and client-side rendering |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | Full type safety across components and stores |
| **Styling** | Vanilla CSS + Design Tokens | Complete control over animations, glassmorphism, and RTL/LTR |
| **Icons** | [Iconsax React](https://iconsax-react.pages.dev/) | Modern vector icon set |
| **State Management** | [Zustand](https://github.com/pmndrs/zustand) | Manages chat, models, user, and sidebar state |
| **Localization** | [i18next](https://www.i18next.com/) & [react-i18next](https://react.i18next.com/) | Full English / Persian bilingual support |
| **Speech APIs** | Web Speech API | Browser voice input (STT) and playback (TTS) |

---

## 📁 Project Structure

```text
ChatAiBase/
├── app/                         # Next.js App Router routes
│   ├── chat/                    # Main user chat page (/chat)
│   ├── admin/                   # Admin & model management panel (/admin)
│   ├── login/                   # User login page
│   ├── register/                # User registration page
│   ├── forgot-password/         # Password recovery page
│   ├── globals.css              # Global styles, color tokens & glassmorphism
│   ├── layout.tsx               # Root application layout
│   └── page.tsx                 # Landing page
├── src/
│   ├── components/
│   │   ├── chat/                # Chat UI components
│   │   │   ├── ChatHeader.tsx   # Header with model switcher, theme & notifications
│   │   │   ├── ChatSidebar.tsx  # Sidebar, history, wallet & plans
│   │   │   ├── ChatInput.tsx    # Input bar, voice, image & thinking toggle
│   │   │   ├── ChatHero.tsx     # Welcome screen with 3D orb & prompts
│   │   │   └── MessageBubble.tsx# User & AI message bubbles
│   │   ├── common/              # Reusable base components
│   │   └── layout/              # Language switcher & shared layout elements
│   ├── features/                # Zustand stores & business logic
│   │   ├── chat/                # Messages & conversation history
│   │   ├── models/              # LLM models & parameters
│   │   └── auth/                # Auth state & user account
│   ├── locales/                 # Translation files (en.json & fa.json)
│   └── types/                   # TypeScript type definitions
├── public/                      # Static assets, images & icons
└── scripts/
    └── fix-iconsax.js           # Automated script to patch Iconsax for Next.js
```

---

## 💻 Getting Started

### Prerequisites
- **Node.js** `18.17` or higher
- **npm**, **yarn**, or **pnpm**

### 1. Clone the repository

```bash
git clone https://github.com/shawyan1380/Ai_chat_System.git
cd Ai_chat_System
```

### 2. Install dependencies

```bash
npm install
```

> **Note:** The `postinstall` script automatically prepares the Iconsax package for Next.js.

### 3. Run the development server

```bash
npm run dev
```

Open your browser and navigate to:

```text
http://localhost:3000/chat
```

### 4. Build for production

```bash
npm run build
npm start
```

---

## ⚙️ Environment Variables

To connect live AI provider APIs, create a `.env.local` file in the project root:

```env
# Optional: connect directly to provider API keys
NEXT_PUBLIC_OPENAI_API_KEY=your_openai_api_key_here
NEXT_PUBLIC_ANTHROPIC_API_KEY=your_anthropic_api_key_here
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```

---

## 🤝 Contributing

Contributions, bug reports, and feature suggestions are welcome!

1. **Fork** the repository.
2. Create a new feature branch:
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. Commit your changes:
   ```bash
   git commit -m "docs: update bilingual README"
   ```
4. Push to the branch:
   ```bash
   git push origin feature/AmazingFeature
   ```
5. Open a **Pull Request**.

---

## 📄 License

This project is licensed under the **MIT License**. See the `LICENSE` file for details.

---

<div align="center">

Built with shayan for a superior AI chat experience.

</div>
