// hifi-shared.jsx — hi-fi shared components

// ── Image placeholder with stripes + monospace label ─────────────
function HFImg({ h, w, label, tone, style }) {
  const cls = "hf-img" + (tone ? ` hf-img-tone-${tone}` : "");
  return (
    <div className={cls} style={{ height: h, width: w || "100%", ...style }}>
      {label && <span className="hf-img-label">[ {label} ]</span>}
    </div>
  );
}

// ── Flag icons ───────────────────────────────────────────────────
function HFFlagGB() {
  return (
    <svg viewBox="0 0 30 20" width="18" height="12" aria-hidden style={{ borderRadius: 2, overflow: "hidden", verticalAlign: "middle" }}>
      <rect width="30" height="20" fill="#012169"/>
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#fff" strokeWidth="3"/>
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="1.5"/>
      <path d="M15,0 V20 M0,10 H30" stroke="#fff" strokeWidth="5"/>
      <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3"/>
    </svg>
  );
}
function HFFlagID() {
  return (
    <svg viewBox="0 0 30 20" width="18" height="12" aria-hidden style={{ borderRadius: 2, overflow: "hidden", verticalAlign: "middle" }}>
      <rect width="30" height="10" fill="#e8443a"/>
      <rect y="10" width="30" height="10" fill="#fff"/>
    </svg>
  );
}

// ── Icons (inline minimalist svg) ────────────────────────────────
const HFIcon = {
  search: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="7"/><path d="m20 20-3-3"/></svg>,
  heart: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 21s-7-4.5-9.5-9C1 9.5 2 6 5.5 5.5 8 5.2 10 6.5 12 9c2-2.5 4-3.8 6.5-3.5 3.5.5 4.5 4 3 6.5C19 16.5 12 21 12 21z"/></svg>,
  user: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-7 8-7s8 3 8 7"/></svg>,
  bag: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8a3 3 0 1 1 6 0"/></svg>,
  pin: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s7-6.5 7-13a7 7 0 0 0-14 0c0 6.5 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/></svg>,
  truck: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="7" width="11" height="9"/><path d="M13 10h5l3 3v3h-8z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>,
  shield: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 3 4 6v5c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-3z"/><path d="m9 12 2 2 4-4"/></svg>,
  card: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/></svg>,
  store: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 7l1-3h16l1 3"/><path d="M3 7v13h18V7"/><path d="M3 7c0 2 2 3 4 3s4-1 4-3c0 2 2 3 4 3s4-1 4-3"/></svg>,
  chev: (deg = 0) => <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ transform: `rotate(${deg}deg)` }}><path d="m6 9 6 6 6-6"/></svg>,
  arrow: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  burger: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 7h16M4 12h16M4 17h16"/></svg>,
  home: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/></svg>,
  grid: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/></svg>,
};

// ── HEADER ───────────────────────────────────────────────────────
function HFHeader({ t, lang, openCat, onMegaToggle }) {
  const cats = ["bed", "dining", "office", "storage", "stairs", "others"];
  return (
    <div className="hf-header">
      <div className="hf-util">
        <span>{HFIcon.pin} {t("storeLoc")}</span>
        <span className="hf-util-mid">{HFIcon.truck} {t("free_ship")}</span>
        <div className="hf-lang">
          <span className={`hf-flag ${lang === "en" ? "on" : ""}`}><HFFlagGB /> EN</span>
          <span className="hf-lang-sep">·</span>
          <span className={`hf-flag ${lang === "id" ? "on" : ""}`}><HFFlagID /> ID</span>
        </div>
      </div>
      <div className="hf-main">
        <div className="hf-logo">
          <span className="hf-logo-mark">F</span>
          <span className="hf-logo-text">Furnicenter</span>
        </div>
        <div className="hf-search">
          <span className="hf-search-icon">{HFIcon.search}</span>
          <span>{t("search")}</span>
        </div>
        <div className="hf-icons">
          <span>{HFIcon.heart}</span>
          <span>{HFIcon.user} {t("account")}</span>
          <span>{HFIcon.bag} <span className="hf-cart-badge">2</span></span>
        </div>
      </div>
      <nav className="hf-nav">
        {cats.map((c) => (
          <button key={c} className={`hf-nav-item ${openCat === c ? "open" : ""}`}
            onClick={() => onMegaToggle && onMegaToggle(c)}>
            {t(c)} <span className="hf-caret">{HFIcon.chev(0)}</span>
          </button>
        ))}
        <span className="hf-nav-sale"><span className="hf-nav-sale-dot"/> {t("flash_sale")}</span>
      </nav>
      {openCat && <HFMega t={t} cat={openCat} />}
    </div>
  );
}

const HFMEGA = {
  bed:    { items: ["spring_bed", "foam_bed", "bed_set", "mattress_topper"], featTitle: "ramadan", featSub: "ramadan_sub" },
  dining: { items: ["dining_set", "side_board", "dining_chair"], featTitle: "free_chair", featSub: "free_chair_sub" },
  office: { items: ["office_chair", "study_desk", "office_cabinet", "filing_cabinet"], featTitle: "clearance", featSub: "clearance_sub" },
  storage:{ items: ["wardrobe", "shoe_rack", "office_cabinet", "filing_cabinet"], featTitle: "ramadan", featSub: "ramadan_sub" },
  stairs: { items: ["stairs_wood", "stairs_metal"], featTitle: "clearance", featSub: "clearance_sub" },
  others: { items: ["misc"], featTitle: "ramadan", featSub: "ramadan_sub" },
};

function HFMega({ t, cat }) {
  const m = HFMEGA[cat];
  if (!m) return null;
  const half = Math.ceil(m.items.length / 2);
  const col1 = m.items.slice(0, half);
  const col2 = m.items.slice(half);
  return (
    <div className="hf-mega">
      <div className="hf-mega-col">
        <span className="hf-mega-head">{t(cat)}</span>
        {col1.map((k) => (
          <div key={k} className="hf-mega-link">
            <span>{t(k)}</span><em>view →</em>
          </div>
        ))}
        {col2.length === 0 && <a className="hf-mega-view">{t("view_all")} {t(cat)} →</a>}
      </div>
      <div className="hf-mega-col">
        <span className="hf-mega-head">More in {t(cat)}</span>
        {col2.map((k) => (
          <div key={k} className="hf-mega-link">
            <span>{t(k)}</span><em>view →</em>
          </div>
        ))}
        <a className="hf-mega-view">{t("view_all")} →</a>
      </div>
      <div className="hf-mega-col">
        <span className="hf-mega-head">Popular</span>
        <div className="hf-mega-link"><span>{t("bestsellers")}</span><em>top 20</em></div>
        <div className="hf-mega-link"><span>{t("new_arrivals")}</span><em>this week</em></div>
        <div className="hf-mega-link"><span>Project bundles</span><em>save 15%</em></div>
        <div className="hf-mega-link"><span>Showroom only</span><em>4 cities</em></div>
      </div>
      <div className="hf-mega-feature">
        <HFImg h={160} label={`featured · ${cat}`} tone="3" />
        <div className="hf-mega-feat-text">
          <strong>{t(m.featTitle)}</strong>
          <span>{t(m.featSub)}</span>
          <a>{t("shop_now")} →</a>
        </div>
      </div>
    </div>
  );
}

// ── PRODUCT CARD ─────────────────────────────────────────────────
function HFProduct({ t, name, cat, price, oldPrice, badge, badgeKind, rating, mobile, tone }) {
  return (
    <div className={`hf-prod ${mobile ? "hf-prod-m" : ""}`}>
      <div className="hf-prod-img-wrap">
        <HFImg label={cat || "product"} tone={tone || (Math.random() > 0.5 ? "2" : "4")} />
        {badge && <span className={`hf-prod-badge hf-tag ${badgeKind || ""}`}>{badge}</span>}
        <span className="hf-prod-fav">{HFIcon.heart}</span>
      </div>
      <div className="hf-prod-meta">
        <span className="hf-prod-cat">{cat || t("bed")}</span>
        <span className="hf-prod-name">{name || "Hana King Frame"}</span>
        <div className="hf-prod-price-row">
          <span className="hf-prod-price">{price || "Rp 4.299.000"}</span>
          {oldPrice && <span className="hf-prod-price-old">{oldPrice}</span>}
        </div>
        <div className="hf-prod-meta-row">
          <span className="hf-prod-stars">★ {rating || "4.8"}</span>
          <span>{t("add_cart")} +</span>
        </div>
      </div>
    </div>
  );
}

// product catalogs — gives the cards distinct names/prices
const HF_BEST = [
  { name: "Hana King Frame",      cat: "bed",     price: "Rp 4.299.000", oldPrice: "Rp 5.999.000", badge: "-30%", badgeKind: "hf-tag-sale", rating: "4.8", tone: "2" },
  { name: "Mendoza Spring Mattress", cat: "spring_bed", price: "Rp 6.499.000", badge: "Best",   badgeKind: "hf-tag-best", rating: "4.9", tone: "4" },
  { name: "Aaron Office Chair",   cat: "office_chair", price: "Rp 1.899.000", oldPrice: "Rp 2.499.000", badge: "-24%", badgeKind: "hf-tag-sale", rating: "4.7", tone: "3" },
  { name: "Sora 6-Seat Dining Set", cat: "dining_set", price: "Rp 9.250.000",  badge: "Best",   badgeKind: "hf-tag-best", rating: "4.9", tone: "2" },
];
const HF_NEW = [
  { name: "Lana Side Board",      cat: "side_board",  price: "Rp 3.799.000", badge: "NEW", badgeKind: "hf-tag-new", rating: "—", tone: "4" },
  { name: "Wira Filing Cabinet",  cat: "filing_cabinet", price: "Rp 2.450.000", badge: "NEW", badgeKind: "hf-tag-new", rating: "—", tone: "3" },
  { name: "Pinus Study Desk",     cat: "study_desk", price: "Rp 2.150.000", badge: "NEW", badgeKind: "hf-tag-new", rating: "—", tone: "2" },
  { name: "Citra Foam Mattress",  cat: "foam_bed",   price: "Rp 3.999.000", badge: "NEW", badgeKind: "hf-tag-new", rating: "—", tone: "4" },
];
const HF_FLASH = [
  { name: "Mendoza Spring (Q)",   was: "Rp 6.499.000", now: "Rp 3.249.000", sold: 78, tone: "2" },
  { name: "Aaron Office Chair",   was: "Rp 2.499.000", now: "Rp 1.249.000", sold: 92, tone: "3" },
  { name: "Hana King Frame",      was: "Rp 5.999.000", now: "Rp 2.999.000", sold: 55, tone: "4" },
  { name: "Sora 6-Seat Dining",   was: "Rp 9.250.000", now: "Rp 4.625.000", sold: 41, tone: "2" },
];

// ── PRODUCT STRIP ────────────────────────────────────────────────
function HFStrip({ t, items, mobile, count = 4 }) {
  const list = (items || HF_BEST).slice(0, count);
  return (
    <div className={mobile ? "hf-strip-m" : "hf-strip"}>
      {list.map((p, i) => (
        <HFProduct
          key={i} t={t} mobile={mobile}
          name={p.name} cat={t(p.cat) || p.cat}
          price={p.price} oldPrice={p.oldPrice}
          badge={p.badge} badgeKind={p.badgeKind} rating={p.rating} tone={p.tone}
        />
      ))}
    </div>
  );
}

// ── SECTION TITLE ────────────────────────────────────────────────
function HFSecTitle({ title, sub, action }) {
  return (
    <div className="hf-sec-head">
      <div>
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
      {action && <a>{action}</a>}
    </div>
  );
}

// ── CATEGORY TILES ───────────────────────────────────────────────
function HFCats({ t, mobile }) {
  const cats = [
    { k: "bed",     count: 24, tone: "2" },
    { k: "dining",  count: 18, tone: "3" },
    { k: "office",  count: 32, tone: "4" },
    { k: "storage", count: 14, tone: "2" },
    { k: "stairs",  count:  6, tone: "3" },
    { k: "others",  count: 41, tone: "4" },
  ];
  return (
    <div className={mobile ? "hf-cats hf-cats-m" : "hf-cats"}>
      {cats.map((c) => (
        <div key={c.k} className="hf-cat-tile">
          <HFImg label={c.k} tone={c.tone} />
          <div className="hf-cat-tile-meta">
            <span className="hf-cat-name">{t(c.k)}</span>
            <span className="hf-cat-count">{c.count} items</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── WHY US ───────────────────────────────────────────────────────
function HFWhy({ t, mobile }) {
  const items = [
    { i: HFIcon.truck,  k: "why_ship" },
    { i: HFIcon.shield, k: "why_warranty" },
    { i: HFIcon.card,   k: "why_pay" },
    { i: HFIcon.store,  k: "why_support" },
  ];
  return (
    <div className={mobile ? "hf-why hf-why-m" : "hf-why"}>
      {items.map((x) => (
        <div key={x.k} className="hf-why-item">
          <span className="hf-why-icon">{x.i}</span>
          <div>
            <strong>{t(x.k)}</strong>
            <span>{t(x.k + "_sub")}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── FOOTER ───────────────────────────────────────────────────────
function HFFooter({ t, mobile }) {
  return (
    <div className={`hf-footer ${mobile ? "hf-footer-m" : ""}`}>
      <div className="hf-footer-cols">
        <div>
          <div className="hf-logo">
            <span className="hf-logo-mark">F</span>
            <span className="hf-logo-text">Furnicenter</span>
          </div>
          <p className="hf-foot-tag">Modern furniture, made to last. Showrooms across Jakarta, Bandung, Surabaya and 9 other Indonesian cities.</p>
        </div>
        <div>
          <strong>{t("about")}</strong>
          <ul><li>Our story</li><li>Showrooms</li><li>Sustainability</li><li>Careers</li></ul>
        </div>
        <div>
          <strong>{t("help")}</strong>
          <ul><li>Shipping</li><li>Returns</li><li>Warranty</li><li>Contact</li></ul>
        </div>
        <div>
          <strong>{t("newsletter")}</strong>
          <div className="hf-news-row">
            <span className="hf-news-input">{t("your_email")}</span>
            <button className="hf-btn hf-btn-sm">{t("subscribe")}</button>
          </div>
          <div className="hf-social">
            <span>Instagram</span><span>·</span><span>Facebook</span><span>·</span><span>TikTok</span><span>·</span><span>WhatsApp</span>
          </div>
        </div>
      </div>
      <div className="hf-foot-bar">
        <span>© 2026 PT. Furnicenter Indonesia</span>
        <span>Terms · Privacy · Cookies</span>
      </div>
    </div>
  );
}

// ── MOBILE HEADER + TABBAR ───────────────────────────────────────
function HFMobileHeader({ t, lang }) {
  const cats = ["bed", "dining", "office", "storage", "stairs", "others"];
  return (
    <div className="hf-mhead">
      <div className="hf-mhead-util">
        <span>{HFIcon.truck} {t("free_ship")}</span>
        <span>
          <span className={`hf-flag ${lang === "en" ? "on" : ""}`}><HFFlagGB /> EN</span>
          <span className="hf-lang-sep" style={{ margin: "0 4px" }}>·</span>
          <span className={`hf-flag ${lang === "id" ? "on" : ""}`}><HFFlagID /> ID</span>
        </span>
      </div>
      <div className="hf-mhead-top">
        <span className="hf-mhead-burger">{HFIcon.burger}</span>
        <span className="hf-mhead-logo">
          <span className="hf-logo-mark">F</span><span className="hf-logo-text">Furnicenter</span>
        </span>
        <span className="hf-mhead-icons">
          {HFIcon.heart} {HFIcon.bag}
        </span>
      </div>
      <div className="hf-mhead-search">
        {HFIcon.search} <span>{t("search")}</span>
      </div>
      <div className="hf-mhead-chips">
        {cats.map((c, i) => (
          <span key={c} className={`hf-mchip ${i === 0 ? "on" : ""}`}>{t(c)}</span>
        ))}
      </div>
    </div>
  );
}

function HFTabBar({ t }) {
  return (
    <div className="hf-tabbar">
      <span className="hf-tab on"><span className="icon">{HFIcon.home}</span>Home</span>
      <span className="hf-tab"><span className="icon">{HFIcon.grid}</span>Shop</span>
      <span className="hf-tab"><span className="icon">{HFIcon.heart}</span>Wish</span>
      <span className="hf-tab"><span className="icon">{HFIcon.bag}</span>Cart <span style={{ color: "var(--accent)" }}>·2</span></span>
      <span className="hf-tab"><span className="icon">{HFIcon.user}</span>Me</span>
    </div>
  );
}

Object.assign(window, {
  HFImg, HFFlagGB, HFFlagID, HFIcon,
  HFHeader, HFMega, HFMEGA,
  HFProduct, HFStrip, HFSecTitle, HFCats, HFWhy, HFFooter,
  HFMobileHeader, HFTabBar,
  HF_BEST, HF_NEW, HF_FLASH,
});
