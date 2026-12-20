import type { CourseModule } from "../../types";

export const moduleGo: CourseModule = {
  slug: "coding-go",
  title: "Prompt Engineering for Go",
  description:
    "Prompts that produce idiomatic Go: explicit error wrapping with %w, context propagation, goroutines that do not leak — plus net/http, table-driven tests and concurrency templates.",
  icon: "Terminal",
  gradient: "from-accent-400 to-teal-600",
  lessons: [
    {
      slug: "go-essentials",
      title: "Prompting for Go — Essentials",
      excerpt:
        "The Go way: errors as values, context first, no cleverness. How to prompt so the model writes Go that survives code review.",
      minutes: 10,
      sections: [
        {
          type: "text",
          paragraphs: [
            "Go is a small language with strong opinions, and the failure mode of AI-generated Go is always the same: the model writes 'Go that looks like Java or Python' — deep exception-style hierarchies, interface{} everywhere, ignored errors with underscore-style habits translated to _ = err, and goroutines spawned without lifecycle. The cure is to prompt for the Go way, explicitly.",
            "The highest-leverage constraint in any Go prompt is error policy: \"wrap errors with fmt.Errorf using %w; never discard errors; return errors instead of logging them deep in the stack\". The second is context: \"every function that does I/O takes a context.Context as its first argument\". These two lines alone eliminate most non-idiomatic output.",
          ],
        },
        {
          type: "table",
          headers: ["Prompt piece", "What it means for Go", "Example line for your prompt"],
          rows: [
            ["Go version", "Language/stdlib features allowed", "\"Go 1.23; you may use enhanced ServeMux routing (method + path patterns).\""],
            ["Error policy", "The heart of Go design", "\"Wrap with %w; classify with errors.Is/As; no error is ever ignored or swallowed.\""],
            ["Context", "Cancellation and deadlines", "\"ctx context.Context is the first parameter of any I/O function.\""],
            ["Concurrency", "Goroutine lifecycle", "\"No goroutine without an owner: every go statement must have a shutdown path; use errgroup.\""],
            ["Interfaces", "Consumer-side, small", "\"Define interfaces where they are used, not where they are implemented; keep them 1-2 methods.\""],
            ["Simplicity", "Resisting cleverness", "\"Prefer boring, obvious code; no reflection, no code generation unless I ask.\""],
          ],
        },
        {
          type: "comparison",
          title: "Before / after: an HTTP client call",
          bad: {
            title: "Generic prompt",
            body: "Write a Go function that calls an API and returns the response.",
          },
          good: {
            title: "Engineered prompt",
            body: `You are a senior Go engineer who writes boring, production-grade code.

Stack: Go 1.23, standard library only (net/http, encoding/json, errors).

Task: implement
  func FetchUser(ctx context.Context, url string) (User, error)
that:
1. Builds the request with http.NewRequestWithContext
2. Uses a caller-supplied *http.Client (parameter, not a global)
3. Decodes the JSON body and closes it on every path
4. Maps status 404 to a sentinel error ErrUserNotFound, others to a wrapped error with status code

Constraints:
- Wrap with fmt.Errorf("...: %w", err); errors.Is must work for ErrUserNotFound
- Respect ctx cancellation — no timeouts hard-coded inside
- No interface{} or any for payloads; define a User struct

Format: one complete code block; then 3 bullet points showing how a caller handles each error class.`,
          },
          note: "Compare what the model must now decide: nothing about style, error handling, cancellation or typing. Every remaining decision is about your domain. That is a well-engineered Go prompt.",
        },
        {
          type: "callout",
          variant: "tip",
          title: "The sentinel-vs-wrapped question",
          body: "Go codebases differ: some expose sentinel errors (var ErrNotFound = errors.New(...)), some use custom error types with errors.As, some only wrap. Ask the model which convention your project uses — or better, paste one existing error handling block and require the same pattern. Idiom consistency is a prompt constraint, not a hope.",
        },
        {
          type: "heading",
          text: "Concurrency prompts: demand the lifecycle",
        },
        {
          type: "list",
          items: [
            "\"Every goroutine must exit when ctx is done — no leaks.\"",
            "\"Use errgroup for parallel calls that must propagate the first error.\"",
            "\"Prefer channels for hand-off; use sync.Mutex only for simple state guarding.\"",
            "\"Table-driven tests must also cover the cancellation path.\"",
          ],
        },
      ],
      quiz: [
        {
          q: "Why is \"wrap errors with %w\" the highest-leverage Go constraint?",
          options: [
            "It makes error messages shorter",
            "Because Go error handling is central: %w preserves the chain so errors.Is/As keep working",
            "Because %w is the only legal format verb",
            "It disables panics",
          ],
          answer: 1,
          explanation:
            "%w keeps the error chain intact; without it the model tends to concatenate strings, destroying the program's ability to classify failures.",
        },
        {
          q: "What does \"no goroutine without an owner\" prevent?",
          options: [
            "Compilation errors",
            "Leaked goroutines that never exit and slowly starve the process",
            "Slow test execution only",
            "Nothing; goroutines clean themselves up",
          ],
          answer: 1,
          explanation:
            "Goroutines are cheap but immortal unless designed to stop. Making lifecycle a prompt requirement forces shutdown paths into the design.",
        },
        {
          q: "Which instruction matches Go interface idiom?",
          options: [
            "\"Define one big interface per package with all methods\"",
            "\"Define interfaces where they are used, keep them small (1-2 methods)\"",
            "\"Use interface{} for flexibility\"",
            "\"Prefer inheritance over composition\"",
          ],
          answer: 1,
          explanation:
            "Go interfaces are consumer-side and intentionally small; the model needs this stated or it imports Java-style interface hierarchies.",
        },
      ],
    },
    {
      slug: "go-templates",
      title: "Go Templates You Can Reuse",
      excerpt:
        "Ready prompt templates: a net/http JSON handler with graceful shutdown, a table-driven test suite, and a bounded worker pool.",
      minutes: 9,
      sections: [
        {
          type: "text",
          paragraphs: [
            "Go's standard library is so complete that most prompts can demand 'stdlib only', which keeps answers dependency-free and reviewable. The three templates below are the daily bread of Go services: an endpoint, its tests, and a concurrency primitive.",
          ],
        },
        {
          type: "heading",
          text: "1) JSON handler (net/http)",
        },
        {
          type: "codeBlock",
          title: "Template — HTTP endpoint",
          body: `You are a senior Go engineer.

Stack: Go 1.23, standard library only.

Task: a complete endpoint POST /api/v1/orders:
1. Handler decodes a JSON request (max body 1 MiB) and encodes JSON responses
2. Input validation returns 400 with a machine-readable error body
3. Service layer returns (Order, error); handler maps domain errors to status codes
4. main.go wires the mux (method+pattern routes) and starts the server with graceful shutdown on SIGINT/SIGTERM

Constraints:
- ctx flows from the request into the service
- All errors wrapped with %w; no logs inside the service
- Structured with a small interface for the handler's dependency

Format: 3 code blocks: types.go, service.go, main.go (handler included).`,
        },
        {
          type: "heading",
          text: "2) Table-driven tests",
        },
        {
          type: "codeBlock",
          title: "Template — table-driven tests",
          body: `You are a Go engineer who writes table-driven tests.

Test this function: [paste the typed function signature or full code]

Requirements:
- Standard testing package, t.Run subtests, one test function total
- Case table with name, input, wantErr / want fields — include: zero values, boundary sizes, ctx already cancelled, malformed input
- No external assertion libraries; plain comparisons
- Cleanup via t.Cleanup if anything is created

Format: one complete _test.go file. No prose after the code.`,
        },
        {
          type: "heading",
          text: "3) Bounded worker pool",
        },
        {
          type: "codeBlock",
          title: "Template — concurrency primitive",
          body: `You are a senior Go engineer. Package "concurrency" internals.

Task: implement
  func ProcessAll(ctx context.Context, items []Item, workers int) ([]Result, error)
that:
1. Processes items in parallel with at most 'workers' goroutines
2. Propagates the first error and cancels the rest
3. Returns results in input order regardless of completion order
4. Honors ctx cancellation at every stage

Constraints:
- golang.org/x/sync/errgroup allowed; otherwise stdlib only
- No goroutine may outlive the function
- Buffer sizes must be derived from inputs, never magic constants

Format: one code block + 3 bullets: how it fails (bounded), how it cancels, how ordering is preserved.`,
        },
        {
          type: "callout",
          variant: "warning",
          title: "Beware generated benchmarks",
          body: "Models love adding Benchmark functions and pprof hooks you did not ask for. In Go that inflates review surface quickly. Add \"no benchmarks, no example functions, no build tags — only what I asked for\" to keep the diff exactly as wide as your request.",
        },
      ],
      quiz: [
        {
          q: "Why do the templates keep saying 'standard library only'?",
          options: [
            "To reject third-party code culture",
            "Because Go stdlib covers these tasks, keeping answers dependency-free and reviewable",
            "Because models cannot import modules",
            "To speed up the model",
          ],
          answer: 1,
          explanation:
            "A stdlib-only constraint removes a whole class of surprise dependencies and version churn from generated code.",
        },
        {
          q: "In ProcessAll, why demand 'results in input order regardless of completion order'?",
          options: [
            "Order is a Go language guarantee",
            "Because nondeterministic output is a classic concurrency bug; specifying it forces index-based result slots",
            "To make tests run faster",
            "It is only cosmetic",
          ],
          answer: 1,
          explanation:
            "Unspecified ordering is where parallel Go code breaks silently; stating it turns a race into a design requirement (results[i] slots).",
        },
        {
          q: "What does 'propagate the first error and cancel the rest' typically require?",
          options: [
            "panic/recover",
            "A ctx-aware errgroup or done-channel pattern so siblings stop early",
            "A global error variable",
            "Ignoring errors for speed",
          ],
          answer: 1,
          explanation:
            "First-error propagation with cancellation is exactly what errgroup.WithContext provides; prompting for it produces the right shape directly.",
        },
      ],
    },
  ],
};
