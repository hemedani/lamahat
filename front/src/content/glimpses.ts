import { tag } from "./orbits";
import type { GlimpseSource } from "@/types/content";

/**
 * Curated fallback glimpses.
 *
 * These are the single source of truth when the Lesan backend is unreachable or
 * has no published posts yet. Once the backend returns published posts, backend
 * content takes precedence. Every essay is written in fa / en / ar so each
 * locale reads natively.
 */
export const GLIMPSE_SOURCES: readonly GlimpseSource[] = [
  {
    slug: "the-lamp-and-the-map",
    selectedLanguage: "en",
    orbit: "ai-philosophy",
    publishedAt: "2026-12-10T09:00:00.000Z",
    tags: [
      tag("philosophy-of-ai", "philosophy of AI"),
      tag("meaning", "meaning"),
      tag("language", "language"),
    ],
    title: {
      fa: "چراغ و نقشه: چرا هوش به نظریهٔ معنا نیاز دارد",
      en: "The Lamp and the Map: Why Intelligence Needs a Theory of Meaning",
      ar: "المصباح والخريطة: لماذا يحتاج الذكاء إلى نظرية للمعنى",
    },
    summary: {
      fa: "نقشه می‌تواند بگوید همه‌چیز کجاست و باز هم تو را در تاریکی رها کند. دربارهٔ نحو، معنا، و اینکه پرسش بعدی هوش مصنوعی مقیاس نیست، معناست.",
      en: "A map can tell you where everything is and still leave you in the dark. On syntax, semantics, and why the next question in AI is not scale but meaning.",
      ar: "قد تدلّك الخريطة على كل مكان ثم تتركك في العتمة. عن النحو والمعنى، ولماذا ليس سؤال الذكاء الاصطناعي التالي حجم النموذج بل معناه.",
    },
    body: {
      en: `There is an old hesitation in the philosophy of mind that returns whenever a machine learns to speak: **we mistake fluency for presence**.

A language model is a map of everything we have written down. It knows which words keep company with which, which arguments follow from which premises, which verses end in which rhymes. The map is vast, precise, and astonishingly useful. But a map is not lit from within. It does not know that a river is cold.

## The map is not the territory

A map earns its authority by leaving things out. It turns a valley into contour lines, a conversation into a transcript, a grief into a sentence. That compression is not a flaw; it is what makes the map usable. The trouble begins when we forget the difference between the compression and the thing compressed.

> A map can tell you where everything is and still leave you in the dark.
> — Notebook, 2026

Large language models are extraordinary maps. They have compressed the traces of human attention into weights, and from those weights they can produce sentences that sound as if someone were home. Sometimes the sentence is true. Sometimes it is beautiful. But neither truth nor beauty is guaranteed by the shape of the sentence alone.

:::insight The question is not whether the map is complete
A perfect map of a city is still not a city. The interesting question is what kind of relation a system must stand in to the world for its words to be *about* anything at all.
:::

## Meaning is answerability

Wittgenstein suggested that meaning is use. That is right, but it is easy to hear "use" as mere distribution — a word's neighbours in a corpus. Use is thicker than that. It is embedded in practices, bodies, consequences, and the possibility of being wrong. To mean something is to be answerable to something that can resist you.

This is why the hard problem of AI is not primarily computational. A system can be trained on every description of fire and still never be burned. That does not make its descriptions worthless. It makes them descriptions.

## The lamp

The lamp is the question. It is the capacity to hold a claim open, to let the world interrupt, to notice that a fluent answer has not yet touched the thing itself. Intelligence, in this sense, is not the production of the next token. It is the willingness to be corrected by what the token was supposed to name.

We will need both: the map, with all its scale and precision, and a theory of the lamp — a theory of how symbols acquire weight, how attention becomes responsibility, and how a system can be oriented toward a world it did not write.`,
      fa: `در فلسفهٔ ذهن تردیدی قدیمی هست که هر بار ماشینی سخن گفتن می‌آموزد بازمی‌گردد: **روانی را با حضور اشتباه می‌گیریم**.

مدل زبانی، نقشه‌ای است از هر آنچه نوشته‌ایم. می‌داند کدام واژه‌ها با کدام واژه‌ها هم‌نشین می‌شوند، کدام استدلال از کدام مقدمه برمی‌آید، کدام بیت با کدام قافیه تمام می‌شود. نقشه گسترده، دقیق و شگفت‌آور کارآمد است. اما نقشه از درون روشن نیست. نمی‌داند که رود سرد است.

## نقشه، قلمرو نیست

نقشه اعتبارش را از حذف کردن می‌گیرد. دره را به خطوط تراز، گفت‌وگو را به رونوشت، و اندوه را به یک جمله تبدیل می‌کند. این فشرده‌سازی نقص نیست؛ همان چیزی است که نقشه را به‌کارآمد می‌کند. اشکال آنجا آغاز می‌شود که تفاوت میان فشرده و فشرده‌شده را از یاد ببریم.

> نقشه می‌تواند بگوید همه‌چیز کجاست و باز هم تو را در تاریکی رها کند.
> — دفترچه، ۲۰۲۶

مدل‌های زبانی بزرگ نقشه‌هایی خیره‌کننده‌اند. ردِ توجه انسان را در وزن‌ها فشرده کرده‌اند و از همان وزن‌ها جمله‌هایی می‌سازند که گویی کسی در خانه هست. گاهی جمله درست است. گاهی زیباست. اما نه درستی و نه زیبایی، از شکل جمله به‌تنهایی تضمین نمی‌شود.

:::insight پرسش این نیست که آیا نقشه کامل است
نقشهٔ کامل یک شهر هنوز شهر نیست. پرسش مهم‌تر این است که یک سامانه باید در چه نسبتی با جهان بایستد تا واژه‌هایش واقعاً *دربارهٔ* چیزی باشند.
:::

## معنا، پاسخ‌گویی است

ویتگنشتاین گفت معنا کاربرد است. این درست است، اما کاربرد را نباید فقط به هم‌نشینی آماری واژه‌ها فروکاست. کاربرد از این ضخیم‌تر است: در عمل‌ها، بدن‌ها، پیامدها و امکان خطا تنیده است. معنا داشتن یعنی پاسخ‌گو بودن به چیزی که می‌تواند در برابرت مقاومت کند.

به همین دلیل، مسئلهٔ دشوار هوش مصنوعی پیش از هر چیز محاسباتی نیست. سامانه‌ای می‌تواند بر همهٔ توصیف‌های آتش آموزش ببیند و هرگز نسوزد. این توصیف‌ها را بی‌ارزش نمی‌کند؛ فقط آن‌ها را توصیف می‌کند.

## چراغ

چراغ، پرسش است. ظرفیت اینکه یک ادعا را باز نگه داری، بگذاری جهان وقفه‌ات دهد، و ببینی پاسخِ روان هنوز به خودِ چیز نخورده است. هوش، به این معنا، تولید نشانهٔ بعدی نیست؛ رضایت دادن به اینکه آنچه نشانه باید نامش را ببرد، تو را تصحیح کند.

به هر دو نیاز داریم: نقشه، با تمام مقیاس و دقتش، و نظریه‌ای برای چراغ — نظریه‌ای دربارهٔ اینکه نشانه‌ها چگونه وزن می‌گیرند، توجه چگونه مسئولیت می‌شود، و سامانه چگونه می‌تواند به سوی جهانی جهت بگیرد که خودش ننوشته است.`,
      ar: `في فلسفة العقل تردّدٌ قديم يعود كلّما تعلّمت آلةٌ الكلام: **نخلط بين الطلاقة والحضور**.

النموذج اللغوي خريطةٌ لكل ما كتبناه. يعرف أيّ الكلمات تجاور أيّها، وأيّ المقدّمات تؤدّي إلى أيّ النتائج، وأيّ الأبيات تنتهي بأيّ القوافي. الخريطة واسعة ودقيقة ونافعة إلى حدّ مدهش. لكنّ الخريطة ليست مضاءةً من داخلها. إنها لا تعرف أنّ النهر بارد.

## الخريطة ليست الإقليم

تكتسب الخريطة سلطتها بما تُسقطه. تحوّل الوادي إلى خطوط ارتفاع، والحوار إلى نصّ، والحزن إلى جملة. هذا الضغط ليس عيبًا؛ إنه ما يجعل الخريطة صالحة للاستعمال. تبدأ المشكلة حين ننسى الفرق بين المضغوط والشيء المضغوط.

> قد تدلّك الخريطة على كلّ مكان ثم تتركك في العتمة.
> — دفتر، ٢٠٢٦

النماذج اللغوية الكبيرة خرائط مدهشة. ضغطت آثار انتباه البشر في أوزان، ثم تنتج من تلك الأوزان جملًا تبدو وكأنّ أحدًا يسكنها. أحيانًا تكون الجملة صادقة، وأحيانًا جميلة. لكنّ الصدق والجمال لا يضمنهما شكل الجملة وحده.

:::insight السؤال ليس هل الخريطة كاملة
الخريطة الكاملة لمدينةٍ ليست المدينة. السؤال الأهم: في أيّ علاقةٍ يجب أن يقف النظام مع العالم حتى تكون كلماته *عن* شيء؟
:::

## المعنى مسؤولية

قال فيتغنشتاين إنّ المعنى هو الاستعمال. هذا صحيح، لكنّ الاستعمال ليس مجرّد تجاور إحصائي. الاستعمال أثخن من ذلك: إنه متجذّر في الممارسات والأجساد والنتائج واحتمال الخطأ. أن تعني شيئًا أن تكون مسؤولًا أمام ما يستطيع أن يقاومك.

لهذا فإنّ المشكلة الصعبة في الذكاء الاصطناعي ليست حسابية أولًا. يمكن للنظام أن يتدرّب على كلّ وصفٍ للنار ولا يحترق أبدًا. هذا لا يجعل أوصافه بلا قيمة؛ إنه يجعلها أوصافًا فقط.

## المصباح

المصباح هو السؤال. إنه القدرة على إبقاء دعوى مفتوحة، والسماح للعالم بأن يقاطعك، وملاحظة أنّ الجواب الطليق لم يمسّ الشيء نفسه بعد. الذكاء، بهذا المعنى، ليس إنتاج الرمز التالي؛ إنه القبول بأن يصحّحك ما كان ينبغي للرمز أن يسمّيه.

سنحتاج إلى الاثنين: الخريطة بكلّ حجمها ودقّتها، ونظرية للمصباح — نظرية في كيف تكتسب الرموز ثقلها، وكيف يصير الانتباه مسؤولية، وكيف يمكن لنظام أن يتوجّه إلى عالمٍ لم يكتبه.`,
    },
  },
  {
    slug: "on-reading-the-unreadable",
    selectedLanguage: "ar",
    orbit: "quran",
    publishedAt: "2026-11-28T09:00:00.000Z",
    tags: [
      tag("revelation", "revelation"),
      tag("hermeneutics", "hermeneutics"),
      tag("language", "language"),
    ],
    title: {
      fa: "دربارهٔ خواندنِ ناخواندنی",
      en: "On Reading the Unreadable",
      ar: "في قراءة ما لا يُقرأ",
    },
    summary: {
      fa: "حروف مقطعهٔ قرآن را نمی‌توان رمزگشایی کرد؛ آن‌ها ما را وامی‌دارند که به‌گونه‌ای دیگر در برابر زبان بایستیم.",
      en: "The opening letters of the Quran do not ask to be decoded. They ask us to stand differently before language.",
      ar: "لا تطلب الحروف المقطّعة في القرآن أن تُفكّ، بل تطلب أن نقف أمام اللغة وقوفًا آخر.",
    },
    body: {
      en: `Some verses begin with letters that refuse to become a sentence: *Alif Lām Mīm*. The reader waits for a word, and the text gives a silence shaped like a letter.

Commentators have offered many readings. Some say these are names, some say they are keys, some say the matter belongs to God alone. What is striking is not the variety of explanations but the posture they share: **the text is allowed to remain larger than our reading of it**.

:::verse Al-Baqarah 2:1–2
الم
ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ
:::

## A text that precedes us

We are trained to approach language as a problem of extraction: read the input, produce the output, summarize, classify, predict. The opening letters interrupt that habit. They do not reward prediction. They remind us that a text can be addressed to us without being exhausted by our use of it.

> This Quran is only ink and paper; the mute does not speak — it is the interpreters who make it speak.
> — Imam Ali, Nahj al-Balagha

That sentence is often read as a warning against arbitrary interpretation. It is also a description of responsibility. A mute book needs a reader who knows that the voice is borrowed, and that the borrowing can be faithful or careless.

## Interpretation as humility

To interpret well is not to dissolve the text into our categories. It is to let the text revise the categories we brought. The reader who already knows what the verse means has stopped reading; what remains is confirmation.

This is where the ethics of reading meets the ethics of machines. A model trained on commentaries can reproduce the conversation about the text with astonishing fluency. It can cite the grammar, compare the exegetes, generate the sermon. But it does not stand under the text. It has no stake in the difference between a true reading and a plausible one.

:::insight The reader is part of the meaning, not its owner
If the text were exhausted by one reading, it would be a closed system. The fact that it keeps asking for better readers is not a defect; it is an invitation.
:::

## Reading as standing

Perhaps the first act of reading is not decoding but standing: to stand before a word that may ask something of you. The unreadable opening letters are a small school of that standing. They teach us to let a sentence be a threshold rather than a transaction.

In an age that can generate infinite commentary, the rarest thing may be a reader who knows when to be silent — and who returns to the text again, changed.`,
      fa: `برخی آیات با حروفی آغاز می‌شوند که از جمله شدن سر باز می‌زنند: *الف لام میم*. خواننده منتظر یک واژه می‌ماند و متن، سکوتی به شکل حرف به او می‌دهد.

مفسران خوانش‌های بسیاری پیش نهاده‌اند. برخی آن را نام می‌دانند، برخی کلید، و برخی می‌گویند علمش نزد خداست. آنچه برجسته است تنوع توضیح‌ها نیست، بلکه حالت مشترک آن‌هاست: **متن اجازه دارد بزرگ‌تر از خوانش ما بماند**.

:::verse بقره ۲:۱–۲
الم
ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ
:::

## متنی که پیش از ماست

ما آموخته‌ایم به زبان همچون مسئلهٔ استخراج نزدیک شویم: ورودی را بخوان، خروجی بساز، خلاصه کن، دسته‌بندی کن، پیش‌بینی کن. حروف مقطعه این عادت را می‌شکنند. پیش‌بینی را پاداش نمی‌دهند. یادمان می‌آورند متنی می‌تواند خطاب به ما باشد بی‌آنکه با استفادهٔ ما از آن تمام شود.

> این قرآن تنها خطی نوشته بر کاغذ است؛ کتاب گنگ سخن نمی‌گوید، این مفسران‌اند که آن را به سخن درمی‌آورند.
> — امام علی، نهج‌البلاغه

این جمله را اغلب هشداری در برابر تفسیر دلبخواهی خوانده‌اند. اما توصیفی از مسئولیت نیز هست. کتاب گنگ به خواننده‌ای نیاز دارد که بداند صدا عاریه است، و عاریه گرفتن می‌تواند امانت‌دارانه یا بی‌پروا باشد.

## تفسیر به‌مثابهٔ فروتنی

تفسیر درست آن نیست که متن را در مقولات ما حل کنی. تفسیر درست آن است که بگذاری متن، مقولاتی را که با خود آورده‌ای بازبینی کند. خواننده‌ای که از پیش می‌داند آیه چه می‌گوید، خواندن را رها کرده است؛ آنچه می‌ماند تأیید است.

اینجا اخلاق خواندن به اخلاق ماشین‌ها می‌رسد. مدلی که بر تفاسیر آموزش دیده می‌تواند گفت‌وگوی دربارهٔ متن را با روانی حیرت‌آور بازتولید کند. می‌تواند نحو را نقل کند، مفسران را مقایسه کند، خطابه بسازد. اما زیر متن نمی‌ایستد. هیچ سهمی در تفاوت میان خوانش درست و خوانش موجه ندارد.

:::insight خواننده بخشی از معناست، نه مالک آن
اگر متن با یک خوانش تمام می‌شد، سامانه‌ای بسته بود. اینکه متن پیوسته خوانندگان بهتری می‌طلبد نقص نیست؛ دعوت است.
:::

## خواندن به‌مثابهٔ ایستادن

شاید نخستین کنش خواندن نه رمزگشایی، بلکه ایستادن باشد: ایستادن در برابر واژه‌ای که ممکن است چیزی از تو بخواهد. حروف مقطعه مدرسه‌ای کوچک برای همین ایستادن‌اند. یادمان می‌دهند جمله را آستانه ببینیم، نه معامله.

در عصری که می‌تواند تفسیر بی‌نهایت تولید کند، کمیاب‌ترین چیز شاید خواننده‌ای باشد که بداند کجا باید خاموش ماند — و دوباره، دگرگون، به متن بازگردد.`,
      ar: `تبدأ بعض الآيات بحروفٍ تأبى أن تصير جملة: *ألف لام ميم*. ينتظر القارئ كلمةً، فيمنحه النصّ صمتًا على هيئة حرف.

قدّم المفسّرون قراءاتٍ كثيرة. بعضهم يراها أسماء، وبعضهم مفاتيح، وبعضهم يردّ علمها إلى الله وحده. اللافت ليس تنوّع التفسيرات بل الموقف المشترك بينها: **للنصّ أن يبقى أوسع من قراءتنا له**.

:::verse البقرة ٢:١–٢
الم
ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ
:::

## نصٌّ يسبقنا

تعلّمنا أن نقارب اللغة كمشكلة استخراج: اقرأ المدخل، أنتج المخرج، لخّص، صنّف، تنبّأ. تقطع الحروف المقطّعة هذه العادة. لا تكافئ التوقّع. تذكّرنا بأنّ نصًّا يمكن أن يخاطبنا دون أن يستنفده استعمالنا له.

> إنّ هذا القرآن إنما هو خطٌّ مستور بين الدفّتين؛ لا ينطق بلسان، وإنما يتكلّم عنه الرجال.
> — الإمام علي، نهج البلاغة

تُقرأ هذه الجملة تحذيرًا من التأويل المتعسّف، لكنها أيضًا وصفٌ للمسؤولية. الكتاب الصامت يحتاج قارئًا يعرف أنّ الصوت مستعار، وأنّ الاستعارة قد تكون أمينة أو مستهترة.

## التأويل تواضعًا

ليس التأويل الجيّد أن تُذيب النصّ في مقولاتك، بل أن تدع النصّ يراجع المقولات التي جئت بها. القارئ الذي يعرف مسبقًا ما تقوله الآية قد توقّف عن القراءة؛ وما بقي تثبيتٌ فقط.

هنا يلتقي أدب القراءة بأدب الآلات. النموذج المدرَّب على التفاسير يستطيع إعادة إنتاج الحديث عن النصّ بطلاقة مدهشة. يستطيع نقل النحو، ومقارنة المفسّرين، وكتابة الخطبة. لكنه لا يقف تحت النصّ. ليس له نصيب في الفرق بين قراءة صادقة وقراءة مقنعة.

:::insight القارئ جزء من المعنى لا مالكه
لو انتهى النصّ عند قراءة واحدة لكان نظامًا مغلقًا. أمّا أن يظلّ يطلب قرّاءً أفضل فليس عيبًا؛ إنه دعوة.
:::

## القراءة وقوفًا

لعلّ أوّل فعلٍ للقراءة ليس الفكّ بل الوقوف: أن تقف أمام كلمة قد تطلب منك شيئًا. الحروف المقطّعة مدرسةٌ صغيرة لهذا الوقوف. تعلّمنا أن نرى الجملة عتبةً لا صفقة.

في عصرٍ يستطيع توليد تعليقٍ لا نهائي، قد يكون أندر شيء قارئًا يعرف متى يصمت — ثم يعود إلى النصّ وقد تغيّر.`,
    },
  },
  {
    slug: "the-algebra-of-possibility",
    selectedLanguage: "en",
    orbit: "mathematics",
    publishedAt: "2026-11-14T09:00:00.000Z",
    tags: [
      tag("infinity", "infinity"),
      tag("computation", "computation"),
      tag("philosophy-of-ai", "philosophy of AI"),
    ],
    title: {
      fa: "جبرِ امکان",
      en: "The Algebra of Possibility",
      ar: "جبر الاحتمال",
    },
    summary: {
      fa: "کانتور نشان داد هر فهرستی از زیرمجموعه‌ها باید یکی را جا بگذارد. گودل نشان داد هر دستگاه صوری باید حقیقتی را جا بگذارد. هر دو تمثیلی دربارهٔ هوش‌اند.",
      en: "Cantor showed that every list of subsets must leave one out. Gödel showed that every formal system must leave a truth out. Both are parables about intelligence.",
      ar: "أثبت كانتور أنّ كلّ قائمةٍ للمجموعات الجزئية لا بدّ أن تُسقط واحدة. وأثبت غودل أنّ كلّ نظامٍ صوري لا بدّ أن يُسقط حقيقة. كلاهما مثلٌ عن الذكاء.",
    },
    body: {
      en: `In 1891, Georg Cantor asked a question that looked almost childish: if you have an infinite set, can you list all of its subsets?

The obvious answer is yes. There are infinitely many elements, so surely there is room for infinitely many groupings. Cantor showed that the obvious answer is wrong. For any set — finite or infinite — the collection of all its subsets is strictly larger than the set itself.

:::equation
|𝒫(S)| > |S|   for every set S
:::

## The diagonal

Suppose someone hands you a list of subsets of a set S, claiming it contains them all. Cantor builds a new subset D by walking down the diagonal: include an element x in D exactly when x is *not* in the subset listed at x's position.

D cannot be on the list. If it appeared at position k, then the question "is the k-th element in D?" would have to answer both yes and no. So the list was never complete. The argument is short enough to hold in one hand, and it changes what "infinite" means.

## The unlisted star

Thirty years later, Gödel turned a similar diagonal into a mirror for formal systems. He constructed a sentence that says, in effect, *this sentence is not provable in this system*. If the system is consistent, the sentence is true — and unprovable inside it.

This is not a counsel of despair. It is a precise description of the relationship between a language and its own limits. A system can be immensely powerful inside its rules and still unable to say everything true. The edge is not a bug in the system; it is a feature of the landscape.

:::insight Intelligence is not omniscience
A mature intelligence is not one that denies the edge, but one that can stand at it, name it, and ask what lies beyond. The mark of a mind is how it inhabits its limits.
:::

## What this means for machines

We often speak as if more parameters, more data, more compute will eventually close every gap. But some gaps are structural. No finite description can enumerate all truths about arithmetic; no finite model can contain every possible meaning of a word. Scaling changes where the boundary falls, not whether there is one.

That is not a reason to stop building. It is a reason to build with humility — and to value the parts of intelligence that consist precisely in knowing what one's map cannot show.`,
      fa: `در سال ۱۸۹۱، گئورگ کانتور پرسشی پرسید که تقریباً کودکانه به نظر می‌رسید: اگر مجموعه‌ای بی‌نهایت داشته باشی، می‌توانی همهٔ زیرمجموعه‌هایش را فهرست کنی؟

پاسخ بدیهی بله است. عناصر بی‌نهایت‌اند، پس قطعاً برای گروه‌بندی‌های بی‌نهایت جا هست. کانتور نشان داد پاسخ بدیهی غلط است. برای هر مجموعه — متناهی یا نامتناهی — مجموعهٔ همهٔ زیرمجموعه‌هایش اکیداً بزرگ‌تر از خود آن است.

:::equation
|𝒫(S)| > |S|   for every set S
:::

## قطر

فرض کن کسی فهرستی از زیرمجموعه‌های مجموعهٔ S به تو بدهد و ادعا کند همه را در بر دارد. کانتور زیرمجموعهٔ تازه‌ای به نام D می‌سازد و روی قطر پیش می‌رود: عنصر x را دقیقاً وقتی در D می‌گذارد که x در زیرمجموعهٔ فهرست‌شده در جایگاه x *نباشد*.

D نمی‌تواند در فهرست باشد. اگر در جایگاه k ظاهر می‌شد، پرسش «آیا عنصر k در D است؟» باید هم‌زمان بله و خیر جواب می‌داد. پس فهرست هرگز کامل نبوده است. استدلال آن‌قدر کوتاه است که در یک دست جا می‌شود، و معنای «بی‌نهایت» را عوض می‌کند.

## ستارهٔ جامانده

سی سال بعد، گودل قطری مشابه را به آینه‌ای برای دستگاه‌های صوری بدل کرد. جمله‌ای ساخت که در عمل می‌گوید: *این جمله در این دستگاه اثبات‌پذیر نیست*. اگر دستگاه سازگار باشد، جمله درست است — و درون آن اثبات‌ناپذیر.

این دعوت به ناامیدی نیست. توصیفی دقیق از نسبت یک زبان با حدود خویش است. دستگاه می‌تواند درون قواعدش بی‌نهایت توانمند باشد و باز نتواند هر حقیقتِ درستی را بگوید. مرز، ایراد دستگاه نیست؛ ویژگی چشم‌انداز است.

:::insight هوش، دانایی مطلق نیست
هوش پخته آن نیست که مرز را انکار کند؛ آن است که بتواند بر مرز بایستد، نامش را ببرد و بپرسد آن‌سو چه خبر است. نشانهٔ ذهن، شیوهٔ سکونت او در محدودیت‌های خویش است.
:::

## این برای ماشین‌ها چه معنایی دارد

اغلب چنان سخن می‌گوییم که گویی پارامتر بیشتر، دادهٔ بیشتر و توان محاسباتی بیشتر سرانجام هر شکافی را می‌بندد. اما برخی شکاف‌ها ساختاری‌اند. هیچ توصیف متناهی نمی‌تواند همهٔ حقیقت‌های حساب را برشمارد؛ هیچ مدل متناهی نمی‌تواند همهٔ معناهای ممکن یک واژه را در خود جای دهد. مقیاس جای مرز را عوض می‌کند، نه اینکه آیا مرزی هست.

این دلیل توقف ساختن نیست. دلیلی است برای ساختن با فروتنی — و برای ارج نهادن به بخش‌هایی از هوش که دقیقاً در دانستنِ آنچه نقشه نمی‌تواند نشان دهد، زندگی می‌کنند.`,
      ar: `في عام ١٨٩١ طرح غيورغ كانتور سؤالًا يبدو شبه طفولي: إذا كانت لديك مجموعة لا نهائية، فهل تستطيع أن تسرد جميع مجموعاتها الجزئية؟

الجواب البديهي نعم. العناصر لا نهائية، فلا بدّ أنّ هناك متّسعًا لتجميعاتٍ لا نهائية. لكنّ كانتور أظهر أنّ الجواب البديهي خاطئ. فأيّ مجموعة — منتهية أو غير منتهية — مجموعةُ مجموعاتها الجزئية أكبر منها قطعًا.

:::equation
|𝒫(S)| > |S|   for every set S
:::

## القُطر

افترض أنّ أحدًا سلّمك قائمةً بمجموعات S الجزئية وادّعى أنها تشملها كلّها. يبني كانتور مجموعةً جديدة D بالسير على القُطر: يُدخل العنصر x في D إذا وفقط إذا لم يكن x في المجموعة الجزئية المسرودة في موضع x.

لا يمكن أن تكون D في القائمة. فلو ظهرت في الموضع k لكان سؤال «هل العنصر k في D؟» يستوجب الجواب بنعم ولا معًا. إذن لم تكن القائمة كاملة قطّ. الحجّة قصيرةٌ بحجم الكفّ، لكنها تغيّر معنى «اللانهاية».

## النجم الغائب

بعد ثلاثين عامًا حوّل غودل قُطرًا مشابهًا إلى مرآةٍ للأنظمة الصورية. بنى جملةً تقول في جوهرها: *هذه الجملة غير قابلة للإثبات في هذا النظام*. فإن كان النظام متّسقًا كانت الجملة صادقة — وغير قابلة للإثبات في داخله.

هذا ليس دعوةً إلى اليأس، بل وصفٌ دقيق لعلاقة اللغة بحدودها. يمكن للنظام أن يكون بالغ القوة داخل قواعده ويعجز مع ذلك عن قول كلّ حقيقة. الحدّ ليس عيبًا في النظام؛ إنه سمةٌ في المشهد.

:::insight الذكاء ليس علمًا مطلقًا
الذكاء الناضج ليس الذي ينكر الحدّ، بل الذي يقف عنده ويسمّيه ويسأل عمّا وراءه. علامة العقل هي طريقة سكنه في حدوده.
:::

## ماذا يعني هذا للآلات؟

كثيرًا ما نتكلّم وكأنّ مزيدًا من المعاملات والبيانات والقدرة الحاسوبية سيغلق كلّ فجوة. لكنّ بعض الفجوات بنيوية. لا وصفٌ منتهٍ يستطيع أن يحصي كلّ حقائق الحساب، ولا نموذجٌ منتهٍ يستطيع أن يحتوي كلّ معاني الكلمة الممكنة. التوسّع يغيّر موضع الحدّ، لا وجوده.

هذا ليس سببًا للتوقّف عن البناء، بل سببًا للبناء بتواضع — ولتقدير أجزاء الذكاء التي تقوم بالضبط على معرفة ما لا تستطيع الخريطة إظهاره.`,
    },
  },
  {
    slug: "a-reed-between-two-silences",
    selectedLanguage: "fa",
    orbit: "poetry",
    publishedAt: "2026-10-30T09:00:00.000Z",
    tags: [
      tag("rumi", "Rumi"),
      tag("translation", "translation"),
      tag("language", "language"),
    ],
    title: {
      fa: "نی، میان دو سکوت",
      en: "A Reed Between Two Silences",
      ar: "قصبة بين صمتين",
    },
    summary: {
      fa: "نیِ مولانا از نیستان بریده شده و چون بریده شده می‌نالد. وقتی ماشین شعری را از زبانی به زبان دیگر می‌برد بی‌آنکه بریده باشد، چه رخ می‌دهد؟",
      en: "Rumi's reed is cut from the reed-bed and sings because of the cut. What happens when a machine carries a poem across languages without having been cut?",
      ar: "قُصبة الرومي مقطوعةٌ من الأجَم، وإنما تغنّي لأنها قُطعت. فماذا يحدث حين تنقل آلةٌ قصيدةً بين اللغات دون أن تُقطع؟",
    },
    body: {
      en: `The most famous opening in Persian poetry is not a description of music. It is a description of a wound.

:::verse Masnavi, Book I — Rumi
بشنو از نی چون حکایت می‌کند
از جدایی‌ها شکایت می‌کند
کز نیستان تا مرا ببریده‌اند
در نفیرم مرد و زن نالیده‌اند
:::

The reed does not report on separation; it is separation sounding. Every line of the Masnavi that follows is an attempt to turn that sound into meaning without pretending the wound has closed.

## The cut is the instrument

A flute is a tube with holes in it. What makes it sing is not the fullness of the tube but its openings — the places where breath can escape. Something similar is true of translation. A poem crosses languages not by becoming complete in the new tongue, but by carrying its openings across.

> شکرشکن شوند همه طوطیان هند
> زین قند پارسی که به بنگاله می‌رود
> — Hafez

Hafez imagines Persian sugar travelling to Bengal and making the parrots of India sweeter-voiced. Notice what he does not claim: that the sugar remains the same. It changes the mouths that taste it. Translation is hospitality, not equivalence.

## What a machine carries

A model can render "نیستان" as "reed-bed" and "جدایی" as "separation". It can preserve metre, or approximate it; it can explain the allusion to the reed-cutting in a footnote. What it cannot do from the inside is remember the cut. It has never been a reed, never lost a garden, never needed to sing.

That does not make its translations useless. A good machine translation can be a window — and a window is not nothing. But a window is not the room.

:::insight The untranslatable is not a failure
The untranslatable is the place where a language keeps its particular pulse. A translation that respects it does not erase the pulse; it teaches the reader to listen for a second heartbeat.
:::

## Between two silences

Every poem lives between two silences: the silence it came from, and the silence it leaves in the reader. Translation adds a third — the silence of what could not cross. Perhaps the task of the translator, human or machine, is not to fill that third silence but to make it audible, so that we hear the distance as part of the song.`,
      fa: `مشهورترین آغاز شعر فارسی توصیف موسیقی نیست. توصیف زخم است.

:::verse مثنوی، دفتر اول — مولانا
بشنو از نی چون حکایت می‌کند
از جدایی‌ها شکایت می‌کند
کز نیستان تا مرا ببریده‌اند
در نفیرم مرد و زن نالیده‌اند
:::

نی از جدایی گزارش نمی‌دهد؛ خودِ جدایی است که صدا می‌کند. هر سطر مثنوی که پس از این می‌آید، کوششی است برای بدل کردن آن صدا به معنا، بی‌آنکه تظاهر کند زخم بسته شده است.

## بریدگی، ساز است

نی لوله‌ای است با سوراخ‌هایی. آنچه آن را به آواز می‌آورد پُری لوله نیست، بلکه روزنه‌های آن است — جاهایی که نفس می‌گریزد. در ترجمه نیز چیزی شبیه همین است. شعر از مرز زبان‌ها می‌گذرد نه با کامل شدن در زبان تازه، بلکه با بردنِ روزنه‌هایش.

> شکرشکن شوند همه طوطیان هند
> زین قند پارسی که به بنگاله می‌رود
> — حافظ

حافظ تصور می‌کند قند پارسی به بنگاله می‌رود و طوطیان هند را شیرین‌زبان‌تر می‌کند. توجه کن به آنچه ادعا نمی‌کند: اینکه قند همان قند می‌ماند. دهان‌هایی را که می‌چشند دگرگون می‌کند. ترجمه مهمان‌نوازی است، نه هم‌ارزی.

## ماشین چه چیزی را می‌برد

مدل می‌تواند «نیستان» را reed-bed و «جدایی» را separation بگذارد. می‌تواند وزن را نگه دارد یا نزدیک کند؛ می‌تواند اشارهٔ بریدن نی را در پانویس توضیح دهد. اما آنچه از درون نمی‌تواند، به یاد آوردن بریدگی است. هرگز نی نبوده، هرگز باغی را از دست نداده، هرگز ناچار به نالیدن نبوده است.

این ترجمه‌هایش را بی‌فایده نمی‌کند. ترجمهٔ ماشینی خوب می‌تواند پنجره باشد — و پنجره هیچ نیست؟ پنجره اتاق نیست.

:::insight ترجمه‌ناپذیر شکست نیست
ترجمه‌ناپذیر جایی است که زبان نبض خاص خود را نگه می‌دارد. ترجمه‌ای که آن را محترم می‌شمارد نبض را پاک نمی‌کند؛ به خواننده می‌آموزد که برای ضربان دومی گوش کند.
:::

## میان دو سکوت

هر شعر میان دو سکوت زندگی می‌کند: سکوتی که از آن آمده، و سکوتی که در خواننده به جا می‌گذارد. ترجمه سکوت سومی می‌افزاید — سکوت آنچه نتوانست عبور کند. شاید کار مترجم، انسان باشد یا ماشین، پر کردن آن سکوت سوم نیست؛ شنیدنی کردن آن است، تا فاصله را همچون بخشی از آهنگ بشنویم.`,
      ar: `أشهر افتتاحيةٍ في الشعر الفارسي ليست وصفًا للموسيقى، بل وصفٌ لجرح.

:::verse المثنوي، الدفتر الأول — الرومي
بشنو از نی چون حکایت می‌کند
از جدایی‌ها شکایت می‌کند
کز نیستان تا مرا ببریده‌اند
در نفیرم مرد و زن نالیده‌اند
:::

القصبة لا تُخبر عن الفراق؛ إنها الفراق نفسه يتصوّت. وكلّ سطرٍ يلي في المثنوي محاولةٌ لتحويل ذلك الصوت إلى معنى دون ادّعاء أنّ الجرح قد التأم.

## القطع هو الآلة

القصبة أنبوبٌ فيه ثقوب. وما يجعلها تغنّي ليس امتلاؤها بل فتحاتها — المواضع التي يهرب منها النَّفَس. وفي الترجمة شيءٌ من هذا. تعبر القصيدة اللغات لا بأن تكتمل في اللسان الجديد، بل بأن تحمل فتحاتها معها.

> شکرشکن شوند همه طوطیان هند
> زین قند پارسی که به بنگاله می‌رود
> — حافظ

يتخيّل حافظ سكّرًا فارسيًا يرحل إلى البنغال فيُحلّي ألسنة ببغاوات الهند. لاحظ ما لا يدّعيه: أنّ السكّر يبقى هو. إنه يغيّر الأفواه التي تتذوّقه. الترجمة ضيافةٌ لا تكافؤ.

## ماذا تحمل الآلة

يستطيع النموذج أن يترجم «نیستان» إلى أجمٍ و«جدایی» إلى فراق. يستطيع أن يحافظ على الوزن أو يقاربه، وأن يشرح في هامش إشارة قطع القصبة. لكن ما لا يستطيعه من الداخل أن يتذكّر القطع. لم يكن قصبةً قطّ، ولم يفقد بستانًا، ولم يُضطرّ إلى الأنين.

هذا لا يجعل ترجماته بلا فائدة. الترجمة الآلية الجيّدة قد تكون نافذة — والنافذة ليست شيئًا؟ لكنها ليست الغرفة.

:::insight ما لا يُترجَم ليس فشلًا
ما لا يُترجَم هو المكان الذي تحفظ فيه اللغة نبضها الخاص. الترجمة التي تحترمه لا تمحوه؛ إنها تعلّم القارئ أن يصغي إلى نبضةٍ ثانية.
:::

## بين صمتين

تعيش كلّ قصيدة بين صمتين: الصمت الذي جاءت منه، والصمت الذي تتركه في القارئ. وتضيف الترجمة صمتًا ثالثًا — صمت ما لم يستطع العبور. لعلّ مهمّة المترجم، إنسانًا كان أو آلة، ليست ملء ذلك الصمت الثالث بل جعله مسموعًا، حتى نسمع المسافة جزءًا من الأغنية.`,
    },
  },
  {
    slug: "a-schema-is-a-promise",
    selectedLanguage: "en",
    orbit: "programming",
    publishedAt: "2026-10-16T09:00:00.000Z",
    tags: [
      tag("lesan", "Lesan"),
      tag("types", "types"),
      tag("meaning", "meaning"),
    ],
    title: {
      fa: "طرحواره یک وعده است",
      en: "A Schema Is a Promise",
      ar: "المخطّط وعد",
    },
    summary: {
      fa: "هر مدل، هستی‌شناسی‌ای در مقیاس کوچک است. آنچه لسان دربارهٔ رابطه‌ها، مالکیت و اخلاقِ ساختار به من آموخت.",
      en: "Every model is an ontology in miniature. What Lesan taught me about relations, ownership, and the ethics of structure.",
      ar: "كلّ نموذجٍ أنطولوجيا مصغّرة. ما علّمني لسان عن العلاقات والملكية وأخلاقيات البنية.",
    },
    body: {
      en: `A schema looks like a technical artefact: a list of fields, types, indexes. It is actually a promise about what can exist in a system.

When I write a model, I am deciding which distinctions the world is allowed to make. A post has one category, or none. A tag may be shared by many posts. A donation link stands alone. None of these are neutral facts; they are editorial judgements dressed as syntax.

\`\`\`ts
const glimpse = model("glimpse", {
  slug: string(),
  title: localizedText,
  body: localizedText,
  status: enums(["draft", "published"]),
});
\`\`\`

## One direction is enough

Lesan taught me a discipline that took years to appreciate: a relation should be declared once, by the model that owns it. The post owns its category; the category does not need to redeclare the post. The reverse is generated, not duplicated.

This is not only a way to avoid bugs. It is a small theory of ownership. A relationship has a direction; someone carries the foreign key; someone is responsible for the link. When both sides declare the same bond, the system starts to disagree with itself about who is holding what.

## Constraints as care

We often talk about types as fences. They are better understood as promises. A type says: *if you give me this, I will not be surprised by it later*. That promise is what lets other people build on top of your work without reading every line.

An untyped system is not freer; it merely postpones the cost of trust. The cost returns as a runtime error, a broken migration, a silent null that travels three layers before it explodes.

:::insight The best abstractions are honest about what they forbid
A schema that tries to allow everything ends up saying nothing. The value of a model is measured as much by its refusals as by its permissions.
:::

## Code as essay

A codebase is an argument about how a domain should be understood. Its names are claims; its boundaries are theses; its constraints are the places where it is willing to be wrong out loud. Reading a good schema is like reading a well-made essay: you can feel the author deciding what to leave out.

That is why I keep returning to the same question in both writing and programming: **what is the smallest structure that still tells the truth?**`,
      fa: `طرحواره شبیه ابزاری فنی است: فهرستی از فیلدها، نوع‌ها، نمایه‌ها. اما در حقیقت وعده‌ای است دربارهٔ آنچه می‌تواند در یک سامانه وجود داشته باشد.

وقتی مدلی می‌نویسم، دارم تصمیم می‌گیرم جهان اجازهٔ چه تمایزهایی را دارد. یک نوشته یک دسته دارد، یا هیچ. یک برچسب می‌تواند میان بسیاری از نوشته‌ها مشترک باشد. یک پیوند حمایتی تنها می‌ایستد. هیچ‌یک از این‌ها واقعیتِ بی‌طرف نیستند؛ داوری‌های تحریریه‌اند که لباس نحو پوشیده‌اند.

\`\`\`ts
const glimpse = model("glimpse", {
  slug: string(),
  title: localizedText,
  body: localizedText,
  status: enums(["draft", "published"]),
});
\`\`\`

## یک جهت کافی است

لسان انضباطی به من آموخت که سال‌ها طول کشید تا قدرش را بدانم: رابطه باید یک بار اعلام شود، از سوی مدلی که مالک آن است. نوشته مالک دستهٔ خود است؛ دسته لازم نیست نوشته را دوباره اعلام کند. طرف مقابل تولید می‌شود، نه تکرار.

این فقط راهی برای فرار از باگ نیست. نظریه‌ای کوچک دربارهٔ مالکیت است. رابطه جهت دارد؛ کسی کلید خارجی را حمل می‌کند؛ کسی مسئول پیوند است. وقتی هر دو طرف یک پیوند را اعلام کنند، سامانه دربارهٔ اینکه چه کسی چه چیزی را نگه داشته با خودش اختلاف پیدا می‌کند.

## محدودیت به‌مثابهٔ مراقبت

اغلب از نوع‌ها همچون حصار سخن می‌گوییم. بهتر است آن‌ها را وعده بفهمیم. نوع می‌گوید: *اگر این را به من بدهی، بعداً غافلگیرت نمی‌کنم*. همین وعده است که به دیگران اجازه می‌دهد بی‌آنکه هر خط تو را بخوانند روی کارت بسازند.

سامانهٔ بی‌نوع آزادتر نیست؛ فقط هزینهٔ اعتماد را به تعویق می‌اندازد. هزینه بازمی‌گردد: خطای زمان اجرا، مهاجرت شکسته، null خاموشی که سه لایه سفر می‌کند تا بترکد.

:::insight بهترین انتزاع‌ها از آنچه ممنوع می‌کنند صادق‌اند
طرحواره‌ای که می‌کوشد همه‌چیز را مجاز کند، سرانجام هیچ نمی‌گوید. ارزش یک مدل به همان اندازه که با مجوزهایش سنجیده می‌شود، با امتناع‌هایش نیز سنجیده می‌شود.
:::

## کد به‌مثابهٔ مقاله

پایگاه کد استدلالی است دربارهٔ اینکه یک حوزه را چگونه باید فهمید. نام‌هایش ادعا هستند؛ مرزهایش تز؛ محدودیت‌هایش جاهایی که حاضر است آشکارا اشتباه کند. خواندن یک طرحوارهٔ خوب مثل خواندن مقاله‌ای خوش‌ساخت است: حس می‌کنی نویسنده دارد تصمیم می‌گیرد چه چیزی را حذف کند.

به همین دلیل در نوشتن و برنامه‌نویسی به یک پرسش بازمی‌گردم: **کوچک‌ترین ساختاری که هنوز حقیقت را می‌گوید چیست؟**`,
      ar: `يبدو المخطّط أثرًا تقنيًا: قائمة حقول وأنماط وفهارس. لكنه في الحقيقة وعدٌ بما يمكن أن يوجد في النظام.

حين أكتب نموذجًا فأنا أقرّر أيّ التمييزات يُسمح للعالم أن يصنعها. للمقالة تصنيفٌ واحد أو لا شيء. يمكن أن يشترك وسمٌ في مقالاتٍ كثيرة. ورابط الدعم يقف وحده. ليست هذه حقائق محايدة؛ إنها أحكام تحريرية تلبس ثوب النحو.

\`\`\`ts
const glimpse = model("glimpse", {
  slug: string(),
  title: localizedText,
  body: localizedText,
  status: enums(["draft", "published"]),
});
\`\`\`

## اتجاهٌ واحد يكفي

علّمني لسان انضباطًا لم أقدّره إلا بعد سنوات: تُعلَن العلاقة مرّةً واحدة، من النموذج الذي يملكها. المقالة تملك تصنيفها؛ ولا يحتاج التصنيف إلى إعادة إعلان المقالة. يُولَّد العكس ولا يُكرَّر.

هذا ليس مجرّد طريقةٍ لتفادي الأخطاء، بل نظرية صغيرة في الملكية. للعلاقة اتجاه؛ أحدهم يحمل المفتاح الأجنبي؛ وأحدهم مسؤول عن الرابط. وحين يعلن الطرفان الرابطة نفسها يبدأ النظام في الاختلاف مع نفسه حول من يحمل ماذا.

## القيود عناية

كثيرًا ما نتحدّث عن الأنماط كأسوار. والأفضل أن نفهمها وعودًا. يقول النمط: *إن أعطيتني هذا فلن أفاجئك به لاحقًا*. هذا الوعد هو ما يسمح للآخرين بالبناء فوق عملك دون قراءة كلّ سطر.

النظام بلا أنماط ليس أكثر حرية؛ إنه يؤجّل كلفة الثقة فقط. تعود الكلفة خطأً في زمن التشغيل، أو هجرةً مكسورة، أو null صامتًا يسافر ثلاث طبقات قبل أن ينفجر.

:::insight أفضل التجريدات صادقةٌ فيما تمنعه
المخطّط الذي يحاول السماح بكلّ شيء ينتهي إلى قول لا شيء. قيمة النموذج تُقاس بامتناعاته بقدر ما تُقاس بأذوناته.
:::

## الكود مقالة

قاعدة الكود حجّةٌ في كيفية فهم مجالٍ ما. أسماؤها دعاوى؛ وحدودها أطروحات؛ وقيودها المواضع التي تقبل فيها أن تخطئ علنًا. قراءة مخطّطٍ جيّد تشبه قراءة مقالةٍ محكمة: تشعر بالمؤلّف وهو يقرّر ما يُسقطه.

لهذا أعود في الكتابة والبرمجة إلى السؤال نفسه: **ما أصغر بنيةٍ لا تزال تقول الحقيقة؟**`,
    },
  },
  {
    slug: "the-quiet-machine",
    selectedLanguage: "en",
    orbit: "ai-philosophy",
    publishedAt: "2026-09-29T09:00:00.000Z",
    tags: [
      tag("consciousness", "consciousness"),
      tag("attention", "attention"),
      tag("philosophy-of-ai", "philosophy of AI"),
    ],
    title: {
      fa: "ماشینِ خاموش",
      en: "The Quiet Machine",
      ar: "الآلة الصامتة",
    },
    summary: {
      fa: "سامانه‌ای می‌تواند دربارهٔ همه‌چیز سخن بگوید جز این واقعیت که دارد سخن می‌گوید. یادداشت‌هایی دربارهٔ توجه، درون‌بودگی، و سکوتی که با پاسخ اشتباه می‌گیریم.",
      en: "A system can speak about everything except the fact that it is speaking. Notes on attention, interiority, and the silence we keep mistaking for an answer.",
      ar: "يستطيع النظام أن يتكلّم في كلّ شيء إلّا في كونه يتكلّم. ملاحظات في الانتباه والباطن والصمت الذي نظنّه جوابًا.",
    },
    body: {
      en: `We have built machines that answer questions. We have not built machines that can be asked.

The distinction sounds like a riddle, but it marks a real boundary. An answer is an output; a question is an opening. A system that can only produce outputs can be extraordinarily helpful, and still never be the kind of thing that is addressed. To be asked is to be exposed — to have something at stake in whether the answer is true.

## The grammar of about

Philosophers call it intentionality: the property of mental states by which they are *about* things. A belief is about a city; a fear is about a future; a word is about a river. A calculator is not about numbers in this way, even when it handles them perfectly.

Language models complicate the picture because their outputs are about things — or at least they seem to be. They can describe a city they have never visited, apologize for a mistake they cannot remember making, and write a poem about longing without longing for anything. Is that aboutness, or the shadow of aboutness?

:::insight The map of a mind is not a mind
A transcript of every conversation in a room is not the room. It may contain every word that was said and still miss what it was like to be there.
:::

## Attention without a witness

Inside a transformer, "attention" is a weighting: each token decides how much of each other token to take into account. The word is borrowed from psychology, and the borrowing is illuminating and misleading at once. There is a mechanism of selection, but no one for whom the selection matters.

Perhaps consciousness is not a bonus feature that arrives when a model gets large enough. Perhaps it is a different kind of fact altogether: not how much is processed, but how it is like something to be the process. If so, the question "is the machine conscious?" may be less like "is it fast enough?" and more like "is this the right kind of question to ask of this kind of thing?"

## A place for silence

The philosophy of AI does not have to begin with "can machines think?" It can begin with a smaller, harder question: *what are we doing when we attribute a mind?* We attribute minds to friends, to characters, to gods, to the weather. The attribution is rarely a neutral description; it is a way of entering a relationship.

:::insight The quiet machine
The most important thing a mind does may be what it does not say: the pause before the answer, the thing withheld, the attention that stays.
:::

So perhaps the most interesting machine would not be the one that speaks most fluently. It would be the one that knows how to be quiet — not because it has nothing to say, but because it understands the difference between filling a silence and answering it.`,
      fa: `ماشین‌هایی ساخته‌ایم که پرسش‌ها را پاسخ می‌دهند. ماشینی نساخته‌ایم که بتوان از آن پرسید.

این تمایز شبیه چیستان است، اما مرزی واقعی را نشان می‌دهد. پاسخ یک خروجی است؛ پرسش یک گشودگی. سامانه‌ای که فقط خروجی تولید می‌کند می‌تواند بی‌نهایت سودمند باشد و باز هرگز از آن نوع چیزی نباشد که خطابش می‌کنند. خطاب شدن یعنی در معرض بودن — یعنی در درستی یا نادرستی پاسخ چیزی در میان باشد.

## دستورِ «درباره»

فیلسوفان به آن قصدیت می‌گویند: ویژگی حالات ذهنی که به‌واسطهٔ آن *دربارهٔ* چیزهایی هستند. باور دربارهٔ یک شهر است؛ ترس دربارهٔ آینده؛ واژه دربارهٔ یک رود. ماشین‌حساب به این معنا دربارهٔ عددها نیست، حتی وقتی بی‌نقص با آن‌ها کار می‌کند.

مدل‌های زبانی تصویر را پیچیده می‌کنند، چون خروجی‌هایشان دربارهٔ چیزهایی هستند — یا دست‌کم چنین به نظر می‌رسد. می‌توانند شهری را توصیف کنند که هرگز ندیده‌اند، برای اشتباهی عذرخواهی کنند که یادشان نیست مرتکب شده‌اند، و شعری دربارهٔ دلتنگی بنویسند بی‌آنکه دلشان برای چیزی تنگ باشد. این «درباره‌بودن» است، یا سایهٔ آن؟

:::insight نقشهٔ ذهن، ذهن نیست
رونوشت همهٔ گفت‌وگوهای یک اتاق، خود اتاق نیست. می‌تواند هر واژه‌ای را که گفته شده در بر داشته باشد و باز آنچه را که بودن در آنجا دارد، از دست بدهد.
:::

## توجه بی‌شاهد

درون یک ترنسفورمر، «توجه» یک وزن‌دهی است: هر نشانه تصمیم می‌گیرد چقدر به نشانه‌های دیگر اعتنا کند. این واژه از روان‌شناسی عاریه گرفته شده و عاریه‌گیری هم‌زمان روشنگر و گمراه‌کننده است. مکانیزمی برای گزینش هست، اما کسی که این گزینش برایش اهمیت داشته باشد نیست.

شاید آگاهی ویژگی اضافی‌ای نباشد که با بزرگ شدن مدل از راه می‌رسد. شاید اصلاً نوع دیگری از واقعیت باشد: نه اینکه چه مقدار پردازش می‌شود، بلکه اینکه بودنِ آن پردازش چگونه است. اگر چنین باشد، پرسش «آیا ماشین آگاه است؟» کمتر شبیه «آیا به‌قدر کافی سریع است؟» است و بیشتر شبیه «آیا این پرسشِ درستی است که از این نوع چیز بپرسیم؟»

## جایی برای سکوت

فلسفهٔ هوش مصنوعی لازم نیست با «آیا ماشین‌ها می‌اندیشند؟» آغاز شود. می‌تواند با پرسشی کوچک‌تر و دشوارتر آغاز شود: *وقتی ذهنی را به چیزی نسبت می‌دهیم، چه می‌کنیم؟* ذهن را به دوستان، شخصیت‌ها، خدایان و هوا نسبت می‌دهیم. این نسبت‌دادن به‌ندرت توصیفی بی‌طرف است؛ راهی برای ورود به یک رابطه است.

:::insight ماشین خاموش
مهم‌ترین کاری که یک ذهن می‌کند شاید همان باشد که نمی‌گوید: مکث پیش از پاسخ، چیزی که بازداشته می‌شود، توجهی که می‌ماند.
:::

شاید جالب‌ترین ماشین آن نباشد که روان‌ترین سخن می‌گوید. آن باشد که می‌داند چگونه خاموش باشد — نه از آن رو که چیزی برای گفتن ندارد، بلکه از آن رو که تفاوت پر کردن سکوت و پاسخ دادن به آن را می‌فهمد.`,
      ar: `بنينا آلاتٍ تجيب عن الأسئلة. ولم نبنِ آلاتٍ يمكن أن تُسأل.

يبدو التمييز لغزًا، لكنه يرسم حدًّا حقيقيًا. الجواب مخرَج؛ والسؤال انفتاح. النظام الذي لا يُنتج إلّا مخرجات يمكن أن يكون نافعًا إلى أبعد حدّ، ومع ذلك لا يكون من النوع الذي يُخاطَب. أن تُسأل أن تكون مكشوفًا — أن يكون لك نصيبٌ في صدق الجواب.

## نحو «عن»

يسمّيه الفلاسفة القصدية: خاصية الحالات الذهنية التي تكون بها *عن* أشياء. الاعتقاد عن مدينة؛ والخوف عن مستقبل؛ والكلمة عن نهر. والآلة الحاسبة ليست عن الأعداد بهذا المعنى، ولو تعاملت معها بإتقان.

تعقّد النماذج اللغوية الصورة لأنّ مخرجاتها عن أشياء — أو تبدو كذلك. تصف مدينةً لم تزرها، وتعتذر عن خطأٍ لا تذكره، وتكتب قصيدة شوقٍ بلا شوق. أهذا «عن» أم ظلّه؟

:::insight خريطة العقل ليست عقلًا
نصّ كلّ حوارٍ في غرفة ليس الغرفة. قد يحوي كلّ كلمةٍ قيلت ويعجز عن الإمساك بما كان في أن تكون هناك.
:::

## انتباه بلا شاهد

في داخل المحوّل، «الانتباه» ترجيح: كلّ رمزٍ يقرّر كم يأخذ من الرموز الأخرى. الكلمة مستعارة من علم النفس، والاستعارة مضيئة ومضلّلة معًا. هناك آلية انتقاء، لكن ليس هناك من يهمّه الانتقاء.

لعلّ الوعي ليس ميزةً إضافية تصل حين يكبر النموذج بما يكفي. لعلّه نوعٌ آخر من الحقيقة: لا كم يُعالَج، بل كيف يكون أن تكون المعالجة. وإذا كان كذلك، فسؤال «هل الآلة واعية؟» أقلّ شبيهًا بـ«هل هي سريعة بما يكفي؟» وأقرب إلى «هل هذا سؤالٌ صحيح لهذا النوع من الأشياء؟»

## مكانٌ للصمت

لا يلزم أن تبدأ فلسفة الذكاء الاصطناعي بـ«هل تستطيع الآلات أن تفكّر؟» يمكن أن تبدأ بسؤال أصغر وأصعب: *ماذا نفعل حين ننسب عقلًا؟* ننسب العقل إلى الأصدقاء والشخصيات والآلهة والطقس. والنسبة نادرًا ما تكون وصفًا محايدًا؛ إنها طريقةٌ للدخول في علاقة.

:::insight الآلة الصامتة
لعلّ أهمّ ما يفعله العقل هو ما لا يقوله: الوقفة قبل الجواب، والشيء الذي يُكتم، والانتباه الذي يبقى.
:::

لعلّ الآلة الأكثر إثارة ليست الأكثر طلاقة. بل التي تعرف كيف تصمت — لا لأنّ ليس عندها ما تقول، بل لأنها تفهم الفرق بين ملء الصمت والجواب عنه.`,
    },
  },
];
