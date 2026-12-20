import type { CourseModule } from "../../types";

export const moduleNextjs: CourseModule = {
  slug: "coding-nextjs",
  title: "پرامپت‌نویسی برای Next.js",
  description:
    "پرامپت‌هایی برای دوران App Router: Server در برابر Client Componentها، Server Actionها، فرم‌ها با React Hook Form + Zod و یک قالب CRUD تمام‌استک با Prisma.",
  icon: "AppWindow",
  gradient: "from-indigo-500 to-slate-700",
  lessons: [
    {
      slug: "nextjs-essentials",
      title: "پرامپت‌نویسی برای Next.js — اصول پایه",
      excerpt:
        "App Router یا Pages؟ Server Component یا Client Component؟ تصمیم معماری‌ای که مدل هرگز نباید به‌جای شما بگیرد — در پرامپت پینش کنید.",
      minutes: 10,
      sections: [
        {
          type: "text",
          paragraphs: [
            "Next.js جایی است که مدل‌های هوش مصنوعی سخت‌ترین گیرها را می‌کنند، چون خود فریم‌ورک دو معماری داشته است. مدل‌های آموزش‌دیده روی کد قدیمی‌تر با pages/، getServerSideProps و next/head جواب می‌دهند؛ مدلی وقتی پروژه‌ی شما هنوز روی Pages است با App Router جواب می‌دهد — یا برعکس. بنابراین مهم‌ترین خطِ هر پرامپت Next.js این است: «این پروژه از App Router استفاده می‌کند (Next.js 15/16). از pages/، getServerSideProps یا _app استفاده نکن.»",
            "پین معماری دوم، مرز Server/Client است. Server Componentها روی سرور رندر می‌شوند و می‌توانند مستقیم روی داده await بزنند؛ Client Componentها صاحب تعامل و hookها هستند. مدل باید بداند شما کدام را می‌خواهید و مرزِ \"use client\" کجا نشسته — وگرنه یک fetch داده‌ی async داخل یک Client Component یا یک useState داخل یک Server Component به شما می‌دهد و هیچ‌چیز کار نمی‌کند.",
          ],
        },
        {
          type: "table",
          headers: ["قطعه", "در Next.js یعنی", "نمونه‌ی خط برای پرامپت شما"],
          rows: [
            ["Router", "کدام معماری، کدام APIها", "«App Router، Next.js 16. بدون pages/، getServerSideProps یا next/head.»"],
            ["نوع کامپوننت", "مرز Server در برابر Client", "«این کامپوننت یک Server Component است — بدون useState/useEffect؛ fetch با async/await.»"],
            ["لایه‌ی داده", "داده چطور خوانده/نوشته می‌شود", "«Prisma ORM + Postgres؛ خواندن در RSC، تغییرها از طریق Server Actionها.»"],
            ["استایل", "قراردادهای کلاس", "«Tailwind CSS v4؛ propertyهای منطقی (ps/pe، start/end) برای پشتیبانی RTL.»"],
            ["فرم‌ها", "استک سمت کلاینت", "«Client Component با react-hook-form + zod؛ submit یک Server Action را صدا می‌زند.»"],
            ["خطاها", "قرارداد UX", "«مرزهای error.tsx + not-found.tsx؛ Server Actionها آبجکت‌های Result تایپ‌دار برمی‌گردانند.»"],
          ],
        },
        {
          type: "comparison",
          title: "قبل و بعد: فرم تنظیمات",
          bad: {
            title: "پرامپت ژنریک",
            body: "«یک صفحه‌ی تنظیمات در Next.js بساز که با یک فرم، پروفایل کاربر را به‌روز کند.»",
          },
          good: {
            title: "پرامپت مهندسی‌شده",
            body: `تو یک مهندس ارشد Next.js هستی.

استک: Next.js 16، App Router، TypeScript، Tailwind، Prisma + SQLite، react-hook-form + zod.

وظیفه: یک صفحه‌ی /settings که نام نمایشی و تمِ کاربر لاگین‌شده را به‌روز کند:
1. page.tsx — Server Component: مقدارهای فعلی را با Prisma می‌خواند و <SettingsForm initial={...}> را رندر می‌کند
2. settings-form.tsx — "use client": react-hook-form + zod (name: ۲ تا ۶۰ کاراکتر، theme: enum)، خطاهای inline را نشان می‌دهد، به Server Action یعنی updateProfile ارسال می‌کند
3. actions.ts — "use server" updateProfile: سمت سرور دوباره با zod اعتبارسنجی کن، prisma update بزن، revalidatePath("/settings") را صدا بزن، { ok: true } یا { error: string } برگردان

قیدها:
- Server Action ورودی را دوباره اعتبارسنجی می‌کند — هرگز به اعتبارسنجیِ تنها سمت کلاینت اعتماد نکن
- بدون useState برای state فرم؛ خود فرم صاحبش است
- همه‌ی labelها ترجمه شوند؛ بدون رشته‌های هاردکدی که من نخواسته‌ام

قالب: ۳ بلاک کد (page.tsx، settings-form.tsx، actions.ts)، کامل و قابل‌اجرا.`,
          },
          note: "پرامپت کل معماری را از قبل تعیین می‌کند — هر فایل یک وظیفه‌ی روشن دارد، قرارداد اعتبارسنجی در دو طرف صریح است، و آزادی مدل صرف پیاده‌سازی می‌شود، نه رولتِ معماری.",
        },
        {
          type: "callout",
          variant: "tip",
          title: "یک جمله که ساعت‌ها را نجات می‌دهد",
          body: "«هر جواب را با گفتن اینکه کدام فایل‌ها Server Component و کدام‌ها Client Component هستند شروع کن.» ساده به نظر می‌رسد، اما مدل را وادار می‌کند قبل از نوشتن کد مرز را حل کند — و اشتباه‌های مرزی منبع شماره‌ی یکِ جواب‌های خراب Next.js هستند.",
        },
        {
          type: "heading",
          text: "واقعیت‌های React 19 / Next 16",
        },
        {
          type: "list",
          items: [
            "propها حالا promiseاند: params و searchParams به‌صورت Promise<...> می‌رسند — روی آن‌ها await بزنید (یا از React.use() استفاده کنید).",
            "fetch داده در RSC زندگی می‌کند: fetch به‌طور پیش‌فرض مطابق تنظیمات هر route segment کش می‌شود — در صورت نیاز revalidate را صریح تنظیم کنید.",
            "متادیتا از Metadata API می‌آید (generateMetadata / export const metadata)، هرگز از next/head.",
            "برای streaming از loading.tsx و Suspense استفاده کنید؛ حالت‌های skeleton به مرزِ سرور تعلق دارند.",
          ],
        },
      ],
      quiz: [
        {
          q: "چرا هر پرامپت Next.js باید معماری router را پین کند؟",
          options: [
            "چون App Router همیشه بهتر است",
            "چون مدل‌های آموزش‌دیده روی کد قدیمی ممکن است برای پروژه‌ی App Router با pages/، getServerSideProps و _app جواب بدهند",
            "برای کوچک‌تر شدن bundle",
            "چون router فقط روی نام‌گذاری پوشه‌ها اثر دارد",
          ],
          answer: 1,
          explanation:
            "Next.js دو معماری با قراردادهای ناسازگار دارد. بدون پین، مدل آن‌ها را قاطی می‌کند — کدی که درست به نظر می‌رسد و هرگز اجرا نمی‌شود.",
        },
        {
          q: "چرا پرامپت فرم تنظیمات zod را در هر دو جا — فرم کلاینت و Server Action — می‌گذارد؟",
          options: [
            "برای دو برابر کردن سرعت اعتبارسنجی",
            "چون اعتبارسنجی سمت کلاینت UX است و اعتبارسنجی مجدد سمت سرور مرز امنیتی",
            "چون react-hook-form دوبار به آن نیاز دارد",
            "تکراری است؛ یک طرف کافی است",
          ],
          answer: 1,
          explanation:
            "اعتبارسنجی کلاینت تجربه را بهتر می‌کند؛ Server Action اعتبارسنجی می‌کند چون هر چیزی که از شبکه می‌رسد باید دوباره بررسی شود.",
        },
        {
          q: "در App Router نسخه‌ی Next 16، params چگونه به کامپوننت صفحه می‌رسد؟",
          options: [
            "به‌صورت آبجکت ساده، مثل Next 13",
            "به‌صورت Promise<params> که باید await شود (یا با React.use باز شود)",
            "از طریق getServerSideProps",
            "از طریق window.location",
          ],
          answer: 1,
          explanation:
            "از زمان چرخش به سمت APIهای async درخواست، propهای صفحه مثل params/searchParams وعده (Promise) هستند؛ پرامپت‌ها باید این را ذکر کنند تا مدل الگوهای دسترسی sync ننویسد.",
        },
      ],
    },
    {
      slug: "nextjs-templates",
      title: "قالب‌های Next.js که می‌توانید دوباره استفاده کنید",
      excerpt:
        "یک قالب CRUD تمام‌استک (Prisma + Server Actionها + RHF/zod)، یک قالب API-route و یک پرامپت چک‌لیست برای بازبینی کد تولیدشده.",
      minutes: 9,
      sections: [
        {
          type: "text",
          paragraphs: [
            "در ادامه قالبی آمده که بیشترِ درخواست‌های ویژگی در Next.js را پوشش می‌دهد — یک resource از CRUD با فرم کلاینت — به‌علاوه‌ی یک route از API برای مواردی که یک endpoint ساده HTTP ابزار درست است. براکت‌ها را پر کنید و قیدها را نگه دارید.",
          ],
        },
        {
          type: "heading",
          text: "۱) ویژگی CRUD تمام‌استک",
        },
        {
          type: "codeBlock",
          title: "قالب — CRUD با Server Actionها",
          body: `تو یک مهندس ارشد Next.js هستی.

استک: Next.js 16 App Router، TypeScript strict، Tailwind v4، Prisma (مدل [Resource] وجود دارد)، react-hook-form + zod، Postgres.

وظیفه: CRUD کامل برای [resource] در /dashboard/[resource]:
1. app/dashboard/[resource]/page.tsx — Server Component: لیست با prisma، جدول را رندر می‌کند + <DeleteButton id>
2. app/dashboard/[resource]/new/page.tsx + edit/[id]/page.tsx — صفحه‌های سروری که داده را لود می‌کنند و <[Resource]Form> را رندر می‌کنند
3. components/[resource]-form.tsx — "use client"، RHF + zod، ارسال → اکشن upsert[Resource]، در موفقیت router.push + router.refresh
4. app/dashboard/[resource]/actions.ts — "use server": create، update، remove — هر کدام دوباره با zod اعتبارسنجی می‌کند، prisma را صدا می‌زند، revalidatePath، نتیجه‌ی تایپ‌دار برمی‌گرداند

قیدها:
- همه‌ی writeها دست Server Actionها است؛ بدون fetch() به routeهای خودم
- Delete تأیید می‌خواهد؛ اکشن در شکست { ok: false, error } برمی‌گرداند — برای جریان UX هرگز throw نمی‌کند
- بدون any، بدون non-null assertion

قالب: ۴ بلاک کد با مسیر فایل‌ها به‌شکل کامنت.`,
        },
        {
          type: "heading",
          text: "۲) Route Handler (API)",
        },
        {
          type: "codeBlock",
          title: "قالب — route handler",
          body: `تو یک مهندس ارشد Next.js هستی.

استک: Next.js 16 App Router، TypeScript.

وظیفه: app/api/[resource]/route.ts که GET (لیست، صفحه‌بندی‌شده) و POST (ساخت) را expose کند:
1. پارامترهای search را با یک helper تایپ‌دار parse کن؛ اندازه‌ی صفحه را حداکثر ۱۰۰ بگیر
2. بدنه‌ی POST را با zod اعتبارسنجی کن؛ در شکست 400 همراه با نگاشت خطا-فیلد برگردان
3. در موفقیت 201 + آبجکت ساخته‌شده برگردان؛ 500 از طریق یک try/catch واحد
4. گارد نشست با یک helper به نام requireUser() که در نبودِ نشست 401 برگرداند

قیدها:
- فقط NextResponse استاندارد؛ بدون helperهای به سبک Express
- داخل handler لاگ درخواست نکن

قالب: یک فایل route کامل + اسکیمای zod.`,
        },
        {
          type: "heading",
          text: "۳) پرامپت ریویو برای کد تولیدشده",
        },
        {
          type: "codeBlock",
          title: "قالب — پاس ریویو",
          body: `نقش یک Tech Lead سخت‌گیر Next.js را بازی کن که این ویژگی تولیدشده را قبل از merge ریویو می‌کند.

ریویو: [فایل‌های تولیدشده را paste کن]

به‌شکل جدول بررسی کن و جواب بده (مشکل | شدت | فیکس):
1. درستی مرز server/client — هیچ hookی در RSC، هیچ رازی در کد کلاینت
2. همه‌ی ورودی‌ها در نقطه‌ی ورود به سرور دوباره اعتبارسنجی شوند
3. مسیرهای خطا: پوشش error.tsx، نتیجه‌های تایپ‌دار اکشن
4. استفاده از Prisma: بدون N+1، تراکنش در جای لازم
5. بهداشت bundle: "use client" تا جای ممکن پایین در درخت

با این پایان بده: approve / request changes + ۳ مشکل اصلی.`,
        },
        {
          type: "callout",
          variant: "info",
          title: "چرا یک پاسِ ریویو باید در جریان کارتان باشد",
          body: "بهترین الگوی پرامپت‌نویسی Next.js دو مرحله‌ای است: تولید با قالب CRUD، بعد اجرای قالب ریویو روی نتیجه. پاس دوم به‌طور مطمئن نشت مرز، revalidation جاافتاده و اعتماد سمت کلاینت را پیدا می‌کند — همان دسته از مسئله‌ها که هر ریویوئر انسانی دنبالشان می‌گردد، ولی همین موقع که context هنوز داخل پنجره است.",
        },
      ],
      quiz: [
        {
          q: "قالب‌ها چرا اصرار دارند «همه‌ی writeها دست Server Actionها است؛ بدون fetch() به routeهای خودم»؟",
          options: [
            "چون fetch در Next 16 deprecated است",
            "چون fetch زدن به خودِمان یک hop شبکه اضافه می‌کند، به URL مطلق نیاز دارد و auth را دوباره پیاده می‌کند؛ Server Actionها مسیر اصولیِ نوشتن‌اند",
            "چون فرم‌ها را سریع‌تر می‌کند",
            "چون GET نمی‌تواند بنویسد",
          ],
          answer: 1,
          explanation:
            "صدا زدن routeهای API خودتان از کد کلاینت، یک anti-pattern رایج در پروژه‌های App Router است؛ Server Actionها کل آن رفت‌وبرگشت را جمع می‌کنند.",
        },
        {
          q: "چرا \"use client\" را تا حد ممکن پایین در درخت نگه می‌داریم؟",
          options: [
            "چون یک قانون lint بدون اثر است",
            "چون هر فایلی که بالای این directive است به کلاینت می‌رود — JS کمتر در bundle، و کدهای فقط-سرورِ بیشتر فقط روی سرور می‌مانند",
            "چون Tailwind آن را الزامی می‌کند",
            "فقط برای جلوگیری از hydration",
          ],
          answer: 1,
          explanation:
            "این directive یک مرز را مشخص می‌کند: هر چیزی که از آن به بعد import شود کد کلاینت می‌شود. هل دادنش به سمت برگ‌ها، bundle و سطح حمله را کوچک نگه می‌دارد.",
        },
        {
          q: "الگوی دومرحله‌ایِ «اول تولید، بعد ریویو» چه فایده‌ای دارد؟",
          options: [
            "طول خروجی را دو برابر می‌کند",
            "یک پاسِ هدفمند دوم، نشت مرز و اعتبارسنجی‌های جاافتاده‌ای را که پاس تولید از قلم انداخته می‌گیرد",
            "مدل‌ها به درخواست‌های تک‌مرحله‌ای جواب رد می‌دهند",
            "جایگزین یونیت‌تست‌ها می‌شود",
          ],
          answer: 1,
          explanation:
            "ریویو کاری متفاوت از تولید است؛ جدا پرامپت کردنشان جریان کار واقعی را بازتاب می‌دهد و باگ‌های متفاوتی را به‌طور مطمئن آشکار می‌کند.",
        },
      ],
    },
  ],
};
