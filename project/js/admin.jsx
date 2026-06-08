// ===== ADMIN panel =====
const { useState: useStateAd } = React;

const ANAV = [
  { id: 'dash',     t: 'داشبورد',         ic: '◳' },
  { id: 'products', t: 'محصولات',          ic: '◆', badge: '۱۲' },
  { id: 'orders',   t: 'سفارش‌ها',         ic: '🛍', badge: '۸' },
  { id: 'customers',t: 'مشتریان',          ic: '☺' },
  { sec: 'مدیریت' },
  { id: 'prices',   t: 'مدیریت نرخ طلا',   ic: '◉' },
  { id: 'reports',  t: 'گزارش‌ها',         ic: '◷' },
  { id: 'settings', t: 'تنظیمات فروشگاه',  ic: '☱' },
];

const STOCK = { 1: 8, 2: 2, 3: 14, 4: 5, 5: 23, 6: 0, 7: 60, 8: 11, 9: 4, 10: 7, 11: 9, 12: 16 };
const CATFA = { ring: 'انگشتر', necklace: 'گردنبند', bracelet: 'دستبند', bangle: 'النگو', earring: 'گوشواره', set: 'سرویس', coin: 'سکه', pendant: 'آویز' };

// ---- dashboard ----
function AdDash() {
  const top = [...PRODUCTS].slice(0, 4);
  return (
    <div>
      <div className="stat-row">
        <Stat ic="﷼" label="فروش امروز" value={faNum(482)} unit="م تومان" chg={+12.4} />
        <Stat ic="🛍" label="سفارش‌های امروز" value={faDigits(23)} chg={+8.0} />
        <Stat ic="☺" label="کل مشتریان" value={faNum(1240)} chg={+3.1} />
        <Stat ic="◉" label="موجودی طلای فروشگاه" value={faNum(3840)} unit="گرم" chg={-1.2} />
      </div>
      <div className="grid-2 mb">
        <Box title="روند فروش (میلیون تومان)" link="گزارش کامل">
          <div className="box-pad"><Bars data={SALES} accentLast /></div>
        </Box>
        <div className="wallet">
          <div className="wallet-l">نرخ لحظه‌ای طلای ۱۸ عیار</div>
          <div className="wallet-g" style={{ fontSize: 34 }}>{faNum(MARKET.gram18)} <i>ت/گرم</i></div>
          <div className="wallet-v">مظنه: {faNum(MARKET.mazaneh)} · سکه: {faNum(MARKET.coins[0].price)}</div>
          <div className="wallet-cta">
            <button className="ab ab-gold">به‌روزرسانی نرخ</button>
          </div>
        </div>
      </div>
      <div className="grid-2">
        <Box title="آخرین سفارش‌ها" link="همه سفارش‌ها">
          <table className="tbl">
            <thead><tr><th>کد</th><th>مشتری</th><th>مبلغ (تومان)</th><th>وضعیت</th></tr></thead>
            <tbody>
              {ORDERS.slice(0, 5).map((o) => (
                <tr key={o.id}>
                  <td className="code">#{faDigits(o.id)}</td>
                  <td>{o.customer}</td>
                  <td className="num">{faNum(o.total)}</td>
                  <td><StatusPill status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
        <Box title="پرفروش‌ترین‌ها" link="محصولات">
          <div className="box-pad">
            {top.map((p) => (
              <div className="txn" key={p.id}>
                <img className="tbl-thumb" src={catImg(p.cat)} alt="" />
                <div><b style={{ fontSize: 13.5 }}>{p.name}</b><span style={{ display: 'block', fontSize: 11.5, color: 'var(--faint)' }}>{CATFA[p.cat]} · {faWeight(p.weight)} گرم</span></div>
                <div className="txn-amt"><b style={{ color: 'var(--gold-br)' }}>{faNum(totalPrice(p.weight, p.ojrat))}</b><span>تومان</span></div>
              </div>
            ))}
          </div>
        </Box>
      </div>
    </div>
  );
}

// ---- products ----
function AdProducts() {
  const [q, setQ] = useStateAd('');
  const rows = PRODUCTS.filter((p) => p.name.includes(q));
  return (
    <Box title="مدیریت محصولات" link="+ افزودن محصول">
      <div style={{ padding: '0 22px 16px' }}>
        <input className="field" style={{ width: 280, background: 'var(--bg2)', border: '1px solid var(--line2)', borderRadius: 11, padding: '10px 14px', color: 'var(--cream)', fontSize: 14, outline: 'none', margin: 0 }}
          placeholder="جستجوی محصول..." value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <table className="tbl">
        <thead><tr><th>محصول</th><th>دسته</th><th>وزن</th><th>اجرت</th><th>قیمت (تومان)</th><th>موجودی</th><th>وضعیت</th><th></th></tr></thead>
        <tbody>
          {rows.map((p) => {
            const st = STOCK[p.id];
            return (
              <tr key={p.id}>
                <td><div className="tbl-prod"><img className="tbl-thumb" src={catImg(p.cat)} alt="" /><div><b>{p.name}</b><span>کد {faDigits(1400 + p.id)}</span></div></div></td>
                <td className="muted">{CATFA[p.cat]}</td>
                <td className="num">{faWeight(p.weight)} گ</td>
                <td className="num">{faDigits(Math.round(p.ojrat * 100))}٪</td>
                <td className="num">{faNum(totalPrice(p.weight, p.ojrat))}</td>
                <td className="num">{faDigits(st)}</td>
                <td>{st === 0 ? <span className="pill red">ناموجود</span> : st < 5 ? <span className="pill amber">رو به اتمام</span> : <span className="pill green">موجود</span>}</td>
                <td><div className="row-actions"><button className="ico-btn">✎</button><button className="ico-btn">🗑</button></div></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Box>
  );
}

// ---- orders ----
function AdOrders() {
  return (
    <Box title="مدیریت سفارش‌ها">
      <table className="tbl">
        <thead><tr><th>کد</th><th>مشتری</th><th>تاریخ</th><th>اقلام</th><th>وزن</th><th>مبلغ (تومان)</th><th>پرداخت</th><th>وضعیت</th><th></th></tr></thead>
        <tbody>
          {ORDERS.map((o) => (
            <tr key={o.id}>
              <td className="code">#{faDigits(o.id)}</td>
              <td>{o.customer}</td>
              <td className="muted">{o.date}</td>
              <td>{faDigits(o.items)} قلم</td>
              <td className="num">{faWeight(o.weight)} گ</td>
              <td className="num">{faNum(o.total)}</td>
              <td className="muted">{o.pay}</td>
              <td><StatusPill status={o.status} /></td>
              <td><button className="ico-btn">⋯</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Box>
  );
}

// ---- customers ----
function AdCustomers() {
  return (
    <Box title="مشتریان">
      <table className="tbl">
        <thead><tr><th>مشتری</th><th>شماره تماس</th><th>سفارش‌ها</th><th>مجموع خرید (تومان)</th><th>سطح</th><th>عضویت</th></tr></thead>
        <tbody>
          {CUSTOMERS.map((c, i) => (
            <tr key={i}>
              <td><div className="tbl-prod"><Avatar name={c.name} size={36} /><b>{c.name}</b></div></td>
              <td className="code ltr" style={{ textAlign: 'right' }}>{c.phone}</td>
              <td className="num">{faDigits(c.orders)}</td>
              <td className="num">{faNum(c.spent)}</td>
              <td><span className={'tier-badge tier-' + c.tier}>{c.tier}</span></td>
              <td className="muted">{c.joined}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Box>
  );
}

// ---- price control ----
function AdPrices() {
  const [g, setG] = useStateAd(MARKET.gram18);
  const [m, setM] = useStateAd(MARKET.mazaneh);
  const [coins, setCoins] = useStateAd(MARKET.coins.map((c) => c.price));
  const [saved, setSaved] = useStateAd(false);
  const numIn = (val, set) => (
    <input value={faNum(val)} onChange={(e) => { const n = +e.target.value.replace(/[^\d]/g, '').replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)); set(isNaN(n) ? 0 : n); setSaved(false); }} />
  );
  return (
    <div className="grid-2 even">
      <Box title="نرخ پایه طلا" pad>
        <div className="price-edit"><label>طلای ۱۸ عیار</label>{numIn(g, setG)}<span className="unit">تومان / گرم</span></div>
        <div className="price-edit"><label>مظنه (مثقال ۱۷)</label>{numIn(m, setM)}<span className="unit">تومان</span></div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 18 }}>
          <button className="ab ab-gold" onClick={() => setSaved(true)}>ثبت و انتشار نرخ</button>
          {saved && <span className="pill green">نرخ‌ها به‌روزرسانی شد</span>}
        </div>
        <div style={{ fontSize: 12.5, color: 'var(--gold)', marginTop: 16, lineHeight: 1.8 }}>
          با ثبت نرخ، قیمت تمام محصولات فروشگاه به‌صورت خودکار بازمحاسبه می‌شود.
        </div>
      </Box>
      <Box title="نرخ سکه" pad>
        {MARKET.coins.map((c, i) => (
          <div className="price-edit" key={i}>
            <label><span className="coin-disc" style={{ display: 'inline-block', verticalAlign: 'middle', marginLeft: 8 }} />{c.name}</label>
            <input value={faNum(coins[i])} onChange={(e) => { const n = +e.target.value.replace(/[^\d]/g, '').replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)); const cp = [...coins]; cp[i] = isNaN(n) ? 0 : n; setCoins(cp); }} />
            <span className="unit">تومان</span>
          </div>
        ))}
      </Box>
    </div>
  );
}

function AdSimple({ title, msg }) {
  return (
    <Box title={title} pad>
      <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--muted)' }}>{msg}</div>
    </Box>
  );
}

const ATITLES = {
  dash: ['داشبورد مدیریت', 'نمای کلی فروشگاه گالری طلای آنیل'],
  products: ['محصولات', 'مدیریت کالا، موجودی و قیمت‌گذاری'],
  orders: ['سفارش‌ها', 'پیگیری و مدیریت سفارش‌های مشتریان'],
  customers: ['مشتریان', 'باشگاه مشتریان و سوابق خرید'],
  prices: ['مدیریت نرخ طلا', 'تعیین نرخ روز طلا و سکه'],
  reports: ['گزارش‌ها', 'تحلیل فروش و عملکرد'],
  settings: ['تنظیمات فروشگاه', 'پیکربندی فروشگاه'],
};

function Admin() {
  const [tab, setTab] = useStateAd('dash');
  const [t, sub] = ATITLES[tab];
  return (
    <div className="app">
      <Sidebar
        title="پنل مدیریت"
        items={ANAV}
        active={tab}
        onPick={setTab}
        user={{ name: 'مدیر فروشگاه', sub: 'دسترسی کامل' }}
        footLink={<a className="side-link" href="Anil Gold Gallery.html"><span className="side-ic">⌂</span>مشاهده فروشگاه</a>}
      />
      <div className="main">
        <Topbar title={t} sub={sub}>
          <button className="ab ab-gold ab-sm">+ محصول جدید</button>
          <button className="top-ic">🔔<span className="top-dot" /></button>
        </Topbar>
        <div className="content">
          {tab === 'dash' && <AdDash />}
          {tab === 'products' && <AdProducts />}
          {tab === 'orders' && <AdOrders />}
          {tab === 'customers' && <AdCustomers />}
          {tab === 'prices' && <AdPrices />}
          {tab === 'reports' && <AdSimple title="گزارش‌ها" msg="نمودارها و گزارش‌های تحلیلی در این بخش قرار می‌گیرد." />}
          {tab === 'settings' && <AdSimple title="تنظیمات فروشگاه" msg="تنظیمات عمومی، درگاه پرداخت و اطلاعات تماس." />}
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Admin />);
