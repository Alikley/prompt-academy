import type { CourseModule } from "../../types";

export const moduleJava: CourseModule = {
  slug: "coding-java",
  title: "پرامپت‌نویسی برای Java",
  description:
    "پرامپت‌هایی که Java مدرن تولید می‌کنند: پین کردن JDK، ابزار build و فریم‌ورک، records، Optional و streamها — به‌علاوه‌ی قالب‌های Spring Boot، JUnit 5 و ریفکتور.",
  icon: "Coffee",
  gradient: "from-orange-600 to-red-500",
  lessons: [
    {
      slug: "java-essentials",
      title: "پرامپت‌نویسی برای Java — اصول پایه",
      excerpt:
        "نسخه‌ی JDK، ابزار build، فریم‌ورک و null-safety: چهار پینی که یک کلاس ساده‌ی Java را به کد production-grade تبدیل می‌کنند.",
      minutes: 10,
      sections: [
        {
          type: "text",
          paragraphs: [
            "Java تقریباً سه دهه قدمت دارد و مدل‌ها با کمال میل روی همه‌ی این بازه میانگین می‌گیرند. بدون قید، جواب‌هایی با طعم Java 8 می‌گیرید: زنجیره‌های StringBuilder، فراخوانی‌های Optional.get()، JavaBean‌های mutable و javadocهایی به سبک ۲۰۰۵. پرامپت باید بگوید شما در کدام دهه — و با کدام ابزار build — زندگی می‌کنید.",
            "Java مدرن (17/21 LTS) با records، sealed typeها، pattern matching و virtual threadها می‌آید. اگر پرامپت چیزی نگوید، مدل نمی‌تواند بداند این قابلیت‌ها در دسترس‌اند؛ اگر پرامپت JDK 21 + Spring Boot 3 + Gradle را پین کند، جواب‌ها بلافاصله عوض می‌شوند.",
          ],
        },
        {
          type: "table",
          headers: ["قطعه", "در Java یعنی", "نمونه‌ی خط برای پرامپت شما"],
          rows: [
            ["نسخه‌ی JDK", "کدام قابلیت‌های زبانی مجاز است", "«هدف: JDK 21. از records، interfaceهای sealed و pattern matching جایی که می‌خورند استفاده کن.»"],
            ["ابزار build", "قراردادهای وابستگی و بسته‌بندی", "«Gradle 8 با Kotlin DSL» یا «Maven، Java 21 toolchain»."],
            ["فریم‌ورک", "اکوسیستمی که کد باید به آن وصل شود", "«Spring Boot 3.4، Spring Data JPA، اعتبارسنجی با jakarta.*»"],
            ["Null-safety", "نبودِ مقدار چگونه مدل می‌شود", "«هیچ‌وقت null برنگردان؛ در مرزها از Optional استفاده کن؛ روی ورودی نامعتبر سریع fail کن.»"],
            ["تغییرناپذیری", "اشیاء mutable در برابر value object", "«value typeها به شکل records؛ بدون setter؛ collectionها با List.of / Stream.toList().»"],
            ["تست", "فریم‌ورک و عمق", "«JUnit 5 + AssertJ + Mockito؛ به ازای هر رفتار یک کلاس تست، بدون @SpringBootTest برای یونیت‌های خالص.»"],
          ],
        },
        {
          type: "comparison",
          title: "قبل و بعد: سرویس لاگین",
          bad: {
            title: "پرامپت ژنریک",
            body: "«یک سرویس لاگین Java بنویس.»",
          },
          good: {
            title: "پرامپت مهندسی‌شده",
            body: `تو یک مهندس ارشد Java هستی.

استک: JDK 21، Spring Boot 3.4، Spring Security، JPA. ابزار build: Maven.

وظیفه: LoginService را با تنها یک متد پیاده‌سازی کن
  Result login(LoginRequest request)
که:
1. کاربر را با ایمیل پیدا کند (interface مربوط به repository در ادامه آمده)
2. رمز را با hash ذخیره‌شده مقایسه کند
3. در شکست، یک Result با کد خطا برگرداند — هیچ‌وقت null و هیچ‌وقت exception برای کنترل جریان

قیدها:
- LoginRequest یک record است؛ هیچ setterی در هیچ کجا expose نکن
- فقط در مرز repository از Optional استفاده کن؛ زنجیره‌ی .get() نساز
- بدون فیلد static قابل‌تغییر؛ کلاس باید thread-safe باشد
- annotationهای jakarta.validation روی record مربوط به request

قالب: ۲ بلاک کد — سرویس و record — به‌علاوه‌ی یک یادداشت کوتاه درباره‌ی اینکه چرا record را به class ترجیح دادی.`,
          },
          note: "ببینید قیدها چقدر از فضای طراحی Java را می‌بندند: null در برابر Optional، تغییرپذیری، thread-safety و اعتبارسنجی همه پین می‌شوند. آزادی باقی‌مانده‌ی مدل خرجِ مسئله‌ی واقعی شما می‌شود.",
        },
        {
          type: "callout",
          variant: "tip",
          title: "برای گرفتن value objectها records را بخواهید",
          body: "پربازده‌ترین خطِ یک پرامپت Java مدرن این است: «value typeها را به شکل records مدل کن؛ بدون JavaBeanهایی با getter و setter». این خط مدل را از عادت‌های ۲۰ ساله‌ی کلاس‌های mutable دور می‌کند و به‌سمت حامل‌های داده‌ی تغییرناپذیر می‌برد — کد کمتر، باگ کمتر و equals/hashCode بهتر، مجانی.",
        },
        {
          type: "heading",
          text: "بگویید از چه legacy‌ای می‌گریزید",
        },
        {
          type: "text",
          paragraphs: [
            "اگر مدل باید با کد موجود هم‌خوان باشد، نشانش بدهید. یک کلاس نماینده از کد موجود را paste کنید و بگویید: «با قراردادهای این پروژه هم‌خوان شو — Lombok، بدون Optional از guava، importهای javax» — یا برعکس: «این پروژه در حال مهاجرت از javax به jakarta است؛ jakarta را ترجیح بده». دستورهای سازگاری با legacy هم قید پرامپت‌اند؛ و تفاوت بین کدی که کامپایل می‌شود و کدی که مهاجرتی را شروع می‌کند که شما نخواسته‌اید، دقیقاً همین‌جاست.",
          ],
        },
      ],
      quiz: [
        {
          q: "وقتی پرامپت Java نسخه‌ی JDK را پین نمی‌کند، معمولاً چه اتفاقی می‌افتد؟",
          options: [
            "مدل کد مستقل از پلتفرم می‌نویسد",
            "به‌سمت Java قدیمی‌تر متمایل می‌شود و از قابلیت‌های مدرنی مثل records دوری می‌کند",
            "خودش به‌طور خودکار JDK 21 را انتخاب می‌کند",
            "هیچ — نسخه از قیدهای دیگر شما استنباط می‌شود",
          ],
          answer: 1,
          explanation:
            "بدون نسخه، مدل امن بازی می‌کند و به کفِ مشترک عقب‌نشینی می‌کند؛ که در عمل یعنی سبک پرحرفِ قبل از Java 17.",
        },
        {
          q: "چرا «فقط در مرز repository» از Optional بخواهیم؟",
          options: [
            "چون Optional داخل سرویس‌ها deprecated است",
            "چون زنجیره‌ی بی‌حدِ Optional الگو را همه‌جا پخش می‌کند و جریان کنترل را پنهان می‌کند",
            "چون کد را سریع‌تر می‌کند",
            "چون Spring آن را الزامی می‌کند",
          ],
          answer: 1,
          explanation:
            "Optional واژگانِ مرزی برای «نبودِ مقدار» است؛ استفاده‌ی بیش‌ازحد از آن به‌عنوان جایگزین همگانیِ null منطق را مبهم می‌کند. محدود کردنش در پرامپت، طراحی را رک نگه می‌دارد.",
        },
        {
          q: "کدام خط پرامپت، تغییرناپذیری را در Java بهترین شکل بیان می‌کند؟",
          options: [
            "«همه‌جا از final استفاده کن»",
            "«value typeها را به شکل records مدل کن؛ بدون setter؛ collectionها با List.of / Stream.toList()»",
            "«از interfaceها دوری کن»",
            "«برای همه‌ی فیلدها getter بنویس»",
          ],
          answer: 1,
          explanation:
            "records به‌علاوه‌ی factoryهای تغییرناپذیرِ collection، قید را مشخص بیان می‌کنند — مدل می‌تواند بدون ساخت قاعده‌های خودش از آن تبعیت کند.",
        },
      ],
    },
    {
      slug: "java-templates",
      title: "قالب‌های Java که می‌توانید دوباره استفاده کنید",
      excerpt:
        "قالب‌های پرامپت آماده برای یک سرویس REST با Spring Boot، یک مجموعه‌ی تست JUnit 5 و یک پاسِ ریفکتور امن روی کد legacy.",
      minutes: 9,
      sections: [
        {
          type: "text",
          paragraphs: [
            "سه قالب زیر بیشترِ گفتگوهای Java با مدل‌های هوش مصنوعی را پوشش می‌دهند: یک endpoint از REST درست کنید، تستش کنید، بعد چیزی را که از قبل دارید تمیز کنید. براکت‌ها را پر کنید، قیدها را نگه دارید و خروجی‌ای انتظار داشته باشید که واقعاً قابل merge باشد.",
          ],
        },
        {
          type: "heading",
          text: "۱) سرویس REST با Spring Boot",
        },
        {
          type: "codeBlock",
          title: "قالب — endpoint از REST",
          body: `تو یک مهندس ارشد Java هستی.

استک: JDK 21، Spring Boot 3.4، Spring Data JPA، jakarta.validation. ابزار build: Maven.

وظیفه: یک REST controller + service برای [منبع، مثلاً «فاکتورها»]:
1. POST /api/v1/[resource] — اعتبارسنجی کن (در شکست 400 همراه با خطاهای فیلد برگردان)، بساز، 201 + Location برگردان
2. GET /api/v1/[resource]/{id} — 200 یا 404
3. GET /api/v1/[resource] — صفحه‌بندی‌شده (پارامترهای page/size، حداکثر اندازه ۱۰۰)

قیدها:
- در مرز API از DTOهای record استفاده کن؛ هیچ‌وقت entityها را expose نکن
- @Transactional فقط در لایه‌ی service
- exception handler سراسری، exceptionهای دامنه را به status codeها نگاشت کند
- بدون منطق کسب‌وکار در controllerها

قالب: ۴ بلاک کد — DTOهای record، controller، service، exception handler.`,
        },
        {
          type: "heading",
          text: "۲) تست‌های JUnit 5",
        },
        {
          type: "codeBlock",
          title: "قالب — مجموعه‌ی تست",
          body: `تو یک مهندس تست در تیمی با Java 21 هستی.

این کلاس را تست کن: [سرویس/کلاس را paste کن]

الزامات:
- JUnit 5، assertionهای AssertJ، Mockito با @ExtendWith(MockitoExtension.class)
- ساختار Given/When/Then؛ نام متدها چیزی مثل should_reject_blank_email()
- پوشش: موفقیت، شکست اعتبارسنجی، خالی‌بودن نتیجه در repository، exception غیرمنتظره
- بدون static mock، بدون Spring context — یونیت‌تست خالص

قالب: یک فایل تست کامل. بعد هر تستی را که با راه‌اندازی integration اضافه می‌کردی فهرست کن.`,
        },
        {
          type: "heading",
          text: "۳) پاسِ ریفکتور روی کد legacy",
        },
        {
          type: "codeBlock",
          title: "قالب — ریفکتور امن",
          body: `داری یک کلاس Java قدیمی را بدون تغییر رفتارش ریفکتور می‌کنی.

استک: JDK 21، [نسخه‌ی JUnit]، بدون Lombok در ماژول هدف.

این کلاس را ریفکتور کن: [کد را paste کن]

اولویت‌ها، به ترتیب:
1. متدها را جدا کن؛ متدهای همه‌کاره‌ی خداگونه را حذف کن
2. state قابل‌تغییر را با پارامتر و مقدار برگشتی جایگزین کن
3. الگوهای پرحرف را فقط جایی که خوانایی بهتر می‌شود به Java مدرن (records، streamها، var) ارتقا بده
4. کد مرده و بلاک‌های کامنت‌شده را حذف کن

قیدهای سخت:
- امضاهای API عمومی نباید تغییر کنند
- بدون وابستگی جدید
- رفتار عیناً یکسان — بگو چه چیزی این را اثبات می‌کند (تست‌هایی که می‌نوشتی)

قالب: کلاس ریفکتورشده، بعد جدولی از تغییرات با یک دلیل یک‌خطی برای هر کدام.`,
        },
        {
          type: "callout",
          variant: "info",
          title: "چرا «بدون Lombok» یا «Lombok مجاز» باید در پرامپت بیاید",
          body: "Lombok تعریف «Java خوب» را عوض می‌کند: builderها و @Data تولیدشده در برابر recordهای صریح. تیم‌ها دقیقاً به همین دلیل سرش بحث می‌کنند که هر دو سبک رایج‌اند. سیاست Lombok پروژه‌ی خودتان را صریح اعلام کنید — این یکی از رایج‌ترین دلایل «کد مدل با کدبیس ما جور درنمی‌آید» است.",
        },
      ],
      quiz: [
        {
          q: "قالب‌ها چرا به‌جای entityها، در مرز API روی DTOهای record پافشاری می‌کنند؟",
          options: [
            "چون entityها را نمی‌توان serialize کرد",
            "برای جدا کردن قرارداد API از persistence و جلوگیری از نمایان‌شدن بیش‌ازحد state داخلی",
            "چون recordها همیشه سریع‌ترند",
            "چون JPA با کلاس‌ها کار نمی‌کند",
          ],
          answer: 1,
          explanation:
            "expose کردن entityها، کلاینت‌ها را به شکل دیتابیس شما گره می‌زند و غافلگیری‌های lazy-loading را دعوت می‌کند؛ DTO از نوع record راه‌حل استاندارد است.",
        },
        {
          q: "در قالب ریفکتور، چرا هم اولویت‌ها را فهرست می‌کنیم هم قیدهای سخت را؟",
          options: [
            "تا جواب طولانی‌تر شود",
            "چون «این را ریفکتور کن» مبهم است؛ اولویت‌ها تلاش را هدایت می‌کنند و قیدها رفتار را محافظت می‌کنند",
            "چون مدل‌ها بدون این‌ها نمی‌توانند Java بخوانند",
            "فقط برای انطباق قانونی",
          ],
          answer: 1,
          explanation:
            "ریفکتور بازیِ trade-off است. اولویت‌ها به مدل می‌گویند آزادی‌اش را کجا خرج کند؛ قیدهای سخت مشخص می‌کنند چه چیزی هرگز نباید تکان بخورد.",
        },
        {
          q: "قالب تست با ممنوع کردن static mock و Spring context چه چیزی را الزامی می‌کند؟",
          options: [
            "تست‌های سریع‌تری که یونیت واقعی می‌مانند — مدل آن‌وقت طراحی را حول interfaceها و injection می‌چیند",
            "وگرنه mock کردن beanهای Spring غیرممکن است",
            "یک سیاست شرکتی",
            "هیچ، یک سلیقه‌ی سبکی است",
          ],
          answer: 0,
          explanation:
            "ممنوع کردن ماشین‌آلات سنگین، طراحی مبتنی بر dependency injection را تحمیل می‌کند — همان چیزی که اساساً کد legacy را تست‌پذیر می‌کند.",
        },
      ],
    },
  ],
};
