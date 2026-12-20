import type { CourseModule } from "../../types";

export const moduleJava: CourseModule = {
  slug: "coding-java",
  title: "Prompt Engineering for Java",
  description:
    "Prompts that produce modern Java: pinning the JDK, build tool and framework, records, Optional and streams — plus Spring Boot, JUnit 5 and refactoring templates.",
  icon: "Coffee",
  gradient: "from-orange-600 to-red-500",
  lessons: [
    {
      slug: "java-essentials",
      title: "Prompting for Java — Essentials",
      excerpt:
        "JDK version, build tool, framework and null-safety: the four pins that turn 'some Java class' into production-grade code.",
      minutes: 10,
      sections: [
        {
          type: "text",
          paragraphs: [
            "Java spans almost three decades, and models happily average across all of it. Without constraints you will get Java-8-flavored answers: StringBuilder chains, Optional.get() calls, mutable JavaBeans and javadoc written in 2005 style. The prompt must state which decade — and which build system — you live in.",
            "Modern Java (17/21 LTS) brings records, sealed types, pattern matching and virtual threads. If your prompt says nothing, the model cannot know these are available; if your prompt pins JDK 21 + Spring Boot 3 + Gradle, the answers change immediately.",
          ],
        },
        {
          type: "table",
          headers: ["Prompt piece", "What it means for Java", "Example line for your prompt"],
          rows: [
            ["JDK version", "Which language features are legal", "\"Target JDK 21. Use records, sealed interfaces and pattern matching where they fit.\""],
            ["Build tool", "Dependency and packaging conventions", "\"Gradle 8 with Kotlin DSL\" or \"Maven, Java 21 toolchain\"."],
            ["Framework", "The ecosystem the code must plug into", "\"Spring Boot 3.4, Spring Data JPA, validation via jakarta.*\""],
            ["Null-safety", "How absence is modeled", "\"Never return null; use Optional at boundaries; fail fast on invalid input.\""],
            ["Immutability", "Mutable vs value objects", "\"Value types as records; no setters; collections via List.of / Stream.toList().\""],
            ["Testing", "Framework and depth", "\"JUnit 5 + AssertJ + Mockito; one test class per behavior, no @SpringBootTest for pure units.\""],
          ],
        },
        {
          type: "comparison",
          title: "Before / after: a login service",
          bad: {
            title: "Generic prompt",
            body: "Write a Java login service.",
          },
          good: {
            title: "Engineered prompt",
            body: `You are a senior Java engineer.

Stack: JDK 21, Spring Boot 3.4, Spring Security, JPA. Build: Maven.

Task: implement LoginService with a single method
  Result login(LoginRequest request)
that:
1. Finds the user by email (repository interface provided below)
2. Verifies the password against the stored hash
3. On failure returns a Result with an error code — never null, never exceptions for control flow

Constraints:
- LoginRequest is a record; expose no setters anywhere
- Use Optional at the repository boundary only; do not chain .get()
- No mutable static fields; the class must be thread-safe
- jakarta.validation annotations on the request record

Format: 2 code blocks — the service and the record — plus a short note on why you chose record over class.`,
          },
          note: "Note how much of Java's design space the constraints close: null vs Optional, mutation, thread-safety and validation all get pinned. The model's remaining freedom is spent on your actual problem.",
        },
        {
          type: "callout",
          variant: "tip",
          title: "Ask for records to get value objects",
          body: "The single highest-leverage line in a modern Java prompt is \"model value types as records; no JavaBeans with getters and setters\". It pushes the model away from 20-year-old mutable-class habits toward immutable data carriers — less code, fewer bugs, better equals/hashCode for free.",
        },
        {
          type: "heading",
          text: "Say what legacy you are escaping",
        },
        {
          type: "text",
          paragraphs: [
            "If the model must match existing code, show it. Paste one representative existing class and say: \"match this project's conventions — Lombok, guava Optional absence, javax imports\" — or the opposite: \"this project is migrating off javax to jakarta; prefer jakarta\". Legacy-compat directions are prompt constraints, and they are the difference between code that compiles and code that starts a migration you did not ask for.",
          ],
        },
      ],
      quiz: [
        {
          q: "What tends to happen when a Java prompt pins no JDK version?",
          options: [
            "The model writes platform-independent code",
            "It averages toward older Java and avoids modern features like records",
            "It automatically picks JDK 21",
            "Nothing — the version is inferred from your other constraints",
          ],
          answer: 1,
          explanation:
            "Without a version the model plays it safe with the lowest common denominator, which in practice means verbose pre-Java-17 style.",
        },
        {
          q: "Why ask for Optional 'at the repository boundary only'?",
          options: [
            "Optional is deprecated inside services",
            "Unbounded Optional chaining spreads the pattern everywhere and hides control flow",
            "It makes the code faster",
            "Because Spring requires it",
          ],
          answer: 1,
          explanation:
            "Optional is a boundary vocabulary for absence; overusing it as a universal null replacement obfuscates logic. Scoping it in the prompt keeps the design honest.",
        },
        {
          q: "Which prompt line best encodes immutability in Java?",
          options: [
            "\"Use final everywhere\"",
            "\"Model value types as records; no setters; collections via List.of / Stream.toList()\"",
            "\"Avoid interfaces\"",
            "\"Write getters for all fields\"",
          ],
          answer: 1,
          explanation:
            "Records plus immutable collection factories express the constraint concretely — the model can comply without inventing its own rules.",
        },
      ],
    },
    {
      slug: "java-templates",
      title: "Java Templates You Can Reuse",
      excerpt:
        "Ready prompt templates for a Spring Boot REST service, a JUnit 5 test suite and a safe legacy-refactor pass.",
      minutes: 9,
      sections: [
        {
          type: "text",
          paragraphs: [
            "The three templates below cover the majority of Java conversations with AI models: expose a REST endpoint, test it, then clean up what you already have. Fill the brackets, keep the constraints, and expect output you can actually merge.",
          ],
        },
        {
          type: "heading",
          text: "1) Spring Boot REST service",
        },
        {
          type: "codeBlock",
          title: "Template — REST endpoint",
          body: `You are a senior Java engineer.

Stack: JDK 21, Spring Boot 3.4, Spring Data JPA, jakarta.validation. Maven.

Task: a REST controller + service for [resource, e.g. "invoices"]:
1. POST /api/v1/[resource] — validate (return 400 with field errors), create, return 201 + Location
2. GET /api/v1/[resource]/{id} — 200 or 404
3. GET /api/v1/[resource] — paginated (page/size params, max size 100)

Constraints:
- DTO records at the API boundary; never expose entities
- @Transactional at the service layer only
- Global exception handler maps domain exceptions to status codes
- No business logic in controllers

Format: 4 code blocks — record DTOs, controller, service, exception handler.`,
        },
        {
          type: "heading",
          text: "2) JUnit 5 tests",
        },
        {
          type: "codeBlock",
          title: "Template — test suite",
          body: `You are a test engineer on a Java 21 team.

Test this class: [paste the service/class]

Requirements:
- JUnit 5, AssertJ assertions, Mockito with @ExtendWith(MockitoExtension.class)
- Given/When/Then structure; method names like should_reject_blank_email()
- Cover: success, validation failure, repository miss, unexpected exception
- No static mocks, no Spring context — pure unit tests

Format: one complete test file. Then list any test you would add with an integration setup.`,
        },
        {
          type: "heading",
          text: "3) Legacy refactor pass",
        },
        {
          type: "codeBlock",
          title: "Template — safe refactor",
          body: `You are refactoring a legacy Java class without changing its behavior.

Stack: JDK 21, [JUnit version], no Lombok in the target module.

Refactor this class: [paste code]

Priorities, in order:
1. Extract methods; kill god-methods
2. Replace mutable state with parameters and return values
3. Upgrade verbose patterns to modern Java (records, streams, var) ONLY where readability improves
4. Remove dead code and commented-out blocks

Hard constraints:
- Public API signatures must not change
- No new dependencies
- Behavior identical — state what would prove that (tests you would write)

Format: the refactored class, then a table of changes with a one-line reason each.`,
        },
        {
          type: "callout",
          variant: "info",
          title: "Why 'no Lombok' or 'Lombok allowed' belongs in the prompt",
          body: "Lombok changes what 'good Java' looks like: generated builders and @Data versus explicit records. Teams argue about it precisely because both styles are common. State your project's Lombok policy explicitly — it is one of the most common causes of 'the model's code doesn't match our codebase'.",
        },
      ],
      quiz: [
        {
          q: "Why do the templates demand DTO records at the API boundary instead of entities?",
          options: [
            "Entities cannot be serialized",
            "To decouple API contracts from persistence and prevent over-exposing internal state",
            "Records are always faster",
            "JPA does not work with classes",
          ],
          answer: 1,
          explanation:
            "Exposing entities couples clients to your database shape and invites lazy-loading surprises; an explicit DTO record is the standard fix.",
        },
        {
          q: "In the refactor template, why list priorities AND hard constraints?",
          options: [
            "To make the answer longer",
            "Because 'refactor this' is ambiguous; priorities steer effort while constraints protect behavior",
            "Because models cannot read Java without them",
            "Only for legal compliance",
          ],
          answer: 1,
          explanation:
            "Refactoring is a trade-off game. Priorities tell the model where to spend its freedom; hard constraints mark what must never move.",
        },
        {
          q: "What does the test template enforce by banning static mocks and Spring context?",
          options: [
            "Faster tests that stay true units — the model then designs around interfaces and injection",
            "It is impossible to mock Spring beans otherwise",
            "A company policy",
            "Nothing, it is a stylistic whim",
          ],
          answer: 0,
          explanation:
            "Banning heavyweight machinery forces dependency-injection-based design, which is what makes legacy code testable in the first place.",
        },
      ],
    },
  ],
};
