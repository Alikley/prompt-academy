import type { CourseModule } from "../../types";

export const moduleBasics: CourseModule = {
  slug: "basics",
  title: "Fundamentals of Prompt Engineering",
  description:
    "What a prompt is, why it matters, and how language models generate text. The foundation without which the rest of the journey makes no sense.",
  icon: "Sparkles",
  gradient: "from-brand-500 to-fuchsia-500",
  lessons: [
    {
      slug: "what-is-prompting",
      title: "What Is Prompt Engineering and Why Does It Matter?",
      excerpt:
        "The definition of a prompt, the place it holds in your conversations with AI, and the difference between a weak prompt and a professional one.",
      minutes: 8,
      sections: [
        {
          type: "text",
          paragraphs: [
            "A prompt is the text you hand to an AI to get what you want from it: a request, a question, or an instruction. Prompt engineering is the art and craft of writing that text so the model's output becomes more accurate, more reliable, and more useful.",
            "Language models such as ChatGPT, Claude, and Gemini don't “understand” your text the way a human does; they generate the most likely continuation of it, based on the patterns they learned during training. That means every word you put in a prompt directly shifts the probability of what kind of answer you'll get. This is exactly why a precise, structured request produces a completely different output than a vague one.",
          ],
        },
        {
          type: "heading",
          text: "What a prompt is not",
        },
        {
          type: "list",
          items: [
            "A prompt isn't just a “question”; it can be an instruction, a ready-made template, or even part of the answer text itself.",
            "A longer prompt isn't automatically better; what matters is precision and structure, not volume.",
            "Prompting isn't magic; it's the difference between guessing and getting the result you want.",
          ],
        },
        {
          type: "heading",
          text: "Why do good and bad prompts make such a difference?",
        },
        {
          type: "comparison",
          title: "A real example",
          bad: {
            title: "Weak prompt",
            body: "“Write an email about the project.”",
          },
          good: {
            title: "Professional prompt",
            body: "“You are the customer relations manager at a software company. Write a formal email of at most 120 words to the client explaining that the e-commerce store project, originally scheduled for March 20, will now be delivered on April 5. Tone: apologetic but confident. Close by offering a call to align on the details.”",
          },
          note: "The second prompt spells out role, context, task, tone, a length limit, and a format. The model no longer has to guess anything — and that is what guarantees the quality.",
        },
        {
          type: "callout",
          variant: "info",
          title: "The golden rule",
          body: "The model works only with what you tell it and show it. The more it has to guess, the higher the chance of error. Ambiguity is the number-one enemy of good output.",
        },
        {
          type: "heading",
          text: "The key factors that shape response quality",
        },
        {
          type: "table",
          headers: ["Factor", "What it means", "In your control"],
          rows: [
            ["Prompt quality", "Clarity, structure, context, and examples", "Fully"],
            ["Model choice", "Every model has its own strengths and weaknesses", "Fully"],
            ["Model settings", "Temperature and similar parameters", "Via the API, yes; limited in chat apps"],
            ["Conversation memory", "Previous messages in the same chat", "Yes — keep your conversation clean and tidy"],
          ],
        },
        {
          type: "text",
          paragraphs: [
            "In respected courses around the world — such as LearnPrompting — and in OpenAI's official guide, prompt engineering is treated as an engineered skill: write a first version, test, observe the output, refine, and repeat. That's exactly the cycle you'll learn in this course.",
          ],
        },
      ],
      quiz: [
        {
          q: "What is a prompt, in the context of AI?",
          options: [
            "Only a question we ask the model",
            "Any text input we give the model to get an output — a question, an instruction, or a template",
            "The model's technical settings, like temperature",
            "The response the model generates for us",
          ],
          answer: 1,
          explanation:
            "A prompt is any text input you give the model — whether it's a question, an instruction, or even part of the answer text itself.",
        },
        {
          q: "Why does a more precise prompt produce better output?",
          options: [
            "Because it forces the model to answer faster",
            "Because the model builds the most likely continuation from learned patterns, and a precise input steers that probability toward the right answer",
            "Because a longer prompt is always better",
            "Because the model understands language deeply and just hunts for keywords",
          ],
          answer: 1,
          explanation:
            "A language model predicts the most likely continuation of the text. A clear, structured prompt dramatically raises the odds of landing on the answer you want.",
        },
        {
          q: "Which statement about prompt engineering is correct?",
          options: [
            "You write a prompt once and you're done",
            "It's an iterative process: write, test, observe the output, and refine",
            "It only matters for very complex tasks",
            "It's only for programmers",
          ],
          answer: 1,
          explanation:
            "Prompting is an iterative cycle; even professionals refine their prompts several times.",
        },
      ],
    },
    {
      slug: "how-llms-work",
      title: "How Do Language Models Generate Text?",
      excerpt:
        "Tokens, the context window, temperature, and hallucination — so you understand why prompt structure has such a big effect.",
      minutes: 9,
      sections: [
        {
          type: "text",
          paragraphs: [
            "You don't need to know the math behind these models to become a professional prompter — but a solid grasp of how they work will make your decisions much smarter.",
          ],
        },
        {
          type: "heading",
          text: "1) Tokens: the model's real language",
        },
        {
          type: "text",
          paragraphs: [
            "Language models break text into small pieces called “tokens”. A token can be a whole word, part of a word, or even a punctuation mark. As a rough rule, every 3 to 4 characters of English equals about one token (some other languages can take a few more). The model predicts one token at a time, and each prediction is based on all the tokens before it. One token, then the next, all the way to the end.",
          ],
        },
        {
          type: "callout",
          variant: "info",
          title: "The context window",
          body: "A model can't take an unlimited amount of text into account; it has a ceiling called the context window. If your prompt and conversation grow too long, older content will likely fall out of the model's memory. So put critical information near the top of your prompt and keep your conversations clean.",
        },
        {
          type: "heading",
          text: "2) Temperature: creativity vs. certainty",
        },
        {
          type: "table",
          headers: ["Setting", "Model behavior", "Best for"],
          rows: [
            ["Low temperature (~0)", "Likely, predictable answers", "Coding, data extraction, precise answers"],
            ["High temperature (~1)", "Varied, creative answers", "Brainstorming, literary writing, image prompts"],
          ],
        },
        {
          type: "heading",
          text: "3) Hallucination: why the model “makes things up”",
        },
        {
          type: "text",
          paragraphs: [
            "The model is optimized to produce fluent, natural-sounding text — not to tell the truth. When it doesn't know an answer, instead of staying silent it produces the most likely “natural-sounding” reply. That's what a hallucination is: a number, a link, or a quotation that doesn't exist, delivered with complete confidence.",
            "The prompter's countermeasures: tell the model “if you're not sure, say plainly that you don't know”, ask it for sources, and — for sensitive information — paste the reference text into the prompt yourself so the model draws only on that. OpenAI's official guide refers to this technique as “providing reference text”.",
          ],
        },
        {
          type: "heading",
          text: "4) Why does structure improve the output?",
        },
        {
          type: "list",
          items: [
            "Headings and clearly separated sections (using markdown or XML) show the model what role each piece of the input plays.",
            "Including an example (Few-shot) activates the response pattern in the model's “mind”.",
            "Breaking the task into steps gives the model room to “think” — much like someone who works things out on paper before answering.",
          ],
        },
        {
          type: "callout",
          variant: "tip",
          title: "A practical tip",
          body: "In the rest of this course we build three cornerstones: a standard structure (Module 2), powerful techniques (Module 3), and specialized applications for code and images (Modules 4 and 5).",
        },
      ],
      quiz: [
        {
          q: "What is a token?",
          options: [
            "A digital coin used to pay for AI services",
            "A piece of text (a word or part of a word) that serves as the model's unit of processing",
            "The name OpenAI gives to its models",
            "A key that encrypts prompts",
          ],
          answer: 1,
          explanation:
            "Models break text into small tokens and generate their output token by token.",
        },
        {
          q: "For coding and data extraction, which setting is more appropriate?",
          options: [
            "High temperature, for more creativity",
            "Low temperature, for precise and predictable answers",
            "Temperature doesn't matter for these tasks",
            "Medium temperature, plus luck",
          ],
          answer: 1,
          explanation:
            "For work where certainty and accuracy matter, probable and stable answers (low temperature) beat scattered, creative ones.",
        },
        {
          q: "When the model doesn't know the answer but confidently gives a wrong one, what is this phenomenon called?",
          options: ["Accumulated knowledge", "Hallucination", "The context window", "Tokenization"],
          answer: 1,
          explanation:
            "A hallucination is natural-sounding but incorrect or unsourced text. You can tame it by supplying reference text and allowing an “I don't know”.",
        },
      ],
    },
  ],
};
