# NexusAI — AI SaaS Dashboard

A modern, fully responsive AI SaaS dashboard built with React, Tailwind CSS, and DeepSeek AI integration. Features dark/light mode, animated charts, user management, and a real AI chat assistant.

![NexusAI Dashboard](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat&logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat&logo=vite)
![DeepSeek](https://img.shields.io/badge/AI-DeepSeek-7C3AED?style=flat)

## Features

- **Dark / Light Mode** — Smooth theme toggle with persistent preference
- **Animated Stats Cards** — Count-up animation on page load
- **Revenue Chart** — Area chart with gradient (monthly revenue vs target)
- **User Growth Chart** — Bar chart (total vs active users)
- **Activity Feed** — Real-time style activity log with icons
- **Users Table** — Search, filter by plan, paginated user list
- **AI Chat Assistant** — Real AI responses powered by DeepSeek API
- **Settings Page** — Profile, theme, notifications, billing
- **Fully Responsive** — Works on mobile, tablet, and desktop
- **Vercel Ready** — Serverless API function included

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 + Vite | Frontend framework |
| React Router DOM | Client-side routing |
| Tailwind CSS 3 | Styling |
| Framer Motion | Animations |
| Recharts | Charts and graphs |
| Lucide React | Icons |
| DeepSeek API | AI chat responses |
| Vercel Serverless | Secure API proxy |

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/ai-saas-dashboard.git
cd ai-saas-dashboard
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup environment variables

```bash
cp .env.example .env
```

Open `.env` and add your DeepSeek API key:

```
DEEPSEEK_API_KEY=sk-your_api_key_here
```

Get your free API key at [platform.deepseek.com](https://platform.deepseek.com)

### 4. Run locally with Vercel (recommended)

```bash
npm install -g vercel
vercel dev
```

Or run without AI chat:

```bash
npm run dev
```

## Project Structure

```
ai-saas-dashboard/
├── api/
│   └── chat.js                 # Vercel serverless function (DeepSeek)
├── src/
│   ├── components/
│   │   ├── dashboard/          # Charts, stats, activity feed
│   │   ├── layout/             # Sidebar, Navbar, Layout
│   │   └── ui/                 # ThemeToggle, Badge
│   ├── context/
│   │   └── ThemeContext.jsx    # Global dark/light state
│   ├── data/
│   │   └── mockData.js         # Mock data for charts and tables
│   ├── hooks/
│   │   └── useCountUp.js       # Animated number counter
│   └── pages/
│       ├── Overview.jsx        # Main dashboard
│       ├── Users.jsx           # User management
│       ├── AIAssistant.jsx     # AI chat page
│       └── Settings.jsx        # Settings page
├── .env.example
├── vercel.json
└── tailwind.config.js
```

## Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

Add `DEEPSEEK_API_KEY` in your Vercel project environment variables.

## Pages

| Route | Page | Description |
|---|---|---|
| `/` | Overview | Stats, charts, activity feed |
| `/users` | Users | User table with search and filter |
| `/ai` | AI Assistant | DeepSeek powered chat |
| `/settings` | Settings | Profile, theme, billing |

## Color Scheme

| Color | Hex | Usage |
|---|---|---|
| Brand Purple | `#7C3AED` | Primary accent, buttons, active states |
| Brand Cyan | `#06B6D4` | Secondary accent, highlights |
| Dark BG | `#0F0F1A` | Dark mode background |
| Light BG | `#F4F3FF` | Light mode background |

## License

MIT License — free to use for personal and commercial projects.

---

Built with React + DeepSeek AI