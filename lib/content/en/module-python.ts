import type { CourseModule } from "../../types";

export const modulePython: CourseModule = {
  slug: "coding-python",
  title: "Prompt Engineering for Python",
  description:
    "How to prompt AI models for clean, modern, type-annotated Python: versions, idioms, packaging, testing and ready-to-use templates for data work, FastAPI and pytest.",
  icon: "FileCode2",
  gradient: "from-blue-500 to-amber-400",
  lessons: [
    {
      slug: "python-essentials",
      title: "Prompting for Python — Essentials",
      excerpt:
        "Python version, style rules and idioms inside the prompt: the difference between 'some Python' and code you would actually merge.",
      minutes: 10,
      sections: [
        {
          type: "text",
          paragraphs: [
            "Python is the language models write most fluently — which is exactly why generic prompts are dangerous. Ask for \"a function that reads a CSV\" and you will get code written for Python 3.6, with no type hints, bare except clauses and os.path calls mixed with pathlib. To get modern, maintainable Python you must pin the ecosystem in the prompt.",
            "Three pins matter most: the exact Python version (3.10 vs 3.12 change what the model should generate — match, walrus and exception-group syntax differ), the style standard (PEP 8 plus type hints, or a team style guide), and the packaging reality (requirements.txt, uv, poetry or pyproject.toml).",
          ],
        },
        {
          type: "table",
          headers: ["Prompt piece", "What it means for Python", "Example line for your prompt"],
          rows: [
            ["Version", "Which interpreter features are allowed", "\"Target Python 3.12. Use no 3.13-only syntax.\""],
            ["Style", "Formatting and conventions", "\"Follow PEP 8, full type hints, Google-style docstrings (PEP 257).\""],
            ["Idioms", "Modern vs legacy patterns", "\"Prefer pathlib over os.path, comprehensions over manual loops.\""],
            ["Errors", "How failures are handled", "\"Define custom exceptions; never use bare except or catch-all Exception.\""],
            ["Testing", "Framework and depth", "\"Include pytest tests with fixtures; cover happy path, edge cases and errors.\""],
            ["Dependencies", "What can be imported", "\"Only pandas and the standard library; no new third-party packages.\""],
          ],
        },
        {
          type: "comparison",
          title: "Before / after: reading a CSV",
          bad: {
            title: "Generic prompt",
            body: "Write a Python function that reads a CSV and returns the rows.",
          },
          good: {
            title: "Engineered prompt",
            body: `You are a senior Python engineer who writes clean, typed, modern code.

Target: Python 3.12, standard library + pandas only.

Task: write a function
  load_orders(path: str | Path) -> list[Order]
that:
1. Reads a CSV with columns: id, customer, amount, currency
2. Validates that amount is a positive number; skips invalid rows and returns them separately
3. Returns a list of Order dataclasses and a list of rejected rows

Constraints:
- Full type hints; use a frozen @dataclass for Order
- Use pathlib, not os.path
- Raise FileNotFoundError with a clear message for a missing file
- No bare except; no mutable global state

Format: one complete code block with a short docstring; then a table of the edge cases you handled.`,
          },
          note: "The second prompt forces dataclasses, validation behavior and error semantics out into the open — the model now has almost nothing left to guess. That is the whole game: fewer guesses, fewer edits.",
        },
        {
          type: "callout",
          variant: "tip",
          title: "Type hints are a prompting tool",
          body: "Asking for fully type-annotated code measurably improves the model's output even if you never run mypy. Annotations force the model to commit to input/output shapes, which removes the classic \"returns some dict, good luck\" Python answers. Add \"the code must pass under strict mypy\" for an extra quality gate.",
        },
        {
          type: "heading",
          text: "Ask for idioms explicitly",
        },
        {
          type: "list",
          items: [
            "\"Prefer context managers (with statements) over manual open/close.\"",
            "\"Return iterators/generators instead of building large lists in memory.\"",
            "\"Use f-strings, not str.format or % formatting.\"",
            "\"Use pathlib, dataclasses and typing generics from the standard library before suggesting any package.\"",
            "\"Log with logging — no print statements.\"",
          ],
        },
      ],
      quiz: [
        {
          q: "Why does the Python version belong in a coding prompt?",
          options: [
            "It does not — Python is backward compatible everywhere",
            "Because available syntax and idioms differ between versions, and the model guesses otherwise",
            "Because older Python is always faster",
            "To make the answer look more professional",
          ],
          answer: 1,
          explanation:
            "Without a pinned version the model falls back to the lowest common denominator — old-style code that fights modern tooling.",
        },
        {
          q: "Which constraint removes the classic untyped \"returns some dict\" Python answer?",
          options: [
            "\"Keep it under 50 lines\"",
            "\"Write comments on every line\"",
            "\"Full type hints, must pass strict mypy\"",
            "\"Use Python 2\"",
          ],
          answer: 2,
          explanation:
            "Annotations force the model to commit to concrete input and output shapes before writing the body.",
        },
        {
          q: "Which request is an idiomatic-Python constraint (not a style rule)?",
          options: [
            "\"Use pathlib instead of os.path\"",
            "\"Use 4-space indentation\"",
            "\"Add a header comment\"",
            "\"Write short variable names\"",
          ],
          answer: 0,
          explanation:
            "Indentation is formatting; preferring pathlib over os.path is a pattern choice that affects maintainability.",
        },
      ],
    },
    {
      slug: "python-templates",
      title: "Python Templates You Can Reuse",
      excerpt:
        "Copy-paste prompt templates for pandas data work, a FastAPI endpoint and a pytest suite — fill the brackets and ship.",
      minutes: 9,
      sections: [
        {
          type: "text",
          paragraphs: [
            "Keep these three templates in a personal snippet file. They encode the essential Python constraints so you never retype them, and each one ends with a format instruction so the answer comes back structured.",
          ],
        },
        {
          type: "heading",
          text: "1) Data processing (pandas)",
        },
        {
          type: "codeBlock",
          title: "Template — pandas analysis",
          body: `You are a senior Python data engineer.

Task: [describe the transformation, e.g. "aggregate monthly revenue per category"]

Input data (I will paste below):
[paste 5-10 sample rows or describe the DataFrame schema]

Requirements:
- pandas + standard library only
- Type-hinted function: df in, Dataframe out
- Handle: missing values, duplicate rows, non-numeric amounts
- No chained indexing; no SettingWithCopyWarning patterns

Format: one code block, then a bullet list of every assumption you made.`,
        },
        {
          type: "heading",
          text: "2) FastAPI endpoint",
        },
        {
          type: "codeBlock",
          title: "Template — FastAPI route",
          body: `You are a senior Python backend engineer.

Stack: Python 3.12, FastAPI 0.115, pydantic v2, SQLModel (or SQLAlchemy 2.x).

Task: a POST endpoint at [route] that:
1. Validates the body with a pydantic model [list fields and rules]
2. Persists it and returns 201 with the created resource
3. Returns 422 for validation errors, 409 for duplicates, 500 via a global handler

Constraints:
- async def; no blocking calls inside
- Response and request models explicitly typed
- No business logic in the route; call a service layer

Format: 3 code blocks: models.py, service.py, route.py — each complete.`,
        },
        {
          type: "heading",
          text: "3) pytest suite",
        },
        {
          type: "codeBlock",
          title: "Template — pytest tests",
          body: `You are a test engineer who writes pytest suites that people actually maintain.

Test this function: [paste the typed function]

Requirements:
- pytest 8, fixtures over setUp patterns, parametrize for edge cases
- Cover: happy path, boundary values, invalid input, empty input
- One behavior per test; test names describe the behavior
- No network, no filesystem — mock at the boundary

Format: one complete test file. No explanations after it.`,
        },
        {
          type: "callout",
          variant: "warning",
          title: "Never paste real credentials",
          body: "Templates often make people paste .env values or connection strings 'just to make it concrete'. Replace every secret with placeholders (USER, PASSWORD, host.docker.internal) before sending. Prompt logs can outlive your project.",
        },
        {
          type: "list",
          items: [
            "Data work: schema + 5 real sample rows beat three paragraphs of description.",
            "APIs: list the status codes you want — that single line fixes half of all boring rewrites.",
            "Tests: name the behaviors, not the functions; the model then writes behavior-driven tests.",
          ],
        },
      ],
      quiz: [
        {
          q: "In the pandas template, why include 5-10 sample rows?",
          options: [
            "To make the prompt longer",
            "Because real samples ground the transformation rules and remove guessing (Grounding)",
            "Because pandas requires examples to run",
            "To test the model's memory",
          ],
          answer: 1,
          explanation:
            "Sample data is the fastest way to communicate schema, formats and dirty-data realities to the model.",
        },
        {
          q: "Why does the FastAPI template demand 'no business logic in the route'?",
          options: [
            "Routes cannot contain logic in FastAPI",
            "To enforce a layered architecture that stays testable and maintainable",
            "Because it reduces token count",
            "It is only a style preference with no effect",
          ],
          answer: 1,
          explanation:
            "Architecture constraints are prompt constraints too — they steer the model toward service layers instead of fat handlers.",
        },
        {
          q: "What should you do with real credentials before using any coding template?",
          options: [
            "Base64-encode them",
            "Replace them with placeholders — never paste real secrets into a prompt",
            "Rotate them after pasting",
            "Nothing, prompts are private",
          ],
          answer: 1,
          explanation:
            "Prompts may be logged, stored or reviewed; placeholder values make the same templates safely reusable.",
        },
      ],
    },
  ],
};
