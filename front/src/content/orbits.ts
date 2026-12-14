import type { Locale } from "@/i18n/routing";
import type { GlimpseTag, LocalizedText, Orbit, OrbitSlug } from "@/types/content";

/**
 * The five orbits of Lamahat. Order is intentional: it drives the Atlas layout,
 * filter chips, and numbering.
 */
export const ORBITS: readonly Orbit[] = [
  {
    slug: "quran",
    numeral: "I",
    accentVar: "--orbit-quran",
    glyph: "shamse",
    name: { fa: "وحی", en: "Revelation", ar: "الوحي" },
    short: {
      fa: "خواندنِ متن، فروتنیِ فهم",
      en: "Reading the text, humbling the reading",
      ar: "قراءة النص وتواضع الفهم",
    },
    description: {
      fa: "تأمل در قرآن به‌عنوان متنی که پیش از تفسیر ما هست؛ دربارهٔ معنا، هرمنوتیک و حدود خوانش.",
      en: "Reflections on the Quran as a text that precedes our interpretation — meaning, hermeneutics, and the limits of reading.",
      ar: "تأمّلات في القرآن كنصٍ يسبق تأويلنا — المعنى والتأويل وحدود القراءة.",
    },
  },
  {
    slug: "poetry",
    numeral: "II",
    accentVar: "--orbit-poetry",
    glyph: "reed",
    name: { fa: "شعر", en: "Poetry", ar: "الشعر" },
    short: {
      fa: "نی، آتش، و آنچه ترجمه نمی‌شود",
      en: "The reed, the fire, and the untranslatable",
      ar: "القصبة والنار وما لا يُترجَم",
    },
    description: {
      fa: "از مولانا و حافظ تا زبان معاصر؛ شعر جایی است که معنا پیش از استدلال رخ می‌دهد.",
      en: "From Rumi and Hafez to the contemporary tongue — poetry is where meaning happens before argument.",
      ar: "من الرومي والحافظ إلى اللغة المعاصرة — حيث يحدث المعنى قبل البرهان.",
    },
  },
  {
    slug: "mathematics",
    numeral: "III",
    accentVar: "--orbit-mathematics",
    glyph: "compass",
    name: { fa: "ریاضیات", en: "Mathematics", ar: "الرياضيات" },
    short: {
      fa: "برهان، بی‌نهایت، و مرزهای صورت",
      en: "Proof, infinity, and the edges of form",
      ar: "البرهان واللانهاية وحدود الصورة",
    },
    description: {
      fa: "زیباییِ ساختار و محدودیتِ صورت؛ از قطر کانتور تا ناتمامیِ گودل و پیوندشان با هوش مصنوعی.",
      en: "The beauty of structure and the limits of form — from Cantor's diagonal to Gödelian incompleteness, and what they say about intelligence.",
      ar: "جمال البنية وحدود الصورة — من قُطر كانتور إلى عدم اكتمال غودل وعلاقتهما بالذكاء.",
    },
  },
  {
    slug: "ai-philosophy",
    numeral: "IV",
    accentVar: "--orbit-ai",
    glyph: "lamp",
    name: { fa: "فلسفهٔ هوش مصنوعی", en: "AI Philosophy", ar: "فلسفة الذكاء الاصطناعي" },
    short: {
      fa: "ذهن، معنا، و مسئولیتِ ماشین",
      en: "Mind, meaning, and the responsibility of machines",
      ar: "العقل والمعنى ومسؤولية الآلة",
    },
    description: {
      fa: "پرسش‌های بنیادین دربارهٔ فهم، قصد، آگاهی و اینکه یک ماشینِ سخنگو دقیقاً چه چیزی دارد.",
      en: "Foundational questions about understanding, intention, consciousness, and what a speaking machine actually has.",
      ar: "أسئلة تأسيسية عن الفهم والقصد والوعي وما تملكه الآلة المتكلّمة فعلًا.",
    },
  },
  {
    slug: "programming",
    numeral: "V",
    accentVar: "--orbit-code",
    glyph: "braces",
    name: { fa: "برنامه‌نویسی", en: "Programming", ar: "البرمجة" },
    short: {
      fa: "کد به‌مثابهٔ متن و اخلاقِ ساختار",
      en: "Code as text and the ethics of structure",
      ar: "الكود كنص وأخلاقيات البنية",
    },
    description: {
      fa: "دربارهٔ لسان، طراحی زبان، تایپ‌ها و اینکه هر طرحواره یک وعدهٔ هستی‌شناختی است.",
      en: "On Lesan, language design, types, and the idea that every schema is an ontological promise.",
      ar: "عن لسان وتصميم اللغات والأنماط وفكرة أن كل مخطط وعدٌ وجودي.",
    },
  },
];

const ORBIT_BY_SLUG = new Map<string, Orbit>(ORBITS.map((orbit) => [orbit.slug, orbit]));

export const DEFAULT_ORBIT: Orbit = ORBIT_BY_SLUG.get("ai-philosophy") as Orbit;

export function isOrbitSlug(value: string): value is OrbitSlug {
  return ORBIT_BY_SLUG.has(value);
}

/** Resolve an orbit, accepting backend category slugs and readable variants. */
export function orbitFor(slug: string | undefined | null): Orbit {
  if (!slug) return DEFAULT_ORBIT;
  const normalized = slug.trim().toLowerCase();
  const direct = ORBIT_BY_SLUG.get(normalized);
  if (direct) return direct;

  const aliases: Record<string, OrbitSlug> = {
    quran: "quran",
    revelation: "quran",
    scripture: "quran",
    poetry: "poetry",
    poem: "poetry",
    literature: "poetry",
    mathematics: "mathematics",
    math: "mathematics",
    maths: "mathematics",
    algorithm: "mathematics",
    algorithms: "mathematics",
    "ai-philosophy": "ai-philosophy",
    ai: "ai-philosophy",
    philosophy: "ai-philosophy",
    "philosophy-of-ai": "ai-philosophy",
    programming: "programming",
    code: "programming",
    lesan: "programming",
    engineering: "programming",
  };
  const alias = aliases[normalized];
  return alias ? (ORBIT_BY_SLUG.get(alias) as Orbit) : DEFAULT_ORBIT;
}

/** Pick a localized field with a deterministic fallback chain. */
export function pickLocalized(
  text: LocalizedText | undefined,
  locale: Locale,
  fallback: Locale = "fa",
): string {
  if (!text) return "";
  const order: Locale[] = [locale, fallback, "fa", "en", "ar"];
  for (const key of order) {
    const value = text[key];
    if (typeof value === "string" && value.trim().length > 0) return value;
  }
  return "";
}

/** Resolve localized text while reporting whether it fell back to another language. */
export function resolveLocalized(
  text: LocalizedText | undefined,
  locale: Locale,
  fallback: Locale = "fa",
): { value: string; translated: boolean } {
  if (!text) return { value: "", translated: false };
  const direct = text[locale];
  if (typeof direct === "string" && direct.trim().length > 0) {
    return { value: direct, translated: false };
  }
  return { value: pickLocalized(text, locale, fallback), translated: true };
}

/** Build tag helpers for the curated content. */
export function tag(slug: string, name: string, color?: string): GlimpseTag {
  return { slug, name, color };
}
