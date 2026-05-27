// shared.jsx — shared wireframe primitives + header/footer/mega-menu

// ── Sketchy primitives ───────────────────────────────────────────
const wireStyles = {
  ink: "#1a1a1a",
  paper: "#fbf8f1",
  paperAlt: "#f1ece0",
  accent: "#d23a1f",    // red marker
  yellow: "#f9d24a",    // highlighter
  muted: "#9b9385",
};

// X-hatched image placeholder
function ImgBox({ w, h, label, style, big }) {
  return (
    <div className="wf-img" style={{ width: w, height: h, ...style }}>
      <svg className="wf-img-x" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <line x1="0" y1="0" x2="100" y2="100" />
        <line x1="100" y1="0" x2="0" y2="100" />
      </svg>
      {label && <span className="wf-img-label" style={big ? { fontSize: 13 } : null}>{label}</span>}
    </div>
  );
}

// Scribbled annotation (Caveat font, with arrow)
function Note({ text, style, arrow }) {
  const showAnn = window.__showAnnotations !== false;
  if (!showAnn) return null;
  return (
    <div className="wf-note" style={style}>
      <span>{text}</span>
      {arrow && <span className="wf-note-arrow" style={{ transform: `rotate(${arrow}deg)` }}>↘</span>}
    </div>
  );
}

// Pill / chip
function Chip({ children, style, kind = "outline" }) {
  return <span className={`wf-chip wf-chip-${kind}`} style={style}>{children}</span>;
}

// Sketchy button
function BtnSketch({ children, kind = "primary", size = "md", style }) {
  return <span className={`wf-btn wf-btn-${kind} wf-btn-${size}`} style={style}>{children}</span>;
}

// Flag icons (simple SVG)
function FlagGB() {
  return (
    <svg viewBox="0 0 30 20" width="22" height="14" aria-hidden>
      <rect width="30" height="20" fill="#012169"/>
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#fff" strokeWidth="3"/>
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="1.5"/>
      <path d="M15,0 V20 M0,10 H30" stroke="#fff" strokeWidth="5"/>
      <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3"/>
    </svg>
  );
}
function FlagID() {
  return (
    <svg viewBox="0 0 30 20" width="22" height="14" aria-hidden>
      <rect width="30" height="10" fill="#e8443a"/>
      <rect y="10" width="30" height="10" fill="#fff"/>
    </svg>
  );
}

// ── Header (top utility bar + main row) ──────────────────────────
function Header({ t, lang, onLang, showMega, onMegaToggle, openCat }) {
  const cats = ["bed", "dining", "office", "storage", "stairs", "others"];
  return (
    <div className="wf-header">
      <div className="wf-util">
        <span>📍 {t("storeLoc")}</span>
        <span className="wf-util-mid">🚚 {t("free_ship")}</span>
        <div className="wf-lang">
          <button className={`wf-flag ${lang === "en" ? "on" : ""}`} onClick={() => onLang && onLang("en")} aria-label="English">
            <FlagGB /><span>EN</span>
          </button>
          <span className="wf-lang-sep">/</span>
          <button className={`wf-flag ${lang === "id" ? "on" : ""}`} onClick={() => onLang && onLang("id")} aria-label="Indonesia">
            <FlagID /><span>ID</span>
          </button>
        </div>
      </div>
      <div className="wf-main">
        <div className="wf-logo">
          <span className="wf-logo-mark">F</span>
          <span className="wf-logo-text">Furnicenter</span>
        </div>
        <div className="wf-search">
          <span className="wf-search-icon">⌕</span>
          <span className="wf-search-ph">{t("search")}</span>
        </div>
        <div className="wf-icons">
          <span>♡</span>
          <span>👤 {t("account")}</span>
          <span className="wf-cart">🛒 {t("cart")} <em>(2)</em></span>
        </div>
      </div>
      <nav className="wf-nav">
        {cats.map((c) => (
          <button key={c} className={`wf-nav-item ${openCat === c ? "open" : ""}`}
            onClick={() => onMegaToggle && onMegaToggle(c)}>
            {t(c)} <span className="wf-caret">▾</span>
          </button>
        ))}
        <span className="wf-nav-sale">🔥 SALE</span>
      </nav>
      {showMega && openCat && <MegaMenu t={t} cat={openCat} />}
    </div>
  );
}

// ── Mega menu panel ──────────────────────────────────────────────
const MEGA = {
  bed: {
    columns: [
      ["spring_bed", "foam_bed", "bed_set", "mattress_topper"],
    ],
    feature: { label: "Ramadan Sale", sub: "30% off all beds" },
  },
  dining: {
    columns: [["dining_set", "side_board", "dining_chair"]],
    feature: { label: "Free chair", sub: "with any dining set" },
  },
  office: {
    columns: [["office_chair", "study_desk", "office_cabinet", "filing_cabinet"]],
    feature: { label: "WFH bundle", sub: "Desk + chair save 15%" },
  },
  storage: {
    columns: [["wardrobe", "shoe_rack", "office_cabinet", "filing_cabinet"]],
    feature: { label: "New", sub: "Modular wardrobes" },
  },
  stairs: {
    columns: [["stairs_wood", "stairs_metal"]],
    feature: { label: "Custom build", sub: "Made-to-order" },
  },
  others: {
    columns: [["misc"]],
    feature: { label: "Accessories", sub: "Lamps, rugs, mirrors" },
  },
};

function MegaMenu({ t, cat }) {
  const m = MEGA[cat];
  if (!m) return null;
  return (
    <div className="wf-mega">
      <div className="wf-mega-cols">
        {m.columns.map((col, i) => (
          <ul key={i} className="wf-mega-col">
            <li className="wf-mega-head">{t(cat)}</li>
            {col.map((k) => (
              <li key={k}>· {t(k)}</li>
            ))}
            <li className="wf-mega-view">→ {t("view_all")}</li>
          </ul>
        ))}
      </div>
      <div className="wf-mega-feature">
        <ImgBox w="100%" h={130} label="category hero img" />
        <div className="wf-mega-feat-text">
          <strong>{m.feature.label}</strong>
          <span>{m.feature.sub}</span>
        </div>
      </div>
    </div>
  );
}

// ── Product card ─────────────────────────────────────────────────
function ProductCard({ t, name, badge, mobile, h }) {
  return (
    <div className={`wf-prod ${mobile ? "wf-prod-m" : ""}`}>
      <div className="wf-prod-img-wrap">
        <ImgBox w="100%" h={h || (mobile ? 110 : 170)} label="product" />
        {badge && <span className="wf-prod-badge">{badge}</span>}
        <span className="wf-prod-fav">♡</span>
      </div>
      <div className="wf-prod-meta">
        <span className="wf-prod-name">{name || t("product")}</span>
        <div className="wf-prod-price">
          <strong>{t("price")}</strong>
          <s>{t("old_price")}</s>
        </div>
      </div>
    </div>
  );
}

// ── Section title with "view all →" ──────────────────────────────
function SectionTitle({ title, action }) {
  return (
    <div className="wf-sec-head">
      <h3>{title}</h3>
      {action && <span className="wf-sec-action">{action} →</span>}
    </div>
  );
}

// ── "Shop by category" tiles ─────────────────────────────────────
function CategoryTiles({ t, mobile }) {
  const cats = ["bed", "dining", "office", "storage", "stairs", "others"];
  return (
    <div className={`wf-cats ${mobile ? "wf-cats-m" : ""}`}>
      {cats.map((c) => (
        <div key={c} className="wf-cat-tile">
          <ImgBox w="100%" h={mobile ? 70 : 110} />
          <span className="wf-cat-name">{t(c)}</span>
        </div>
      ))}
    </div>
  );
}

// ── Why us strip ─────────────────────────────────────────────────
function WhyUs({ t, mobile }) {
  const items = [
    { i: "🚚", k: "why_ship" },
    { i: "🛡", k: "why_warranty" },
    { i: "💳", k: "why_pay" },
    { i: "🏬", k: "why_support" },
  ];
  return (
    <div className={`wf-why ${mobile ? "wf-why-m" : ""}`}>
      {items.map((x) => (
        <div key={x.k} className="wf-why-item">
          <span className="wf-why-icon">{x.i}</span>
          <div>
            <strong>{t(x.k)}</strong>
            <span>{t(x.k + "_sub")}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Product strip (horizontal) ───────────────────────────────────
function ProductStrip({ t, n = 4, badges = [], mobile }) {
  return (
    <div className={`wf-strip ${mobile ? "wf-strip-m" : ""}`}>
      {Array.from({ length: n }).map((_, i) => (
        <ProductCard key={i} t={t} badge={badges[i]} mobile={mobile} />
      ))}
    </div>
  );
}

// ── Footer ───────────────────────────────────────────────────────
function Footer({ t, mobile }) {
  return (
    <div className={`wf-footer ${mobile ? "wf-footer-m" : ""}`}>
      <div className="wf-footer-cols">
        <div>
          <div className="wf-logo wf-logo-foot"><span className="wf-logo-mark">F</span><span>Furnicenter</span></div>
          <p className="wf-foot-tag">Furniture that lasts. <br/>Jakarta · Bandung · Surabaya · +9 more</p>
        </div>
        <div>
          <strong>{t("about")}</strong>
          <ul><li>Our story</li><li>Showrooms</li><li>Sustainability</li><li>Careers</li></ul>
        </div>
        <div>
          <strong>{t("help")}</strong>
          <ul><li>Shipping</li><li>Returns</li><li>Warranty</li><li>Contact</li></ul>
        </div>
        <div className="wf-news">
          <strong>{t("newsletter")}</strong>
          <div className="wf-news-row">
            <span className="wf-news-input">{t("your_email")}</span>
            <BtnSketch>{t("subscribe")}</BtnSketch>
          </div>
          <div className="wf-social">IG · FB · TT · WA</div>
        </div>
      </div>
      <div className="wf-foot-bar">© 2026 Furnicenter · PT. Furnicenter Indonesia</div>
    </div>
  );
}

Object.assign(window, {
  wireStyles, ImgBox, Note, Chip, BtnSketch, FlagGB, FlagID,
  Header, MegaMenu, ProductCard, SectionTitle, CategoryTiles,
  WhyUs, ProductStrip, Footer, MEGA,
});
