import type { LocalizedText } from "@/types/content";

/**
 * The two free, open-source Android apps the `/support` page features.
 *
 * Editorial copy lives here as `LocalizedText` bags (same pattern as `orbits.ts`)
 * because it is long-form product prose, not UI chrome. Persian is the voice of
 * record — informal, first-person, warm — mirroring the apps' own onboarding.
 *
 * Store links are intentionally `status: "soon"` with no URL: the apps launch on
 * Iranian stores first. Until the real URLs exist the card renders a labelled
 * "coming soon" button instead of a dead link. GitHub stays live as the source.
 *
 * `shots[].src` points at a file under `public/apps/`. An empty string renders a
 * sized placeholder slot (the screenshots are still being captured).
 */

export type StoreName = "bazaar" | "myket" | "github";

export interface AppStoreLink {
  store: StoreName;
  /** undefined when `status` is "soon" — renders a disabled "coming soon" chip. */
  url?: string;
  status: "live" | "soon";
}

export interface AppShot {
  /** Filename under `public/apps/`, e.g. `hawraa-home.webp`. "" → placeholder. */
  src: string;
  caption: LocalizedText;
}

export interface AppEntry {
  id: "hawraa" | "hearpath";
  /** CSS custom property holding the card accent colour. */
  accentVar: string;
  name: LocalizedText;
  /** Display name in the app's own script (always shown as the wordmark). */
  wordmark: string;
  /** Logo file under `public/apps/` for non-vector marks. */
  logo?: string;
  tagline: LocalizedText;
  summary: LocalizedText;
  features: LocalizedText[];
  github: string;
  stores: AppStoreLink[];
  shots: AppShot[];
}

export const APPS: readonly AppEntry[] = [
  {
    id: "hawraa",
    accentVar: "--saffron",
    name: { fa: "حوراء", en: "Hawraa", ar: "حوراء" },
    wordmark: "حوراء",
    tagline: {
      fa: "قرآن کریم؛ نفیس و حرفه‌ای",
      en: "The Noble Quran — fine, considered, professional",
      ar: "القرآن الكريم؛ نفيسٌ ومهني",
    },
    summary: {
      fa: "حوراء یک مصحف کامل برای همهٔ پلتفرم‌هاست؛ فعلاً برای اندروید نوشته و منتشر شده. با وسواس و دقت به جزئیات برنامه‌نویسی شده تا خواندن قرآن روی گوشی هم زیبا باشه هم دقیق. قلم‌ها را حرف‌به‌حرف ویرایش کردیم تا اعراب و نشانه‌ها سرِ جای خودشون باشن، توی اپ چیدمان صفحه و قاب بندی آیات و ترجمه‌ها با اصول طراحی مدرن سازگار شدن، الگوها و ایده‌های جدیدی توش پیاده‌سازی شده تا تجربه‌ی خوب و تازه از قرآن داشته باشید.",
      en: "Hawraa is a complete mushaf made for every platform; for now it is written and released for Android. It is built with obsessive care for the details, so that reading the Quran on your phone is as beautiful as it is exact. We edited the fonts letter by letter so the diacritics and pause marks sit exactly where they belong. Inside the app, the page layout and the framing of verses and translations follow modern design principles, and new reading patterns and ideas are built in to give you a good, fresh way to experience the Quran.",
      ar: "حوراء مصحفٌ كاملٌ صُمّم لكلّ المنصّات؛ كتب ونُشر حتّى الآن لأندرويد. برمجناه بدقّةٍ وتوسوسٍ في التفاصيل ليقرأ المرء القرآن على هاتفه بجمالٍ وإحكام معًا. حرّرنا الحروف حرفًا حرفًا حتى تستقرّ التشكيلات وعلامات الوقف مواضعها. أمّا داخل التطبيق فقد صُمّم ترتيب الصفحة وتأطير الآيات والترجمات وفق مبادئ التصميم الحديثة، ونُفِّذت فيه أنماطٌ وأفكارٌ جديدة لتمنحك تجربةً طيّبةً ومغايرة مع القرآن.",
    },
    features: [
      {
        fa: "شش قلم عثمانی ویرایش‌شده، با رنگ جداگانه برای حروف، اعراب و حالات وقف",
        en: "Six edited Uthmani fonts, with separate colours for letters, diacritics and pause marks",
        ar: "ستّة أقلام عثمانية محرّرة، بألوانٍ منفصلة للحروف والتشكيل وعلامات الوقف",
      },
      {
        fa: "الگوهای قرائت: چند ترجمه و تفسیر و تلاوت، هم‌زمان در یک صفحه",
        en: "Reading recipes: several translations, commentaries and recitations together on one screen",
        ar: "أنماط تلاوة: عدّة ترجماتٍ وتفسيراتٍ وتلاواتٍ في صفحةٍ واحدة",
      },
      {
        fa: "نقشۀ یکپارچۀ سوره‌ها و جزءها با جست‌وجوی هوشمند («۵۳:۱۲»، «جزء ۵»، «نجم ۱۴»)",
        en: "One integrated map of surahs and juz, with smart search (“53:12”, “juz 5”, “Najm 14”)",
        ar: "خريطةٌ موحّدة للسور والأجزاء مع بحثٍ ذكيّ («٥٣:١٢»، «الجزء ٥»، «نجم ١٤»)",
      },
      {
        fa: "پخش‌کنندۀ تمام‌صفحه، صدای محیطی و تاریخچۀ مطالعه همگام‌شده با سرور",
        en: "A full-screen player, ambient sound, and a reading history synced with the server",
        ar: "مشغّلٌ بملء الشاشة، وصوتٌ محيطي، وسجلّ قراءةٍ يتزامن مع الخادم",
      },
    ],
    github: "https://github.com/hemedani/hawra",
    stores: [
      { store: "bazaar", status: "soon" },
      { store: "myket", status: "soon" },
      { store: "github", url: "https://github.com/hemedani/hawra", status: "live" },
    ],
    shots: [
      { src: "hawraa-home.webp", caption: { fa: "صفحۀ خانه", en: "The home screen", ar: "الشاشة الرئيسية" } },
      { src: "hawraa-selection.webp", caption: { fa: "خواندن با انتخاب‌گر الگوی شناور روی آیه", en: "Reading with the floating recipe picker over a verse", ar: "القراءة مع منتقي الأنماط العائم فوق آية" } },
      { src: "hawraa-player.webp", caption: { fa: "پخش‌کنندۀ تمام‌صفحه", en: "The full-screen player", ar: "المشغّل بملء الشاشة" } },
    ],
  },
  {
    id: "hearpath",
    accentVar: "--turquoise",
    name: { fa: "hearPath", en: "hearPath", ar: "hearPath" },
    wordmark: "hearPath",
    logo: "hearpath.png",
    tagline: {
      fa: "کتاب صوتی، حرفه‌ای و هوشمند",
      en: "Audiobooks — professional and intelligent",
      ar: "كتبٌ صوتية، احترافيةٌ وذكية",
    },
    summary: {
      fa: "ایدهٔ این اپ وقتی شکل گرفت که کلی سخنرانی و کتاب صوتی داشتم و نمی‌توانستم با نظمی که دوست دارم گوششان بدهم؛ پس هرچه بقیهٔ نرم‌افزارها کم داشتند جمع کردم تا یک اپ درست، پایدار و دقیق برای گوش دادن به کتاب، پادکست و سخنرانی داشته باشیم.",
      en: "The idea for this app took shape when I had piles of lectures and audiobooks I couldn't listen to in the orderly way I like. So I gathered everything the other apps were missing, to build one proper, stable and precise app for listening to books, podcasts and lectures.",
      ar: "وُلدت فكرة هذا التطبيق حين تكدّست لديّ محاضراتٌ وكتبٌ صوتية لم أستطع الاستماع إليها بالنظام الذي أحبّ؛ فجمعتُ كلَّ ما افتقرت إليه التطبيقات الأخرى ليكون لدينا تطبيقٌ سويٌّ، ثابتٌ ودقيقٌ للاستماع إلى الكتب والبودكاست والمحاضرات.",
    },
    features: [
      {
        fa: "پخش فایل‌های محلی، پادکست و کتاب صوتی — همه در یک کتابخانه",
        en: "Play local files, podcasts and audiobooks — all in one library",
        ar: "تشغيل الملفات المحلية والبودكاست والكتب الصوتية — في مكتبةٍ واحدة",
      },
      {
        fa: "ثبت تاریخچۀ پخش با هر بار پخش و توقف یک صدا (همگام‌سازی‌شده با سرور)",
        en: "Playback history logged on every play and pause (synced with the server)",
        ar: "تسجيل سجلّ الاستماع عند كلّ تشغيلٍ وإيقاف (متزامن مع الخادم)",
      },
      {
        fa: "کانال‌های ساختۀ مردم و منابع آزاد در اینترنت: پادکست و کتاب صوتی مستقل، سخنرانی و…",
        en: "People-made channels and open sources across the web: independent podcasts and audiobooks, lectures, and more",
        ar: "قنواتٌ من صنع الناس ومصادر حرّة على الإنترنت: بودكاست وكتبٌ صوتية مستقلّة، ومحاضرات، وغيرها",
      },
      {
        fa: "امکان خلاصه‌برداری صوتی و متنی، بهبود صدا و… با هوش مصنوعی",
        en: "Audio and text summarization, sound enhancement and more — with AI",
        ar: "إمكانية التلخيص الصوتي والنصّي، وتحسين الصوت، وغير ذلك — بالذكاء الاصطناعي",
      },
    ],
    github: "https://github.com/hemedani/pejvak",
    stores: [
      { store: "bazaar", status: "soon" },
      { store: "myket", status: "soon" },
      { store: "github", url: "https://github.com/hemedani/pejvak", status: "live" },
    ],
    shots: [
      { src: "hearpath-library.webp", caption: { fa: "کتابخانۀ صوتی و پوشه‌ها", en: "The audio library and folders", ar: "المكتبة الصوتية والمجلّدات" } },
      { src: "hearpath-player.webp", caption: { fa: "پخش‌کنندۀ تمام‌صفحه", en: "The full-screen player", ar: "المشغّل بملء الشاشة" } },
      { src: "hearpath-discover.webp", caption: { fa: "کاوش کانال‌ها", en: "Discovering channels", ar: "تصفّح القنوات" } },
    ],
  },
];

export type { LocalizedText };
