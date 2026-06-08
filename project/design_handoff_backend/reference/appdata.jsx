// ===== app data: orders, customers, gold-wallet, sales =====

const ORDERS = [
  { id: 14082, customer: 'سارا محمدی',    date: '۱۴۰۵/۰۳/۱۶', items: 2, weight: 9.7,  total: 67_420_000, status: 'paid',     pay: 'آنلاین' },
  { id: 14081, customer: 'رضا کریمی',     date: '۱۴۰۵/۰۳/۱۶', items: 1, weight: 4.85, total: 33_811_000, status: 'shipped',  pay: 'آنلاین' },
  { id: 14080, customer: 'نگار احمدی',    date: '۱۴۰۵/۰۳/۱۵', items: 3, weight: 21.3, total: 152_300_000, status: 'processing', pay: 'حضوری' },
  { id: 14079, customer: 'علی رستمی',     date: '۱۴۰۵/۰۳/۱۵', items: 1, weight: 13.6, total: 88_900_000, status: 'delivered', pay: 'آنلاین' },
  { id: 14078, customer: 'مریم حسینی',    date: '۱۴۰۵/۰۳/۱۴', items: 1, weight: 2.15, total: 18_240_000, status: 'delivered', pay: 'آنلاین' },
  { id: 14077, customer: 'حسین موسوی',    date: '۱۴۰۵/۰۳/۱۴', items: 2, weight: 6.9,  total: 47_650_000, status: 'cancelled', pay: 'آنلاین' },
  { id: 14076, customer: 'زهرا نوری',     date: '۱۴۰۵/۰۳/۱۳', items: 1, weight: 0.5,  total: 12_100_000, status: 'delivered', pay: 'حضوری' },
  { id: 14075, customer: 'امیر صادقی',    date: '۱۴۰۵/۰۳/۱۳', items: 4, weight: 18.4, total: 126_800_000, status: 'paid',     pay: 'آنلاین' },
];

const STATUS = {
  processing: { fa: 'در حال پردازش', tone: 'amber' },
  paid:       { fa: 'پرداخت‌شده',    tone: 'blue' },
  shipped:    { fa: 'ارسال‌شده',     tone: 'violet' },
  delivered:  { fa: 'تحویل‌شده',     tone: 'green' },
  cancelled:  { fa: 'لغو‌شده',       tone: 'red' },
};

const CUSTOMERS = [
  { name: 'سارا محمدی',  phone: '۰۹۱۲ ۳۳۴ ۵۵ ۶۶', orders: 12, spent: 840_000_000, tier: 'الماس',  joined: '۱۴۰۲' },
  { name: 'رضا کریمی',   phone: '۰۹۳۵ ۱۲۱ ۹۸ ۷۷', orders: 7,  spent: 412_000_000, tier: 'طلایی',  joined: '۱۴۰۳' },
  { name: 'نگار احمدی',  phone: '۰۹۱۰ ۸۸۸ ۱۲ ۳۴', orders: 5,  spent: 296_000_000, tier: 'طلایی',  joined: '۱۴۰۳' },
  { name: 'علی رستمی',   phone: '۰۹۳۷ ۴۵۶ ۷۸ ۹۰', orders: 3,  spent: 158_000_000, tier: 'نقره‌ای', joined: '۱۴۰۴' },
  { name: 'مریم حسینی',  phone: '۰۹۱۲ ۰۰۰ ۱۱ ۲۲', orders: 9,  spent: 524_000_000, tier: 'طلایی',  joined: '۱۴۰۲' },
  { name: 'حسین موسوی',  phone: '۰۹۳۹ ۶۵۴ ۳۲ ۱۰', orders: 2,  spent: 96_000_000,  tier: 'نقره‌ای', joined: '۱۴۰۴' },
];

// gold-wallet (طلای آب‌شده) transactions for the logged-in user
const WALLET = {
  grams: 4.850,
  txns: [
    { type: 'buy',  fa: 'خرید طلا',  grams: +1.200, toman: 6_504_000, date: '۱۴۰۵/۰۳/۱۲' },
    { type: 'buy',  fa: 'خرید طلا',  grams: +2.000, toman: 10_640_000, date: '۱۴۰۵/۰۲/۲۸' },
    { type: 'sell', fa: 'فروش طلا',  grams: -0.500, toman: 2_680_000, date: '۱۴۰۵/۰۲/۱۰' },
    { type: 'buy',  fa: 'خرید طلا',  grams: +2.150, toman: 11_180_000, date: '۱۴۰۵/۰۱/۲۲' },
  ],
};

// monthly sales for charts (last 7 — million toman)
const SALES = [
  { m: 'فروردین', v: 1240 }, { m: 'اردیبهشت', v: 1580 }, { m: 'خرداد', v: 1320 },
  { m: 'تیر', v: 1740 }, { m: 'مرداد', v: 1990 }, { m: 'شهریور', v: 1810 }, { m: 'مهر', v: 2240 },
];

const USER = { name: 'سارا محمدی', phone: '۰۹۱۲ ۳۳۴ ۵۵ ۶۶', code: '۰۰۱۲۳۴۵۶۷۸', tier: 'الماس', points: 4820 };

Object.assign(window, { ORDERS, STATUS, CUSTOMERS, WALLET, SALES, USER });
