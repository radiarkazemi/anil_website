// ===== shared visual components =====
const { useState, useEffect, useRef } = React;

// --- Logo wordmark (آنیل / ANIL) ---
function Logo({ size = 'md' }) {
  const s = size === 'lg';
  return (
    <div className="logo" style={{ gap: s ? 14 : 11 }}>
      <div className="logo-mark" style={{ width: s ? 46 : 38, height: s ? 46 : 38 }}>
        <span>آ</span>
      </div>
      <div className="logo-text">
        <div className="logo-fa" style={{ fontSize: s ? 23 : 19 }}>گالری طلای آنیل</div>
        <div className="logo-en" style={{ fontSize: s ? 10 : 9 }}>ANIL GOLD GALLERY</div>
      </div>
    </div>
  );
}

// --- change arrow ---
function Change({ v, small }) {
  const up = v >= 0;
  return (
    <span className={'chg ' + (up ? 'up' : 'dn')} style={small ? { fontSize: 11 } : null}>
      <span className="chg-ar">{up ? '▲' : '▼'}</span>
      {faDigits(Math.abs(v).toFixed(1))}٪
    </span>
  );
}

// --- elegant product image placeholder (gold-lit) ---
function Placeholder({ tint = 80, label = 'تصویر محصول', tall }) {
  return (
    <div className="ph" style={{ aspectRatio: tall ? '3 / 4' : '1 / 1' }}>
      <div className="ph-glow" style={{ background:
        `radial-gradient(60% 60% at 50% 38%, oklch(0.82 0.13 ${tint} / 0.55), transparent 70%)` }} />
      <div className="ph-stripes" />
      <div className="ph-gem" style={{ background:
        `linear-gradient(145deg, oklch(0.92 0.11 ${tint}), oklch(0.66 0.14 ${tint}))` }} />
      <span className="ph-tag">{label}</span>
    </div>
  );
}

// --- product image in a studio frame ---
function Shot({ cat, label, tall, className }) {
  return (
    <div className={'shot ' + (className || '')} style={{ aspectRatio: tall ? '3 / 4' : '1 / 1' }}>
      <img src={catImg(cat)} alt={label || ''} loading="lazy" />
    </div>
  );
}

// --- live price ticker (marquee) ---
function Ticker() {
  const row = (t, i) => (
    <div className="tick" key={i}>
      <span className="tick-label">{t.label}</span>
      <span className="tick-val">{faNum(t.value)}</span>
      <span className="tick-unit">{t.unit}</span>
      <Change v={t.change} small />
    </div>
  );
  return (
    <div className="ticker">
      <div className="ticker-live">
        <span className="live-dot" />
        نرخ لحظه‌ای
      </div>
      <div className="ticker-track">
        <div className="ticker-move">
          {TICKER.map(row)}
          {TICKER.map((t, i) => row(t, i + 100))}
        </div>
      </div>
      <div className="ticker-time">به‌روزرسانی: همین حالا</div>
    </div>
  );
}

// --- product card ---
function ProductCard({ p, onOpen }) {
  const total = totalPrice(p.weight, p.ojrat);
  return (
    <article className="card" onClick={() => onOpen(p)}>
      <div className="card-media">
        {p.badge && <span className={'badge badge-' + p.cat}>{p.badge}</span>}
        <Shot cat={p.cat} label={p.name} />
        <button className="quick">مشاهده و قیمت</button>
      </div>
      <div className="card-body">
        <h3 className="card-name">{p.name}</h3>
        <div className="card-meta">
          <span>عیار {faDigits(p.karat)}</span>
          <span className="dot">•</span>
          <span>{faWeight(p.weight)} گرم</span>
        </div>
        <div className="card-price">
          <span className="price-num">{faNum(total)}</span>
          <span className="price-unit">تومان</span>
        </div>
      </div>
    </article>
  );
}

// --- count-up number that animates when scrolled into view (robust to frozen clock) ---
function CountUp({ to, dur = 1500, format = faNum, suffix = '' }) {
  const [v, setV] = useState(to); // default = final value, so it's always correct
  const ref = useRef(null);
  const ran = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setV(to); return; }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !ran.current) {
        ran.current = true;
        setV(0);
        const t0 = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setV(to * eased);
          if (p < 1) raf = requestAnimationFrame(tick); else setV(to);
        };
        raf = requestAnimationFrame(tick);
      }
    }, { threshold: 0.45 });
    io.observe(el);
    // fallback: lock the real value even if rAF/clock is frozen (export, offscreen render)
    const settle = setTimeout(() => setV(to), dur + 1400);
    return () => { io.disconnect(); cancelAnimationFrame(raf); clearTimeout(settle); };
  }, [to]);
  return <span ref={ref} className="count">{format(Math.round(v))}{suffix}</span>;
}

Object.assign(window, { Logo, Change, Placeholder, Shot, Ticker, ProductCard, CountUp });
