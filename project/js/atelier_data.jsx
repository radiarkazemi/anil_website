// ===== Anil Atelier — heritage + bespoke configurator data =====

// --- Persian crafts (technique). surcharge = added making-fee rate (اجرت) ---
const CRAFTS = [
  {
    id: 'plain',
    name: 'طلای صاف',
    en: 'Polished Gold',
    city: '',
    surcharge: 0.0,
    stone: null,
    swatch: 'linear-gradient(135deg, oklch(0.90 0.11 92), oklch(0.70 0.13 78))',
    desc: 'سطح صیقلی و خطوط مدرن، بدون نقش افزوده — درخشش خالص طلای ۱۸ عیار.',
  },
  {
    id: 'ghalamzani',
    name: 'قلم‌زنی',
    en: 'Ghalamzani · Hand-Engraving',
    city: 'اصفهان',
    surcharge: 0.12,
    stone: null,
    swatch: 'linear-gradient(135deg, oklch(0.86 0.10 90), oklch(0.60 0.12 72))',
    desc: 'نقش‌کنده با قلم و چکش روی فلز؛ هنری چندصدساله از بازار اصفهان که هر قطعه را یکتا می‌کند.',
  },
  {
    id: 'meenakari',
    name: 'میناکاری',
    en: 'Meenakari · Enamel',
    city: 'اصفهان',
    surcharge: 0.16,
    stone: null,
    swatch: 'linear-gradient(135deg, oklch(0.66 0.16 235), oklch(0.55 0.18 250))',
    enamel: true,
    desc: 'لعاب آتش‌دیدهٔ لاجوردی روی طلا؛ رنگ آبی فیروزه‌ای میناکاری اصفهان، نماد آسمان ایران.',
  },
  {
    id: 'firoozeh',
    name: 'فیروزه‌کوبی',
    en: 'Firoozeh-Koobi · Turquoise',
    city: 'نیشابور',
    surcharge: 0.10,
    stone: { name: 'فیروزهٔ نیشابور', perGram: 980_000 }, // افزودهٔ سنگ به ازای هر گرم وزن قطعه
    swatch: 'linear-gradient(135deg, oklch(0.80 0.11 200), oklch(0.62 0.12 205))',
    turquoise: true,
    desc: 'ریز‌فیروزه‌های آبی‌سبز نیشابور، نگین‌نشان روی بستر طلا — معروف‌ترین سنگ ایران‌زمین.',
  },
];

// --- motifs (visual only; نقش) ---
const MOTIFS = [
  { id: 'boteh',   name: 'بته‌جقه',     en: 'Boteh Jegheh' },
  { id: 'eslimi',  name: 'اسلیمی',      en: 'Eslimi Arabesque' },
  { id: 'shah',    name: 'گل شاه‌عباسی', en: 'Shah-Abbasi Flower' },
  { id: 'khat',    name: 'خط نستعلیق',  en: 'Nastaliq Script' },
];

// --- piece types (base weight in grams) ---
const PIECES = [
  { id: 'ring',    name: 'انگشتر',  en: 'Ring',     baseW: 4.5,  ojrat: 0.18, shape: 'ring' },
  { id: 'pendant', name: 'آویز',    en: 'Pendant',  baseW: 3.2,  ojrat: 0.20, shape: 'disc' },
  { id: 'bangle',  name: 'النگو',   en: 'Bangle',   baseW: 9.0,  ojrat: 0.14, shape: 'ring' },
  { id: 'earring', name: 'گوشواره', en: 'Earring',  baseW: 2.4,  ojrat: 0.22, shape: 'disc' },
];

// --- Persian poetry couplets (heritage captions) ---
const POEMS = [
  { v1: 'هر آن که زر ندهد در خریدِ دلبر و گل', v2: 'به باغ و راغ و گلستان چه می‌کند تماشا', poet: 'سعدی' },
  { v1: 'دستم نداد قوّتِ رفتن به پیشِ دوست', v2: 'چندی به پایِ رفته بیایید پیشِ من', poet: 'حافظ' },
  { v1: 'بنال بلبل اگر با منت سرِ یاری‌ست', v2: 'که ما دو عاشقِ زاریم و کارِ ما زاری‌ست', poet: 'حافظ' },
];

// --- heritage collection (showcase by craft) ---
const HERITAGE = [
  { id: 'h1', name: 'گردنبند مینای لاجورد', craft: 'میناکاری', cat: 'necklace', weight: 7.8,  ojrat: 0.30, motif: 'گل شاه‌عباسی', tint: 235 },
  { id: 'h2', name: 'انگشتر فیروزهٔ نیشابور', craft: 'فیروزه‌کوبی', cat: 'ring', weight: 5.4,  ojrat: 0.28, motif: 'اسلیمی', tint: 200 },
  { id: 'h3', name: 'دستبند قلم‌زنی اصفهان', craft: 'قلم‌زنی', cat: 'bracelet', weight: 8.6,  ojrat: 0.26, motif: 'بته‌جقه', tint: 86 },
  { id: 'h4', name: 'آویز خط نستعلیق', craft: 'قلم‌زنی', cat: 'pendant', weight: 3.4,  ojrat: 0.32, motif: 'خط نستعلیق', tint: 80 },
  { id: 'h5', name: 'سرویس مینای فیروزه‌ای', craft: 'میناکاری', cat: 'set', weight: 18.5, ojrat: 0.30, motif: 'گل شاه‌عباسی', tint: 205 },
  { id: 'h6', name: 'گوشوارهٔ بته‌جقه', craft: 'قلم‌زنی', cat: 'earring', weight: 3.0,  ojrat: 0.30, motif: 'بته‌جقه', tint: 90 },
];

// --- bespoke process steps ---
const PROCESS = [
  { n: 1, t: 'مشاوره و طرح', d: 'گفت‌وگو با طراح، انتخاب نقش و هنر، و تأیید اسکیس اولیه.' },
  { n: 2, t: 'قالب و ریخته‌گری', d: 'ساخت قالب موم و ریخته‌گری طلای ۱۸ عیار بر اساس وزن سفارش.' },
  { n: 3, t: 'هنر دست', d: 'قلم‌زنی، میناکاری یا نشاندن فیروزه توسط استادکار.' },
  { n: 4, t: 'پرداخت و کنترل', d: 'پولیش نهایی، کنترل کیفیت و حکّاکی متن سفارشی شما.' },
  { n: 5, t: 'تحویل با شناسنامه', d: 'بسته‌بندی، فاکتور رسمی و شناسنامهٔ اصالت قطعه.' },
];

Object.assign(window, { CRAFTS, MOTIFS, PIECES, POEMS, HERITAGE, PROCESS });
