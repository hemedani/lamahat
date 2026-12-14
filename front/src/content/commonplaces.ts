import type { LocalizedText } from "@/types/content";

export type CommonplaceKind = "ayah" | "verse" | "proof" | "code";

export interface CommonplaceItem {
  id: CommonplaceKind;
  /** Localized tab label. */
  label: LocalizedText;
  /** Localized source / attribution. */
  source: LocalizedText;
  /** Original text — kept in its own script/direction. */
  text: string;
  textDir: "rtl" | "ltr";
  /** Localized short reflection. */
  note: LocalizedText;
  /** Optional secondary line (translation or gloss), direction-locked. */
  gloss?: string;
  glossDir?: "rtl" | "ltr";
}

/**
 * The Commonplace Deck — four fragments from the owner's reading life.
 * Each fragment is shown in its original language and direction; only the
 * framing labels and reflections follow the UI locale.
 */
export const COMMONPLACES: readonly CommonplaceItem[] = [
  {
    id: "ayah",
    label: { fa: "آیه", en: "Ayah", ar: "آية" },
    source: {
      fa: "سورهٔ بقره، ۲:۳۱",
      en: "Al-Baqarah, 2:31",
      ar: "سورة البقرة، ٢:٣١",
    },
    text: "وَعَلَّمَ آدَمَ الْأَسْمَاءَ كُلَّهَا ثُمَّ عَرَضَهُمْ عَلَى الْمَلَائِكَةِ فَقَالَ أَنبِئُونِي بِأَسْمَاءِ هَٰؤُلَاءِ إِن كُنتُمْ صَادِقِينَ",
    textDir: "rtl",
    note: {
      fa: "نامیدن، نخستین صورتِ دانستن است؛ و بازشناختنِ نام‌ها، نخستین آزمونِ صدق.",
      en: "Naming is the first form of knowing; and the bearing of names is the first test of truth.",
      ar: "التسمية أوّل صور المعرفة، وحمل الأسماء أوّل اختبارٍ للصدق.",
    },
  },
  {
    id: "verse",
    label: { fa: "شعر", en: "Verse", ar: "بيت" },
    source: {
      fa: "مثنوی، دفتر اول — مولانا",
      en: "Masnavi, Book I — Rumi",
      ar: "المثنوي، الدفتر الأول — الرومي",
    },
    text: "هر کسی از ظن خود شد یار من\nاز درون من نجست اسرار من",
    textDir: "rtl",
    gloss: "Everyone became my friend from their own guess; none sought the secrets within me.",
    glossDir: "ltr",
    note: {
      fa: "هر خوانش، آینه‌ای است که خواننده با خود می‌آورد؛ شعر، جایی است که این آینه‌ها روبه‌روی هم می‌ایستند.",
      en: "Every reading is a mirror the reader brings along; poetry is where those mirrors stand face to face.",
      ar: "كلّ قراءةٍ مرآةٌ يحملها القارئ معه؛ والشعر موقفٌ تتقابل فيه المرايا.",
    },
  },
  {
    id: "proof",
    label: { fa: "برهان", en: "Proof", ar: "برهان" },
    source: {
      fa: "کانتور، ۱۸۹۱",
      en: "Cantor, 1891",
      ar: "كانتور، ١٨٩١",
    },
    text: "|𝒫(S)| > |S|",
    textDir: "ltr",
    gloss: "For every set S, its power set is strictly larger than S itself.",
    glossDir: "ltr",
    note: {
      fa: "هیچ فهرستی از همهٔ امکان‌ها کامل نیست؛ همیشه زیرمجموعه‌ای هست که در فهرست نیامده است.",
      en: "No list can exhaust every possibility; there is always a subset that the list has left out.",
      ar: "لا قائمةَ تستنفد كلّ الإمكانات؛ ثمّة دائمًا مجموعةٌ جزئية غابت عن القائمة.",
    },
  },
  {
    id: "code",
    label: { fa: "کد", en: "Code", ar: "كود" },
    source: {
      fa: "لسان · دنو",
      en: "Lesan · Deno",
      ar: "لسان · دينو",
    },
    text: 'const glimpse = model("glimpse", {\n  slug: string(),\n  body: localizedText,\n});',
    textDir: "ltr",
    gloss: "A schema is a promise about what can be said.",
    glossDir: "ltr",
    note: {
      fa: "طرحواره فقط فهرست فیلدها نیست؛ وعده‌ای است دربارهٔ اینکه چه چیزی می‌تواند وجود داشته باشد.",
      en: "A schema is not merely a list of fields; it is a promise about what is allowed to exist.",
      ar: "المخطّط ليس قائمة حقولٍ فحسب؛ إنه وعدٌ بما يُسمح له أن يوجد.",
    },
  },
];
