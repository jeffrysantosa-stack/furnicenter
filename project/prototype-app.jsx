// prototype-app.jsx — view router, cart/wishlist state, toast, home view

// ── HOME view (full-bleed carousel + interactive cards) ─────────
function PXHome({ t, lang, nav, autoplay, intervalMs, onAdd, wishlist, onWish }) {
  return (
    <>
      <CarouselB t={t} lang={lang} autoplay={autoplay} intervalMs={intervalMs} showVariantPill={false} />

      <div className="hf-sec hf-sec-tight">
        <HFSecTitle title={t("shop_cat")} sub="Browse every category — from bedrooms to office storage." action={`${t("view_all")} →`} />
        <div className="hf-cats">
          {["bed", "dining", "office", "storage", "stairs", "others"].map((c, i) => (
            <div key={c} className="hf-cat-tile" onClick={() => nav({ view: "category", cat: c })}>
              <HFImg label={c} tone={["2","3","4","2","3","4"][i]} />
              <div className="hf-cat-tile-meta">
                <span className="hf-cat-name">{t(c)}</span>
                <span className="hf-cat-count">{[24,18,32,14,6,41][i]} items</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="hf-sec hf-sec-tight" style={{ padding: 0 }}>
        <div style={{ padding: "0 32px 24px" }}>
          <HFSecTitle title="Shop by room" sub="Pre-curated bundles that fit together — at a project price." action="View all rooms →" />
        </div>
        <CSRooms t={t} />
      </div>

      <div className="hf-sec hf-sec-2">
        <HFSecTitle title={t("bestsellers")} action={`${t("view_all")} →`} />
        <div className="hf-strip">
          {PX_PRODUCTS.slice(0, 4).map((p) => (
            <PXProductCard key={p.id} t={t} p={p}
              wished={wishlist[p.id]}
              onOpen={(p) => nav({ view: "product", id: p.id })}
              onAdd={onAdd}
              onWish={onWish}
            />
          ))}
        </div>
      </div>

      <div className="hf-sec">
        <HFSecTitle title={t("new_arrivals")} sub="Pieces we've just added this week." action={`${t("view_all")} →`} />
        <div className="hf-strip">
          {PX_PRODUCTS.slice(4, 8).map((p) => (
            <PXProductCard key={p.id} t={t} p={p}
              wished={wishlist[p.id]}
              onOpen={(p) => nav({ view: "product", id: p.id })}
              onAdd={onAdd}
              onWish={onWish}
            />
          ))}
        </div>
      </div>

      <div className="hf-sec hf-sec-ink">
        <HFSecTitle title={t("why_us")} />
        <HFWhy t={t} />
      </div>
      <HFFooter t={t} />
    </>
  );
}

// ── Toast manager ───────────────────────────────────────────────
function useToasts() {
  const [toasts, setToasts] = React.useState([]);
  const push = (toast) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((ts) => [...ts, { ...toast, id }]);
    setTimeout(() => {
      setToasts((ts) => ts.map((t) => t.id === id ? { ...t, out: true } : t));
      setTimeout(() => setToasts((ts) => ts.filter((t) => t.id !== id)), 300);
    }, 3000);
  };
  return [toasts, push];
}

function PXToasts({ toasts }) {
  return (
    <div className="px-toast-wrap">
      {toasts.map((t) => (
        <div key={t.id} className={`px-toast ${t.out ? "out" : ""}`}>
          <span className="px-toast-icon">{t.icon || "✓"}</span>
          <div className="px-toast-body">
            <strong>{t.title}</strong>
            {t.body && <span>{t.body}</span>}
          </div>
          {t.action && <button className="px-toast-action" onClick={t.action.onClick}>{t.action.label}</button>}
        </div>
      ))}
    </div>
  );
}

// ── localStorage helpers ────────────────────────────────────────
function useLocal(key, initial) {
  const [v, setV] = React.useState(() => {
    try { const raw = localStorage.getItem(key); if (raw) return JSON.parse(raw); } catch (e) {}
    return initial;
  });
  React.useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {}
  }, [key, v]);
  return [v, setV];
}

// ── Main app ────────────────────────────────────────────────────
const PX_DEFAULTS = /*EDITMODE-BEGIN*/{
  "lang": "en",
  "accent": "terracotta",
  "autoplay": true,
  "speed": 5500
}/*EDITMODE-END*/;

function PXApp() {
  const [tweaks, setTweak] = useTweaks(PX_DEFAULTS);
  const t = useT(tweaks.lang);

  const [route, setRoute] = useLocal("furnicenter.route", { view: "home" });
  const [cart, setCart]   = useLocal("furnicenter.cart", []);
  const [wishlist, setWishlist] = useLocal("furnicenter.wishlist", {});
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [toasts, pushToast] = useToasts();
  const [cartBump, setCartBump] = React.useState(false);

  // accent + speed propagate
  React.useEffect(() => {
    document.documentElement.setAttribute("data-accent", tweaks.accent);
    document.documentElement.style.setProperty("--cs-duration", `${tweaks.speed}ms`);
  }, [tweaks.accent, tweaks.speed]);

  // scroll to top on view change
  const scrollRef = React.useRef(null);
  React.useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [route.view, route.id, route.cat, route.sub]);

  const nav = (r) => setRoute(r);
  const setLang = (l) => setTweak("lang", l);

  // cart operations
  const addToCart = (p, opts = {}) => {
    const row = {
      id: p.id,
      name: p.name,
      cat: p.cat,
      sub: p.sub,
      price: p.price,
      was: p.was,
      tone: p.tone,
      size: opts.size || (p.sizes && p.sizes[Math.min(1, p.sizes.length - 1)]),
      color: opts.color || (p.colors && p.colors[0]),
      qty: opts.qty || 1,
    };
    // merge if exact match
    setCart((c) => {
      const idx = c.findIndex((x) => x.id === row.id && x.size === row.size && x.color === row.color);
      if (idx >= 0) return c.map((x, i) => i === idx ? { ...x, qty: x.qty + row.qty } : x);
      return [...c, row];
    });
    setCartBump(true); setTimeout(() => setCartBump(false), 300);
    pushToast({
      icon: "✓",
      title: `Added: ${p.name}`,
      body: `${formatRp(p.price * (opts.qty || 1))} · ${row.size || ""}`,
      action: { label: "View cart →", onClick: () => nav({ view: "cart" }) },
    });
  };

  const toggleWish = (id) => {
    setWishlist((w) => {
      const next = { ...w };
      if (next[id]) { delete next[id]; pushToast({ icon: "♡", title: "Removed from wishlist" }); }
      else          { next[id] = true; pushToast({ icon: "♥", title: "Saved to wishlist" }); }
      return next;
    });
  };

  // current view
  let content = null;
  if (route.view === "home") {
    content = <PXHome t={t} lang={tweaks.lang} nav={nav}
                      autoplay={tweaks.autoplay} intervalMs={tweaks.speed}
                      onAdd={addToCart} wishlist={wishlist} onWish={toggleWish} />;
  } else if (route.view === "category") {
    content = <PXCategory t={t} lang={tweaks.lang} cat={route.cat || "bed"} sub={route.sub} nav={nav}
                          onAdd={addToCart} wishlist={wishlist} onWish={toggleWish} />;
  } else if (route.view === "product") {
    content = <PXProduct t={t} lang={tweaks.lang} id={route.id} nav={nav}
                         onAdd={addToCart} wishlist={wishlist} onWish={toggleWish} />;
  } else if (route.view === "cart") {
    content = <PXCart t={t} cart={cart} setCart={setCart} nav={nav} />;
  } else {
    content = <PXHome t={t} lang={tweaks.lang} nav={nav}
                      autoplay={tweaks.autoplay} intervalMs={tweaks.speed}
                      onAdd={addToCart} wishlist={wishlist} onWish={toggleWish} />;
  }

  const cartCount = cart.reduce((acc, r) => acc + r.qty, 0);

  return (
    <div className="px-app">
      <div className="px-scroll" ref={scrollRef}>
        <PXHeader t={t} lang={tweaks.lang} setLang={setLang}
                  nav={nav} current={route} cartCount={cartCount}
                  onSearch={() => setSearchOpen(true)} />
        {content}
      </div>
      {searchOpen && <PXSearchOverlay t={t} lang={tweaks.lang} nav={nav} onClose={() => setSearchOpen(false)} />}
      <PXToasts toasts={toasts} />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Language" />
        <TweakRadio
          label="EN / ID"
          value={tweaks.lang}
          onChange={(v) => setTweak("lang", v)}
          options={[
            { value: "en", label: "🇬🇧 EN" },
            { value: "id", label: "🇮🇩 ID" },
          ]}
        />

        <TweakSection label="Jump to view" />
        <TweakRadio
          label="View"
          value={route.view}
          onChange={(v) => nav(v === "home" ? { view: "home" } : v === "category" ? { view: "category", cat: "bed" } : v === "product" ? { view: "product", id: "hana-king" } : { view: "cart" })}
          options={[
            { value: "home",     label: "Home" },
            { value: "category", label: "Beds" },
            { value: "product",  label: "Product" },
            { value: "cart",     label: "Cart" },
          ]}
        />

        <TweakSection label="Carousel" />
        <TweakToggle label="Autoplay" value={tweaks.autoplay} onChange={(v) => setTweak("autoplay", v)} />
        <TweakSlider label="Slide duration" value={tweaks.speed}
                     min={2500} max={9000} step={500} unit="ms"
                     onChange={(v) => setTweak("speed", v)} />

        <TweakSection label="Brand accent" />
        <TweakRadio
          label="Accent color"
          value={tweaks.accent}
          onChange={(v) => setTweak("accent", v)}
          options={[
            { value: "terracotta", label: "Terracotta" },
            { value: "sage",       label: "Sage" },
            { value: "midnight",   label: "Midnight" },
          ]}
        />

        <TweakSection label="Demo" />
        <TweakButton label="Reset cart" onClick={() => { setCart([]); pushToast({ icon: "↺", title: "Cart cleared" }); }} />
        <TweakButton label="Reset wishlist" onClick={() => { setWishlist({}); pushToast({ icon: "↺", title: "Wishlist cleared" }); }} />
      </TweaksPanel>
    </div>
  );
}

const pxRoot = ReactDOM.createRoot(document.getElementById("root"));
pxRoot.render(<PXApp />);
