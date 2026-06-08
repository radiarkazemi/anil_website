// ===== main app =====
const { useState: useStateApp } = React;

function Nav({ cart, active, onPick }) {
  const links = [
    { id: 'all', t: 'همه محصولات' },
    { id: 'ring', t: 'انگشتر' },
    { id: 'necklace', t: 'گردنبند' },
    { id: 'bangle', t: 'النگو' },
    { id: 'coin', t: 'سکه' },
  ];
  return (
    <header className="nav">
      <Logo />
      <nav className="nav-links">
        {links.map((l) => (
          <button
            key={l.id}
            className={'nav-link ' + (active === l.id ? 'on' : '')}
            onClick={() => onPick(l.id)}
          >{l.t}</button>
        ))}
        <a className="nav-link" href="Anil Atelier.html" style={{ color: 'var(--gold-br)' }}>اتلیه و سفارش ✦</a>
        <button className="nav-link">نرخ روز</button>
      </nav>
      <div className="nav-actions">
        <div className="nav-search">
          <span className="srch-ic">⌕</span>
          <input placeholder="جستجوی محصول..." />
        </div>
        <a className="nav-ic" href="account.html" aria-label="account" title="حساب کاربری">
          <span style={{ fontSize: 17 }}>☺</span>
        </a>
        <a className="nav-ic" href="account.html" aria-label="cart">
          <span className="cart-ic">⛁</span>
          {cart > 0 && <span className="cart-badge">{faDigits(cart)}</span>}
        </a>
      </div>
    </header>
  );
}

function App() {
  const [filter, setFilter] = useStateApp('all');
  const [open, setOpen] = useStateApp(null);
  const [cart, setCart] = useStateApp(2);
  const ioRef = React.useRef(null);

  React.useEffect(() => {
    const root = document.documentElement;
    root.classList.add('anim');
    // nav glass-lift on scroll
    const nav = document.querySelector('.nav');
    const onScroll = () => { if (nav) nav.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    // scroll reveal (shared observer)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });
    ioRef.current = io;
    const groups = [
      ['.cats .cat', 55],
      ['.gallery > .sec-head', 0],
      ['.panel .sec-head', 0],
      ['.panel-big', 0], ['.panel-coins', 90],
      ['.services .svc', 80],
      ['.footer .foot-grid > *', 70],
      ['.footer .foot-bar', 0],
    ];
    groups.forEach(([sel, step]) => {
      document.querySelectorAll(sel).forEach((el, i) => {
        el.classList.add('reveal');
        el.style.setProperty('--d', (i * step) + 'ms');
        io.observe(el);
      });
    });
    // trigger hero entrance shortly after mount (setTimeout fires even when rAF is throttled)
    const hero = document.querySelector('.hero');
    if (hero) void hero.offsetWidth; // commit base (hidden) style so the transition plays
    const t = setTimeout(() => { hero && hero.classList.add('hero-in'); }, 60);
    // settle: lock visible end-state after the entrance window (robust to frozen-clock/export)
    const tSettle = setTimeout(() => { hero && hero.classList.add('motion-settled'); }, 1700);
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); clearTimeout(t); clearTimeout(tSettle); };
  }, []);

  // reveal gallery cards; re-scan whenever the filter changes (new card nodes)
  React.useEffect(() => {
    const io = ioRef.current;
    if (!io) return;
    document.querySelectorAll('.grid .card').forEach((el, i) => {
      if (!el.classList.contains('in')) {
        el.classList.add('reveal');
        el.style.setProperty('--d', ((i % 4) * 70) + 'ms');
        io.observe(el);
      }
    });
  }, [filter]);

  const shown = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.cat === filter);

  const filterLabel = filter === 'all'
    ? 'منتخب گالری'
    : (CATEGORIES.find((c) => c.id === filter) || {}).name || '';

  const scrollToGallery = () => {
    const el = document.getElementById('gallery');
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
  };

  return (
    <div className="page">
      <Ticker />
      <Nav cart={cart} active={filter} onPick={(id) => { setFilter(id); scrollToGallery(); }} />
      <Hero onShop={scrollToGallery} />
      <CategoryStrip active={filter} onPick={(id) => { setFilter(id); scrollToGallery(); }} />

      <section className="gallery" id="gallery">
        <div className="sec-head">
          <div>
            <div className="sec-kicker">گالری محصولات</div>
            <h2 className="sec-title">{filterLabel}</h2>
          </div>
          <div className="filter-tabs">
            <button className={'ftab ' + (filter === 'all' ? 'on' : '')} onClick={() => setFilter('all')}>همه</button>
            {CATEGORIES.slice(0, 5).map((c) => (
              <button key={c.id} className={'ftab ' + (filter === c.id ? 'on' : '')} onClick={() => setFilter(c.id)}>{c.name}</button>
            ))}
          </div>
        </div>
        <div className="grid">
          {shown.map((p) => <ProductCard key={p.id} p={p} onOpen={setOpen} />)}
        </div>
        {shown.length === 0 && <div className="empty">محصولی در این دسته یافت نشد.</div>}
      </section>

      <GoldPanel />
      <Services />
      <Footer />

      <QuickView p={open} onClose={() => setOpen(null)} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
