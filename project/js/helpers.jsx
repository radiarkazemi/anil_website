// ===== helpers: Persian digits, formatting, Iranian gold pricing =====

const faDigits = (s) => String(s).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[+d]);

// group thousands + convert to Persian digits
const faNum = (n) => faDigits(Math.round(n).toLocaleString('en-US')).replace(/,/g, '٬');

// weight like ۴٫۸۵ گرم
const faWeight = (w) => faDigits(w.toFixed(2).replace('.', '٫'));

// Iranian price model:
// قیمت = (وزن × نرخ روز) + اجرت ساخت + سود فروشنده + مالیات بر ارزش افزوده
// مالیات ۹٪ فقط روی (اجرت + سود) محاسبه می‌شود، نه روی ارزش طلا.
function priceBreakdown(weight, ojratRate, gramRate = MARKET.gram18, profitRate = 0.07) {
  const gold = weight * gramRate;
  const making = gold * ojratRate;
  const base = gold + making;
  const profit = base * profitRate;
  const tax = (making + profit) * 0.09;
  const total = gold + making + profit + tax;
  return {
    gold: Math.round(gold),
    making: Math.round(making),
    profit: Math.round(profit),
    tax: Math.round(tax),
    total: Math.round(total),
  };
}

const totalPrice = (weight, ojratRate) => priceBreakdown(weight, ojratRate).total;

const catImg = (cat) => `assets/products/${cat}.png`;

Object.assign(window, { faDigits, faNum, faWeight, priceBreakdown, totalPrice, catImg });
