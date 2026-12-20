import type { CourseModule } from "../../types";

export const moduleTechniques: CourseModule = {
  slug: "techniques",
  title: "Prompting Techniques",
  description:
    "Zero-shot, Few-shot, Chain-of-Thought, Self-Consistency, and ReAct — the toolkit professional prompt engineers use every day.",
  icon: "Wand2",
  gradient: "from-emerald-500 to-teal-500",
  lessons: [
    {
      slug: "zero-few-shot",
      title: "Zero-shot and Few-shot: Teaching Without Teaching",
      excerpt:
        "How to precisely steer the model's behavior with no examples at all — or with just a few.",
      minutes: 9,
      sections: [
        {
          type: "heading",
          text: "Zero-shot: the instruction alone",
        },
        {
          type: "text",
          paragraphs: [
            "Zero-shot means giving the instruction directly, with no examples: \"Translate this sentence from English to French: …\" It's perfectly adequate for simple, common tasks (translation, summarization, answering a general question), because the model has already seen thousands of similar examples during training.",
          ],
        },
        {
          type: "heading",
          text: "Few-shot: learning from a handful of examples",
        },
        {
          type: "text",
          paragraphs: [
            "When the task is a bit more specific — say you want the model to write in a particular tone or format — you include a few input/output examples inside the prompt itself. From just those few examples, the model picks up the pattern and continues in exactly that shape. In the standard literature (promptingguide.ai) this is called In-context Learning.",
          ],
        },
        {
          type: "codeBlock",
          title: "A Few-shot example: a sentiment classifier",
          body: `Label these customer reviews as: positive, negative, or neutral

Review: The fabric quality was excellent, but the stitching arrived late
Label: neutral

Review: I was completely happy with my purchase
Label: positive

Review: The color faded after two weeks
Label: negative

Review: The support issue was never resolved, but the price was fair
Label:`,
        },
        {
          type: "text",
          paragraphs: [
            "From the three examples, the model understands that you want just one word from the three allowed labels, that the answer must be in English, and what the labeling style looks like. It then labels the fourth review correctly — with no extra explanation needed.",
          ],
        },
        {
          type: "list",
          items: [
            "2 to 5 examples is enough for most tasks; a huge pile of examples isn't necessary.",
            "Make the examples varied, so the model locks onto the right pattern instead of one specific case.",
            "Format your examples exactly like the format you want the model to continue.",
            "For standard tasks (simple translation and the like), use Zero-shot and don't waste time.",
          ],
        },
        {
          type: "callout",
          variant: "tip",
          title: "Pro tip",
          body: "Instead of a complete example, you can write the start of the answer yourself so the model continues down the same path — for instance, end your prompt with \"Summary:\" or, when coding, write the first line of the function yourself. This is called Prefilling, and it appears as an official technique in Anthropic's guide.",
        },
      ],
      quiz: [
        {
          q: "Which technique is enough for a simple translation, like English to French?",
          options: [
            "Few-shot with 5 examples",
            "Zero-shot — just the translation instruction",
            "Chain-of-Thought",
            "ReAct",
          ],
          answer: 1,
          explanation:
            "For common, simple tasks the model does excellent work with no examples; Few-shot just costs you time.",
        },
        {
          q: "How many examples are usually enough for Few-shot?",
          options: [
            "At least 50 examples",
            "2 to 5 varied examples",
            "Exactly 10 examples",
            "No examples needed",
          ],
          answer: 1,
          explanation:
            "A few good, varied examples are enough to convey the pattern; piling on more adds little.",
        },
        {
          q: "What is Prefilling?",
          options: [
            "Filling in a form before using AI",
            "Writing the start of the answer at the end of the prompt so the model continues on the same path",
            "Feeding the model 100 examples",
            "Setting the model's temperature to zero",
          ],
          answer: 1,
          explanation:
            "Starting the answer (like \"Summary:\") locks in the continuation path for the model; it's an official Anthropic technique.",
        },
      ],
    },
    {
      slug: "chain-of-thought",
      title: "Chain-of-Thought (CoT): Give the Model Room to Think",
      excerpt:
        "The standard \"think step by step\" trigger and breaking problems into steps — a technique that dramatically improves reasoning accuracy.",
      minutes: 9,
      sections: [
        {
          type: "text",
          paragraphs: [
            "Like humans, models need \"room to think\" on multi-step problems. If you force the final answer out instantly, the odds of calculation and logic errors go up. The Chain-of-Thought technique — introduced in the famous paper \"Chain-of-Thought Prompting\" (Wei et al.) and adopted across OpenAI's guides and promptingguide.ai — solves exactly this problem: ask the model to reason step by step and only then land on the conclusion.",
          ],
        },
        {
          type: "heading",
          text: "Three levels of this technique",
        },
        {
          type: "table",
          headers: ["Level", "How it works", "Where it shines"],
          rows: [
            [
              "Simple CoT",
              "At the end of the prompt: \"Think step by step, then answer\"",
              "Math, logic, analysis",
            ],
            [
              "CoT with examples",
              "In a Few-shot prompt, you show one complete worked reasoning example",
              "Reasoning that must follow a specific format",
            ],
            [
              "Task decomposition",
              "You break the problem into subproblems yourself",
              "Large programming projects",
            ],
          ],
        },
        {
          type: "comparison",
          title: "Bad vs. good: a calculation problem",
          bad: {
            title: "Without CoT",
            body: "\"A store is offering 23% off a $490 item and I'm buying 3. What's the total? Give only the final answer.\"",
          },
          good: {
            title: "With CoT",
            body: "\"A store is offering 23% off a $490 item and I'm buying 3. First calculate it step by step (the discount on one unit, the price of one unit after the discount, the total for 3 units), and only then give the final answer in one sentence.\"",
          },
          note: "Newer models have a form of automatic built-in reasoning, but for precise, high-stakes problems, explicitly requesting step-by-step reasoning still gives you more controllable answers — and lets you see the solution path and catch its flaws.",
        },
        {
          type: "callout",
          variant: "warning",
          title: "When to use CoT",
          body: "Long chains of reasoning are a time sink for simple tasks (translating one sentence, summarizing one paragraph). Save CoT for multi-step problems.",
        },
        {
          type: "heading",
          text: "Self-Consistency: voting across multiple reasoning paths",
        },
        {
          type: "text",
          paragraphs: [
            "An extension of CoT, also covered on promptingguide.ai: ask the model to \"solve the same problem 3 times using different paths, and if the answers differ, tell me which one is more reliable and why.\" This raises accuracy on problems with a definitive answer and is excellent for high-stakes decisions (like financial calculations).",
          ],
        },
      ],
      quiz: [
        {
          q: "Where does Chain-of-Thought (CoT) help the most?",
          options: [
            "Translating short sentences",
            "Multi-step problems like calculations and logical reasoning",
            "Brainstorming brand names",
            "Summarizing a paragraph",
          ],
          answer: 1,
          explanation:
            "CoT is for problems that need intermediate steps; on simple tasks it only burns extra time.",
        },
        {
          q: "What do we do in Self-Consistency?",
          options: [
            "We repeat the exact same prompt several times",
            "We ask the model to solve the problem along several paths and validate across the answers",
            "We run several different models side by side",
            "We turn up the temperature",
          ],
          answer: 1,
          explanation:
            "Voting across several reasoning paths reduces the chance that one flawed path decides the answer.",
        },
        {
          q: "Where in the prompt should you put \"think step by step\"?",
          options: [
            "At the very start of the prompt",
            "At the end of the prompt, after the task description",
            "In the middle of the prompt",
            "Nowhere — the model figures it out on its own",
          ],
          answer: 1,
          explanation:
            "The end of the prompt works best; the final instruction — the last thing the model sees — carries the most weight.",
        },
      ],
    },
    {
      slug: "advanced-techniques",
      title: "Advanced Techniques: ReAct, Self-Ask, and Role Prompting",
      excerpt:
        "Three powerful techniques for complex tasks: reasoning with actions, intermediate questions, and deep personas.",
      minutes: 10,
      sections: [
        {
          type: "heading",
          text: "ReAct: think, act, observe",
        },
        {
          type: "text",
          paragraphs: [
            "ReAct (Reasoning + Acting) was introduced in the well-known Yao et al. paper and became the standard pattern for agents: the model works in a loop — it thinks about what information it needs, acts (searches, calls a tool, calculates), observes the result, and continues until it reaches an answer.",
            "You can simulate a simplified version of this loop inside a regular chatbot, too:",
          ],
        },
        {
          type: "codeBlock",
          title: "The ReAct pattern for a market analysis",
          body: `I want to know which competing product is the bigger threat to selling organic tea in Berlin.

Answer using this loop:
Thought: What information do I need right now to answer this question?
Action: List that information, and if it isn't in the question, state an explicit assumption and say why.
Observation: Given the assumptions, what do you conclude?
Answer: The final answer in 3 sentences.

If the first answer doesn't seem reliable, run the same loop once more with the new information.`,
        },
        {
          type: "heading",
          text: "Self-Ask: intermediate questions",
        },
        {
          type: "text",
          paragraphs: [
            "Instead of letting the model jump straight to the main question, ask it to first identify the \"intermediate questions\" it would need in order to answer, work through them one by one, and only then assemble the main answer. This technique is excellent for compound questions (like \"Which company is bigger: Company A, or the startup founded last year by its former CEO?\") where a direct answer tends to come out laced with hallucinations.",
          ],
        },
        {
          type: "heading",
          text: "Deep role prompting (Personas) and system prompts",
        },
        {
          type: "text",
          paragraphs: [
            "The professional version of Role Prompting is to write the model a complete character with behavioral rules — effectively the same thing as the \"system prompt\" behind real chatbots. Fun fact: ChatGPT and Claude themselves are steered by long system prompts.",
          ],
        },
        {
          type: "callout",
          variant: "info",
          title: "You can build a \"system prompt\" inside chatbots",
          body: "In ChatGPT you can do this with Custom Instructions and Projects/agents; in Claude, with Project Instructions. The base prompt is written once and applies to every conversation — that's the professional \"prompt library\" in action.",
        },
        {
          type: "heading",
          text: "Choosing a technique: a quick decision map",
        },
        {
          type: "table",
          headers: ["Situation", "Recommended technique"],
          rows: [
            ["Simple, common task", "Zero-shot + the six-part structure"],
            ["A specific format or tone", "Few-shot with 2-3 examples"],
            [
              "Multi-step calculation and reasoning",
              "Chain-of-Thought (+ Self-Consistency for high-stakes cases)",
            ],
            ["Compound question with missing information", "Self-Ask or ReAct"],
            ["A consistent character across conversations", "Persona / system prompt"],
          ],
        },
      ],
      quiz: [
        {
          q: "What does ReAct combine?",
          options: [
            "Translation and summarization",
            "Reasoning with Acting + Observation",
            "Two different models",
            "Writing style and tone",
          ],
          answer: 1,
          explanation:
            "ReAct turns the \"think → act → observe\" loop into a problem-solving pattern.",
        },
        {
          q: "What kind of questions is Self-Ask for?",
          options: [
            "Simple one-step questions",
            "Compound questions that need several intermediate questions first",
            "Only math questions",
            "Questions whose answer is already in the prompt",
          ],
          answer: 1,
          explanation:
            "Self-Ask forces the model to surface and answer the intermediate questions separately, then combine them.",
        },
        {
          q: "What is a \"system prompt\" or Persona?",
          options: [
            "The model's technical settings",
            "A fixed character and set of behavioral rules applied to the entire conversation",
            "A kind of API password",
            "A prompt used only for coding",
          ],
          answer: 1,
          explanation:
            "A Persona / system prompt guarantees a stable identity and fixed rules for the model across every interaction.",
        },
      ],
    },
  ],
};
