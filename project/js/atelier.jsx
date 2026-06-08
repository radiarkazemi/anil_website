// ===== Anil Atelier — sections + bespoke configurator =====
const { useState: useStateAt, useMemo: useMemoAt } = React;

const motifClass = (name) => {
  const map = { 'بته‌جقه': 'm-boteh', 'اسلیمی': 'm-eslimi', 'گل شاه‌عباسی': 'm-shah', 'خط نستعلیق': 'm-khat' };
  return map[name] || 'm-eslimi';
};
const motifClassById = (id) => ({ boteh: 'm-boteh', eslimi: 'm-eslimi', shah: 'm-shah', khat: 'm-khat' }[id] || 'm-eslimi');

// ---------- NAV ----------
function AtNav() {
  return (
    <header className="nav">
      <Logo />
      <nav className="nav-links">
        <a className="nav-link" href="Anil Gold Gallery.html">گالری</a>
        <button className="nav-link on">اتلیه و سفارش</button>
        <a className="nav-link" href="Anil Gold Gallery.html#prices">نرخ روز</a>
        <button className="nav-link">میراث ایرانی</button>
      </nav>
      <div className="nav-actions">
        <a className="nav-link nav-back" href="Anil Gold Gallery.html">→ بازگشت به فروشگاه</a>
        <a className="nav-ic" href="account.html" aria-label="account" title="حساب کاربری">
          <span style={{ fontSize: 17 }}>☺</span>
        </a>
      </div>
    </header>
  );
}

// ---------- HERO ----------
function AtHero({ onStart }) {
  const poem = POEMS[0];
  return (
    <section className="at-hero">
      <div className="at-hero-bg" />
      <div className="at-hero-girih girih" />
      <div className="at-hero-inner">
        <div className="at-eyebrow">اتلیهٔ میراث آنیل</div>
        <h1 className="at-title">
          طلایی که <span className="gold-ink">داستانِ ایران</span><br />را روایت می‌کند
        </h1>
        <p className="at-sub">
          از فیروزهٔ نیشابور تا مینای لاجوردی اصفهان و قلم استادکاران — قطعهٔ خود را
          نقش به نقش بسازید و قیمتش را لحظه‌ای، بر اساس نرخ روز طلا، ببینید.
        </p>
        <div className="at-couplet">
          <div className="verse">«{poem.v1}<br />{poem.v2}»</div>
          <div className="poet">— {poem.poet}</div>
        </div>
        <div className="at-hero-cta">
          <button className="btn btn-gold" onClick={onStart}>شروع طراحی اختصاصی</button>
          <button className="btn btn-ghost" onClick={() => document.getElementById('heritage')?.scrollIntoView({ behavior: 'smooth' })}>تماشای میراث</button>
        </div>
        <div className="at-hero-stats">
          <div><b>۳</b><span>هنر اصیل ایرانی</span></div>
          <div><b>۱۲ روز</b><span>زمان ساخت سفارش</span></div>
          <div><b>۱۰۰٪</b><span>دست‌ساز با شناسنامه</span></div>
        </div>
      </div>
    </section>
  );
}

// ---------- CRAFTS BAND ----------
function CraftsBand() {
  return (
    <section className="crafts">
      <div className="sec-head">
        <div>
          <div className="sec-kicker">هنرِ دست</div>
          <h2 className="sec-title">سه هنرِ کهنِ زرگری ایران</h2>
        </div>
      </div>
      <div className="craft-grid">
        {CRAFTS.map((c) => (
          <div className="craft" key={c.id}>
            {c.city && <span className="craft-city">{c.city}</span>}
            <div className="craft-swatch" style={{ background: c.swatch }}>
              <div className={'tex ' + (c.id === 'plain' ? '' : c.id === 'firoozeh' ? 'm-eslimi' : c.id === 'meenakari' ? 'm-shah' : 'm-boteh')} />
            </div>
            <div className="craft-name">{c.name}</div>
            <div className="craft-en">{c.en}</div>
            <div className="craft-desc">{c.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- PIECE PREVIEW ----------
function PiecePreview({ piece, craft, motif, weight, engrave }) {
  const isRing = piece.shape === 'ring';
  const mclass = motifClassById(motif.id);

  // stone appearance per craft
  let stoneStyle = null, stoneCls = 'piece-stone', showStone = true, glow = 'oklch(0.82 0.13 86 / 0.6)';
  if (craft.turquoise) {
    stoneStyle = { background: 'radial-gradient(60% 60% at 38% 32%, oklch(0.86 0.10 198), oklch(0.60 0.12 205))' };
    glow = 'oklch(0.72 0.12 200 / 0.6)';
  } else if (craft.enamel) {
    stoneStyle = { background: 'radial-gradient(60% 60% at 38% 32%, oklch(0.62 0.18 250), oklch(0.42 0.18 258))' };
    glow = 'oklch(0.55 0.18 252 / 0.55)';
  } else if (craft.id === 'plain') {
    stoneStyle = { background: 'radial-gradient(60% 60% at 38% 32%, oklch(0.96 0.04 90), oklch(0.78 0.1 84))' };
    stoneCls = 'piece-stone gem';
  } else { // ghalamzani — no central stone, motif on the metal
    showStone = false;
  }

  return (
    <div className="piece" style={{ transform: isRing ? 'none' : 'scale(1.04)' }}>
      <div className="cfg-glow" style={{ background: glow }} />
      <div className={'piece-band' + (isRing ? '' : ' disc')}>
        <div className={'tex ' + mclass} />
      </div>
      {showStone
        ? <div className={stoneCls} style={stoneStyle} />
        : <div className="piece-stone hidden" />}
      {engrave && <div className="piece-engrave">{engrave}</div>}
    </div>
  );
}

// ---------- CONFIGURATOR ----------
function Configurator() {
  const [pieceId, setPieceId] = useStateAt('ring');
  const [karat, setKarat] = useStateAt(18);
  const [craftId, setCraftId] = useStateAt('firoozeh');
  const [motifId, setMotifId] = useStateAt('eslimi');
  const [engrave, setEngrave] = useStateAt('');

  const piece = PIECES.find((p) => p.id === pieceId);
  const craft = CRAFTS.find((c) => c.id === craftId);
  const motif = MOTIFS.find((m) => m.id === motifId);

  const [weight, setWeight] = useStateAt(piece.baseW);
  // keep weight in a sensible band when piece changes
  React.useEffect(() => { setWeight(piece.baseW); }, [pieceId]);

  const minW = +(piece.baseW * 0.6).toFixed(1);
  const maxW = +(piece.baseW * 2.2).toFixed(1);

  const calc = useMemoAt(() => {
    const gramRate = MARKET.gram18 * (karat / 18);
    const ojrat = piece.ojrat + craft.surcharge;
    const b = priceBreakdown(weight, ojrat, gramRate);
    const stone = craft.stone ? Math.round(craft.stone.perGram * weight) : 0;
    return { ...b, stone, total: b.total + stone, ojrat };
  }, [pieceId, karat, craftId, weight]);

  return (
    <section className="atelier" id="configurator">
      <div className="sec-head">
        <div>
          <div className="sec-kicker">سفارش‌سازِ اختصاصی</div>
          <h2 className="sec-title">قطعهٔ خود را بسازید</h2>
        </div>
        <div className="panel-live"><span className="live-dot" />قیمت زنده</div>
      </div>

      <div className="cfg-grid">
        {/* PREVIEW */}
        <div className="cfg-stage">
          <div className="cfg-stage-girih girih" />
          <div className="cfg-canvas">
            <PiecePreview piece={piece} craft={craft} motif={motif} weight={weight} engrave={engrave} />
          </div>
          <div className="cfg-stage-foot">
            <span className="lbl">{piece.name} · {craft.name} · نقش {motif.name}</span>
            <span className="val">عیار {faDigits(karat)} · {faWeight(weight)} گرم</span>
          </div>
        </div>

        {/* CONTROLS */}
        <div className="cfg-panel">
          {/* piece */}
          <div className="cfg-step">
            <div className="cfg-step-h"><span className="cfg-step-n">۱</span>نوع قطعه</div>
            <div className="cfg-opts">
              {PIECES.map((p) => (
                <button key={p.id} className={'opt ' + (pieceId === p.id ? 'on' : '')} onClick={() => setPieceId(p.id)}>{p.name}</button>
              ))}
            </div>
          </div>

          {/* craft */}
          <div className="cfg-step">
            <div className="cfg-step-h"><span className="cfg-step-n">۲</span>هنر و تکنیک</div>
            <div className="cfg-opts">
              {CRAFTS.map((c) => (
                <button key={c.id} className={'opt opt-craft ' + (craftId === c.id ? 'on' : '')} onClick={() => setCraftId(c.id)}>
                  <span className="sw" style={{ background: c.swatch }} />
                  <span>{c.name}{c.surcharge > 0 && <small>+{faDigits(Math.round(c.surcharge * 100))}٪ اجرت</small>}</span>
                </button>
              ))}
            </div>
          </div>

          {/* motif */}
          <div className="cfg-step">
            <div className="cfg-step-h"><span className="cfg-step-n">۳</span>نقش ایرانی</div>
            <div className="cfg-opts">
              {MOTIFS.map((m) => (
                <button key={m.id} className={'opt ' + (motifId === m.id ? 'on' : '')} onClick={() => setMotifId(m.id)}>{m.name}</button>
              ))}
            </div>
          </div>

          {/* karat + weight */}
          <div className="cfg-step">
            <div className="cfg-step-h"><span className="cfg-step-n">۴</span>عیار و وزن</div>
            <div className="cfg-opts" style={{ marginBottom: 16 }}>
              {[18, 21].map((k) => (
                <button key={k} className={'opt ' + (karat === k ? 'on' : '')} onClick={() => setKarat(k)}>عیار {faDigits(k)}</button>
              ))}
            </div>
            <div className="cfg-slider">
              <input type="range" min={minW} max={maxW} step="0.1" value={weight}
                onChange={(e) => setWeight(+e.target.value)} />
              <span className="cfg-weight-v">{faWeight(weight)} <i>گرم</i></span>
            </div>
          </div>

          {/* engrave */}
          <div className="cfg-step">
            <div className="cfg-step-h"><span className="cfg-step-n">۵</span>حکّاکی (اختیاری)</div>
            <input className="cfg-engrave" maxLength={18} value={engrave}
              onChange={(e) => setEngrave(e.target.value)} placeholder="نام، تاریخ یا یک واژهٔ پارسی…" />
            <div className="cfg-hint">روی قطعه با خط نستعلیق حکّاکی می‌شود — حداکثر ۱۸ نویسه.</div>
          </div>

          {/* price */}
          <div className="cfg-price">
            <div className="cfg-bd-row"><span>ارزش طلا ({faWeight(weight)} گرم × نرخ روز)</span><span className="cfg-bd-v">{faNum(calc.gold)}</span></div>
            <div className="cfg-bd-row"><span>اجرت و هنرِ دست ({faDigits(Math.round(calc.ojrat * 100))}٪)</span><span className="cfg-bd-v">{faNum(calc.making)}</span></div>
            {calc.stone > 0 && (
              <div className="cfg-bd-row"><span>فیروزهٔ نیشابور</span><span className="cfg-bd-v">{faNum(calc.stone)}</span></div>
            )}
            <div className="cfg-bd-row"><span>سود فروشنده (۷٪)</span><span className="cfg-bd-v">{faNum(calc.profit)}</span></div>
            <div className="cfg-bd-row"><span>مالیات بر ارزش افزوده (۹٪)</span><span className="cfg-bd-v">{faNum(calc.tax)}</span></div>
            <div className="cfg-total">
              <span className="t-l">برآورد نهایی</span>
              <span className="t-v">{faNum(calc.total)} <i>تومان</i></span>
            </div>
          </div>
          <div className="cfg-actions">
            <button className="btn btn-gold">ثبت سفارش ساخت</button>
            <button className="btn btn-ghost">گفت‌وگو با طراح</button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- HERITAGE GALLERY ----------
function HeritageGallery() {
  return (
    <section className="heritage" id="heritage">
      <div className="sec-head">
        <div>
          <div className="sec-kicker">مجموعهٔ میراث</div>
          <h2 className="sec-title">قطعاتی با روحِ ایرانی</h2>
        </div>
        <div className="haft-band" style={{ maxWidth: 220 }} />
      </div>
      <div className="her-grid">
        {HERITAGE.map((h, i) => {
          const total = totalPrice(h.weight, h.ojrat);
          const poem = POEMS[i % POEMS.length];
          return (
            <article className="her-card" key={h.id}>
              <div className="her-media">
                <div className={'tex ' + motifClass(h.motif)} />
                <div className="her-gem" style={{ background:
                  `radial-gradient(60% 60% at 38% 32%, oklch(0.90 0.10 ${h.tint}), oklch(0.62 0.13 ${h.tint}))` }} />
                <span className="her-craft-pill">{h.craft}</span>
              </div>
              <div className="her-body">
                <div className="her-name">{h.name}</div>
                <div className="her-verse">«{poem.v1}»</div>
                <div className="her-foot">
                  <span className="her-motif">نقش {h.motif} · {faWeight(h.weight)} گرم</span>
                  <span className="her-price">{faNum(total)} <i>ت</i></span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

// ---------- PROCESS ----------
function ProcessTimeline() {
  return (
    <section className="process">
      <div className="sec-head">
        <div>
          <div className="sec-kicker">از طرح تا تحویل</div>
          <h2 className="sec-title">مسیر ساختِ سفارش شما</h2>
        </div>
      </div>
      <div className="proc-track">
        {PROCESS.map((s) => (
          <div className="proc-step" key={s.n}>
            <div className="proc-dot">{faDigits(s.n)}</div>
            <div>
              <div className="proc-t">{s.t}</div>
              <div className="proc-d">{s.d}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="at-cta">
        <div className="at-hero-girih girih" />
        <h2>قطعه‌ای بسازید که <span className="gold-ink">ماندگار</span> بماند</h2>
        <p>طراحان آنیل در کنار شما هستند تا میراث ایرانی را به یادگاری شخصی بدل کنند.</p>
        <div className="at-hero-cta">
          <button className="btn btn-gold" onClick={() => document.getElementById('configurator')?.scrollIntoView({ behavior: 'smooth' })}>شروع طراحی</button>
          <a className="btn btn-ghost" href="account.html">سفارش‌های من</a>
        </div>
      </div>
    </section>
  );
}

// ---------- APP ----------
function AtelierApp() {
  const start = () => document.getElementById('configurator')?.scrollIntoView({ behavior: 'smooth' });
  return (
    <div className="page">
      <Ticker />
      <AtNav />
      <AtHero onStart={start} />
      <CraftsBand />
      <Configurator />
      <HeritageGallery />
      <ProcessTimeline />
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<AtelierApp />);
