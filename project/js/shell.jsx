// ===== shared dashboard shell components (account + admin) =====
const { useState: useStateSh } = React;

function Avatar({ name, size = 38 }) {
  const ch = (name || '؟').trim().charAt(0);
  return <div className="avatar" style={{ width: size, height: size, fontSize: size * 0.4 }}>{ch}</div>;
}

function Sidebar({ title, items, active, onPick, user, footLink }) {
  return (
    <aside className="side">
      <div className="side-logo"><a href="Anil Gold Gallery.html" style={{ textDecoration: 'none' }}><Logo /></a></div>
      <div className="side-sec">{title}</div>
      {items.map((it) => (
        it.sec
          ? <div className="side-sec" key={it.sec}>{it.sec}</div>
          : <button key={it.id} className={'side-link ' + (active === it.id ? 'on' : '')} onClick={() => onPick(it.id)}>
              <span className="side-ic">{it.ic}</span>
              {it.t}
              {it.badge && <span className="side-badge">{it.badge}</span>}
            </button>
      ))}
      <div className="side-foot">
        {footLink}
        <div className="side-user">
          <Avatar name={user.name} />
          <div>
            <b>{user.name}</b>
            <span>{user.sub}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

function Topbar({ title, sub, children }) {
  return (
    <div className="topbar">
      <div>
        <h1>{title}</h1>
        {sub && <div className="topbar-sub">{sub}</div>}
      </div>
      <div className="topbar-spacer" />
      <div className="top-rate">
        <span className="live-dot" />
        طلای ۱۸: <b>{faNum(MARKET.gram18)}</b>
      </div>
      {children}
    </div>
  );
}

function Stat({ ic, label, value, unit, chg }) {
  return (
    <div className="stat">
      <div className="stat-top">
        <span className="stat-ic">{ic}</span>
        {chg !== undefined && <Change v={chg} />}
      </div>
      <div className="stat-l">{label}</div>
      <div className="stat-v">{value}{unit && <small> {unit}</small>}</div>
    </div>
  );
}

function Box({ title, link, onLink, children, pad }) {
  return (
    <div className="box">
      {title && (
        <div className="box-head">
          <h3>{title}</h3>
          {link && <span className="link" onClick={onLink}>{link}</span>}
        </div>
      )}
      <div className={pad ? 'box-pad' : ''}>{children}</div>
    </div>
  );
}

function StatusPill({ status }) {
  const s = STATUS[status] || { fa: status, tone: 'amber' };
  return <span className={'pill ' + s.tone}>{s.fa}</span>;
}

function Bars({ data, accentLast }) {
  const max = Math.max(...data.map((d) => d.v));
  return (
    <div className="chart">
      {data.map((d, i) => (
        <div className="bar-wrap" key={i}>
          <div className={'bar ' + (accentLast && i !== data.length - 1 ? 'muted-bar' : '')}
               style={{ height: (d.v / max * 100) + '%' }}>
            <span className="bar-v">{faNum(d.v)}</span>
          </div>
          <span className="bar-l">{d.m}</span>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { Avatar, Sidebar, Topbar, Stat, Box, StatusPill, Bars });
