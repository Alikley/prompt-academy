import type { CourseModule } from "../../types";

export const moduleImage: CourseModule = {
  slug: "image",
  title: "پرامپت‌نویسی برای طراحی تصویر",
  description:
    "فرمول پرامپت تصویری، سبک‌ها و نورپردازی، دوربین و پارامترهای Midjourney و DALL-E؛ برای خروجی‌های خیره‌کننده.",
  icon: "Image",
  gradient: "from-pink-500 to-rose-500",
  lessons: [
    {
      slug: "image-formula",
      title: "فرمول پرامپت تصویری",
      excerpt:
        "ساختار [موضوع + عمل + صحنه + نور + سبک + دوربین + پارامتر] که همه‌ی راهنماهای Midjourney و DALL-E روی آن توافق دارند.",
      minutes: 10,
      sections: [
        {
          type: "text",
          paragraphs: [
            "پرامپت تصویری با پرامپت متنی فرق دارد: اینجا خروجی یک تصویر است و مدل باید «سینماچی‌وار» دستور بگیرد. اگر در پرامپت متنی ابهام، جواب کلی می‌شد، در پرامپت تصویری ابهام یعنی تصویری که هیچ‌کدام از آن چیزهایی که در ذهن داشتید نیست.",
            "تمام راهنماهای حرفه‌ای (از دوره‌های Midjourney تا مقالات AppliedAIHub و Promptizy) تقریباً به یک فرمول می‌رسند. ما نسخه‌ی کاملش را چنین خلاصه می‌کنیم:",
          ],
        },
        {
          type: "codeBlock",
          title: "فرمول استاندارد پرامپت تصویری",
          body: `[موضوع اصلی] + [عمل/ژست] + [صحنه/محیط] + [نور و هوا] + [سبک/مدیوم] + [دوربین/زاویه] + [پارامترها]

مثال:
a young woman reading a book, sitting by a rainy cafe window,
soft golden hour light, shallow depth of field,
cozy cinematic photography style, 85mm lens, --ar 3:2`,
        },
        {
          type: "heading",
          text: "قطعه‌به‌قطعه فرمول",
        },
        {
          type: "table",
          headers: ["قطعه", "نمونه‌ها", "اگر ننویسیم؟"],
          rows: [
            ["موضوع", "a fox, an old fisherman, a cyberpunk city", "مدل خودش انتخاب می‌کند؛ نتیجه تصادفی"],
            ["عمل/ژست", "running, holding a lantern, mid-jump", "سوژه‌ها خشک و بی‌روح می‌شوند"],
            ["صحنه", "in a snowy forest, neon-lit alley, desert at dusk", "پس‌زمینه‌ی بی‌ربط"],
            ["نور و هوا", "golden hour, moonlight, studio softbox", "نورِ بی‌تصمیم و حس صحنه‌ی نامشخص"],
            ["سبک/مدیوم", "oil painting, 3D render, anime, photo", "مدیوم جابه‌جا می‌شود؛ نتیجه‌ی ناگهانی"],
            ["دوربین", "85mm portrait, macro, aerial view", "زاویه‌ی پیش‌فرض و خسته‌کننده"],
            ["پارامترها", "--ar 16:9, --no text, quality", "سایز و جزئیات تصویر کنترل نمی‌شود"],
          ],
        },
        {
          type: "comparison",
          title: "قبل و بعد: یک گربه (همان یک موضوع، دو دنیای متفاوت)",
          bad: {
            title: "پرامپت مبهم",
            body: "«یه گربه‌ی خفن بساز»",
          },
          good: {
            title: "پرامپت فرمول‌دار",
            body: "a fluffy orange cat wearing a tiny scarf, sleeping on a wooden windowsill, warm afternoon sunlight streaming in, soft bokeh background, cozy watercolor illustration style, --ar 4:5",
          },
          note: "دقت کنید مدل‌های تصویری با انگلیسی بهترین نتیجه را می‌دهند؛ Midjourney و Stable Diffusion فارسی را ضعیف می‌فهمند. اگر انگلیسی‌تان روان نیست، متن فارسی را از خود چت‌بات‌ها ترجمه کنید، بعد استفاده کنید.",
        },
        {
          type: "callout",
          variant: "tip",
          title: "قاعده‌ی کلمه‌های کلیدی",
          body: "پرامپت تصویری طولانی‌تر، معمولاً بهتر است؛ اما کلمه‌ها باید «توصیفی» باشند نه فضا ساز. به‌جای «خیلی زیبا و خفن» بنویسید «cinematic, dramatic rim light, ultra detailed». صفت‌های گویا جای ژست و توصیف سبک را می‌گیرند.",
        },
        {
          type: "heading",
          text: "مثال Negative Prompt چیست؟",
        },
        {
          type: "text",
          paragraphs: [
            "در ابزارهایی که پشتیبانی می‌کنند (Stable Diffusion و Midjourney با پارامتر --no) می‌گویید چه چیزهایی در تصویر نباشد: --no text, watermark, blurry, extra fingers. DALL-E پارامتر negative ندارد؛ در عوض همان چیزها را با توصیف مثبت معکوس بنویسید و تصویر «بدون متن و شفاف» را توصیف کنید.",
          ],
        },
      ],
      quiz: [
        {
          q: "در پرامپت تصویری، ابهام چه نتیجه‌ای می‌دهد؟",
          options: [
            "مدل از ما سؤال می‌کند",
            "تصویری تصادفی و دور از تصور ذهنی ما",
            "هیچ؛ مدل خودش بهترین را انتخاب می‌کند",
            "خطا می‌دهد",
          ],
          answer: 1,
          explanation:
            "مدل تصویری نمی‌تواند بازخورد بگیرد یا سؤال بپرسد؛ هرچه نگویید، خودش انتخاب می‌کند و نتیجه تصادفی می‌شود.",
        },
        {
          q: "کدام یک سبک/مدیوم (Medium) محسوب می‌شود؟",
          options: [
            "golden hour",
            "oil painting style",
            "85mm lens",
            "--ar 16:9",
          ],
          answer: 1,
          explanation:
            "مدیوم یعنی جنس هنری تصویر: نقاشی رنگ‌روغن، عکس، رندر سه‌بعدی، انیمه و... .",
        },
        {
          q: "پرامپت تصویری را بهتر است به چه زبانی بنویسیم؟",
          options: [
            "فارسی؛ همه‌ی مدل‌ها یکسان هستند",
            "انگلیسی، چون مدل‌های تصویری با انگلیسی بهترین نتیجه را می‌دهند",
            "عربی",
            "فرقی ندارد",
          ],
          answer: 1,
          explanation:
            "مدل‌های تصویری عمدتاً با توصیف‌های انگلیسی آموزش دیده‌اند؛ می‌توانید از خود چت‌بات‌ها برای ترجمه کمک بگیرید.",
        },
      ],
    },
    {
      slug: "styles-lighting-camera",
      title: "سبک‌ها، نورپردازی و دوربین",
      excerpt:
        "واژگان حرفه‌ای تصویرسازی: از oil painting تا 3D render، از golden hour تا rim light، از ماکرو تا نمای هوایی.",
      minutes: 9,
        sections: [
        {
          type: "text",
          paragraphs: [
            "تفاوت پرامپت‌نویس مبتدی و حرفه‌ای در تصویرسازی، «دایره‌ی واژگان» است. وقتی نام دقیق سبک، نور و لنز را بدانید، با همان تعداد کلمات، کنترل چند برابر می‌کنید. این سه جدول را مثل جعبه‌ابزار داشته باشید.",
          ],
        },
        {
          type: "heading",
          text: "۱) سبک‌ها و مدیوم‌ها",
        },
        {
          type: "table",
          headers: ["سبک", "برای چه کاری؟", "کلمه‌ی کلیدی"],
          rows: [
            ["عکس‌گونه", "واقع‌گرایی و پرتره", "photorealistic, DSLR photo, 8k"],
            ["رنگ‌روغن", "مضامین کلاسیک و حس نقاشی", "oil painting, textured brush strokes"],
            ["آبرنگ", "طراحی ملایم و کودکانه", "watercolor, soft washes"],
            ["انیمه/مانگا", "کاراکترهای ایده‌آل‌ساز", "anime style, manga art"],
            ["رندر سه‌بعدی", "محصولات و فضاهای معماری", "3D render, octane render, blender"],
            ["سایبرپانک", "شهر آینده و نئون", "cyberpunk, neon-lit, futuristic"],
            ["پیکسل‌آرت", "بازی‌های رترو", "pixel art, 16-bit"],
            ["مینیمال", "لوگو و پوستر", "minimalist, flat design, negative space"],
          ],
        },
        {
          type: "heading",
          text: "۲) نورپردازی — قلب حس تصویر",
        },
        {
          type: "table",
          headers: ["نور", "حس و حال", "نمونه پرامپت"],
          rows: [
            ["Golden hour", "گرم و احساسی (غروب/طلوع)", "warm golden hour sunlight"],
            ["Blue hour", "سرد و آرام (بعد غروب)", "soft blue hour twilight"],
            ["استودیو", "تمیز و تجاری", "studio softbox lighting, seamless backdrop"],
            ["نئون", "شهر شب و سایه‌روشن", "neon rim light, reflections on wet street"],
            ["Rim light", "دراماتیک و کنتور دور جسم", "dramatic rim lighting, dark background"],
            ["Volumetric", "مه و شعاع نور", "volumetric god rays through fog"],
            ["شمع", "گرمای صمیمی", "candlelight, warm glow"],
          ],
        },
        {
          type: "callout",
          variant: "info",
          title: "نور، ارزان‌ترین ابزار جذابیت",
          body: "اگر یک قطعه از فرمول را فقط بتوانید بهبود بدهید تا تصویر متفاوت شود، آن قطعه نور است. دو پرامپت با یک موضوع و سبک یکسان، فقط با تغییر نور، دو حس کاملاً متفاوت می‌دهند.",
        },
        {
          type: "heading",
          text: "۳) دوربین و زاویه",
        },
        {
          type: "list",
          items: [
            "85mm lens, shallow depth of field — پرتره با پس‌زمینه‌ی محو (بوکه)",
            "macro, extreme detail — دنیای ریز و جزئیات بالا",
            "wide-angle 16mm — منظره و فضای وسیع",
            "aerial view / drone shot — نمای هوایی",
            "low angle shot — حس عظمت سوژه",
            "top-down flat lay — آرایش محصول روی میز",
            "fisheye, tilt-shift, double exposure — افکت‌های خلاقانه",
          ],
        },
        {
          type: "heading",
          text: "ترکیب: یک موضوع، سه دنیا",
        },
        {
          type: "codeBlock",
          title: "همان «قهوه روی میز» در سه سبک",
          body: `1) عکاسی تجاری:
a cup of coffee on a wooden table, steam rising,
warm morning sunlight from window, shallow depth of field,
commercial photography, 85mm lens

2) نقاشی:
a cozy coffee cup on a rustic table,
soft watercolor washes, warm palette, storybook illustration

3) سایبرپانک:
a neon-lit coffee stand in rainy Tokyo alley,
reflections on wet asphalt, purple and cyan neon, cinematic`,
        },
        {
          type: "text",
          paragraphs: [
            "یک تمرین بهاری: موضوع ثابت را نگه دارید و هر بار فقط یکی از سه قطعه‌ی سبک/نور/دوربین را عوض کنید تا اثر هر کلمه را با چشم ببینید. بهترین راه یادگیری همین «تغییر تک‌متغیر» است.",
          ],
        },
      ],
      quiz: [
        {
          q: "برای یک پرتره با پس‌زمینه‌ی محو، کدام کلمه‌ها را می‌گویید؟",
          options: [
            "macro, extreme detail",
            "85mm lens, shallow depth of field, bokeh",
            "aerial view, drone shot",
            "pixel art, 16-bit",
          ],
          answer: 1,
          explanation:
            "لنز پرتره ۸۵ میلی‌متر + عمق میدان کم، همان ترکیب کلاسیک پرتره با بوکه است.",
        },
        {
          q: "کدام قطعه بیشترین تأثیر را بر «حس و حال» تصویر دارد؟",
          options: ["پارامترها", "نورپردازی", "نسبت تصویر", "رزولوشن"],
          answer: 1,
          explanation:
            "نور همان چیزی است که حالت صحنه را می‌سازد؛ از گرمای golden hour تا درام rim light.",
        },
        {
          q: "«top-down flat lay» چه نوع دیدی می‌دهد؟",
          options: [
            "نمای هوایی مستقیم از بالا، مناسب معرفی محصول",
            "نمای زیر آب",
            "زوم روی جزئیات",
            "نمای از پایین به بالا",
          ],
          answer: 0,
          explanation:
            "Flat lay چیدمان دیده از بالای سر است؛ استاندارد معرفی محصولات و مینیمال‌ها.",
        },
      ],
    },
    {
      slug: "tool-parameters",
      title: "پارامترهای ابزارها: Midjourney، DALL-E و Stable Diffusion",
      excerpt:
        "پارامترهای فنی مثل --ar و --stylize و --no در Midjourney، تفاوت ابزارها و Negative Prompt.",
      minutes: 9,
      sections: [
        {
          type: "text",
          paragraphs: [
            "پرامپت خوب به فرمول می‌رسد؛ خروجی کنترل‌شده به «پارامترها». هر ابزار پارامترهای خودش را دارد. این درس پرمصرف‌ترین پارامترهای Midjourney را می‌دهد و تفاوت سه ابزار اصلی را روشن می‌کند.",
          ],
        },
        {
          type: "heading",
          text: "پارامترهای مهم Midjourney",
        },
        {
          type: "table",
          headers: ["پارامتر", "چه می‌کند؟", "مثال"],
          rows: [
            ["--ar", "نسبت تصویر (aspect ratio)", "--ar 16:9 برای کاور، --ar 9:16 برای استوری"],
            ["--stylize (یا --s)", "هرچه بالاتر، تفسیر هنری‌تر مدل", "--s 250 برای تصویر دقیق، --s 750 برای خلاقانه"],
            ["--chaos", "تنوع بین ۴ خروجی اولیه", "--chaos 30 پیشنهادهای متنوع‌تر"],
            ["--no", "حذف چیزهای ناخواسته (negative)", "--no text, watermark, fingers"],
            ["--seed", "ثابت نگه‌داشتن نقطه‌ی شروع برای تکرارپذیری", "همان پرامپت + همان seed = خروجی مشابه"],
            ["--quality", "جزئیات رندر", "--q 2 برای جزئیات بیشتر، کوانتومِ مصرف بیشتر"],
          ],
        },
        {
          type: "codeBlock",
          title: "یک پرامپت کامل Midjourney با همه‌ی قطعه‌ها",
          body: `an elderly lighthouse keeper holding a lantern, stormy sea at dusk,
dramatic rim lighting, waves crashing on rocks,
oil painting style, moody palette,
low angle shot --ar 3:2 --stylize 400 --no seagulls`,
        },
        {
          type: "heading",
          text: "سه ابزار، سه شخصیت",
        },
        {
          type: "table",
          headers: ["ابزار", "شخصیت", "نکته‌ی پرامپتش"],
          rows: [
            ["Midjourney", "هنری و سینمایی، خروجی چندگانه", "فرمول + پارامترها؛ انگلیسی، توصیفی و فشرده"],
            ["DALL-E (ChatGPT)", "پیرو دستور و ساده برای مکالمه", "می‌توانید فارسی/گفتاری بنویسید و ریفاین کنید؛ نسبت‌ها را از داخل چت تنظیم کنید"],
            ["Stable Diffusion", "کنترل فنی بالا، متن‌باز", "Negative Prompt جدا دارد + وزن کلمات با پرانتز و عدد"],
          ],
        },
        {
          type: "callout",
          variant: "tip",
          title: "چرخه‌ی حرفه‌ای: تولید، بازخورد، ریفاین",
          body: "راهنماهای Midjourney یک چرخه‌ی استاندارد توصیه می‌کنند: ۴ خروجی بگیر → بهترین را انتخاب → با تغییر یک قطعه در پرامپت (نور، سبک، دوربین) ریفاین کن → تکرار کن تا به تصویر دلخواه برسی. تغییر «همه‌چیز با هم» کنترل را از دست می‌دهد؛ همیشه یک قطعه را عوض کنید.",
        },
        {
          type: "callout",
          variant: "warning",
          title: "دست‌های ناقص، متن‌های خراب",
          body: "مدل‌های تصویری در جزئیات بیولوژیک (انگشت‌ها) و نوشتن متن داخل تصویر ضعف تاریخی دارند. پیشگیری: تعداد سوژه را کم نگه دارید، در پرامپت صریح بنویسید چه چیزهایی نباشد (--no extra fingers, text) و در ویرایش نهایی، متن را جدا اضافه کنید.",
        },
      ],
      quiz: [
        {
          q: "برای یک کاور یوتیوب افقی کدام نسبت تصویر مناسب است؟",
          options: ["--ar 9:16", "--ar 16:9", "--ar 1:1", "--seed 100"],
          answer: 1,
          explanation: "کاور ویدیو افقی است؛ 16:9 استاندارد نمایش افقی است.",
        },
        {
          q: "--stylize 750 نسبت به --stylize 100 چه تفاوتی دارد؟",
          options: [
            "هیچ تفاوتی ندارد",
            "تفسیر هنری و آزادانه‌تری به مدل می‌دهد",
            "عکس را شارپ‌تر می‌کند",
            "تعداد خروجی را بیشتر می‌کند",
          ],
          answer: 1,
          explanation:
            "Stylize بالا یعنی مدل جسورانه‌تر از آنچه نوشته، هنری‌سازی می‌کند؛ برای دقتِ وفادار به پرامپت عدد پایین‌تر.",
        },
        {
          q: "کدام ابزار Negative Prompt را به شکل یک فیلد مستقل پشتیبانی می‌کند؟",
          options: ["فقط Midjourney", "Stable Diffusion", "هیچ‌کدام", "همه یک شکل"],
          answer: 1,
          explanation:
            "Stable Diffusion فیلد Negative Prompt جدا دارد؛ Midjourney از پارامتر --no استفاده می‌کند و DALL-E آن را مستقیم ندارد.",
        },
      ],
    },
  ],
};
