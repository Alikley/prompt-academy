# Prompt Academy — Learn Prompt Engineering the Standard Way

An interactive, standards-based course website for **prompt engineering**: from the six-part anatomy of a professional prompt and advanced techniques, to dedicated modules for **coding prompts (Python, Java, Go, Next.js)** and **image/design prompts** — built on the official **OpenAI** and **Anthropic** guides and the world's reference courses (Learn Prompting, Prompting Guide).

The whole site is **bilingual (English default + Persian/RTL)** with a user-selectable **color palette** system.

## Features

- **10 modules / 24 lessons**, each with a short quiz that saves your best score
  - Prompt basics, prompt anatomy, techniques (Zero/Few-shot, Chain-of-Thought, ReAct, Self-Ask)
  - **Coding prompts by language: Python, Java, Go and Next.js** — each with essentials + ready-to-use template lessons
  - Image & design prompts (Midjourney, DALL·E, Stable Diffusion) and a professional checklist module
- **Bilingual UI and content** — English is the default; switch to Persian anytime from the navbar or Settings (full RTL)
- **6 color palettes** — pick your theme in Settings; saved per-browser for guests and to the account for signed-in users
- **Onboarding flow** — new registrations land on a short guide that shows them the theme, language and course path
- **Login / registration** with React Hook Form + Zod validation, bcrypt hashing and httpOnly JWT sessions
- **Progress tracking** — completed lessons, quiz scores, per-module and overall progress
- **Interactive Prompt Builder** — general (RCTF), coding and image modes with live assembly and one-click copy
- **Database: TiDB Cloud** (MySQL-compatible, serverless) via Prisma ORM, with a live connection indicator in Settings
- Smooth Framer Motion animations, responsive, dark design

## Tech Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + TypeScript
- **Tailwind CSS 4** with a CSS-variable theme system (`@theme inline`)
- **Framer Motion** — animations
- **React Hook Form + Zod** — forms and validation
- **Prisma ORM + TiDB Cloud** — users, preferences, lesson progress, quiz results
- **jose** — session JWT in an httpOnly cookie
- **bcryptjs** — password hashing
- **lucide-react** — icons

## Course Structure

| # | Module | Lessons |
| --- | --- | --- |
| 1 | Prompt Basics | 2 |
| 2 | Prompt Anatomy (role, context, task, constraints, format, examples) | 3 |
| 3 | Techniques (Zero/Few-shot, CoT, ReAct, Self-Ask) | 3 |
| 4 | Coding Prompt Essentials (formula, debug/refactor/review, templates) | 3 |
| 5 | **Prompt Engineering for Python** | 2 |
| 6 | **Prompt Engineering for Java** | 2 |
| 7 | **Prompt Engineering for Go** | 2 |
| 8 | **Prompt Engineering for Next.js** | 2 |
| 9 | Image & Design Prompts | 3 |
| 10 | Professional Standard (mistakes, checklist) | 2 |

Content is fully mirrored in `lib/content/en/` and `lib/content/fa/`.

## Setup

**Prerequisites:** Node.js 18+

```bash
# 1. Install dependencies
npm install

# 2. Create your env file
cp .env.example .env
#    - DATABASE_URL: your TiDB Cloud connection string
#    - AUTH_SECRET: a long random string (openssl rand -hex 32)

# 3. Push the Prisma schema to your TiDB Cloud database
npx prisma db push

# 4. Start the dev server
npm run dev
```

Then open `http://localhost:3000`.

### TiDB Cloud database

1. Create a free cluster at [tidbcloud.com](https://tidbcloud.com) (Serverless/Starter tier).
2. Create a database, e.g. `CREATE DATABASE prompt_academy;`
3. From the cluster's **Connect** dialog, generate a SQL password and build the URL:

```
mysql://<user>:<password>@gateway01.<region>.prod.aws.tidbcloud.com:4000/prompt_academy?sslaccept=accept_invalid_certs&connection_limit=3
```

## Environment Variables

| Key | Description |
| --- | --- |
| `DATABASE_URL` | MySQL/TiDB connection string (Prisma, provider `mysql`) |
| `AUTH_SECRET` | JWT signing secret — use a long random value in production |

## Project Structure

```
app/
├── page.tsx                    # Landing (hero, anatomy, stats, curriculum)
├── learn/                      # Dashboard (auth required)
│   └── [module]/[lesson]/      # Lesson page + quiz
├── builder/                    # Interactive prompt builder
├── resources/                  # Standard sources
├── settings/                   # Palette + language + account
├── welcome/                    # Post-registration onboarding
└── api/
    ├── auth/                   # register, login, logout, me
    ├── prefs/                  # save theme + language (cookie + account)
    ├── progress/               # lesson completion
    ├── quiz/                   # quiz scores
    └── db-status/              # DB connectivity probe
components/                     # Navbar, Footer, lesson components, builder, settings…
lib/
├── i18n.ts                     # EN/FA UI dictionary
├── themes.ts                   # 6 palettes
├── prefs.ts                    # lang/theme cookie helpers (server)
└── content/                    # Course content (en/ + fa/, 10 modules each)
prisma/
└── schema.prisma               # User, LessonProgress, QuizResult
```

## Security Notes

- Passwords are hashed with **bcrypt** (10 rounds) — never stored in plain text.
- Sessions use a **JWT** in an `httpOnly` cookie (no JavaScript access).
- Inputs are validated on **both** client (React Hook Form + Zod) and server (API routes).
- `.env` is git-ignored and never committed.

## Content Sources

- [OpenAI — Prompt Engineering Guide](https://developers.openai.com/api/docs/guides/prompt-engineering)
- [Anthropic — Prompting Best Practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Learn Prompting](https://learnprompting.org)
- [Prompting Guide (DAIR.AI)](https://www.promptingguide.ai)
- [Midjourney Docs](https://docs.midjourney.com)

---

Built with Next.js and Prisma, running on TiDB Cloud — [source on GitHub](https://github.com/Alikley/prompt-academy).
