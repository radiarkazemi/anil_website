// ===== USER ACCOUNT dashboard =====
const { useState: useStateAc } = React;

const NAV = [
  { id: 'home',    t: 'پیشخوان',        ic: '◳' },
  { id: 'orders',  t: 'سفارش‌های من',    ic: '🛍', badge: '۳' },
  { id: 'wallet',  t: 'کیف پول طلا',     ic: '◉' },
  { id: 'wish',    t: 'علاقه‌مندی‌ها',   ic: '♡' },
  { id: 'address', t: 'آدرس‌ها',         ic: '⌖' },
  { id: 'profile', t: 'اطلاعات حساب',    ic: '☱' },
];

function walletToman() { return Math.round(WALLET.grams * MARKET.gram18); }

// ---- pages ----
function AcHome({ go }) {
  return (
    <div>
      <div className="stat-row">
        <Stat ic="◉" label="موجودی کیف پول طلا" value={faWeight(WALLET.grams)} unit="گرم" chg={+0.8} />
        <Stat ic="﷼" label="ارزش روز موجودی" value={faNum(walletToman())} unit="ت" />
        <Stat ic="🛍" label="سفارش‌های فعال" value={faDigits(3)} />
        <Stat ic="★" label="امتیاز باشگاه" value={faNum(USER.points)} />
      </div>
      <div className="grid-2 mb">
        <Box title="آخرین سفارش‌ها" link="مشاهده همه" onLink={() => go('orders')}>
          <table className="tbl">
            <thead><tr><th>کد</th><th>تاریخ</th><th>مبلغ (تومان)</th><th>وضعیت</th></tr></thead>
            <tbody>
              {ORDERS.slice(0, 5).map((o) => (
                <tr key={o.id}>
                  <td className="code">#{faDigits(o.id)}</td>
                  <td className="muted">{o.date}</td>
                  <td className="num">{faNum(o.total)}</td>
                  <td><StatusPill status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
        <div className="wallet">
          <div className="wallet-l">کیف پول طلای آب‌شده</div>
          <div className="wallet-g">{faWeight(WALLET.grams)} <i>گرم</i></div>
          <div className="wallet-v">معادل {faNum(walletToman())} تومان</div>
          <div className="wallet-cta">
            <button className="ab ab-gold" onClick={() => go('wallet')}>خرید طلا</button>
            <button className="ab ab-sell" onClick={() => go('wallet')}>فروش طلا</button>
          </div>
        </div>
      </div>
      <Box title="پیشنهاد برای شما" link="گالری" onLink={() => (location.href = 'Anil Gold Gallery.html')} pad>
        <div className="wish-grid">
          {PRODUCTS.slice(0, 3).map((p) => <MiniProduct key={p.id} p={p} />)}
        </div>
      </Box>
    </div>
  );
}

function MiniProduct({ p }) {
  return (
    <a className="box" href="Anil Gold Gallery.html" style={{ overflow: 'hidden', textDecoration: 'none', display: 'block' }}>
      <div style={{ padding: 12 }}><div className="shot" style={{ aspectRatio: '1/1', borderRadius: 12 }}>
        <img src={catImg(p.cat)} alt={p.name} loading="lazy" /></div></div>
      <div style={{ padding: '0 14px 16px' }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>{p.name}</div>
        <div className="card-meta">{faWeight(p.weight)} گرم · عیار {faDigits(p.karat)}</div>
        <div style={{ marginTop: 10, color: 'var(--gold-br)', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>
          {faNum(totalPrice(p.weight, p.ojrat))} <span style={{ fontSize: 11, color: 'var(--faint)' }}>تومان</span>
        </div>
      </div>
    </a>
  );
}

function AcOrders() {
  const [f, setF] = useStateAc('all');
  const tabs = [['all', 'همه'], ['processing', 'در حال پردازش'], ['shipped', 'ارسال‌شده'], ['delivered', 'تحویل‌شده']];
  const rows = f === 'all' ? ORDERS : ORDERS.filter((o) => o.status === f);
  return (
    <Box title="سفارش‌های من">
      <div style={{ display: 'flex', gap: 7, padding: '0 22px 16px' }}>
        {tabs.map(([id, t]) => (
          <button key={id} className={'ab ab-sm ' + (f === id ? 'ab-gold' : 'ab-ghost')} onClick={() => setF(id)}>{t}</button>
        ))}
      </div>
      <table className="tbl">
        <thead><tr><th>کد سفارش</th><th>تاریخ</th><th>اقلام</th><th>وزن</th><th>مبلغ (تومان)</th><th>پرداخت</th><th>وضعیت</th><th></th></tr></thead>
        <tbody>
          {rows.map((o) => (
            <tr key={o.id}>
              <td className="code">#{faDigits(o.id)}</td>
              <td className="muted">{o.date}</td>
              <td>{faDigits(o.items)} قلم</td>
              <td className="num">{faWeight(o.weight)} گ</td>
              <td className="num">{faNum(o.total)}</td>
              <td className="muted">{o.pay}</td>
              <td><StatusPill status={o.status} /></td>
              <td><button className="ico-btn">↩</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Box>
  );
}

function AcWallet() {
  return (
    <div className="grid-2 even">
      <div>
        <div className="wallet mb">
          <div className="wallet-l">موجودی کیف پول طلای آب‌شده</div>
          <div className="wallet-g">{faWeight(WALLET.grams)} <i>گرم</i></div>
          <div className="wallet-v">معادل {faNum(walletToman())} تومان · نرخ روز {faNum(MARKET.gram18)}</div>
          <div className="wallet-cta">
            <button className="ab ab-gold">+ خرید طلا</button>
            <button className="ab ab-sell">فروش طلا</button>
          </div>
        </div>
        <Box title="محاسبه خرید طلا" pad>
          <BuyCalc />
        </Box>
      </div>
      <Box title="تاریخچه تراکنش‌ها" pad>
        {WALLET.txns.map((t, i) => (
          <div className="txn" key={i}>
            <div className={'txn-ic ' + t.type}>{t.type === 'buy' ? '↑' : '↓'}</div>
            <div><b>{t.fa}</b><span>{t.date}</span></div>
            <div className="txn-amt">
              <b className={t.grams > 0 ? 'pos' : 'neg'}>{t.grams > 0 ? '+' : ''}{faWeight(Math.abs(t.grams))} گرم</b>
              <span>{faNum(t.toman)} تومان</span>
            </div>
          </div>
        ))}
      </Box>
    </div>
  );
}

function BuyCalc() {
  const [toman, setToman] = useStateAc(5_000_000);
  const grams = toman / MARKET.gram18;
  const presets = [2_000_000, 5_000_000, 10_000_000, 20_000_000];
  return (
    <div>
      <div className="field">
        <label>مبلغ خرید (تومان)</label>
        <input type="text" value={faNum(toman)} onChange={(e) => {
          const n = +e.target.value.replace(/[^\d]/g, '').replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
          setToman(isNaN(n) ? 0 : n);
        }} />
      </div>
      <div style={{ display: 'flex', gap: 7, marginBottom: 16, flexWrap: 'wrap' }}>
        {presets.map((p) => (
          <button key={p} className="ab ab-sm ab-ghost" onClick={() => setToman(p)}>{faNum(p / 1e6)} م</button>
        ))}
      </div>
      <div style={{ background: 'var(--bg2)', border: '1px solid var(--line)', borderRadius: 12, padding: '16px 18px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="muted" style={{ fontSize: 13 }}>طلای دریافتی</span>
        <span style={{ fontSize: 22, fontWeight: 800, color: 'var(--gold-br)' }}>{faWeight(grams)} <span style={{ fontSize: 13, color: 'var(--faint)' }}>گرم</span></span>
      </div>
      <button className="ab ab-gold" style={{ width: '100%', textAlign: 'center', marginTop: 16 }}>تأیید و پرداخت</button>
    </div>
  );
}

function AcWish() {
  return (
    <Box title="علاقه‌مندی‌ها" pad>
      <div className="wish-grid">
        {[2, 4, 6, 8, 10, 12].map((id) => {
          const p = PRODUCTS.find((x) => x.id === id);
          return <MiniProduct key={id} p={p} />;
        })}
      </div>
    </Box>
  );
}

function AcAddress() {
  const addrs = [
    { t: 'منزل', def: true, txt: 'تهران، سعادت‌آباد، خیابان علامه شمالی، کوچه ۱۸، پلاک ۷، واحد ۳', code: '۱۹۹۸۷۶۵۴۳۲' },
    { t: 'محل کار', def: false, txt: 'تهران، خیابان ولیعصر، بالاتر از میدان ونک، برج نگین، طبقه ۱۲', code: '۱۹۳۴۵۶۷۸۹۰' },
  ];
  return (
    <Box title="آدرس‌های من" link="+ افزودن آدرس">
      <div className="box-pad">
        {addrs.map((a, i) => (
          <div key={i} style={{ display: 'flex', gap: 14, padding: '18px 0', borderBottom: i === 0 ? '1px solid var(--line)' : 'none' }}>
            <span className="stat-ic" style={{ flexShrink: 0 }}>⌖</span>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 6 }}>
                <b style={{ fontSize: 14.5 }}>{a.t}</b>
                {a.def && <span className="pill green" style={{ fontSize: 11 }}>پیش‌فرض</span>}
              </div>
              <div className="muted" style={{ fontSize: 13.5, lineHeight: 1.8 }}>{a.txt}</div>
              <div className="code" style={{ fontSize: 12, marginTop: 6 }}>کد پستی: {a.code}</div>
            </div>
            <div className="row-actions"><button className="ico-btn">✎</button><button className="ico-btn">🗑</button></div>
          </div>
        ))}
      </div>
    </Box>
  );
}

function AcProfile() {
  return (
    <div className="grid-2 even">
      <Box title="اطلاعات حساب" pad>
        <div className="field-row">
          <div className="field"><label>نام و نام خانوادگی</label><input defaultValue={USER.name} /></div>
          <div className="field"><label>شماره موبایل</label><input defaultValue={USER.phone} className="ltr" style={{ textAlign: 'right' }} /></div>
        </div>
        <div className="field-row">
          <div className="field"><label>کد ملی</label><input defaultValue={USER.code} /></div>
          <div className="field"><label>تاریخ تولد</label><input defaultValue="۱۳۷۰/۰۵/۱۲" /></div>
        </div>
        <div className="field"><label>ایمیل</label><input defaultValue="sara.m@email.com" className="ltr" style={{ textAlign: 'right' }} /></div>
        <button className="ab ab-gold" style={{ marginTop: 6 }}>ذخیره تغییرات</button>
      </Box>
      <div>
        <div className="wallet mb">
          <div className="wallet-l">سطح باشگاه مشتریان</div>
          <div className="wallet-g" style={{ fontSize: 32 }}>{USER.tier}</div>
          <div className="wallet-v">{faNum(USER.points)} امتیاز · اجرت ساخت با ۱۰٪ تخفیف</div>
        </div>
        <Box title="امنیت" pad>
          <div className="field"><label>رمز عبور</label><input type="password" defaultValue="123456" /></div>
          <button className="ab ab-ghost">تغییر رمز عبور</button>
        </Box>
      </div>
    </div>
  );
}

const TITLES = {
  home: ['پیشخوان', 'خلاصه حساب و فعالیت‌های اخیر شما'],
  orders: ['سفارش‌های من', 'پیگیری و مدیریت سفارش‌ها'],
  wallet: ['کیف پول طلا', 'خرید، فروش و نگهداری طلای آب‌شده'],
  wish: ['علاقه‌مندی‌ها', 'محصولات ذخیره‌شده شما'],
  address: ['آدرس‌ها', 'آدرس‌های ثبت‌شده برای ارسال'],
  profile: ['اطلاعات حساب', 'مدیریت پروفایل و امنیت'],
};

function Account() {
  const [tab, setTab] = useStateAc('home');
  const go = setTab;
  const [t, sub] = TITLES[tab];
  return (
    <div className="app">
      <Sidebar
        title="حساب کاربری"
        items={NAV}
        active={tab}
        onPick={setTab}
        user={{ name: USER.name, sub: 'سطح ' + USER.tier }}
        footLink={<a className="side-link" href="Anil Gold Gallery.html"><span className="side-ic">⌂</span>بازگشت به فروشگاه</a>}
      />
      <div className="main">
        <Topbar title={t} sub={sub}>
          <button className="top-ic">♡</button>
          <button className="top-ic">🔔<span className="top-dot" /></button>
        </Topbar>
        <div className="content">
          {tab === 'home' && <AcHome go={go} />}
          {tab === 'orders' && <AcOrders />}
          {tab === 'wallet' && <AcWallet />}
          {tab === 'wish' && <AcWish />}
          {tab === 'address' && <AcAddress />}
          {tab === 'profile' && <AcProfile />}
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Account />);
