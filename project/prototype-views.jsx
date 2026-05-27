// prototype-views.jsx — header (interactive), category, product, cart, search overlay

// ── Interactive header (mega menu opens on hover) ───────────────
function PXHeader({ t, lang, setLang, nav, current, cartCount, onSearch }) {
  const cats = ["bed", "dining", "office", "storage", "stairs", "others"];
  const [openCat, setOpenCat] = React.useState(null);
  const timer = React.useRef(null);

  const openWith = (c) => {
    if (timer.current) clearTimeout(timer.current);
    setOpenCat(c);
  };
  const closeSoon = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpenCat(null), 120);
  };

  return (
    <div className="hf-header" onMouseLeave={closeSoon}>
      <div className="hf-util">
        <span>{HFIcon.pin} {t("storeLoc")}</span>
        <span className="hf-util-mid">{HFIcon.truck} {t("free_ship")}</span>
        <div className="hf-lang">
          <button className={`hf-flag ${lang === "en" ? "on" : ""}`} onClick={() => setLang("en")}><HFFlagGB /> EN</button>
          <span className="hf-lang-sep">·</span>
          <button className={`hf-flag ${lang === "id" ? "on" : ""}`} onClick={() => setLang("id")}><HFFlagID /> ID</button>
        </div>
      </div>
      <div className="hf-main">
        <div className="hf-logo px-clickable" onClick={() => nav({ view: "home" })}>
          <span className="hf-logo-mark">F</span>
          <span className="hf-logo-text">Furnicenter</span>
        </div>
        <div className="hf-search px-clickable" onClick={onSearch}>
          <span className="hf-search-icon">{HFIcon.search}</span>
          <span>{t("search")}</span>
        </div>
        <div className="hf-icons">
          <span className="px-clickable">{HFIcon.heart}</span>
          <span className="px-clickable">{HFIcon.user} <span>{t("account")}</span></span>
          <span className="px-clickable hf-cart-pill" onClick={() => nav({ view: "cart" })}>
            {HFIcon.bag}
            {cartCount > 0 && <span className="hf-cart-badge">{cartCount}</span>}
          </span>
        </div>
      </div>
      <nav className="hf-nav" onMouseLeave={closeSoon}>
        {cats.map((c) => (
          <button key={c}
            className={`hf-nav-item ${openCat === c ? "open" : ""} ${current?.view === "category" && current?.cat === c ? "cur" : ""}`}
            onMouseEnter={() => openWith(c)}
            onFocus={() => openWith(c)}
            onClick={() => { setOpenCat(null); nav({ view: "category", cat: c }); }}>
            {t(c)} <span className="hf-caret">{HFIcon.chev(0)}</span>
          </button>
        ))}
        <span className="hf-nav-sale"><span className="hf-nav-sale-dot"/> {t("flash_sale")}</span>
        {openCat && (
          <div onMouseEnter={() => openWith(openCat)} onMouseLeave={closeSoon}>
            <PXMega t={t} cat={openCat} nav={(args) => { setOpenCat(null); nav(args); }} />
          </div>
        )}
      </nav>
    </div>
  );
}

function PXMega({ t, cat, nav }) {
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
          <div key={k} className="hf-mega-link" onClick={() => nav({ view: "category", cat, sub: k })}>
            <span>{t(k)}</span><em>view →</em>
          </div>
        ))}
      </div>
      <div className="hf-mega-col">
        <span className="hf-mega-head">More in {t(cat)}</span>
        {col2.map((k) => (
          <div key={k} className="hf-mega-link" onClick={() => nav({ view: "category", cat, sub: k })}>
            <span>{t(k)}</span><em>view →</em>
          </div>
        ))}
        <a className="hf-mega-view" onClick={() => nav({ view: "category", cat })}>{t("view_all")} →</a>
      </div>
      <div className="hf-mega-col">
        <span className="hf-mega-head">Popular</span>
        <div className="hf-mega-link"><span>{t("bestsellers")}</span><em>top 20</em></div>
        <div className="hf-mega-link"><span>{t("new_arrivals")}</span><em>this week</em></div>
        <div className="hf-mega-link"><span>Project bundles</span><em>save 15%</em></div>
        <div className="hf-mega-link"><span>Showroom only</span><em>4 cities</em></div>
      </div>
      <div className="hf-mega-feature px-clickable" onClick={() => nav({ view: "category", cat })}>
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

// ── Breadcrumb ──────────────────────────────────────────────────
function PXCrumbs({ t, items, nav }) {
  return (
    <div className="px-crumbs">
      {items.map((it, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span className="sep">/</span>}
          {it.onClick
            ? <a onClick={it.onClick}>{it.label}</a>
            : <span className={i === items.length - 1 ? "cur" : ""}>{it.label}</span>}
        </React.Fragment>
      ))}
    </div>
  );
}

// ── Product card (clickable) ────────────────────────────────────
function PXProductCard({ t, p, onOpen, onAdd, wished, onWish }) {
  const discount = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
  return (
    <div className="hf-prod" onClick={() => onOpen(p)}>
      <div className="hf-prod-img-wrap">
        <HFImg label={p.sub} tone={p.tone} />
        {discount > 0 && <span className="hf-prod-badge hf-tag hf-tag-sale">-{discount}%</span>}
        <span className={`hf-prod-fav ${wished ? "on" : ""}`} style={{ color: wished ? "var(--accent)" : "var(--ink)" }}
              onClick={(e) => { e.stopPropagation(); onWish(p.id); }}>
          {HFIcon.heart}
        </span>
      </div>
      <div className="hf-prod-meta">
        <span className="hf-prod-cat">{t(p.sub) || p.sub}</span>
        <span className="hf-prod-name">{p.name}</span>
        <div className="hf-prod-price-row">
          <span className="hf-prod-price">{formatRp(p.price)}</span>
          {p.was && <span className="hf-prod-price-old">{formatRp(p.was)}</span>}
        </div>
        <div className="hf-prod-meta-row">
          <span className="hf-prod-stars">★ {p.rating}</span>
          <span onClick={(e) => { e.stopPropagation(); onAdd(p); }} className="px-clickable">{t("add_cart")} +</span>
        </div>
      </div>
    </div>
  );
}

// ── Category page (PLP) ─────────────────────────────────────────
function PXCategory({ t, lang, cat, sub, nav, onAdd, wishlist, onWish }) {
  const banner = PX_PLP_BANNER[cat] || PX_PLP_BANNER.bed;
  let products = PX_PRODUCTS.filter((p) => p.cat === cat);
  if (sub) products = products.filter((p) => p.sub === sub);
  // pad with extras so grid feels populated
  while (products.length < 6) products = products.concat(PX_PRODUCTS.slice(0, 6 - products.length));
  products = products.slice(0, 9);

  const subItems = (HFMEGA[cat]?.items) || [];

  return (
    <div className="hf">
      <PXCrumbs t={t} nav={nav} items={[
        { label: "Home", onClick: () => nav({ view: "home" }) },
        { label: t(cat), onClick: sub ? (() => nav({ view: "category", cat })) : null },
        ...(sub ? [{ label: t(sub) }] : []),
      ]} />

      <div className="px-plp">
        <div className="px-plp-side">
          <div className="px-filter-group">
            <span className="px-filter-head">Category <em>{products.length} items</em></span>
            {subItems.map((k, i) => (
              <div key={k} className={`px-filter-opt ${(!sub && i === 0) || sub === k ? "on" : ""}`}
                   onClick={() => nav({ view: "category", cat, sub: sub === k ? null : k })}>
                <span className="px-filter-check"/>
                <span>{t(k)}</span>
                <span className="px-filter-count">{Math.max(3, 12 - i * 2)}</span>
              </div>
            ))}
          </div>
          <div className="px-filter-group">
            <span className="px-filter-head">Price <em>Rp 1.2jt – Rp 12jt</em></span>
            <div className="px-filter-slider">
              <div className="px-filter-slider-track"><i/></div>
              <div className="px-filter-slider-labels"><span>Rp 1.2jt</span><span>Rp 12jt</span></div>
            </div>
          </div>
          <div className="px-filter-group">
            <span className="px-filter-head">Size</span>
            <div className="px-filter-pill-row">
              {["Single", "Queen", "King", "Super K"].map((s, i) => (
                <span key={s} className={`px-filter-pill ${i === 1 ? "on" : ""}`}>{s}</span>
              ))}
            </div>
          </div>
          <div className="px-filter-group">
            <span className="px-filter-head">Color</span>
            <div className="px-color-row">
              {["#1F1813", "#8B6F47", "#A8967D", "#D4C7B3", "#5A6B5C", "#E8443A"].map((c, i) => (
                <span key={c} className={`px-color-swatch ${i === 1 ? "on" : ""}`} style={{ background: c }}/>
              ))}
            </div>
          </div>
          <div className="px-filter-group">
            <span className="px-filter-head">Material</span>
            <div className="px-filter-pill-row">
              {["Solid oak", "Teak", "Pine", "Steel", "Rattan"].map((m) => (
                <span key={m} className="px-filter-pill">{m}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="px-plp-main">
          <div className="px-plp-head">
            <div>
              <h1>{banner.title}</h1>
              <p>{banner.sub}</p>
            </div>
            <div className="px-plp-tools">
              <div className="px-sort">Sort: Featured {HFIcon.chev(0)}</div>
              <div className="px-view-toggle">
                <button className="on">{HFIcon.grid}</button>
                <button>≡</button>
              </div>
            </div>
          </div>
          <div className="px-plp-tags">
            <span className="px-plp-tag">{t(cat)} <span className="x">×</span></span>
            {sub && <span className="px-plp-tag">{t(sub)} <span className="x" onClick={() => nav({ view: "category", cat })}>×</span></span>}
            <span className="px-plp-tag">Queen <span className="x">×</span></span>
            <span className="px-plp-tag">Oak <span className="x">×</span></span>
            <span className="px-plp-tag-clear">Clear all</span>
          </div>
          <div className="px-plp-grid">
            {products.map((p, i) => (
              <PXProductCard key={i} t={t} p={p}
                wished={wishlist[p.id]}
                onOpen={(p) => nav({ view: "product", id: p.id })}
                onAdd={onAdd}
                onWish={onWish}
              />
            ))}
          </div>
          <div className="px-pagination">
            {["‹", "1", "2", "3", "4", "›"].map((p, i) => (
              <button key={i} className={`px-page ${p === "1" ? "on" : ""}`}>{p}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="hf-sec hf-sec-2">
        <HFSecTitle title={t("bestsellers")} action={`${t("view_all")} →`} />
        <HFStrip t={t} items={HF_BEST} count={4} />
      </div>
      <div className="hf-sec hf-sec-ink">
        <HFSecTitle title={t("why_us")} />
        <HFWhy t={t} />
      </div>
      <HFFooter t={t} />
    </div>
  );
}

// ── Product detail page (PDP) ───────────────────────────────────
function PXProduct({ t, lang, id, nav, onAdd, wishlist, onWish }) {
  const p = PX_PRODUCTS.find((x) => x.id === id) || PX_PRODUCTS[0];
  const [tab, setTab] = React.useState("desc");
  const [size, setSize] = React.useState(p.sizes[Math.min(1, p.sizes.length - 1)]);
  const [color, setColor] = React.useState(p.colors[0]);
  const [qty, setQty] = React.useState(1);
  const [thumb, setThumb] = React.useState(0);

  const sizeNames = { S: "Single 90", Q: "Queen 160", K: "King 180", SK: "Super King 200", M: "Medium", L: "Large", "6": "6 seats", "120": "120cm", "140": "140cm", "180": "180cm", "240": "240cm", "3D": "3 drawers", "5D": "5 drawers", Std: "Standard" };

  return (
    <div className="hf">
      <PXCrumbs t={t} nav={nav} items={[
        { label: "Home", onClick: () => nav({ view: "home" }) },
        { label: t(p.cat), onClick: () => nav({ view: "category", cat: p.cat }) },
        { label: t(p.sub) || p.sub, onClick: () => nav({ view: "category", cat: p.cat, sub: p.sub }) },
        { label: p.name },
      ]} />

      <div className="px-pdp">
        <div className="px-pdp-gallery">
          <div className="px-pdp-main-img">
            <HFImg label={`${p.sub} · view ${thumb + 1}`} tone={p.tone} />
            <button className={`px-pdp-main-img-fav ${wishlist[p.id] ? "on" : ""}`} onClick={() => onWish(p.id)}>{HFIcon.heart}</button>
            <div className="px-pdp-main-img-arrows">
              <button className="cs-arrow" onClick={() => setThumb((thumb + 4) % 5)}>{HFIcon.chev(90)}</button>
              <button className="cs-arrow" onClick={() => setThumb((thumb + 1) % 5)}>{HFIcon.chev(-90)}</button>
            </div>
          </div>
          <div className="px-pdp-thumbs">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className={`px-pdp-thumb ${i === thumb ? "on" : ""}`} onClick={() => setThumb(i)}>
                <HFImg tone={p.tone} />
              </div>
            ))}
          </div>
        </div>

        <div className="px-pdp-info">
          <span className="px-pdp-cat">{t(p.cat)} · {t(p.sub) || p.sub}</span>
          <h1 className="px-pdp-name">{p.name}</h1>
          <div className="px-pdp-meta">
            <span className="stars">★ {p.rating}</span>
            <span>{p.reviews} reviews</span>
            <span>· {p.stock} in stock</span>
          </div>
          <div className="px-pdp-price-row">
            <span className="px-pdp-price">{formatRp(p.price)}</span>
            {p.was && <>
              <span className="px-pdp-price-old">{formatRp(p.was)}</span>
              <span className="px-pdp-save">save {Math.round((1 - p.price / p.was) * 100)}%</span>
            </>}
          </div>

          <div className="px-pdp-opts">
            <div className="px-pdp-opt-row">
              <span className="px-pdp-opt-label">Size <strong>{sizeNames[size] || size}</strong></span>
              <div className="px-pdp-opt-choices">
                {p.sizes.map((s, i) => (
                  <button key={s} className={`px-pdp-opt ${s === size ? "on" : ""} ${i === p.sizes.length - 1 && p.sizes.length > 2 ? "oos" : ""}`}
                          onClick={() => setSize(s)}>
                    <strong>{s}</strong>
                    <em>{sizeNames[s] || s}</em>
                  </button>
                ))}
              </div>
            </div>
            <div className="px-pdp-opt-row">
              <span className="px-pdp-opt-label">Color</span>
              <div className="px-color-row">
                {p.colors.map((c) => (
                  <span key={c} className={`px-color-swatch ${c === color ? "on" : ""}`} style={{ background: c, width: 30, height: 30 }}
                        onClick={() => setColor(c)} />
                ))}
              </div>
            </div>
          </div>

          <div className="px-pdp-cta-row">
            <div className="px-qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <input value={qty} readOnly />
              <button onClick={() => setQty(qty + 1)}>+</button>
            </div>
            <button className="hf-btn hf-btn-lg" onClick={() => onAdd(p, { size, color, qty })}>
              {HFIcon.bag} {t("add_cart")} · {formatRp(p.price * qty)}
            </button>
          </div>

          <div className="px-pdp-info-cards">
            <div className="px-pdp-info-card">
              <span className="px-pdp-info-card-icon">{HFIcon.truck}</span>
              <div><strong>Free delivery</strong><span>Jabodetabek · 3–5 days</span></div>
            </div>
            <div className="px-pdp-info-card">
              <span className="px-pdp-info-card-icon">{HFIcon.shield}</span>
              <div><strong>5-year warranty</strong><span>Frame & mattress</span></div>
            </div>
            <div className="px-pdp-info-card">
              <span className="px-pdp-info-card-icon">{HFIcon.card}</span>
              <div><strong>0% installment</strong><span>Up to 12 months</span></div>
            </div>
            <div className="px-pdp-info-card">
              <span className="px-pdp-info-card-icon">{HFIcon.store}</span>
              <div><strong>See in showroom</strong><span>12 cities · free consult</span></div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-pdp-tabs">
        <div className="px-pdp-tabs-bar">
          {[["desc", "Description"], ["specs", "Specifications"], ["reviews", `Reviews (${p.reviews})`], ["faq", "FAQ"]].map(([k, l]) => (
            <button key={k} className={`px-pdp-tab ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>
          ))}
        </div>
        <div className="px-pdp-tab-content">
          {tab === "desc" && <p>{p.desc} Designed for Indonesian climate with kiln-dried wood and moisture-resistant finish. Pairs well with the Mendoza spring mattress and Lana side board.</p>}
          {tab === "specs" && (
            <dl className="px-pdp-specs">
              <dt>Materials</dt><dd>Solid oak frame, kiln-dried, FSC-certified</dd>
              <dt>Dimensions</dt><dd>200 × 180 × 95 cm (L × W × H)</dd>
              <dt>Weight</dt><dd>62 kg (frame only)</dd>
              <dt>Assembly</dt><dd>Required · 45 minutes · 2 people · tools included</dd>
              <dt>Care</dt><dd>Wipe with dry cloth. Wax once a year.</dd>
              <dt>Origin</dt><dd>Yogyakarta, Indonesia</dd>
            </dl>
          )}
          {tab === "reviews" && <p>★ {p.rating} from {p.reviews} verified buyers. "Solid frame, looks even better in person. Delivery team assembled in 30 minutes." — Rika W., Jakarta. (More reviews load below — placeholder.)</p>}
          {tab === "faq" && <p>Q: Does it work with a standard 180×200 mattress? A: Yes. Q: Can I assemble it alone? A: It's two-person — under 45 minutes. Q: Is it suitable for humid rooms? A: Yes, the finish is moisture-resistant.</p>}
        </div>
      </div>

      <div className="hf-sec hf-sec-2">
        <HFSecTitle title="You might also like" action={`${t("view_all")} →`} />
        <HFStrip t={t} items={HF_BEST} count={4} />
      </div>
      <div className="hf-sec hf-sec-ink">
        <HFSecTitle title={t("why_us")} />
        <HFWhy t={t} />
      </div>
      <HFFooter t={t} />
    </div>
  );
}

// ── Cart page ───────────────────────────────────────────────────
function PXCart({ t, cart, setCart, nav }) {
  const subtotal = cart.reduce((acc, row) => acc + row.price * row.qty, 0);
  const shipping = subtotal > 2000000 ? 0 : 250000;
  const tax = 0;
  const total = subtotal + shipping + tax;

  const updateQty = (i, q) => setCart(cart.map((r, j) => j === i ? { ...r, qty: Math.max(1, q) } : r));
  const removeRow = (i) => setCart(cart.filter((_, j) => j !== i));

  return (
    <div className="hf">
      <PXCrumbs t={t} nav={nav} items={[
        { label: "Home", onClick: () => nav({ view: "home" }) },
        { label: t("cart") + " (" + cart.length + ")" },
      ]} />

      {cart.length === 0 ? (
        <div className="px-cart-empty">
          <span style={{ fontSize: 40 }}>{HFIcon.bag}</span>
          <h2>Your cart is empty</h2>
          <p>Once you add furniture you'll see it here. Browse our categories to get started.</p>
          <button className="hf-btn hf-btn-lg" onClick={() => nav({ view: "home" })}>{t("shop_now")} →</button>
        </div>
      ) : (
        <div className="px-cart">
          <div className="px-cart-main">
            <h1>Your cart</h1>
            <p className="subtle">{cart.length} {cart.length === 1 ? "item" : "items"} · Reserved for 60 minutes</p>
            <div className="px-cart-list">
              {cart.map((row, i) => (
                <div key={i} className="px-cart-row">
                  <HFImg label={row.sub || "product"} tone={row.tone || "2"} />
                  <div className="px-cart-row-meta">
                    <span className="px-cart-row-cat">{t(row.cat || "bed") || row.cat}</span>
                    <span className="px-cart-row-name">{row.name}</span>
                    <span className="px-cart-row-opts">
                      {row.size && <>Size: <strong>{row.size}</strong> · </>}
                      {row.color && <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>Color: <span style={{ width: 12, height: 12, borderRadius: 6, background: row.color, display: "inline-block", border: "1px solid var(--line-2)" }}/></span>}
                    </span>
                    <div className="px-cart-row-actions">
                      <div className="px-qty" style={{ height: 32 }}>
                        <button onClick={() => updateQty(i, row.qty - 1)}>−</button>
                        <input value={row.qty} readOnly style={{ width: 24 }} />
                        <button onClick={() => updateQty(i, row.qty + 1)}>+</button>
                      </div>
                      <span onClick={() => removeRow(i)}>Remove</span>
                      <span>Save for later</span>
                    </div>
                  </div>
                  <div className="px-cart-row-right">
                    <span className="px-cart-row-price">{formatRp(row.price * row.qty)}</span>
                    {row.was && <span className="px-cart-row-old">{formatRp(row.was * row.qty)}</span>}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24, alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <button className="hf-btn hf-btn-ghost" onClick={() => nav({ view: "home" })}>← Continue shopping</button>
              <span style={{ color: "var(--ink-3)", fontSize: 13 }}>Spend Rp {((2000000 - subtotal) > 0 ? ((2000000 - subtotal) / 1000).toFixed(0) + "k more" : "0")} to qualify for free delivery</span>
            </div>
          </div>
          <div className="px-cart-side">
            <h3>Order summary</h3>
            <div className="px-cart-side-row"><span>Subtotal ({cart.length})</span><span>{formatRp(subtotal)}</span></div>
            <div className="px-cart-side-row muted"><span>Shipping</span><span>{shipping === 0 ? "Free" : formatRp(shipping)}</span></div>
            <div className="px-cart-side-row muted"><span>Estimated tax</span><span>Calculated at checkout</span></div>
            <div className="px-cart-promo">
              <input placeholder="Promo code" />
              <button className="hf-btn hf-btn-sm">Apply</button>
            </div>
            <div className="px-cart-side-row total"><span>Total</span><span>{formatRp(total)}</span></div>
            <button className="hf-btn hf-btn-lg px-cart-checkout">Checkout · {formatRp(total)} →</button>
            <div className="px-cart-pay">
              <span>Pay with</span>
              <div className="px-cart-pay-icons">
                <span className="px-cart-pay-icon">VISA</span>
                <span className="px-cart-pay-icon">BCA</span>
                <span className="px-cart-pay-icon">OVO</span>
                <span className="px-cart-pay-icon">GoPay</span>
                <span className="px-cart-pay-icon">+5</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="hf-sec hf-sec-ink">
        <HFSecTitle title="We've got you covered" />
        <HFWhy t={t} />
      </div>
      <HFFooter t={t} />
    </div>
  );
}

// ── Search overlay ──────────────────────────────────────────────
function PXSearchOverlay({ t, lang, onClose, nav }) {
  const [q, setQ] = React.useState("");
  const results = q
    ? PX_PRODUCTS.filter((p) => (p.name + " " + p.cat + " " + p.sub).toLowerCase().includes(q.toLowerCase())).slice(0, 6)
    : PX_PRODUCTS.slice(0, 4);
  const recent = ["spring bed queen", "dining set 6 seats", "office chair ergonomic"];
  React.useEffect(() => {
    const h = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  return (
    <div className="px-search-overlay" onClick={onClose}>
      <div className="px-search-box" onClick={(e) => e.stopPropagation()}>
        <div className="px-search-input-row">
          {HFIcon.search}
          <input className="px-search-input" autoFocus placeholder={t("search")}
                 value={q} onChange={(e) => setQ(e.target.value)} />
          <span className="px-search-close" onClick={onClose}>Esc</span>
        </div>
        {!q && (
          <div className="px-search-section">
            <div className="px-search-head">Recent searches</div>
            {recent.map((r, i) => (
              <div key={i} className="px-search-row" onClick={() => setQ(r)}>
                <span style={{ width: 40, height: 40, background: "var(--paper-2)", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--ink-3)" }}>{HFIcon.search}</span>
                <div className="px-search-row-meta"><span className="px-search-row-name">{r}</span></div>
              </div>
            ))}
          </div>
        )}
        <div className="px-search-section">
          <div className="px-search-head">{q ? `Results for "${q}"` : "Popular products"}</div>
          {results.map((p) => (
            <div key={p.id} className="px-search-row"
                 onClick={() => { onClose(); nav({ view: "product", id: p.id }); }}>
              <HFImg label="" tone={p.tone} />
              <div className="px-search-row-meta">
                <span className="px-search-row-name">{p.name}</span>
                <span className="px-search-row-cat">{t(p.sub) || p.sub}</span>
              </div>
              <span className="px-search-row-price">{formatRp(p.price)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { PXHeader, PXMega, PXCrumbs, PXProductCard, PXCategory, PXProduct, PXCart, PXSearchOverlay });
