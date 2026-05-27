// hifi-variations.jsx — 4 hi-fi homepage directions, desktop + mobile

// ─── V1: Rotating carousel hero ─────────────────────────────────
function HV1Desktop({ t, lang, openCat, setOpenCat }) {
  return (
    <div className="hf">
      <HFHeader t={t} lang={lang} openCat={openCat} onMegaToggle={(c) => setOpenCat(c === openCat ? null : c)} />
      <div className="hf-hero-v1">
        <div className="hf-carousel">
          <HFImg label="bedroom · linen · golden hour" tone="2" />
          <div className="hf-carousel-text">
            <span className="hf-eyebrow">{t("hero1_eyebrow")}</span>
            <h1>{t("hero1_title").split("\n").map((l, i) => <span key={i}>{l}<br/></span>)}</h1>
            <p>{t("hero1_sub")}</p>
            <div className="hf-carousel-cta">
              <button className="hf-btn hf-btn-lg">{t("shop_now")} <span style={{ display: "inline-flex", marginLeft: 2 }}>{HFIcon.arrow}</span></button>
              <button className="hf-btn hf-btn-ghost hf-btn-lg">{t("view_offer")}</button>
            </div>
          </div>
        </div>
        <div className="hf-carousel-foot">
          <span>01 / 04 · {t("ramadan")}</span>
          <div className="hf-dots"><b/><span/><span/><span/></div>
          <div className="hf-carousel-arrows">
            <span className="hf-carousel-arrow">{HFIcon.chev(90)}</span>
            <span className="hf-carousel-arrow">{HFIcon.chev(-90)}</span>
          </div>
        </div>
      </div>

      <div className="hf-sec">
        <HFSecTitle title={t("shop_cat")} sub="Find what you need — from bedrooms to office storage." />
        <HFCats t={t} />
      </div>
      <div className="hf-sec hf-sec-2">
        <HFSecTitle title={t("bestsellers")} action={`${t("view_all")} →`} />
        <HFStrip t={t} items={HF_BEST} count={4} />
      </div>
      <div className="hf-sec">
        <HFSecTitle title={t("new_arrivals")} sub="Pieces we've just added this week." action={`${t("view_all")} →`} />
        <HFStrip t={t} items={HF_NEW} count={4} />
      </div>
      <div className="hf-sec hf-sec-ink">
        <HFSecTitle title={t("why_us")} />
        <HFWhy t={t} />
      </div>
      <HFFooter t={t} />
    </div>
  );
}

function HV1Mobile({ t, lang }) {
  return (
    <div className="hf hf-m">
      <HFMobileHeader t={t} lang={lang} />
      <div className="hf-hero-v1-m">
        <div className="hf-carousel-slide-m">
          <HFImg label="ramadan bed" tone="2" />
          <div className="hf-hero-m-text">
            <span className="hf-eyebrow">{t("hero1_eyebrow")}</span>
            <h2>{t("hero1_title").split("\n")[0]}</h2>
            <p>{t("hero1_sub")}</p>
            <button className="hf-btn">{t("shop_now")}</button>
          </div>
        </div>
        <div className="hf-carousel-foot">
          <span>01 / 04</span>
          <div className="hf-dots"><b/><span/><span/><span/></div>
        </div>
      </div>
      <div className="hf-sec-m">
        <HFSecTitle title={t("shop_cat")} />
        <HFCats t={t} mobile />
      </div>
      <div className="hf-sec-m hf-sec-2">
        <HFSecTitle title={t("bestsellers")} action={`${t("view_all")} →`} />
        <HFStrip t={t} items={HF_BEST} count={3} mobile />
      </div>
      <div className="hf-sec-m">
        <HFSecTitle title={t("new_arrivals")} action={`${t("view_all")} →`} />
        <HFStrip t={t} items={HF_NEW} count={3} mobile />
      </div>
      <div className="hf-sec-m hf-sec-ink">
        <HFSecTitle title={t("why_us")} />
        <HFWhy t={t} mobile />
      </div>
      <HFFooter t={t} mobile />
      <HFTabBar t={t} />
    </div>
  );
}

// ─── V2: Bento promo grid ───────────────────────────────────────
function HV2Desktop({ t, lang, openCat, setOpenCat }) {
  return (
    <div className="hf">
      <HFHeader t={t} lang={lang} openCat={openCat} onMegaToggle={(c) => setOpenCat(c === openCat ? null : c)} />
      <div className="hf-bento">
        <div className="hf-bento-tile big">
          <HFImg label="warm bedroom · clearance lifestyle" tone="ink" />
          <div className="hf-bento-text">
            <span className="hf-tag hf-tag-sale">{t("clearance")}</span>
            <h2>{t("clearance_sub")}</h2>
            <p>Final markdowns across beds, dining and storage. While stocks last.</p>
            <div className="hf-carousel-cta">
              <button className="hf-btn hf-btn-light hf-btn-lg">{t("shop_now")} {HFIcon.arrow}</button>
            </div>
          </div>
        </div>
        <div className="hf-bento-tile">
          <HFImg label="ramadan · close-up linen" tone="3" />
          <div className="hf-bento-text-sm">
            <span className="hf-tag">{t("ramadan")}</span>
            <strong>{t("ramadan_sub")}</strong>
            <em>All spring & foam beds, ends 10 Apr</em>
            <a>{t("view_offer")} →</a>
          </div>
        </div>
        <div className="hf-bento-tile dark">
          <HFImg label="dining set · sora" tone="ink" />
          <div className="hf-bento-text-sm">
            <span className="hf-tag" style={{ background: "var(--paper)", color: "var(--ink)" }}>{t("free_chair")}</span>
            <strong>{t("free_chair_sub")}</strong>
            <em>Any 6-seat dining set, this month only</em>
            <a>{t("view_offer")} →</a>
          </div>
        </div>
      </div>

      <div className="hf-sec">
        <HFSecTitle title={t("shop_cat")} />
        <HFCats t={t} />
      </div>
      <div className="hf-sec hf-sec-2">
        <HFSecTitle title={t("bestsellers")} action={`${t("view_all")} →`} />
        <HFStrip t={t} items={HF_BEST} count={4} />
      </div>
      <div className="hf-sec">
        <HFSecTitle title={t("new_arrivals")} action={`${t("view_all")} →`} />
        <HFStrip t={t} items={HF_NEW} count={4} />
      </div>
      <div className="hf-sec hf-sec-ink">
        <HFSecTitle title={t("why_us")} />
        <HFWhy t={t} />
      </div>
      <HFFooter t={t} />
    </div>
  );
}

function HV2Mobile({ t, lang }) {
  return (
    <div className="hf hf-m">
      <HFMobileHeader t={t} lang={lang} />
      <div className="hf-bento-m">
        <div className="hf-bento-m-big">
          <HFImg label="clearance bedroom" tone="ink" />
          <div className="hf-bento-text">
            <span className="hf-tag hf-tag-sale">{t("clearance")}</span>
            <h2>{t("clearance_sub")}</h2>
            <button className="hf-btn hf-btn-light hf-btn-sm" style={{ alignSelf: "flex-start" }}>{t("shop_now")}</button>
          </div>
        </div>
        <div className="hf-bento-m-row">
          <div className="hf-bento-m-sm">
            <HFImg label="ramadan bed" tone="ink" />
            <span className="hf-tag">{t("ramadan")}</span>
            <strong>{t("ramadan_sub")}</strong>
            <em>Ends 10 Apr</em>
          </div>
          <div className="hf-bento-m-sm">
            <HFImg label="dining set" tone="ink" />
            <span className="hf-tag" style={{ background: "var(--paper)", color: "var(--ink)" }}>{t("free_chair")}</span>
            <strong>{t("free_chair_sub")}</strong>
            <em>This month</em>
          </div>
        </div>
      </div>
      <div className="hf-sec-m">
        <HFSecTitle title={t("shop_cat")} />
        <HFCats t={t} mobile />
      </div>
      <div className="hf-sec-m hf-sec-2">
        <HFSecTitle title={t("bestsellers")} action={`${t("view_all")} →`} />
        <HFStrip t={t} items={HF_BEST} count={3} mobile />
      </div>
      <div className="hf-sec-m">
        <HFSecTitle title={t("new_arrivals")} action={`${t("view_all")} →`} />
        <HFStrip t={t} items={HF_NEW} count={3} mobile />
      </div>
      <div className="hf-sec-m hf-sec-ink">
        <HFSecTitle title={t("why_us")} />
        <HFWhy t={t} mobile />
      </div>
      <HFFooter t={t} mobile />
      <HFTabBar t={t} />
    </div>
  );
}

// ─── V3: Flash sale countdown ───────────────────────────────────
function HFCountdown({ t, sm }) {
  const items = [
    { v: "02", k: "days" },
    { v: "14", k: "hours" },
    { v: "37", k: "mins" },
    { v: "59", k: "secs" },
  ];
  return (
    <div className={`hf-countdown ${sm ? "sm" : ""}`}>
      {items.map((x, i) => (
        <React.Fragment key={x.k}>
          <div className="hf-cd-cell">
            <strong>{x.v}</strong>
            <span>{t(x.k)}</span>
          </div>
          {i < 3 && <span className="hf-cd-sep">:</span>}
        </React.Fragment>
      ))}
    </div>
  );
}

function HV3Desktop({ t, lang, openCat, setOpenCat }) {
  return (
    <div className="hf">
      <div className="hf-flash-bar">
        <span>⚡ {t("flash_sale")} · {t("clearance_sub")}</span>
        <span>{t("ends_in")}:</span>
        <span className="hf-cd-inline">02d : 14h : 37m : 59s</span>
      </div>
      <HFHeader t={t} lang={lang} openCat={openCat} onMegaToggle={(c) => setOpenCat(c === openCat ? null : c)} />
      <div className="hf-hero-v3">
        <div className="hf-flash-left">
          <span className="hf-eyebrow" style={{ color: "var(--sale)" }}>⚡ {t("flash_sale")} · {t("limited")}</span>
          <h1>{t("clearance")}<br/><span className="hf-pct">50% off</span></h1>
          <p>Combine with {t("ramadan_sub").toLowerCase()} and {t("free_chair_sub").toLowerCase()}. Selection updated every 6 hours.</p>
          <HFCountdown t={t} />
          <div className="hf-carousel-cta">
            <button className="hf-btn hf-btn-accent hf-btn-lg">{t("shop_now")} {HFIcon.arrow}</button>
          </div>
          <div className="hf-flash-stats">
            <div><strong>124</strong> sold today</div>
            <div><strong>38</strong> stocks left</div>
            <div><strong>4.8 ★</strong> 2,310 reviews</div>
          </div>
        </div>
        <div className="hf-flash-right">
          <div className="hf-flash-grid">
            {HF_FLASH.map((p, i) => (
              <div key={i} className="hf-flash-card">
                <div style={{ position: "relative" }}>
                  <HFImg h={130} label={p.name.toLowerCase()} tone={p.tone} />
                  <span className="hf-tag hf-tag-sale" style={{ position: "absolute", top: 8, left: 8 }}>-50%</span>
                </div>
                <div className="hf-flash-pcard">
                  <span className="hf-flash-pname">{p.name}</span>
                  <div className="hf-flash-price-row">
                    <span className="hf-flash-price">{p.now}</span>
                    <span className="hf-flash-was">{p.was}</span>
                  </div>
                  <div className="hf-flash-bar-prog"><i style={{ width: `${p.sold}%` }}/></div>
                  <span className="hf-flash-sold">{p.sold}% sold · only {100 - p.sold} left</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hf-sec">
        <HFSecTitle title={t("shop_cat")} />
        <HFCats t={t} />
      </div>
      <div className="hf-sec hf-sec-2">
        <HFSecTitle title={t("bestsellers")} action={`${t("view_all")} →`} />
        <HFStrip t={t} items={HF_BEST} count={4} />
      </div>
      <div className="hf-sec">
        <HFSecTitle title={t("new_arrivals")} action={`${t("view_all")} →`} />
        <HFStrip t={t} items={HF_NEW} count={4} />
      </div>
      <div className="hf-sec hf-sec-ink">
        <HFSecTitle title={t("why_us")} />
        <HFWhy t={t} />
      </div>
      <HFFooter t={t} />
    </div>
  );
}

function HV3Mobile({ t, lang }) {
  return (
    <div className="hf hf-m">
      <div className="hf-flash-bar hf-flash-bar-m">
        ⚡ {t("flash_sale")} · 02:14:37:59
      </div>
      <HFMobileHeader t={t} lang={lang} />
      <div className="hf-hero-v3-m">
        <span className="hf-eyebrow" style={{ color: "var(--sale)" }}>⚡ {t("limited")}</span>
        <h2>{t("clearance")} <span className="hf-pct">50% off</span></h2>
        <HFCountdown t={t} sm />
        <button className="hf-btn hf-btn-accent" style={{ alignSelf: "flex-start" }}>{t("shop_now")}</button>
        <div className="hf-flash-grid-m">
          {HF_FLASH.slice(0, 2).map((p, i) => (
            <div key={i} className="hf-flash-card">
              <div style={{ position: "relative" }}>
                <HFImg h={90} label={p.name.toLowerCase()} tone={p.tone} />
                <span className="hf-tag hf-tag-sale" style={{ position: "absolute", top: 6, left: 6, fontSize: 9 }}>-50%</span>
              </div>
              <div className="hf-flash-pcard">
                <span className="hf-flash-pname" style={{ fontSize: 13 }}>{p.name}</span>
                <span className="hf-flash-price">{p.now}</span>
                <div className="hf-flash-bar-prog"><i style={{ width: `${p.sold}%` }}/></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="hf-sec-m">
        <HFSecTitle title={t("shop_cat")} />
        <HFCats t={t} mobile />
      </div>
      <div className="hf-sec-m hf-sec-2">
        <HFSecTitle title={t("bestsellers")} action={`${t("view_all")} →`} />
        <HFStrip t={t} items={HF_BEST} count={3} mobile />
      </div>
      <div className="hf-sec-m">
        <HFSecTitle title={t("new_arrivals")} action={`${t("view_all")} →`} />
        <HFStrip t={t} items={HF_NEW} count={3} mobile />
      </div>
      <div className="hf-sec-m hf-sec-ink">
        <HFSecTitle title={t("why_us")} />
        <HFWhy t={t} mobile />
      </div>
      <HFFooter t={t} mobile />
      <HFTabBar t={t} />
    </div>
  );
}

// ─── V4: Editorial split ────────────────────────────────────────
function HV4Desktop({ t, lang, openCat, setOpenCat }) {
  const promos = [
    { tag: "ramadan", title: "ramadan", sub: "ramadan_sub", tone: "2" },
    { tag: "clearance", title: "clearance", sub: "clearance_sub", tone: "3" },
    { tag: "free_chair", title: "free_chair", sub: "free_chair_sub", tone: "4" },
  ];
  return (
    <div className="hf">
      <HFHeader t={t} lang={lang} openCat={openCat} onMegaToggle={(c) => setOpenCat(c === openCat ? null : c)} />
      <div className="hf-hero-v4">
        <div className="hf-hero-v4-img">
          <HFImg label="full-bleed editorial · lived-in living room" tone="2" />
          <span className="hf-hero-v4-img-cap">EDITION 04 · spring '26</span>
        </div>
        <div className="hf-hero-v4-panel">
          <span className="hf-eyebrow">{t("hero4_eyebrow")}</span>
          <h1>{t("hero4_title").split("\n").map((l, i) => <span key={i}>{l}<br/></span>)}</h1>
          <p>{t("hero4_sub")}</p>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="hf-btn hf-btn-lg">{t("shop_now")} {HFIcon.arrow}</button>
            <button className="hf-btn hf-btn-ghost hf-btn-lg">View lookbook</button>
          </div>
          <div className="hf-hero-v4-divider"/>
          <span className="hf-hero-v4-small">{t("limited")}</span>
          <div className="hf-hero-v4-promos">
            {promos.map((p) => (
              <div key={p.tag} className="hf-hero-v4-promo">
                <HFImg label={p.tag} tone={p.tone} />
                <div>
                  <strong>{t(p.title)}</strong>
                  <em>{t(p.sub)}</em>
                </div>
                <span className="hf-arrow">{HFIcon.arrow}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hf-sec">
        <HFSecTitle title={t("shop_cat")} sub="Furnishing every room, one piece at a time." />
        <HFCats t={t} />
      </div>
      <div className="hf-sec hf-sec-2">
        <HFSecTitle title={t("bestsellers")} action={`${t("view_all")} →`} />
        <HFStrip t={t} items={HF_BEST} count={4} />
      </div>
      <div className="hf-sec">
        <HFSecTitle title={t("new_arrivals")} action={`${t("view_all")} →`} />
        <HFStrip t={t} items={HF_NEW} count={4} />
      </div>
      <div className="hf-sec hf-sec-ink">
        <HFSecTitle title={t("why_us")} />
        <HFWhy t={t} />
      </div>
      <HFFooter t={t} />
    </div>
  );
}

function HV4Mobile({ t, lang }) {
  const promos = [
    { tag: "ramadan", title: "ramadan", sub: "ramadan_sub", tone: "2" },
    { tag: "clearance", title: "clearance", sub: "clearance_sub", tone: "3" },
    { tag: "free_chair", title: "free_chair", sub: "free_chair_sub", tone: "4" },
  ];
  return (
    <div className="hf hf-m">
      <HFMobileHeader t={t} lang={lang} />
      <div className="hf-hero-v4-m">
        <HFImg label="editorial hero" tone="2" />
        <span className="hf-eyebrow">{t("hero4_eyebrow")}</span>
        <h2>{t("hero4_title").split("\n")[0]}</h2>
        <p>{t("hero4_sub")}</p>
        <button className="hf-btn">{t("shop_now")}</button>
        <div className="hf-hero-v4-divider"/>
        <div className="hf-hero-v4-promos">
          {promos.map((p) => (
            <div key={p.tag} className="hf-hero-v4-promo">
              <HFImg label={p.tag} tone={p.tone} />
              <div><strong>{t(p.title)}</strong><em>{t(p.sub)}</em></div>
              <span className="hf-arrow">{HFIcon.arrow}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="hf-sec-m">
        <HFSecTitle title={t("shop_cat")} />
        <HFCats t={t} mobile />
      </div>
      <div className="hf-sec-m hf-sec-2">
        <HFSecTitle title={t("bestsellers")} action={`${t("view_all")} →`} />
        <HFStrip t={t} items={HF_BEST} count={3} mobile />
      </div>
      <div className="hf-sec-m">
        <HFSecTitle title={t("new_arrivals")} action={`${t("view_all")} →`} />
        <HFStrip t={t} items={HF_NEW} count={3} mobile />
      </div>
      <div className="hf-sec-m hf-sec-ink">
        <HFSecTitle title={t("why_us")} />
        <HFWhy t={t} mobile />
      </div>
      <HFFooter t={t} mobile />
      <HFTabBar t={t} />
    </div>
  );
}

Object.assign(window, {
  HV1Desktop, HV1Mobile,
  HV2Desktop, HV2Mobile,
  HV3Desktop, HV3Mobile,
  HV4Desktop, HV4Mobile,
  HFCountdown,
});
