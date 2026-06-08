// ===== Anil Gold Gallery — data layer =====

// Live market values (mock, in Toman). Plausible for 1405/2026.
const MARKET = {
  gram18: 5_420_000,        // نرخ هر گرم طلای ۱۸ عیار
  mazaneh: 23_650_000,      // مظنه (مثقال طلای ۱۷ عیار)
  ounce: 3_348,             // انس جهانی (دلار)
  dollar: 71_800,           // دلار (تومان)
  coins: [
    { name: 'سکه امامی',      price: 64_200_000, change: +0.9 },
    { name: 'سکه بهار آزادی', price: 61_800_000, change: +0.6 },
    { name: 'نیم سکه',        price: 34_900_000, change: -0.3 },
    { name: 'ربع سکه',        price: 21_400_000, change: +0.4 },
    { name: 'سکه گرمی',       price: 12_100_000, change: +0.2 },
  ],
};

// Ticker rows (label, value, unit, change %)
const TICKER = [
  { label: 'طلای ۱۸ عیار', value: MARKET.gram18, unit: 'تومان / گرم', change: +0.8 },
  { label: 'مظنه (مثقال)', value: MARKET.mazaneh, unit: 'تومان', change: +0.7 },
  { label: 'سکه امامی', value: MARKET.coins[0].price, unit: 'تومان', change: +0.9 },
  { label: 'نیم سکه', value: MARKET.coins[2].price, unit: 'تومان', change: -0.3 },
  { label: 'ربع سکه', value: MARKET.coins[3].price, unit: 'تومان', change: +0.4 },
  { label: 'انس جهانی', value: MARKET.ounce, unit: 'دلار', change: +0.5 },
  { label: 'دلار', value: MARKET.dollar, unit: 'تومان', change: -0.2 },
  { label: 'طلای آبشده', value: 5_265_000, unit: 'تومان / گرم', change: +0.8 },
];

const CATEGORIES = [
  { id: 'ring',     name: 'انگشتر',  count: 142, tint: 86 },
  { id: 'necklace', name: 'گردنبند', count: 98,  tint: 70 },
  { id: 'bracelet', name: 'دستبند',  count: 76,  tint: 96 },
  { id: 'bangle',   name: 'النگو',   count: 54,  tint: 58 },
  { id: 'earring',  name: 'گوشواره', count: 110, tint: 40 },
  { id: 'set',      name: 'سرویس',   count: 33,  tint: 30 },
  { id: 'coin',     name: 'سکه و شمش', count: 21, tint: 100 },
  { id: 'pendant',  name: 'آویز',    count: 67,  tint: 80 },
];

// karat purity multipliers for display only
const PRODUCTS = [
  { id: 1,  name: 'انگشتر طرح ونکلیف', cat: 'ring',     weight: 4.85, ojrat: 0.18, karat: 18, badge: 'جدید',     tint: 86 },
  { id: 2,  name: 'سرویس کامل طرح اسلیمی', cat: 'set',  weight: 21.30, ojrat: 0.22, karat: 18, badge: 'ویژه',    tint: 64 },
  { id: 3,  name: 'گردنبند زنجیر فلامینگو', cat: 'necklace', weight: 8.40, ojrat: 0.16, karat: 18, badge: null,  tint: 72 },
  { id: 4,  name: 'النگو شش‌خط حصیری', cat: 'bangle',   weight: 13.60, ojrat: 0.14, karat: 18, badge: 'پرفروش', tint: 56 },
  { id: 5,  name: 'گوشواره میخی مروارید', cat: 'earring', weight: 2.15, ojrat: 0.24, karat: 18, badge: null,    tint: 44 },
  { id: 6,  name: 'دستبند تنیسی نگین‌دار', cat: 'bracelet', weight: 6.90, ojrat: 0.26, karat: 18, badge: 'جدید', tint: 92 },
  { id: 7,  name: 'سکه پارسیان نیم‌گرمی', cat: 'coin',   weight: 0.50, ojrat: 0.05, karat: 18, badge: null,    tint: 100 },
  { id: 8,  name: 'آویز قلب طرح کارتیر', cat: 'pendant',  weight: 3.05, ojrat: 0.20, karat: 18, badge: null,    tint: 80 },
  { id: 9,  name: 'انگشتر مردانه عقیق', cat: 'ring',      weight: 7.20, ojrat: 0.19, karat: 18, badge: null,    tint: 36 },
  { id: 10, name: 'گردنبند پلاک اسم', cat: 'necklace',    weight: 3.80, ojrat: 0.28, karat: 18, badge: 'سفارشی', tint: 78 },
  { id: 11, name: 'النگو تک‌پوش ساده', cat: 'bangle',     weight: 9.10, ojrat: 0.12, karat: 18, badge: null,    tint: 60 },
  { id: 12, name: 'گوشواره حلقه‌ای رینگی', cat: 'earring', weight: 4.40, ojrat: 0.21, karat: 18, badge: 'پرفروش', tint: 48 },
];

Object.assign(window, { MARKET, TICKER, CATEGORIES, PRODUCTS });
