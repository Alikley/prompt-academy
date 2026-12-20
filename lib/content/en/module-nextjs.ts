import type { CourseModule } from "../../types";

export const moduleNextjs: CourseModule = {
  slug: "coding-nextjs",
  title: "Prompt Engineering for Next.js",
  description:
    "Prompts for the App Router era: Server vs Client Components, Server Actions, forms with React Hook Form + Zod, and a full-stack CRUD template with Prisma.",
  icon: "AppWindow",
  gradient: "from-indigo-500 to-slate-700",
  lessons: [
    {
      slug: "nextjs-essentials",
      title: "Prompting for Next.js — Essentials",
      excerpt:
        "App Router or Pages? Server or Client Component? The architectural decision the model must never make for you — pin it in the prompt.",
      minutes: 10,
      sections: [
        {
          type: "text",
          paragraphs: [
            "Next.js is where AI models trip the hardest, because the framework itself had two architectures. Models trained on older code answer with pages/, getServerSideProps and next/head; models answer with the App Router when your project is still on Pages — or the reverse. The single most important line in every Next.js prompt is therefore: \"This project uses the App Router (Next.js 15/16). Do not use pages/, getServerSideProps or _app.\"",
            "The second architectural pin is the Server/Client boundary. Server Components render on the server and can await data directly; Client Components own interactivity and hooks. The model must know which one you are asking for, and where the \"use client\" boundary sits — otherwise it hands you an async data fetch inside a Client Component or a useState inside a Server Component, and nothing works.",
          ],
        },
        {
          type: "table",
          headers: ["Prompt piece", "What it means for Next.js", "Example line for your prompt"],
          rows: [
            ["Router", "Which architecture, which APIs", "\"App Router, Next.js 16. No pages/, getServerSideProps or next/head.\""],
            ["Component type", "Server vs Client boundary", "\"This component is a Server Component — no useState/useEffect; fetch with async/await.\""],
            ["Data layer", "How data is read/written", "\"Prisma ORM + Postgres; read in RSC, mutate via Server Actions.\""],
            ["Styling", "Class conventions", "\"Tailwind CSS v4; logical properties (ps/pe, start/end) for RTL support.\""],
            ["Forms", "Client-side stack", "\"Client Component with react-hook-form + zod; submit calls a Server Action.\""],
            ["Errors", "UX contract", "\"error.tsx + not-found.tsx boundaries; Server Actions return typed Result objects.\""],
          ],
        },
        {
          type: "comparison",
          title: "Before / after: a settings form",
          bad: {
            title: "Generic prompt",
            body: "Create a settings page in Next.js with a form to update the user's profile.",
          },
          good: {
            title: "Engineered prompt",
            body: `You are a senior Next.js engineer.

Stack: Next.js 16, App Router, TypeScript, Tailwind, Prisma + SQLite, react-hook-form + zod.

Task: a /settings page that updates the signed-in user's display name and theme:
1. page.tsx — Server Component: reads the current values via Prisma and renders <SettingsForm initial={...}>
2. settings-form.tsx — "use client": react-hook-form + zod (name: 2-60 chars, theme: enum), shows inline errors, submits to the updateProfile Server Action
3. actions.ts — "use server" updateProfile: zod-parse again server-side, prisma update, revalidatePath("/settings"), return { ok: true } or { error: string }

Constraints:
- Server Action re-validates input — never trust client-side validation alone
- No useState for form state; the form owns it
- All labels translated; no hardcoded strings I did not ask for

Format: 3 code blocks (page.tsx, settings-form.tsx, actions.ts), complete and runnable.`,
          },
          note: "The prompt decides the whole architecture in advance — every file has one clear job, the validation contract is explicit on both sides, and the model's freedom is spent on implementation, not architecture roulette.",
        },
        {
          type: "callout",
          variant: "tip",
          title: "One sentence that saves hours",
          body: "\"Start every answer by stating which files are Server Components and which are Client Components.\" It sounds trivial, but it forces the model to resolve the boundary before writing code — and boundary mistakes are the number one source of broken Next.js answers.",
        },
        {
          type: "heading",
          text: "React 19 / Next 16 realities",
        },
        {
          type: "list",
          items: [
            "Props are promises now: params and searchParams arrive as Promise<...> — await them (or use React.use()).",
            "Data fetching lives in RSC: fetch caches by default per route segment options — set revalidate explicitly when needed.",
            "Metadata comes from the Metadata API (generateMetadata / export const metadata), never next/head.",
            "Use loading.tsx and Suspense for streaming; skeleton states belong on the server boundary.",
          ],
        },
      ],
      quiz: [
        {
          q: "Why must every Next.js prompt pin the router architecture?",
          options: [
            "App Router is always better",
            "Because models trained on older code may answer with pages/, getServerSideProps and _app against an App Router project",
            "To reduce bundle size",
            "The router affects only folder naming",
          ],
          answer: 1,
          explanation:
            "Next.js has two architectures with incompatible conventions. Without the pin, the model mixes them — code that looks right and never runs.",
        },
        {
          q: "Why does the settings-form prompt include zod in BOTH the client form and the Server Action?",
          options: [
            "To double the validation speed",
            "Because client-side validation is UX, and server-side re-validation is the security boundary",
            "Because react-hook-form requires it twice",
            "It is redundant; one side suffices",
          ],
          answer: 1,
          explanation:
            "Client validation improves the experience; the Server Action validates because anything arriving from the network must be re-checked.",
        },
        {
          q: "In Next 16 App Router, how do params arrive in a page component?",
          options: [
            "As plain objects, same as Next 13",
            "As Promise<params> that must be awaited (or unwrapped with React.use)",
            "Via getServerSideProps",
            "Through window.location",
          ],
          answer: 1,
          explanation:
            "Since the transition toward async request APIs, page props like params/searchParams are Promises; prompts should mention it so the model does not write sync access patterns.",
        },
      ],
    },
    {
      slug: "nextjs-templates",
      title: "Next.js Templates You Can Reuse",
      excerpt:
        "A full-stack CRUD template (Prisma + Server Actions + RHF/zod), an API-route template and a checklist prompt for reviewing generated code.",
      minutes: 9,
      sections: [
        {
          type: "text",
          paragraphs: [
            "Below is the template that covers the majority of Next.js feature requests — a CRUD resource with a client form — plus an API route for cases where a plain HTTP endpoint is the right tool. Fill the brackets and keep the constraints.",
          ],
        },
        {
          type: "heading",
          text: "1) Full-stack CRUD feature",
        },
        {
          type: "codeBlock",
          title: "Template — CRUD with Server Actions",
          body: `You are a senior Next.js engineer.

Stack: Next.js 16 App Router, TypeScript strict, Tailwind v4, Prisma (model [Resource] exists), react-hook-form + zod, Postgres.

Task: full CRUD for [resource] at /dashboard/[resource]:
1. app/dashboard/[resource]/page.tsx — Server Component: prisma list, renders table + <DeleteButton id>
2. app/dashboard/[resource]/new/page.tsx + edit/[id]/page.tsx — server pages that load data and render <[Resource]Form>
3. components/[resource]-form.tsx — "use client", RHF + zod, submit → upsert[Resource] action, on success router.push + router.refresh
4. app/dashboard/[resource]/actions.ts — "use server": create, update, remove — each re-validates with zod, calls prisma, revalidatePath, returns typed result

Constraints:
- Server Actions own all writes; no fetch() to my own routes
- Delete asks for confirmation; action returns { ok: false, error } on failure — never throws for UX flow
- No any, no non-null assertions

Format: 4 code blocks with file paths as comments.`,
        },
        {
          type: "heading",
          text: "2) Route Handler (API)",
        },
        {
          type: "codeBlock",
          title: "Template — route handler",
          body: `You are a senior Next.js engineer.

Stack: Next.js 16 App Router, TypeScript.

Task: app/api/[resource]/route.ts exposing GET (list, paginated) and POST (create):
1. Parse search params with a typed helper; cap page size at 100
2. Validate POST body with zod; return 400 with a field-error map on failure
3. Return 201 + created object on success; 500 via a single try/catch
4. Session-guard with a requireUser() helper returning 401 when missing

Constraints:
- Standard NextResponse only; no Express-style helpers
- No request logging inside the handler

Format: one complete route file + the zod schema.`,
        },
        {
          type: "heading",
          text: "3) Review prompt for generated code",
        },
        {
          type: "codeBlock",
          title: "Template — review pass",
          body: `Act as a strict Next.js tech lead reviewing this generated feature before merge.

Review: [paste generated files]

Check and answer as a table (issue | severity | fix):
1. Server/client boundary correctness — any hooks in RSC, any secrets in client code
2. All inputs re-validated where they enter the server
3. Error paths: error.tsx coverage, typed action results
4. Prisma usage: no N+1, transactions where needed
5. Bundle hygiene: "use client" as low in the tree as possible

End with: approve / request changes + the top 3 issues.`,
        },
        {
          type: "callout",
          variant: "info",
          title: "Why a review pass belongs in your workflow",
          body: "The best Next.js prompting pattern is two steps: generate with the CRUD template, then run the review template on the result. The second pass reliably finds boundary leaks, missing revalidation and client-side trust — the same class of issues every human reviewer looks for, applied while the context is still in the window.",
        },
      ],
      quiz: [
        {
          q: "Why do the templates insist 'Server Actions own all writes; no fetch() to my own routes'?",
          options: [
            "fetch is deprecated in Next 16",
            "Self-fetch adds a network hop, needs absolute URLs and re-implements auth; Server Actions are the idiomatic write path",
            "It makes forms faster",
            "Because GET cannot write",
          ],
          answer: 1,
          explanation:
            "Calling your own API routes from client code is a common anti-pattern in App Router projects; Server Actions collapse that whole round-trip.",
        },
        {
          q: "Why keep \"use client\" as low in the tree as possible?",
          options: [
            "It is a lint rule with no effect",
            "Because every file above the directive ships to the client — less JS in the bundle, more server-only code stays server-only",
            "Because Tailwind requires it",
            "To avoid hydration only",
          ],
          answer: 1,
          explanation:
            "The directive marks a boundary: everything imported from it becomes client code. Pushing it to the leaves keeps the bundle and the attack surface small.",
        },
        {
          q: "What is the benefit of the two-step generate-then-review prompting pattern?",
          options: [
            "It doubles the output length",
            "A second targeted pass catches boundary leaks and missing validation the generation pass missed",
            "Models refuse single-step requests",
            "It replaces unit tests",
          ],
          answer: 1,
          explanation:
            "Reviews are a different task than generation; prompting them separately mirrors real workflow and reliably surfaces different bugs.",
        },
      ],
    },
  ],
};
