// variations.jsx — 4 homepage wireframe directions, each with Desktop + Mobile

// ─── V1: Rotating carousel hero ──────────────────────────────────
function V1Desktop({ t, lang, openCat, setOpenCat, showMega }) {
  return (
    <div className="wf-page">
      <Header t={t} lang={lang} showMega={showMega} openCat={openCat} onMegaToggle={(c) => setOpenCat(c === openCat ? null : c)} />
      <div className="wf-hero-v1">
        <div className="wf-carousel">
          <div className="wf-carousel-arrow l">‹</div>
          <div className="wf-carousel-slide">
            <ImgBox w="100%" h="100%" label="Ramadan lifestyle photo · bed shot" big />
            <div className="wf-carousel-text">
              <span className="wf-eyebrow">{t("hero1_eyebrow")}</span>
              <h1>{t("hero1_title").split("\n").map((l, i) => <span key={i}>{l}<br/></span>)}</h1>
              <p>{t("hero1_sub")}</p>
              <div className="wf-hero-cta">
                <BtnSketch kind="primary" size="lg">{t("shop_now")}</BtnSketch>
                <BtnSketch kind="ghost" size="lg">{t("view_offer")}</BtnSketch>
              </div>
            </div>
          </div>
          <div className="wf-carousel-arrow r">›</div>
          <Note text="rotates every ~6s" arrow={-30} style={{ position: "absolute", right: 20, top: 14 }} />
        </div>
        <div className="wf-dots"><b/><span/><span/><span/></div>
      </div>

      <div className="wf-sec">
        <SectionTitle title={t("shop_cat")} />
        <CategoryTiles t={t} />
      </div>

      <div className="wf-sec wf-sec-shade">
        <SectionTitle title={t("bestsellers")} action={t("view_all")} />
        <ProductStrip t={t} n={4} badges={["-30%", null, "Best", null]} />
      </div>

      <div className="wf-sec">
        <SectionTitle title={t("new_arrivals")} action={t("view_all")} />
        <ProductStrip t={t} n={4} badges={["NEW", "NEW", "NEW", "NEW"]} />
      </div>

      <div className="wf-sec wf-sec-ink">
        <SectionTitle title={t("why_us")} />
        <WhyUs t={t} />
      </div>

      <Footer t={t} />
    </div>
  );
}

function V1Mobile({ t, lang }) {
  return (
    <div className="wf-page wf-page-m">
      <MobileHeader t={t} lang={lang} />
      <div className="wf-hero-v1-m">
        <ImgBox w="100%" h={180} label="hero photo" />
        <div className="wf-hero-m-text">
          <span className="wf-eyebrow">{t("hero1_eyebrow")}</span>
          <h2>{t("hero1_title").split("\n")[0]}</h2>
          <p>{t("hero1_sub")}</p>
          <BtnSketch kind="primary">{t("shop_now")}</BtnSketch>
        </div>
        <div className="wf-dots wf-dots-m"><b/><span/><span/></div>
      </div>
      <div className="wf-sec-m">
        <SectionTitle title={t("shop_cat")} />
        <CategoryTiles t={t} mobile />
      </div>
      <div className="wf-sec-m wf-sec-shade">
        <SectionTitle title={t("bestsellers")} action={t("view_all")} />
        <div className="wf-strip-m-scroll">
          <ProductStrip t={t} n={3} badges={["-30%", "Best", null]} mobile />
        </div>
      </div>
      <div className="wf-sec-m">
        <SectionTitle title={t("new_arrivals")} action={t("view_all")} />
        <div className="wf-strip-m-scroll">
          <ProductStrip t={t} n={3} badges={["NEW", "NEW", "NEW"]} mobile />
        </div>
      </div>
      <div className="wf-sec-m wf-sec-ink">
        <SectionTitle title={t("why_us")} />
        <WhyUs t={t} mobile />
      </div>
      <Footer t={t} mobile />
      <MobileTabBar t={t} />
    </div>
  );
}

// ─── V2: Bento promo grid hero ───────────────────────────────────
function V2Desktop({ t, lang, openCat, setOpenCat, showMega }) {
  return (
    <div className="wf-page">
      <Header t={t} lang={lang} showMega={showMega} openCat={openCat} onMegaToggle={(c) => setOpenCat(c === openCat ? null : c)} />
      <div className="wf-bento">
        <div className="wf-bento-tile big">
          <ImgBox w="100%" h="100%" label="bedroom lifestyle" big />
          <div className="wf-bento-text">
            <span className="wf-promo-tag big">{t("clearance")}</span>
            <h2>{t("clearance_sub")}</h2>
            <BtnSketch kind="primary" size="lg">{t("shop_now")}</BtnSketch>
          </div>
          <Note text="biggest deal — left side" arrow={140} style={{ position: "absolute", right: 20, top: 14 }} />
        </div>
        <div className="wf-bento-tile">
          <ImgBox w="100%" h="100%" label="bed close-up" />
          <div className="wf-bento-text-sm">
            <span className="wf-promo-tag">{t("ramadan")}</span>
            <strong>{t("ramadan_sub")}</strong>
            <span className="wf-link">{t("view_offer")} →</span>
          </div>
        </div>
        <div className="wf-bento-tile yellow">
          <ImgBox w="100%" h="100%" label="dining set" />
          <div className="wf-bento-text-sm">
            <span className="wf-promo-tag">{t("free_chair")}</span>
            <strong>{t("free_chair_sub")}</strong>
            <span className="wf-link">{t("view_offer")} →</span>
          </div>
        </div>
      </div>

      <div className="wf-sec">
        <SectionTitle title={t("shop_cat")} />
        <CategoryTiles t={t} />
      </div>
      <div className="wf-sec wf-sec-shade">
        <SectionTitle title={t("bestsellers")} action={t("view_all")} />
        <ProductStrip t={t} n={4} badges={["-50%", "Best", "-30%", null]} />
      </div>
      <div className="wf-sec">
        <SectionTitle title={t("new_arrivals")} action={t("view_all")} />
        <ProductStrip t={t} n={4} badges={["NEW", "NEW", "NEW", "NEW"]} />
      </div>
      <div className="wf-sec wf-sec-ink">
        <SectionTitle title={t("why_us")} />
        <WhyUs t={t} />
      </div>
      <Footer t={t} />
    </div>
  );
}

function V2Mobile({ t, lang }) {
  return (
    <div className="wf-page wf-page-m">
      <MobileHeader t={t} lang={lang} />
      <div className="wf-bento-m">
        <div className="wf-bento-m-big">
          <ImgBox w="100%" h={170} label="big promo" />
          <span className="wf-promo-tag big">{t("clearance")}</span>
          <strong>{t("clearance_sub")}</strong>
          <BtnSketch kind="primary">{t("shop_now")}</BtnSketch>
        </div>
        <div className="wf-bento-m-row">
          <div className="wf-bento-m-sm">
            <ImgBox w="100%" h={70} />
            <span className="wf-promo-tag">{t("ramadan")}</span>
            <em>{t("ramadan_sub")}</em>
          </div>
          <div className="wf-bento-m-sm yellow">
            <ImgBox w="100%" h={70} />
            <span className="wf-promo-tag">{t("free_chair")}</span>
            <em>{t("free_chair_sub")}</em>
          </div>
        </div>
      </div>
      <div className="wf-sec-m">
        <SectionTitle title={t("shop_cat")} />
        <CategoryTiles t={t} mobile />
      </div>
      <div className="wf-sec-m wf-sec-shade">
        <SectionTitle title={t("bestsellers")} action={t("view_all")} />
        <div className="wf-strip-m-scroll"><ProductStrip t={t} n={3} badges={["-50%", "Best", null]} mobile /></div>
      </div>
      <div className="wf-sec-m">
        <SectionTitle title={t("new_arrivals")} action={t("view_all")} />
        <div className="wf-strip-m-scroll"><ProductStrip t={t} n={3} badges={["NEW", "NEW", "NEW"]} mobile /></div>
      </div>
      <div className="wf-sec-m wf-sec-ink"><SectionTitle title={t("why_us")} /><WhyUs t={t} mobile /></div>
      <Footer t={t} mobile />
      <MobileTabBar t={t} />
    </div>
  );
}

// ─── V3: Flash sale countdown ────────────────────────────────────
function CountdownBlock({ t, big }) {
  const items = [
    { v: "02", k: "days" },
    { v: "14", k: "hours" },
    { v: "37", k: "mins" },
    { v: "59", k: "secs" },
  ];
  return (
    <div className={`wf-countdown ${big ? "big" : ""}`}>
      {items.map((x, i) => (
        <React.Fragment key={x.k}>
          <div className="wf-cd-cell">
            <strong>{x.v}</strong>
            <span>{t(x.k)}</span>
          </div>
          {i < 3 && <span className="wf-cd-sep">:</span>}
        </React.Fragment>
      ))}
    </div>
  );
}

function V3Desktop({ t, lang, openCat, setOpenCat, showMega }) {
  return (
    <div className="wf-page">
      <div className="wf-flash-bar">
        🔥 {t("flash_sale").toUpperCase()} · {t("ends_in").toUpperCase()} 02:14:37:59 · {t("clearance_sub")} 🔥
      </div>
      <Header t={t} lang={lang} showMega={showMega} openCat={openCat} onMegaToggle={(c) => setOpenCat(c === openCat ? null : c)} />
      <div className="wf-hero-v3">
        <div className="wf-flash-left">
          <span className="wf-flash-eyebrow">⚡ {t("flash_sale")} — {t("limited")}</span>
          <h1>{t("clearance")}<br/><span className="wf-flash-pct">50% OFF</span></h1>
          <p>{t("ramadan_sub")} · {t("free_chair")} {t("free_chair_sub")}</p>
          <CountdownBlock t={t} big />
          <div className="wf-hero-cta">
            <BtnSketch kind="primary" size="lg">{t("shop_now")}</BtnSketch>
            <span className="wf-flash-stock">·  124 sold today</span>
          </div>
          <Note text="urgency = clicks" arrow={-40} style={{ position: "absolute", right: -40, top: 60 }} />
        </div>
        <div className="wf-flash-right">
          <div className="wf-flash-grid">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="wf-flash-card">
                <ImgBox w="100%" h={120} label="product" />
                <div className="wf-flash-pcard">
                  <span className="wf-flash-was">Rp 3.499.000</span>
                  <strong>Rp 1.749.000</strong>
                  <div className="wf-flash-bar-prog"><i style={{ width: `${30 + i * 15}%` }}/></div>
                  <em>{30 + i * 15}% sold</em>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="wf-sec">
        <SectionTitle title={t("shop_cat")} />
        <CategoryTiles t={t} />
      </div>
      <div className="wf-sec wf-sec-shade">
        <SectionTitle title={t("bestsellers")} action={t("view_all")} />
        <ProductStrip t={t} n={4} badges={["-50%", "🔥", "-30%", "Best"]} />
      </div>
      <div className="wf-sec">
        <SectionTitle title={t("new_arrivals")} action={t("view_all")} />
        <ProductStrip t={t} n={4} badges={["NEW", "NEW", "NEW", "NEW"]} />
      </div>
      <div className="wf-sec wf-sec-ink"><SectionTitle title={t("why_us")} /><WhyUs t={t} /></div>
      <Footer t={t} />
    </div>
  );
}

function V3Mobile({ t, lang }) {
  return (
    <div className="wf-page wf-page-m">
      <div className="wf-flash-bar wf-flash-bar-m">🔥 {t("flash_sale")} · 02:14:37:59</div>
      <MobileHeader t={t} lang={lang} />
      <div className="wf-hero-v3-m">
        <span className="wf-flash-eyebrow">⚡ {t("limited")}</span>
        <h2>{t("clearance")} <span className="wf-flash-pct">50% OFF</span></h2>
        <CountdownBlock t={t} />
        <BtnSketch kind="primary">{t("shop_now")}</BtnSketch>
        <div className="wf-flash-grid-m">
          {[1, 2].map((i) => (
            <div key={i} className="wf-flash-card">
              <ImgBox w="100%" h={70} />
              <strong>Rp 1.749.000</strong>
              <div className="wf-flash-bar-prog"><i style={{ width: `${40 + i * 20}%` }}/></div>
            </div>
          ))}
        </div>
      </div>
      <div className="wf-sec-m"><SectionTitle title={t("shop_cat")} /><CategoryTiles t={t} mobile /></div>
      <div className="wf-sec-m wf-sec-shade">
        <SectionTitle title={t("bestsellers")} action={t("view_all")} />
        <div className="wf-strip-m-scroll"><ProductStrip t={t} n={3} badges={["-50%", "🔥", "-30%"]} mobile /></div>
      </div>
      <div className="wf-sec-m">
        <SectionTitle title={t("new_arrivals")} action={t("view_all")} />
        <div className="wf-strip-m-scroll"><ProductStrip t={t} n={3} badges={["NEW", "NEW", "NEW"]} mobile /></div>
      </div>
      <div className="wf-sec-m wf-sec-ink"><SectionTitle title={t("why_us")} /><WhyUs t={t} mobile /></div>
      <Footer t={t} mobile />
      <MobileTabBar t={t} />
    </div>
  );
}

// ─── V4: Editorial split hero ────────────────────────────────────
function V4Desktop({ t, lang, openCat, setOpenCat, showMega }) {
  return (
    <div className="wf-page">
      <Header t={t} lang={lang} showMega={showMega} openCat={openCat} onMegaToggle={(c) => setOpenCat(c === openCat ? null : c)} />
      <div className="wf-hero-v4">
        <div className="wf-hero-v4-img">
          <ImgBox w="100%" h="100%" label="full-bleed editorial lifestyle photo" big />
          <Note text="big hero image" arrow={-20} style={{ position: "absolute", left: 16, top: 16 }} />
        </div>
        <div className="wf-hero-v4-panel">
          <span className="wf-eyebrow">{t("hero4_eyebrow")}</span>
          <h1>{t("hero4_title").split("\n").map((l, i) => <span key={i}>{l}<br/></span>)}</h1>
          <p>{t("hero4_sub")}</p>
          <BtnSketch kind="primary" size="lg">{t("shop_now")}</BtnSketch>
          <div className="wf-hero-v4-divider"/>
          <span className="wf-hero-v4-small">{t("limited").toUpperCase()}</span>
          <div className="wf-hero-v4-promos">
            <div><span className="wf-promo-tag">{t("ramadan")}</span><em>{t("ramadan_sub")}</em></div>
            <div><span className="wf-promo-tag">{t("clearance")}</span><em>{t("clearance_sub")}</em></div>
            <div><span className="wf-promo-tag">{t("free_chair")}</span><em>{t("free_chair_sub")}</em></div>
          </div>
        </div>
      </div>

      <div className="wf-sec">
        <SectionTitle title={t("shop_cat")} />
        <CategoryTiles t={t} />
      </div>
      <div className="wf-sec wf-sec-shade">
        <SectionTitle title={t("bestsellers")} action={t("view_all")} />
        <ProductStrip t={t} n={4} badges={[null, "Best", null, "-30%"]} />
      </div>
      <div className="wf-sec">
        <SectionTitle title={t("new_arrivals")} action={t("view_all")} />
        <ProductStrip t={t} n={4} badges={["NEW", "NEW", "NEW", "NEW"]} />
      </div>
      <div className="wf-sec wf-sec-ink"><SectionTitle title={t("why_us")} /><WhyUs t={t} /></div>
      <Footer t={t} />
    </div>
  );
}

function V4Mobile({ t, lang }) {
  return (
    <div className="wf-page wf-page-m">
      <MobileHeader t={t} lang={lang} />
      <div className="wf-hero-v4-m">
        <ImgBox w="100%" h={220} label="editorial hero" />
        <div className="wf-hero-m-text">
          <span className="wf-eyebrow">{t("hero4_eyebrow")}</span>
          <h2>{t("hero4_title").split("\n")[0]}</h2>
          <p>{t("hero4_sub")}</p>
          <BtnSketch kind="primary">{t("shop_now")}</BtnSketch>
        </div>
        <div className="wf-hero-v4-promos-m">
          <div><span className="wf-promo-tag">{t("ramadan")}</span><em>{t("ramadan_sub")}</em></div>
          <div><span className="wf-promo-tag">{t("clearance")}</span><em>{t("clearance_sub")}</em></div>
          <div><span className="wf-promo-tag">{t("free_chair")}</span><em>{t("free_chair_sub")}</em></div>
        </div>
      </div>
      <div className="wf-sec-m"><SectionTitle title={t("shop_cat")} /><CategoryTiles t={t} mobile /></div>
      <div className="wf-sec-m wf-sec-shade">
        <SectionTitle title={t("bestsellers")} action={t("view_all")} />
        <div className="wf-strip-m-scroll"><ProductStrip t={t} n={3} badges={[null, "Best", "-30%"]} mobile /></div>
      </div>
      <div className="wf-sec-m">
        <SectionTitle title={t("new_arrivals")} action={t("view_all")} />
        <div className="wf-strip-m-scroll"><ProductStrip t={t} n={3} badges={["NEW", "NEW", "NEW"]} mobile /></div>
      </div>
      <div className="wf-sec-m wf-sec-ink"><SectionTitle title={t("why_us")} /><WhyUs t={t} mobile /></div>
      <Footer t={t} mobile />
      <MobileTabBar t={t} />
    </div>
  );
}

// ─── Mobile header + bottom tab bar ──────────────────────────────
function MobileHeader({ t, lang }) {
  return (
    <div className="wf-mhead">
      <div className="wf-mhead-top">
        <span className="wf-mhead-burger">☰</span>
        <span className="wf-mhead-logo"><span className="wf-logo-mark">F</span> Furnicenter</span>
        <span className="wf-mhead-icons">♡  🛒</span>
      </div>
      <div className="wf-mhead-search">
        <span>⌕</span> {t("search")}
      </div>
      <div className="wf-mhead-lang">
        <span className="wf-flag on"><FlagGB /> EN</span>
        <span className="wf-flag"><FlagID /> ID</span>
      </div>
      <div className="wf-mhead-chips">
        {["bed","dining","office","storage","stairs","others"].map(c=>(
          <span key={c} className="wf-mchip">{t(c)}</span>
        ))}
      </div>
    </div>
  );
}
function MobileTabBar({ t }) {
  return (
    <div className="wf-tabbar">
      <span className="on">⌂ Home</span>
      <span>☰ Cat</span>
      <span>♡ Wish</span>
      <span>🛒 Cart</span>
      <span>👤 Me</span>
    </div>
  );
}

Object.assign(window, {
  V1Desktop, V1Mobile, V2Desktop, V2Mobile,
  V3Desktop, V3Mobile, V4Desktop, V4Mobile,
  MobileHeader, MobileTabBar, CountdownBlock,
});
