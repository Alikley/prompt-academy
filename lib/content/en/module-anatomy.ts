import type { CourseModule } from "../../types";

export const moduleAnatomy: CourseModule = {
  slug: "anatomy",
  title: "Anatomy of a Prompt",
  description:
    "The standard structure of a professional prompt: role, context, task, constraints, format, and examples — the framework that every expert uses.",
  icon: "Layers",
  gradient: "from-accent-500 to-blue-500",
  lessons: [
    {
      slug: "six-parts",
      title: "The Six Standard Parts of a Prompt",
      excerpt:
        "The RCTF+ framework, rooted in the Anthropic and OpenAI guides and in respected courses: role, context, task, constraints, format, and examples.",
      minutes: 10,
      sections: [
        {
          type: "text",
          paragraphs: [
            "If you set every professional prompt in the world side by side, you'll see one shared pattern. Anthropic's and OpenAI's official guides and reference courses like LearnPrompting all point to the same underlying structure. We've distilled it into six parts:",
          ],
        },
        {
          type: "table",
          headers: ["Part", "English term", "What it does", "Required?"],
          rows: [
            ["Role", "Role", "Tells the model “who you are” and sets the tone and depth of the answer", "Recommended"],
            ["Context", "Context", "Provides the background, data, and working conditions", "Recommended"],
            ["Task", "Task", "One specific, measurable job for the model to do", "Required"],
            ["Constraints", "Constraints", "The limits: length, tone, things that must not be done", "Recommended"],
            ["Format", "Format", "The shape of the output: table, JSON, list, email, and more", "Recommended"],
            ["Examples", "Examples", "A sample input/output that shows the answer pattern", "Optional"],
          ],
        },
        {
          type: "heading",
          text: "A complete prompt, part by part",
        },
        {
          type: "text",
          paragraphs: [
            "Take a look at this prompt; it has all six parts in one place:",
          ],
        },
        {
          type: "codeBlock",
          title: "A standard prompt with all six parts",
          body: `## Role
You are a nutrition specialist with 10 years of experience in plant-based diets.

## Context
I am a 29-year-old software developer. I sit at a desk 9 hours a day and do light strength training 3 days a week. I have a dairy sensitivity.

## Task
Write a complete meal plan for one of my workdays.

## Constraints
- Total calories between 2,200 and 2,500
- No dairy
- Each meal takes at most 20 minutes to prepare

## Format
Give the output in a table with the columns "Meal", "Ingredients", "Calories".

## Example
Match this response style:
"Breakfast — whole-grain toast with peanut butter and a banana — 420 calories"`,
        },
        {
          type: "callout",
          variant: "tip",
          title: "Where do I start?",
          body: "The task is the only required part. Start with one clear sentence (just the Task), and each time the output disappoints, add the next part: first context, then format, then constraints. This “build layer by layer” approach is recommended by Anthropic and in guides such as aiexpert.ee.",
        },
        {
          type: "heading",
          text: "Does the order of the parts matter?",
        },
        {
          type: "text",
          paragraphs: [
            "Two pieces of advice are common: put the role first, so the rest of the text is interpreted in its light, and place important information at the very beginning or the very end — never buried in the middle of long passages (models pay more attention to the start and the end of the context window).",
            "In long prompts, using XML tags (like <context></context>) or markdown headings removes ambiguity; this is exactly Anthropic's official recommendation for Claude models, and it works just as well with ChatGPT and Gemini.",
          ],
        },
        {
          type: "callout",
          variant: "warning",
          title: "A common mistake",
          body: "“Every prompt needs all six parts!” No — a three-line prompt is enough for a simple question. Add parts only when the output genuinely needs them. A good prompt is the shortest prompt that produces the right answer.",
        },
      ],
      quiz: [
        {
          q: "Which part is required in every prompt?",
          options: ["Role", "Format", "Task", "Examples"],
          answer: 2,
          explanation:
            "The task is the heart of the prompt; without it, the model has no idea what you want. The other parts raise the quality.",
        },
        {
          q: "What is the main benefit of XML tags or markdown headings in a prompt?",
          options: [
            "They make the model faster",
            "They make the role of each part of the input clear and remove ambiguity",
            "They only work with Claude models",
            "They prevent hallucination in every case",
          ],
          answer: 1,
          explanation:
            "Structuring the sections of a prompt makes it clear “where the role is, where the data is, and where the instruction is” — Anthropic's official recommendation.",
        },
        {
          q: "What's the best strategy when the first output is weak?",
          options: [
            "Rewrite the entire prompt from scratch",
            "Add the next useful part (context, format, constraints) and test again",
            "Always add every part",
            "Switch to another model",
          ],
          answer: 1,
          explanation:
            "Build layer by layer: start with the task, then gradually add and test the parts you need.",
        },
      ],
    },
    {
      slug: "role-context",
      title: "Role and Context: The Two Core Building Blocks",
      excerpt:
        "How to write your role (Role Prompting) and your context so the model's answer moves from generic to tailored specifically to you.",
      minutes: 8,
      sections: [
        {
          type: "heading",
          text: "Role: give the model an identity",
        },
        {
          type: "text",
          paragraphs: [
            "When you tell the model “you are a criminal defense lawyer” or “you are a senior UX designer”, you change the tone, depth, and framing of the answer. This technique appears in every standard guide (OpenAI, Anthropic, promptingguide.ai) under the name Role Prompting or Persona.",
            "A good formula for a role: “You are a [specialty] with [level of experience] who [distinctive trait].” For example: “You are a high school physics teacher who explains concepts with everyday examples.”",
          ],
        },
        {
          type: "comparison",
          title: "The effect of a role on the depth of the answer",
          bad: {
            title: "Without a role",
            body: "“Tell me about investing.”",
          },
          good: {
            title: "With a role",
            body: "“You are an independent financial advisor who, unlike banks, sells no products of their own. Explain to a 25-year-old who has just been hired what their first three savings priorities should be, and why.”",
          },
          note: "A good role defines the expertise as well as the interests and style — and that makes the answer more realistic and more unbiased.",
        },
        {
          type: "heading",
          text: "Context: the information you know and the model doesn't",
        },
        {
          type: "text",
          paragraphs: [
            "The model knows nothing about you, your company, or your project. Context is precisely this private information: who the answer is for, what constraints you face, what you have already tried and where it fell short. The more relevant context you give, the less the model has to guess.",
            "But be careful: bloated, irrelevant context fills the context window and pulls the model off track. Give only what the task truly needs — this is Anthropic's official advice too: “Put the most relevant context at the top of the prompt and leave out low-value information.”",
          ],
        },
        {
          type: "list",
          items: [
            "Audience: “This text is for non-technical managers.”",
            "Goal: “I want to raise my grade in this course, not just understand the material.”",
            "Constraints: “Free tools only”, “It must be ready by Friday.”",
            "Previous attempts: “I've tried these three approaches and they didn't work: ...”",
          ],
        },
        {
          type: "callout",
          variant: "tip",
          title: "Role + context = your brand voice",
          body: "In practice, for company content, build a “base prompt” that carries your organization's fixed role and context, where only the task changes from use to use. This is exactly what professional teams do with a “prompt library”.",
        },
      ],
      quiz: [
        {
          q: "Which of these is a well-written role?",
          options: [
            "“You know everything”",
            "“You are a high school physics teacher who explains concepts with everyday examples.”",
            "“Please answer well.”",
            "“You are not an AI.”",
          ],
          answer: 1,
          explanation:
            "A good role specifies the specialty plus a distinctive trait; that steers the style and depth of the answer.",
        },
        {
          q: "Which statement about context is correct?",
          options: [
            "The more we write, the better",
            "Give only the information relevant to the task, and cut anything extra",
            "Context only matters for financial tasks",
            "The model finds the context on the internet by itself",
          ],
          answer: 1,
          explanation:
            "Bloated, irrelevant context lowers the model's focus. Lead with the most relevant information, kept short.",
        },
        {
          q: "“The audience for this text is non-technical managers” — which part of the prompt is this?",
          options: ["Task", "Format", "Context", "Examples"],
          answer: 2,
          explanation:
            "It's information about your situation and conditions that the model can't know in advance — so it's context.",
        },
      ],
    },
    {
      slug: "format-constraints",
      title: "Output Format and Constraints: Taming the Model's Output",
      excerpt:
        "Output format instructions and constraints — the part that beginner prompters usually forget.",
      minutes: 8,
      sections: [
        {
          type: "heading",
          text: "Format: you decide the shape of the answer",
        },
        {
          type: "text",
          paragraphs: [
            "If you don't state a format, the model picks its “usual” one: mixed paragraphs of prose. But when you specify a format, the output becomes programmable and you can put it to work directly.",
          ],
        },
        {
          type: "list",
          items: [
            "“Give the answer only as a table, with these columns: ...”",
            "“The output must be valid JSON with this structure: {\"title\": ...}”",
            "“At most 5 bullets, each bullet at most 15 words”",
            "“First a summary in 2 sentences, then the details”",
          ],
        },
        {
          type: "comparison",
          title: "Format turns loose text into data you can actually use",
          bad: {
            title: "Without a format",
            body: "“Write the strengths and weaknesses of this product.”",
          },
          good: {
            title: "With a format",
            body: "“Give the analysis in a two-column table: column one, the strength or weakness; column two, the technical reason. After the table, add one improvement suggestion in at most 2 sentences.”",
          },
        },
        {
          type: "heading",
          text: "Constraints: the things that must not happen",
        },
        {
          type: "text",
          paragraphs: [
            "Constraints draw the boundaries of the job: length, tone, banned words, banned assumptions. You have two important kinds:",
          ],
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Positive constraint — what must be: “a formal tone”, “plain English”, “at most 100 words”",
            "Negative constraint — what must not be: “don't use technical jargon”, “skip the summary at the start of your answer”",
          ],
        },
        {
          type: "callout",
          variant: "warning",
          title: "Too many constraints = lifeless output",
          body: "Seven or eight heavy constraints box the model in and produce mechanical output. Keep the vital constraints and drop the rest. If a constraint gets ignored, move it to the very top of the prompt and flag it with emphasis (for example, “Important:”).",
        },
        {
          type: "heading",
          text: "Examples: the format the model learns by itself",
        },
        {
          type: "text",
          paragraphs: [
            "Instead of explaining the format, hand over one real sample. Models understand examples better than descriptions. A single input/output example has more effect than three paragraphs of explanation — both OpenAI and Anthropic say this explicitly in their guides. In the next module you'll study this technique in full under the name Few-shot.",
          ],
        },
      ],
      quiz: [
        {
          q: "If you want to feed the output directly into software or a spreadsheet, what's the best move?",
          options: [
            "Ask for a table or JSON with a specific structure",
            "Ask for a long, flowing text",
            "Say “please be precise”",
            "The simple prompt is good enough",
          ],
          answer: 0,
          explanation:
            "A specific format (table/JSON) structures the output and makes it usable in other tools.",
        },
        {
          q: "Which of these is a negative constraint?",
          options: [
            "“Keep a friendly tone.”",
            "“Write at most 100 words.”",
            "“Don't use technical jargon.”",
            "“Give the answer in 3 bullets.”",
          ],
          answer: 2,
          explanation:
            "A negative constraint states what must not happen; the other options are positive constraints.",
        },
        {
          q: "What's the best way to show the model your desired format?",
          options: [
            "A long explanation of the format",
            "Giving one real input/output example",
            "Saying “pick the best format yourself”",
            "Repeating the request several times",
          ],
          answer: 1,
          explanation:
            "One good example is more effective than a long description; the model extracts the pattern from the sample.",
        },
      ],
    },
  ],
};
