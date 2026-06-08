// ===== page sections + quick-view modal =====
const { useState: useStateS } = React;

// --- Hero ---
function Hero({ onShop }) {
  return (
    <section className="hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" />طلای ۱۸ عیار · ساخت ایران</div>
          <h1 className="hero-title">
            درخششی که <span className="gold-ink">ماندگار</span> می‌ماند
          </h1>
          <p className="hero-sub">
            گالری طلای آنیل؛ مجموعه‌ای منتخب از زیورآلات دست‌ساز و طلای روز، با
            قیمت‌گذاری شفاف بر اساس نرخ لحظه‌ای بازار و اجرت منصفانه.
          </p>
          <div className="hero-cta">
            <button className="btn btn-gold" onClick={onShop}>مشاهده گالری</button>
            <button className="btn btn-ghost">فروش و تبدیل طلا</button>
          </div>
          <div className="hero-stats">
            <div><b><CountUp to={18} suffix="+" /></b><span>سال سابقه</span></div>
            <div><b><CountUp to={6000} suffix="+" /></b><span>طرح موجود</span></div>
            <div><b><CountUp to={100} suffix="٪" /></b><span>ضمانت اصالت</span></div>
          </div>
        </div>
        <div className="hero-media">
          <div className="hero-ph hero-ph-1"><Shot cat="necklace" label="عکس شاخص محصول" tall /></div>
          <div className="hero-ph hero-ph-2"><Shot cat="ring" label="انگشتر" /></div>
          <div className="hero-card">
            <div className="hero-card-row">
              <span>نرخ طلای ۱۸ عیار</span>
              <Change v={+0.8} small />
            </div>
            <div className="hero-card-price"><CountUp to={MARKET.gram18} /> <i>تومان / گرم</i></div>
            <div className="hero-card-foot">مظنه: {faNum(MARKET.mazaneh)} تومان</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Category strip ---
function CategoryStrip({ active, onPick }) {
  return (
    <section className="cats">
      <div className="cats-row">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            className={'cat ' + (active === c.id ? 'on' : '')}
            onClick={() => onPick(c.id)}
          >
            <div className="cat-disc">
              <img className="cat-img" src={catImg(c.id === 'coin' ? 'coin' : c.id)} alt={c.name} loading="lazy" />
            </div>
            <div className="cat-name">{c.name}</div>
            <div className="cat-count">{faDigits(c.count)} طرح</div>
          </button>
        ))}
      </div>
    </section>
  );
}

// --- Live gold price panel ---
function GoldPanel() {
  const big = [
    { l: 'طلای ۱۸ عیار', v: MARKET.gram18, u: 'تومان / گرم', c: +0.8 },
    { l: 'مظنه (مثقال ۱۷)', v: MARKET.mazaneh, u: 'تومان', c: +0.7 },
    { l: 'طلای آبشده', v: 5_265_000, u: 'تومان / گرم', c: +0.8 },
  ];
  return (
    <section className="panel" id="prices">
      <div className="sec-head">
        <div>
          <div className="sec-kicker">بازار لحظه‌ای</div>
          <h2 className="sec-title">نرخ روز طلا و سکه</h2>
        </div>
        <div className="panel-live"><span className="live-dot" />آنلاین</div>
      </div>
      <div className="panel-grid">
        <div className="panel-big">
          {big.map((b, i) => (
            <div className="big-rate" key={i}>
              <div className="big-rate-l">{b.l}</div>
              <div className="big-rate-v"><CountUp to={b.v} /> <i>{b.u}</i></div>
              <Change v={b.c} />
            </div>
          ))}
          <div className="panel-note">
            قیمت محصولات بر اساس همین نرخ به‌صورت خودکار محاسبه می‌شود.
          </div>
        </div>
        <div className="panel-coins">
          <div className="coins-head"><span>سکه</span><span>قیمت (تومان)</span><span>تغییر</span></div>
          {MARKET.coins.map((c, i) => (
            <div className="coin-row" key={i}>
              <span className="coin-name"><span className="coin-disc" />{c.name}</span>
              <span className="coin-price">{faNum(c.price)}</span>
              <Change v={c.change} small />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Services band ---
function Services() {
  const items = [
    { t: 'ضمانت اصالت', d: 'فاکتور رسمی و کد ملی طلا روی هر قطعه' },
    { t: 'بازخرید تضمینی', d: 'خرید مجدد طلا با کمترین کسر اجرت' },
    { t: 'ارسال بیمه‌شده', d: 'بسته‌بندی امن و ارسال سراسری بیمه‌شده' },
    { t: 'پرداخت امن', d: 'درگاه بانکی و امکان پرداخت حضوری' },
  ];
  return (
    <section className="services">
      {items.map((s, i) => (
        <div className="svc" key={i}>
          <div className="svc-mark">{faDigits(i + 1)}</div>
          <div>
            <div className="svc-t">{s.t}</div>
            <div className="svc-d">{s.d}</div>
          </div>
        </div>
      ))}
    </section>
  );
}

// --- Footer ---
function Footer() {
  return (
    <footer className="footer">
      <div className="foot-grid">
        <div className="foot-brand">
          <Logo size="lg" />
          <p>گالری طلای آنیل، عرضه‌کننده زیورآلات طلای ۱۸ عیار با قیمت‌گذاری شفاف و ضمانت اصالت.</p>
          <div className="foot-social">
            <a>اینستاگرام</a><a>تلگرام</a><a>واتس‌اپ</a>
          </div>
        </div>
        <div className="foot-col">
          <h4>دسترسی سریع</h4>
          <a href="account.html">حساب کاربری من</a>
          <a href="account.html">کیف پول طلا</a>
          <a href="Anil Gold Gallery.html#prices">نرخ روز طلا</a>
          <a href="admin.html">پنل مدیریت فروشگاه</a>
        </div>
        <div className="foot-col">
          <h4>دسته‌بندی</h4>
          <a>انگشتر</a><a>گردنبند</a><a>النگو</a><a>سکه و شمش</a>
        </div>
        <div className="foot-col">
          <h4>تماس با ما</h4>
          <a className="ltr">۰۲۱ - ۸۸ ۱۲ ۳۴ ۵۶</a>
          <p className="foot-addr">تهران، خیابان ولیعصر، نبش کوچه آنیل، پلاک ۲۴</p>
          <div className="enamad">نماد<br/>اعتماد</div>
        </div>
      </div>
      <div className="foot-bar">
        <span>© ۱۴۰۵ گالری طلای آنیل — تمامی حقوق محفوظ است.</span>
        <span>قیمت‌ها بر اساس نرخ لحظه‌ای بازار و صرفاً جهت نمایش است.</span>
      </div>
    </footer>
  );
}

// --- Quick view modal ---
function QuickView({ p, onClose }) {
  if (!p) return null;
  const b = priceBreakdown(p.weight, p.ojrat);
  const rows = [
    { l: `ارزش طلا (${faWeight(p.weight)} گرم × نرخ روز)`, v: b.gold },
    { l: `اجرت ساخت (${faDigits(Math.round(p.ojrat * 100))}٪)`, v: b.making },
    { l: 'سود فروشنده (۷٪)', v: b.profit },
    { l: 'مالیات بر ارزش افزوده (۹٪)', v: b.tax },
  ];
  return (
    <div className="modal-wrap" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" onClick={onClose}>✕</button>
        <div className="modal-media"><Shot cat={p.cat} label={p.name} tall /></div>
        <div className="modal-info">
          {p.badge && <span className={'badge badge-' + p.cat}>{p.badge}</span>}
          <h3 className="modal-name">{p.name}</h3>
          <div className="modal-meta">
            <span>عیار {faDigits(p.karat)}</span><span className="dot">•</span>
            <span>وزن {faWeight(p.weight)} گرم</span><span className="dot">•</span>
            <span>کد {faDigits(1400 + p.id)}</span>
          </div>
          <div className="breakdown">
            <div className="bd-title">محاسبه قیمت</div>
            {rows.map((r, i) => (
              <div className="bd-row" key={i}>
                <span>{r.l}</span><span className="bd-v">{faNum(r.v)}</span>
              </div>
            ))}
            <div className="bd-row bd-total">
              <span>قیمت نهایی</span>
              <span className="bd-v">{faNum(b.total)} <i>تومان</i></span>
            </div>
          </div>
          <div className="modal-cta">
            <button className="btn btn-gold">افزودن به سبد خرید</button>
            <button className="btn btn-ghost">استعلام تلفنی</button>
          </div>
          <div className="modal-trust">ضمانت اصالت · فاکتور رسمی · بازخرید تضمینی</div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Hero, CategoryStrip, GoldPanel, Services, Footer, QuickView });
