import type { CourseModule } from "../../types";

export const moduleMastery: CourseModule = {
  slug: "mastery",
  title: "Professional Standards and the Final Checklist",
  description:
    "The common mistakes that ruin outputs, a distilled summary of the official OpenAI and Anthropic best practices, and the checklist to run before sending any prompt.",
  icon: "BadgeCheck",
  gradient: "from-blue-500 to-indigo-500",
  lessons: [
    {
      slug: "common-mistakes",
      title: "Seven Common Mistakes in Prompt Engineering",
      excerpt:
        "From ambiguity and overload to contradictions and forgotten formatting; the mistakes 90% of users make, and the fix for each one.",
      minutes: 9,
      sections: [
        {
          type: "text",
          paragraphs: [
            "Most bad outputs are not the model's fault; they are the fault of prompts that contain one of these seven mistakes. Walk through each one with its fix, then test yourself in the quiz at the end.",
          ],
        },
        { type: "heading", text: "1) Ambiguity — Enemy Number One" },
        {
          type: "text",
          paragraphs: [
            "\"Write about marketing\" — which marketing? For whom? In what format? The model is forced to guess a hundred different ways. Fix: pair every vague noun with a sentence that pins it down, or use the six-part structure from Module 2.",
          ],
        },
        { type: "heading", text: "2) Overloading — Ten Jobs in One Prompt" },
        {
          type: "text",
          paragraphs: [
            "\"Build a complete website with login, an admin panel, documentation, and so on.\" The model delivers all of it superficially and half-finished. Fix: break the work apart; structure first, then section by section in separate conversations. OpenAI's guide says exactly this: \"split complex tasks into smaller tasks\".",
          ],
        },
        { type: "heading", text: "3) Contradiction — Constraints That Kill Each Other" },
        {
          type: "text",
          paragraphs: [
            "\"Keep it very short and concise, but cover every technical detail too.\" The model picks one and you lose the other. Fix: prioritize your constraints: \"Brevity is the first priority; if brevity and detail ever conflict, leave the low-priority details out of the summary\".",
          ],
        },
        { type: "heading", text: "4) Skipping the Format — Then Complaining About \"Flabby Text\"" },
        {
          type: "text",
          paragraphs: [
            "If you do not state a format, the model applies a default one — and later you wonder why there is no table. Fix: always state the format explicitly, even as simply as: \"in 5 bullets\".",
          ],
        },
        { type: "heading", text: "5) Leaving Out Context — Expecting Mind Reading" },
        {
          type: "text",
          paragraphs: [
            "The model does not know your audience, your business, or your taste. Fix: before the request, add 2-3 sentences of relevant context; you will see the difference from the very first prompt.",
          ],
        },
        { type: "heading", text: "6) Over-Politeness and Padding — Useless Filler" },
        {
          type: "text",
          paragraphs: [
            "\"Please, if it's not too much trouble, maybe it would be better if you...\" — phrases like these only create ambiguity. Fix: give clear, direct instructions; your politeness never hurts the model — your vagueness does.",
          ],
        },
        { type: "heading", text: "7) Writing Once and Walking Away — No Improvement Loop" },
        {
          type: "text",
          paragraphs: [
            "A professional prompt is an iterative one. Fix: run the loop \"execute → observe → make one specific change → run again\". In each round, change only one piece so you know exactly what made the difference.",
          ],
        },
        {
          type: "callout",
          variant: "tip",
          title: "This Lesson's Exercise",
          body: "Take one of your own recent prompts and check it against these seven mistakes: which ones did it contain? Now rewrite it with what you have learned.",
        },
      ],
      quiz: [
        {
          q: "\"Really short, but with all the technical details\" is an example of which mistake?",
          options: [
            "Ambiguity",
            "Contradictory constraints",
            "Skipping the format",
            "Over-politeness",
          ],
          answer: 1,
          explanation:
            "Two incompatible constraints; the fix is explicit prioritization, so the model does not choose for you.",
        },
        {
          q: "For a big project like \"build a complete website\", what is the best approach?",
          options: [
            "Repeat the same prompt 10 times",
            "Split it into smaller tasks and proceed piece by piece",
            "Write a longer prompt",
            "Switch to a different model",
          ],
          answer: 1,
          explanation:
            "Splitting the task is OpenAI's official recommendation; the quality of each piece becomes higher and controllable.",
        },
        {
          q: "Why are long, vague, polite phrases (\"if it's not too much trouble, maybe...\") bad?",
          options: [
            "The model's feelings get hurt",
            "They create ambiguity and blur the boundary of the instruction",
            "They only consume more tokens",
            "There is nothing wrong with them",
          ],
          answer: 1,
          explanation:
            "Direct, clear writing produces predictable results; beating around the bush imports ambiguity.",
        },
      ],
    },
    {
      slug: "pro-checklist",
      title: "The Final Checklist and Standard Resources",
      excerpt:
        "A summary of the official OpenAI and Anthropic best practices in one practical checklist, plus a roadmap for the rest of your learning journey.",
      minutes: 10,
      sections: [
        {
          type: "text",
          paragraphs: [
            "This lesson is a direct distillation of the official OpenAI (Prompt Engineering Guide) and Anthropic (Prompt Engineering Best Practices) guides, plus the experience of the reference courses. Before you send any important prompt, run through this checklist once.",
          ],
        },
        {
          type: "heading",
          text: "The 10-Point Checklist to Run Before Every Important Prompt",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Is the task stated in one clear sentence, with its verb explicit? (Task)",
            "Is a role included at the very top, if it helps? (Role)",
            "Is every piece of information the model does not already know provided? (Context)",
            "Is the output format explicit? (Format)",
            "Are the critical constraints (length, tone, exclusions) written down? (Constraints)",
            "For special tasks, have 1-3 examples been provided? (Examples)",
            "For multi-step problems, is step-by-step reasoning requested? (CoT)",
            "Is the prompt free of internal contradictions?",
            "Is the important information placed at the beginning or the end, not drowned in the middle of the text?",
            "If I received a previous output, have I described its problem as specific feedback (not just \"that was bad, try again\")?",
          ],
        },
        {
          type: "heading",
          text: "A Summary of the Official Recommendations from This Course",
        },
        {
          type: "table",
          headers: ["Recommendation", "Source", "Which lesson?"],
          rows: [
            ["Clear, direct instructions + relevant examples", "OpenAI Guide", "Prompt Anatomy"],
            ["Splitting complex tasks into subtasks", "OpenAI Guide", "Common Mistakes"],
            ["XML tags for separating sections", "Anthropic Docs", "Prompt Anatomy"],
            ["Prefilling the start of the response", "Anthropic Docs", "Zero/Few-shot"],
            ["Keeping prompts up to date and iterating", "Both", "Common Mistakes"],
            ["Diverse examples for Few-shot", "promptingguide.ai", "Techniques"],
          ],
        },
        {
          type: "heading",
          text: "The Road Ahead",
        },
        {
          type: "list",
          items: [
            "Collect your prompts in a \"personal library\" file; keep a ready-made template for every recurring task.",
            "Each week, review one old prompt against the checklist and replace it with an improved version.",
            "Move on to advanced tools: system prompts, Custom GPTs, agents, and RAG.",
            "Follow the official resources listed on this site's \"Resources\" page.",
          ],
        },
        {
          type: "callout",
          variant: "info",
          title: "The Last Word",
          body: "Prompt engineering is a skill that stays alive only through practice; do not memorize the frameworks — use them. Starting today, write your next prompt with the checklist.",
        },
      ],
      quiz: [
        {
          q: "Which item in the final checklist is aimed at multi-step problems?",
          options: [
            "Requesting step-by-step reasoning (CoT)",
            "JSON format",
            "System prompt",
            "Negative prompt",
          ],
          answer: 0,
          explanation:
            "CoT is for reasoning problems; the other items are for controlling format and persona.",
        },
        {
          q: "Which recommendation comes from Anthropic's official guide?",
          options: [
            "Using XML tags to separate the sections of a prompt",
            "Use English only",
            "Always write long prompts",
            "Set the temperature to zero",
          ],
          answer: 0,
          explanation:
            "Anthropic uses XML tags to structure prompts, especially with Claude.",
        },
        {
          q: "After receiving a poor output, what is the best move?",
          options: [
            "Resend the exact same prompt",
            "Give specific feedback (what was wrong and why) and change only one piece",
            "Switch to a different model",
            "Give up entirely",
          ],
          answer: 1,
          explanation:
            "The improvement loop means specific feedback plus a single-variable change; that is how the effect of every change stays traceable.",
        },
      ],
    },
  ],
};
