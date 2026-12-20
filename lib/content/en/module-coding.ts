import type { CourseModule } from "../../types";

export const moduleCoding: CourseModule = {
  slug: "coding",
  title: "Prompt Engineering for Coding",
  description:
    "The prompt formula for getting clean, usable code — plus debugging, refactoring, code review, and ready-made templates for developers.",
  icon: "Code2",
  gradient: "from-orange-500 to-amber-500",
  lessons: [
    {
      slug: "coding-formula",
      title: "The Coding Prompt Formula",
      excerpt:
        "Role + stack + task + input/output + constraints + format — the formula that turns guessy code output into merge-ready code.",
      minutes: 10,
      sections: [
        {
          type: "text",
          paragraphs: [
            "The biggest mistake when asking AI for code is this prompt: \"Write a login function.\" The model doesn't know which language, framework, structure, or expectations you have in mind — so it produces generic code that, an hour into editing, you realize is half wrong.",
            "OpenAI's official guide to prompt engineering for code says it explicitly: define the agent's role, introduce the tools, specify the tests, and dictate the output format (Markdown, code blocks). We'll turn that into a practical formula:",
          ],
        },
        {
          type: "table",
          headers: ["Part", "What it means in coding", "Example"],
          rows: [
            ["Role", "Developer level and style", "\"You are a senior TypeScript developer\""],
            ["Stack & context", "Language, framework, version", "\"Next.js 16 + Prisma + Tailwind\""],
            [
              "Task",
              "Exactly what gets built",
              "\"A function that validates a phone number in E.164 format\"",
            ],
            ["Input/Output", "Signature and data types", "\"Input: string, output: boolean\""],
            [
              "Constraints",
              "Standards and no-gos",
              "\"No external libraries, cover error cases\"",
            ],
            [
              "Format",
              "Shape of the response",
              "\"Code block only + brief inline comments for each part\"",
            ],
          ],
        },
        {
          type: "comparison",
          title: "Before and after: the login function",
          bad: {
            title: "Generic prompt",
            body: "\"Write a login function.\"",
          },
          good: {
            title: "Engineered prompt",
            body: `You are a senior Node.js developer who writes clean, secure code.

Stack: Express + MongoDB (Mongoose). TypeScript.

Task: Write a route handler for POST /api/login that:
1. Takes the email and password from the body and validates them with zod
2. Finds the user and compares the password using bcrypt
3. On success, creates a JWT token with a 7-day expiry
4. Returns errors with the appropriate status codes (400/401/500)

Constraints:
- Do not hardcode any secrets in the code
- Error messages must not leak sensitive information
- Do not use "any"

Format: one complete code block only; a one-line brief inline comment for each important part.`,
          },
          note: "The second prompt's output is usually merge-ready after a quick review — because the model didn't have to guess anything upfront. And always remember: review any model-generated code before merging it. A good prompt means a fast review, not no review at all.",
        },
        {
          type: "callout",
          variant: "tip",
          title: "The power of sample data (Grounding)",
          body: "For precision work (data transformation, regex, SQL), include 2-3 real examples of the input and the expected output in the prompt. Instead of guessing at the rules, the model extracts the pattern from your samples.",
        },
        {
          type: "heading",
          text: "Prompting in English vs. your native language",
        },
        {
          type: "text",
          paragraphs: [
            "Major models understand many languages well. Practical advice: write explanations and constraints in the language you're most precise in, but when coding, keep identifiers and technical terms in English and set the output language explicitly (for example, \"comments in my native language, identifiers in English\"). And if you're prompting for an international team, write the entire prompt in English — it aligns best with the models' training data.",
          ],
        },
      ],
      quiz: [
        {
          q: "Why is \"Write a login function\" a weak prompt?",
          options: [
            "Because it is too short",
            "Because it doesn't specify the stack, signature, constraints, or format — so the model has to guess all of them",
            "Because the word \"login\" is ambiguous",
            "Because you should never get code from AI",
          ],
          answer: 1,
          explanation:
            "The more the model has to guess, the more generic the output — and the further it drifts from what you actually need.",
        },
        {
          q: "In a coding prompt, which part is \"Do not hardcode any secrets\"?",
          options: ["Format", "Constraint", "Context", "Example"],
          answer: 1,
          explanation:
            "It's a negative Constraint that draws the boundaries of the generated code.",
        },
        {
          q: "What delivers the highest accuracy for tasks like regex or data conversion?",
          options: [
            "Giving 2-3 real examples of the input and expected output",
            "Telling it \"be extremely precise\"",
            "Asking it to repeat the answer several times",
            "Requesting longer code",
          ],
          answer: 0,
          explanation:
            "Real examples ground the model in your actual rules (Grounding) and remove the guesswork.",
        },
      ],
    },
    {
      slug: "debug-refactor-review",
      title: "Debugging, Refactoring, and Code Review with AI",
      excerpt:
        "Three standard prompts for finding bugs, improving old code, and getting professional feedback on your code.",
      minutes: 9,
      sections: [
        {
          type: "heading",
          text: "1) The debug prompt: like a doctor, symptoms first",
        },
        {
          type: "text",
          paragraphs: [
            "For debugging, the model needs three things: the code, the exact error (the stack trace), and the expected behavior versus what actually happens. Without all three, the model can only offer generic guesses.",
          ],
        },
        {
          type: "codeBlock",
          title: "Debug prompt template",
          body: `You are a Node.js debugging expert.

Here is the code:
[paste your code here]

Error / current behavior:
[the full error message, or a description of what goes wrong]

Expected behavior:
[what should be happening instead]

Environment: Node 20 + Express 4 + PostgreSQL

Answer with this structure:
1. The most likely root cause (and why)
2. Debugging steps to confirm it (in priority order)
3. A suggested fix, as code
If you don't have enough information, say exactly what you need — don't guess.`,
        },
        {
          type: "heading",
          text: "2) The refactor prompt: state goals, not tastes",
        },
        {
          type: "text",
          paragraphs: [
            "\"Make this code better\" is an aimless prompt. The model needs to know what \"better\" means to you: readability? performance? testability? removing duplication?",
          ],
        },
        {
          type: "codeBlock",
          title: "Refactor prompt template",
          body: `You are a senior developer committed to Clean Code principles.

Refactor this file: [paste your code here]

Goals, in priority order:
1. Remove duplicated logic
2. Separate responsibilities (small functions that do one thing)
3. Make the names readable

Constraints (must not change):
- The overall behavior of the code stays exactly as is
- The public API of the functions must not change
- Do not switch frameworks

Output: the final code + a list of the changes, each with a one-line reason.`,
        },
        {
          type: "callout",
          variant: "warning",
          title: "The safety rule",
          body: "Never paste code containing real keys, tokens, or sensitive data into a prompt. Before sending, replace the values with dummy variables.",
        },
        {
          type: "heading",
          text: "3) The code review prompt: take the critic role seriously",
        },
        {
          type: "text",
          paragraphs: [
            "The key trick: ask the model to play the \"strict reviewer\" and lead with the worst findings first, so nothing gets sugar-coated. Asking for a table of issues ranked by severity makes the output easy to review.",
          ],
        },
        {
          type: "codeBlock",
          title: "Code review prompt template",
          body: `You are a strict Tech Lead who lets nothing slide in a review.

Review this PR: [paste the diff or code here]

Give the review as a table:
Column 1: Line | Column 2: Issue | Column 3: Severity (critical/major/minor) | Column 4: Suggested fix

After the table:
- The 3 main risks of this change
- 2 questions to ask the author
- Verdict: approve / request changes, and why`,
        },
        {
          type: "list",
          items: [
            "For debugging: code + error + expected vs. actual.",
            "For refactoring: prioritized goals + the things that must not change.",
            "For review: a strict role + a table format + a clear verdict.",
          ],
        },
      ],
      quiz: [
        {
          q: "Which three things are essential in a debug prompt?",
          options: [
            "Project name, company name, and date",
            "The code, the exact error text, and expected vs. actual behavior",
            "The error text alone is enough",
            "A subjective description of how you feel about it",
          ],
          answer: 1,
          explanation:
            "Without seeing the code and comparing expectation to reality, the model can only make generic guesses.",
        },
        {
          q: "Why is \"make this code better\" a weak prompt?",
          options: [
            "Because its tone is impolite",
            "Because \"better\" is undefined — the model doesn't know the goal of the refactor",
            "Because code should never be refactored",
            "Because tests must be written first",
          ],
          answer: 1,
          explanation:
            "Prioritized goals (readability, performance, removing duplication) are what steer a refactor.",
        },
        {
          q: "What is the safety rule for sending code to a model?",
          options: [
            "Always shorten the code first",
            "Never put real keys, tokens, or sensitive data in the prompt",
            "Translate the code first",
            "Only send large files",
          ],
          answer: 1,
          explanation:
            "Sensitive values must be replaced with dummy data — prompts can be stored or processed downstream.",
        },
      ],
    },
    {
      slug: "coding-templates",
      title: "Four Ready-Made Templates for Developers",
      excerpt:
        "Ready-made prompts for testing, documentation, SQL, and regex — copy them and just fill in the [bracketed] parts.",
      minutes: 8,
      sections: [
        {
          type: "text",
          paragraphs: [
            "Keep these four templates in a personal file. Each time you start a new project, you only swap out the variables. This is exactly the \"prompt library\" that professional teams build for themselves.",
          ],
        },
        {
          type: "heading",
          text: "1) Test-writing template",
        },
        {
          type: "codeBlock",
          body: `You are a software engineer who believes in TDD.

Write tests for this function: [paste the code + a description of what it does]

Requirements:
- Test framework: [Vitest / Jest / pytest]
- Coverage: the happy path + boundary cases + error cases
- Every test gets a clear, descriptive name that states the behavior

Output: only the complete test file, no extra explanation.`,
        },
        {
          type: "heading",
          text: "2) Documentation template",
        },
        {
          type: "codeBlock",
          body: `Write professional documentation for this module: [paste the code here]

Sections:
1. One summary paragraph for non-technical readers
2. A technical overview: responsibilities and dependencies
3. A function table: name | input | output | one-line description
4. 3 key notes for future maintenance

Language: plain, fluent English without clichés. Keep technical terms as-is.`,
        },
        {
          type: "heading",
          text: "3) SQL template",
        },
        {
          type: "codeBlock",
          body: `You are an experienced PostgreSQL DBA.

Business question: [e.g., the best-selling category over the last 3 months, broken down by city]

Relevant schema:
[paste the tables and columns here]

Output:
1. First, explain in plain words what you understood the question to mean
2. An optimized SQL query with a comment next to each part
3. A warning if an index is needed or if there is a performance issue

Constraint: do not use SELECT *; include only the columns that are needed.`,
        },
        {
          type: "heading",
          text: "4) Regex and precision-work template",
        },
        {
          type: "codeBlock",
          body: `Write a regex that: [a precise description of the rule]

Samples that must match:
- [sample 1]
- [sample 2]

Samples that must not match:
- [sample 1]
- [sample 2]

Output: the pattern + a piece-by-piece explanation of it + a short test snippet.`,
        },
        {
          type: "callout",
          variant: "info",
          title: "Why are \"must not match\" samples so important?",
          body: "In precision work, a negative example matters as much as a positive one. Without it, the model builds a pattern that catches everything. Giving both sides pulls out the most precise rule — that's the Grounding technique again.",
        },
      ],
      quiz: [
        {
          q: "In the test-writing template, which three cases must be covered?",
          options: [
            "Only the happy path",
            "The happy path, boundary cases, and error cases",
            "Only error cases",
            "No tests are needed once the code works",
          ],
          answer: 1,
          explanation:
            "Bugs usually hide at the edges and on error paths; you need all three categories.",
        },
        {
          q: "In the SQL prompt, what keeps the output from turning sloppy?",
          options: [
            "Telling it to \"act professional\"",
            "Giving the real schema + a \"no SELECT *\" constraint + an example of the output",
            "Asking for a fast query",
            "Writing the prompt in English",
          ],
          answer: 1,
          explanation:
            "The schema supplies context and a constraint like \"no SELECT *\" reins the output in; without constraints, the model just follows its own taste.",
        },
        {
          q: "In precision work like regex, why do we give negative examples?",
          options: [
            "To wear the model out",
            "So the pattern catches only the right things and doesn't overreach",
            "Because it makes the output shorter",
            "It isn't necessary",
          ],
          answer: 1,
          explanation:
            "Negative examples clarify the pattern's boundaries and prevent over-matching.",
        },
      ],
    },
  ],
};
