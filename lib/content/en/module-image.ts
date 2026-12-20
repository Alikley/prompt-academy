import type { CourseModule } from "../../types";

export const moduleImage: CourseModule = {
  slug: "image",
  title: "Prompt Engineering for Image Design",
  description:
    "The visual prompt formula, styles and lighting, camera work, and Midjourney and DALL-E parameters — for stunning outputs.",
  icon: "Image",
  gradient: "from-pink-500 to-rose-500",
  lessons: [
    {
      slug: "image-formula",
      title: "The Visual Prompt Formula",
      excerpt:
        "The [subject + action + scene + light + style + camera + parameters] structure that every Midjourney and DALL-E guide agrees on.",
      minutes: 10,
      sections: [
        {
          type: "text",
          paragraphs: [
            "An image prompt is not the same as a text prompt: here the output is a picture, and the model has to be directed the way a cinematographer is. If ambiguity in a text prompt produced a generic answer, in an image prompt ambiguity produces a picture that is none of the things you had in mind.",
            "All the professional guides — from Midjourney's own courses to articles on AppliedAIHub and Promptizy — arrive at essentially the same formula. We condense the complete version like this:",
          ],
        },
        {
          type: "codeBlock",
          title: "The Standard Visual Prompt Formula",
          body: `[Main subject] + [Action/Pose] + [Scene/Environment] + [Light & atmosphere] + [Style/Medium] + [Camera/Angle] + [Parameters]

Example:
a young woman reading a book, sitting by a rainy cafe window,
soft golden hour light, shallow depth of field,
cozy cinematic photography style, 85mm lens, --ar 3:2`,
        },
        {
          type: "heading",
          text: "The Formula, Piece by Piece",
        },
        {
          type: "table",
          headers: ["Piece", "Examples", "If you leave it out?"],
          rows: [
            ["Subject", "a fox, an old fisherman, a cyberpunk city", "The model chooses for itself; the result is random"],
            ["Action/Pose", "running, holding a lantern, mid-jump", "Subjects come out stiff and lifeless"],
            ["Scene", "in a snowy forest, neon-lit alley, desert at dusk", "An irrelevant background"],
            ["Light & atmosphere", "golden hour, moonlight, studio softbox", "Indecisive lighting and an unclear mood"],
            ["Style/Medium", "oil painting, 3D render, anime, photo", "The medium drifts; sudden surprises"],
            ["Camera", "85mm portrait, macro, aerial view", "A default, tiresome angle"],
            ["Parameters", "--ar 16:9, --no text, quality", "Image size and detail stay out of your control"],
          ],
        },
        {
          type: "comparison",
          title: "Before and After: One Cat (the Same Subject, Two Different Worlds)",
          bad: {
            title: "The vague prompt",
            body: `"Make a cool cat."`,
          },
          good: {
            title: "The formula-driven prompt",
            body: "a fluffy orange cat wearing a tiny scarf, sleeping on a wooden windowsill, warm afternoon sunlight streaming in, soft bokeh background, cozy watercolor illustration style, --ar 4:5",
          },
          note: "Keep in mind that image models deliver their best results in English; Midjourney and Stable Diffusion handle other languages poorly. If English is not your strong suit, have a chatbot translate your prompt into English first, then use that.",
        },
        {
          type: "callout",
          variant: "tip",
          title: "The Keyword Rule",
          body: "A longer image prompt is usually a better one; but the words must be descriptive, not vague mood-setting. Instead of \"very beautiful and amazing\", write \"cinematic, dramatic rim light, ultra detailed\". Specific, evocative adjectives do the work of describing pose and style.",
        },
        {
          type: "heading",
          text: "What Is a Negative Prompt?",
        },
        {
          type: "text",
          paragraphs: [
            "In the tools that support it (Stable Diffusion, and Midjourney via the --no parameter), you state what must not appear in the image: --no text, watermark, blurry, extra fingers. DALL-E has no negative parameter; instead, you flip those same items into a positive description and describe the image as \"clean and free of text\".",
          ],
        },
      ],
      quiz: [
        {
          q: "In an image prompt, what does ambiguity lead to?",
          options: [
            "The model asks you a clarifying question",
            "A random image, far from what you had in mind",
            "Nothing; the model picks the best option on its own",
            "It throws an error",
          ],
          answer: 1,
          explanation:
            "An image model cannot gather feedback or ask questions; whatever you leave unsaid, it decides for itself — and the result is random.",
        },
        {
          q: "Which of these counts as a style/medium?",
          options: [
            "golden hour",
            "oil painting style",
            "85mm lens",
            "--ar 16:9",
          ],
          answer: 1,
          explanation:
            "The medium is the artistic \"material\" of the image: oil painting, photograph, 3D render, anime, and so on.",
        },
        {
          q: "In which language should you write image prompts?",
          options: [
            "Your native language; all models behave the same",
            "English, because image models deliver their best results in English",
            "Chinese",
            "It makes no difference",
          ],
          answer: 1,
          explanation:
            "Image models are mostly trained on English-language descriptions; you can even enlist the chatbots themselves to help with translation.",
        },
      ],
    },
    {
      slug: "styles-lighting-camera",
      title: "Styles, Lighting, and Camera",
      excerpt:
        "The professional vocabulary of image generation: from oil painting to 3D render, from golden hour to rim light, from macro to aerial view.",
      minutes: 9,
      sections: [
        {
          type: "text",
          paragraphs: [
            "What separates a beginner from a professional in image prompting is vocabulary. When you know the exact names of styles, lights, and lenses, you multiply your control with the very same number of words. Keep these three tables as your toolbox.",
          ],
        },
        {
          type: "heading",
          text: "1) Styles and Mediums",
        },
        {
          type: "table",
          headers: ["Style", "Best for", "Keywords"],
          rows: [
            ["Photorealistic", "Realism and portraits", "photorealistic, DSLR photo, 8k"],
            ["Oil painting", "Classic themes and a painterly feel", "oil painting, textured brush strokes"],
            ["Watercolor", "Soft, child-friendly illustration", "watercolor, soft washes"],
            ["Anime/Manga", "Stylized, idealized characters", "anime style, manga art"],
            ["3D render", "Products and architectural spaces", "3D render, octane render, blender"],
            ["Cyberpunk", "Futuristic cities and neon", "cyberpunk, neon-lit, futuristic"],
            ["Pixel art", "Retro games", "pixel art, 16-bit"],
            ["Minimalist", "Logos and posters", "minimalist, flat design, negative space"],
          ],
        },
        {
          type: "heading",
          text: "2) Lighting — the Heart of an Image's Mood",
        },
        {
          type: "table",
          headers: ["Light", "Mood", "Prompt example"],
          rows: [
            ["Golden hour", "Warm and emotional (sunset/sunrise)", "warm golden hour sunlight"],
            ["Blue hour", "Cool and calm (after sunset)", "soft blue hour twilight"],
            ["Studio", "Clean and commercial", "studio softbox lighting, seamless backdrop"],
            ["Neon", "Night city and strong contrast", "neon rim light, reflections on wet street"],
            ["Rim light", "Dramatic contour around the subject", "dramatic rim lighting, dark background"],
            ["Volumetric", "Fog and visible rays of light", "volumetric god rays through fog"],
            ["Candlelight", "Intimate warmth", "candlelight, warm glow"],
          ],
        },
        {
          type: "callout",
          variant: "info",
          title: "Lighting: the Cheapest Tool for Impact",
          body: "If there is one piece of the formula you could improve to instantly change an image, it is lighting. Two prompts with the same subject and the same style can convey two completely different moods if you change nothing but the light.",
        },
        {
          type: "heading",
          text: "3) Camera and Angle",
        },
        {
          type: "list",
          items: [
            "85mm lens, shallow depth of field — a portrait with a blurred (bokeh) background",
            "macro, extreme detail — the tiny world, in high detail",
            "wide-angle 16mm — landscapes and a sense of wide space",
            "aerial view / drone shot — a view from up high",
            "low angle shot — a sense of grandeur for the subject",
            "top-down flat lay — a product arrangement laid out on a table",
            "fisheye, tilt-shift, double exposure — creative effects",
          ],
        },
        {
          type: "heading",
          text: "Putting It Together: One Subject, Three Worlds",
        },
        {
          type: "codeBlock",
          title: "The Same \"Coffee on a Table\" in Three Styles",
          body: `1) Commercial photography:
a cup of coffee on a wooden table, steam rising,
warm morning sunlight from window, shallow depth of field,
commercial photography, 85mm lens

2) Painting:
a cozy coffee cup on a rustic table,
soft watercolor washes, warm palette, storybook illustration

3) Cyberpunk:
a neon-lit coffee stand in rainy Tokyo alley,
reflections on wet asphalt, purple and cyan neon, cinematic`,
        },
        {
          type: "text",
          paragraphs: [
            "A quick practice drill: keep the subject fixed and each time change only one of the three pieces — style, light, or camera — so you can watch the effect of every word with your own eyes. This \"single-variable change\" is the best way to learn.",
          ],
        },
      ],
      quiz: [
        {
          q: "For a portrait with a blurred background, which words do you use?",
          options: [
            "macro, extreme detail",
            "85mm lens, shallow depth of field, bokeh",
            "aerial view, drone shot",
            "pixel art, 16-bit",
          ],
          answer: 1,
          explanation:
            "An 85mm portrait lens plus shallow depth of field is the classic bokeh portrait combination.",
        },
        {
          q: "Which piece has the biggest impact on an image's mood?",
          options: ["Parameters", "Lighting", "Aspect ratio", "Resolution"],
          answer: 1,
          explanation:
            "Light is what builds a scene's atmosphere; from the warmth of golden hour to the drama of rim light.",
        },
        {
          q: "What kind of view does \"top-down flat lay\" give you?",
          options: [
            "A direct overhead view, ideal for showcasing products",
            "An underwater view",
            "A close-up zoom on details",
            "A view from below looking up",
          ],
          answer: 0,
          explanation:
            "A flat lay is an arrangement shot from directly above; it is the standard for product shots and minimalist compositions.",
        },
      ],
    },
    {
      slug: "tool-parameters",
      title: "Tool Parameters: Midjourney, DALL-E, and Stable Diffusion",
      excerpt:
        "Technical parameters like --ar, --stylize, and --no in Midjourney, how the tools differ, and the Negative Prompt.",
      minutes: 9,
      sections: [
        {
          type: "text",
          paragraphs: [
            "A good prompt gets you the formula; a controlled output gets you parameters. Every tool has its own set of parameters. This lesson covers Midjourney's most useful parameters and clears up how the three main tools differ.",
          ],
        },
        {
          type: "heading",
          text: "Key Midjourney Parameters",
        },
        {
          type: "table",
          headers: ["Parameter", "What it does", "Example"],
          rows: [
            ["--ar", "The image aspect ratio", "--ar 16:9 for a cover, --ar 9:16 for a story"],
            ["--stylize (or --s)", "The higher the value, the more artistic the model's interpretation", "--s 250 for a faithful image, --s 750 for a creative one"],
            ["--chaos", "Variety among the first 4 outputs", "--chaos 30 for more varied suggestions"],
            ["--no", "Removes unwanted elements (negative)", "--no text, watermark, fingers"],
            ["--seed", "Locks the starting point for reproducibility", "Same prompt + same seed = a similar output"],
            ["--quality", "Level of render detail", "--q 2 for more detail, at the cost of more GPU time"],
          ],
        },
        {
          type: "codeBlock",
          title: "A Complete Midjourney Prompt with Every Piece",
          body: `an elderly lighthouse keeper holding a lantern, stormy sea at dusk,
dramatic rim lighting, waves crashing on rocks,
oil painting style, moody palette,
low angle shot --ar 3:2 --stylize 400 --no seagulls`,
        },
        {
          type: "heading",
          text: "Three Tools, Three Personalities",
        },
        {
          type: "table",
          headers: ["Tool", "Personality", "Prompting tip"],
          rows: [
            ["Midjourney", "Artistic and cinematic, with multiple outputs", "Formula + parameters; English, descriptive, and compact"],
            ["DALL-E (ChatGPT)", "Instruction-following and easy to converse with", "You can write in plain, conversational language and refine in chat; set aspect ratios from within the chat"],
            ["Stable Diffusion", "Deep technical control, open source", "Has a separate Negative Prompt field + word weighting with parentheses and numbers"],
          ],
        },
        {
          type: "callout",
          variant: "tip",
          title: "The Professional Cycle: Generate, Review, Refine",
          body: "Midjourney's guides recommend a standard cycle: generate 4 outputs → pick the best → refine by changing one piece of the prompt (light, style, or camera) → repeat until you reach the image you want. Changing \"everything at once\" costs you control; always change just one piece.",
        },
        {
          type: "callout",
          variant: "warning",
          title: "Broken Hands, Garbled Text",
          body: "Image models have a long-standing weakness with biological details (fingers) and with rendering text inside an image. Prevention: keep the number of subjects low, state explicitly in the prompt what must not appear (--no extra fingers, text), and add any text separately during final editing.",
        },
      ],
      quiz: [
        {
          q: "Which aspect ratio is right for a horizontal YouTube thumbnail?",
          options: ["--ar 9:16", "--ar 16:9", "--ar 1:1", "--seed 100"],
          answer: 1,
          explanation:
            "Video thumbnails are horizontal; 16:9 is the standard for horizontal viewing.",
        },
        {
          q: "How does --stylize 750 differ from --stylize 100?",
          options: [
            "There is no difference",
            "It gives the model a freer, more artistic interpretation",
            "It makes the image sharper",
            "It increases the number of outputs",
          ],
          answer: 1,
          explanation:
            "A high stylize value means the model takes bolder artistic liberties beyond what you wrote; for output that stays faithful to the prompt, use a lower value.",
        },
        {
          q: "Which tool supports the Negative Prompt as a standalone field?",
          options: [
            "Only Midjourney",
            "Stable Diffusion",
            "None of them",
            "All of them, in the same way",
          ],
          answer: 1,
          explanation:
            "Stable Diffusion has a dedicated Negative Prompt field; Midjourney uses the --no parameter, and DALL-E does not offer one directly.",
        },
      ],
    },
  ],
};
