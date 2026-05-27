// carousel-variants.jsx — 4 working hero-carousel sub-variants

// ─── controls ────────────────────────────────────────────────────
function CSDots({ n, i, setI }) {
  return (
    <div className="cs-dots">
      {Array.from({ length: n }).map((_, k) => (
        <button key={k} className={`cs-dot ${k === i ? "on" : ""}`} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} />
      ))}
    </div>
  );
}
function CSArrows({ prev, next }) {
  return (
    <div className="cs-arrows">
      <button className="cs-arrow" onClick={prev} aria-label="Previous">{HFIcon.chev(90)}</button>
      <button className="cs-arrow" onClick={next} aria-label="Next">{HFIcon.chev(-90)}</button>
    </div>
  );
}
function CSCounter({ i, n }) {
  return <span className="cs-counter"><strong>{String(i + 1).padStart(2, "0")}</strong> / {String(n).padStart(2, "0")}</span>;
}
function CSProgress({ keyId }) {
  return <div className="cs-progress"><i key={keyId}/></div>;
}

// ─── context strip under hero (clickable indicators) ────────────
function CSContext({ t, lang, i, setI }) {
  return (
    <div className="cs-context">
      {CAROUSEL_SLIDES.map((s, k) => (
        <button key={s.id} className={`cs-context-tile ${k === i ? "on" : ""}`} onClick={() => setI(k)}>
          <span className="cs-context-num">{String(k + 1).padStart(2, "0")}</span>
          <div className="cs-context-meta">
            <strong>{t(s.tag)}</strong>
            <em>{t(s.tag + "_sub")}</em>
          </div>
          <span>{HFIcon.arrow}</span>
        </button>
      ))}
    </div>
  );
}

// ─── lifestyle rooms band (extra polish) ─────────────────────────
function CSRooms({ t }) {
  const rooms = [
    { name: "Bedroom",     tone: "2", img: "bedroom — king + side table" },
    { name: "Living room", tone: "3", img: "sofa lounge + side board" },
    { name: "Dining",      tone: "4", img: "6-seat oak set" },
    { name: "Home office", tone: "2", img: "desk + chair + filing" },
  ];
  return (
    <div className="cs-rooms">
      {rooms.map((r) => (
        <div key={r.name} className="cs-room">
          <HFImg label={r.img} tone={r.tone} />
          <div className="cs-room-meta">
            <span className="cs-room-name">{r.name}</span>
            <span className="cs-room-link">Shop the room {HFIcon.arrow}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── 1A · SPLIT (refined working) ───────────────────────────────
function CarouselA({ t, lang, autoplay, intervalMs, externalIndex, onIndex, showVariantPill }) {
  const n = CAROUSEL_SLIDES.length;
  const cs = useCarousel(n, { autoplay, intervalMs, externalIndex });
  React.useEffect(() => { onIndex && onIndex(cs.i); }, [cs.i]);
  const slide = CAROUSEL_SLIDES[cs.i];

  return (
    <div className="hf-hero-v1" style={{ padding: "24px 32px 0" }}>
      <div className={`cs-stage cs-1a ${cs.paused ? "paused" : ""}`}
           onMouseEnter={() => cs.setPaused(true)}
           onMouseLeave={() => cs.setPaused(false)}>
        {showVariantPill && <span className="cs-variant-pill">1A · Split</span>}

        <div className="cs-img-wrap">
          {CAROUSEL_SLIDES.map((s, k) => (
            <div key={s.id} className={`cs-layer cs-layer-img ${k === cs.i ? "on" : ""}`}>
              <HFImg label={slideField(s, "img", lang)} tone={s.tone} />
            </div>
          ))}
          <span className="cs-bigpct">{slide.badge_pct}<small>OFF</small></span>
        </div>

        <div className="cs-text-wrap">
          {CAROUSEL_SLIDES.map((s, k) => (
            <div key={s.id} className={`cs-layer ${k === cs.i ? "on" : ""}`}>
              <div className="cs-text">
                <span className={`hf-tag ${s.tag_kind || ""}`}>{t(s.tag)}</span>
                <h1>{slideField(s, "title", lang).split("\n").map((l, i) => <span key={i}>{l}<br/></span>)}</h1>
                <p>{slideField(s, "sub", lang)}</p>
                <div className="hf-carousel-cta">
                  <button className="hf-btn hf-btn-lg">{t(s.cta_primary)} {HFIcon.arrow}</button>
                  <button className="hf-btn hf-btn-ghost hf-btn-lg">{t(s.cta_secondary)}</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="cs-1a-foot">
        <div className="cs-1a-foot-l">
          <CSCounter i={cs.i} n={n} />
          <CSProgress keyId={`${cs.i}-${cs.paused}`} />
        </div>
        <div className="cs-1a-foot-r">
          <CSDots n={n} i={cs.i} setI={cs.setI} />
          <CSArrows prev={cs.prev} next={cs.next} />
        </div>
      </div>

      <CSContext t={t} lang={lang} i={cs.i} setI={cs.setI} />
    </div>
  );
}

// ─── 1B · FULL-BLEED (glass card + thumbnail rail) ──────────────
function CarouselB({ t, lang, autoplay, intervalMs, externalIndex, onIndex, showVariantPill }) {
  const n = CAROUSEL_SLIDES.length;
  const cs = useCarousel(n, { autoplay, intervalMs, externalIndex });
  React.useEffect(() => { onIndex && onIndex(cs.i); }, [cs.i]);
  const slide = CAROUSEL_SLIDES[cs.i];

  return (
    <div className="hf-hero-v1" style={{ padding: "24px 32px 0" }}>
      <div className={`cs-stage cs-1b ${cs.paused ? "paused" : ""}`}
           onMouseEnter={() => cs.setPaused(true)}
           onMouseLeave={() => cs.setPaused(false)}>
        {showVariantPill && <span className="cs-variant-pill">1B · Full-bleed</span>}

        {CAROUSEL_SLIDES.map((s, k) => (
          <div key={s.id} className={`cs-layer cs-layer-img ${k === cs.i ? "on" : ""}`}>
            <HFImg label={slideField(s, "img", lang)} tone="ink" />
          </div>
        ))}

        <span className="cs-1b-edition">Spring '26 · 03 offers</span>

        <div className="cs-1b-card">
          <span className={`hf-tag ${slide.tag_kind || ""}`}>{t(slide.tag)}</span>
          <h1>{slideField(slide, "title", lang).split("\n").map((l, i) => <span key={i}>{l}<br/></span>)}</h1>
          <p>{slideField(slide, "sub", lang)}</p>
          <div className="cs-1b-cta">
            <button className="hf-btn">{t(slide.cta_primary)} {HFIcon.arrow}</button>
            <button className="hf-btn hf-btn-ghost">{t(slide.cta_secondary)}</button>
          </div>
          <div className="cs-1b-foot">
            <CSCounter i={cs.i} n={n} />
            <CSProgress keyId={`${cs.i}-${cs.paused}`} />
          </div>
        </div>

        <div className="cs-1b-rail">
          {CAROUSEL_SLIDES.map((s, k) => (
            <div key={s.id} className={`cs-1b-thumb ${k === cs.i ? "on" : ""}`} onClick={() => cs.setI(k)}>
              <HFImg label="" tone={s.tone} />
              <span className="cs-1b-thumb-label">{t(s.tag)}</span>
            </div>
          ))}
        </div>

        <div className="cs-1b-arrows">
          <CSArrows prev={cs.prev} next={cs.next} />
        </div>
      </div>

      <CSContext t={t} lang={lang} i={cs.i} setI={cs.setI} />
    </div>
  );
}

// ─── 1C · EDITORIAL BANNER ──────────────────────────────────────
function CarouselC({ t, lang, autoplay, intervalMs, externalIndex, onIndex, showVariantPill }) {
  const n = CAROUSEL_SLIDES.length;
  const cs = useCarousel(n, { autoplay, intervalMs, externalIndex });
  React.useEffect(() => { onIndex && onIndex(cs.i); }, [cs.i]);
  const slide = CAROUSEL_SLIDES[cs.i];

  return (
    <div className="hf-hero-v1" style={{ padding: "24px 32px 0" }}>
      <div className={`cs-stage cs-1c ${cs.paused ? "paused" : ""}`}
           onMouseEnter={() => cs.setPaused(true)}
           onMouseLeave={() => cs.setPaused(false)}>
        {showVariantPill && <span className="cs-variant-pill">1C · Editorial</span>}

        <div className="cs-1c-img-wrap">
          {CAROUSEL_SLIDES.map((s, k) => (
            <div key={s.id} className={`cs-layer cs-layer-img ${k === cs.i ? "on" : ""}`}>
              <HFImg label={slideField(s, "img", lang)} tone={s.id === "ramadan" ? "ink" : (s.tone === "4" ? "4" : "3")} />
            </div>
          ))}
          <div className="cs-1c-overlay">
            <span className="cs-1c-pct">{slide.badge_pct}<small>OFF</small></span>
          </div>
          <span className="cs-1c-edition">Edition 04 · spring '26</span>
        </div>

        <div className="cs-1c-strip">
          <div className="cs-1c-strip-l">
            <span className={`hf-tag ${slide.tag_kind || ""}`}>{t(slide.tag)}</span>
            <h1 style={{ marginTop: 10 }}>{slideField(slide, "title", lang).split("\n").map((l, i) => <span key={i}>{l}<br/></span>)}</h1>
            <p>{slideField(slide, "sub", lang)}</p>
          </div>
          <div className="cs-1c-strip-m">
            <em>{t("limited")}</em>
            <strong>{t(slide.tag + "_sub")}</strong>
            <span style={{ color: "var(--ink-3)", fontSize: 12 }}>Combine with free delivery · Jabodetabek</span>
          </div>
          <div className="cs-1c-strip-r">
            <div className="cs-1c-cta">
              <button className="hf-btn">{t(slide.cta_primary)} {HFIcon.arrow}</button>
            </div>
            <div className="cs-1c-meta">
              <CSCounter i={cs.i} n={n} />
              <CSProgress keyId={`${cs.i}-${cs.paused}`} />
              <CSArrows prev={cs.prev} next={cs.next} />
            </div>
            <CSDots n={n} i={cs.i} setI={cs.setI} />
          </div>
        </div>
      </div>

      <CSContext t={t} lang={lang} i={cs.i} setI={cs.setI} />
    </div>
  );
}

// ─── 1D · MAGAZINE with peek card ───────────────────────────────
function CarouselD({ t, lang, autoplay, intervalMs, externalIndex, onIndex, showVariantPill }) {
  const n = CAROUSEL_SLIDES.length;
  const cs = useCarousel(n, { autoplay, intervalMs, externalIndex });
  React.useEffect(() => { onIndex && onIndex(cs.i); }, [cs.i]);
  const slide = CAROUSEL_SLIDES[cs.i];
  const fp = slide.featured_product;

  return (
    <div className="hf-hero-v1" style={{ padding: "24px 32px 0" }}>
      <div className={`cs-stage cs-1d cs-slide-h ${cs.paused ? "paused" : ""}`}
           onMouseEnter={() => cs.setPaused(true)}
           onMouseLeave={() => cs.setPaused(false)}>
        {showVariantPill && <span className="cs-variant-pill">1D · Magazine</span>}

        <div className="cs-1d-img-wrap">
          {CAROUSEL_SLIDES.map((s, k) => (
            <div key={s.id} className={`cs-layer cs-layer-img ${k === cs.i ? "on" : ""}`}>
              <HFImg label={slideField(s, "img", lang)} tone={s.tone} />
            </div>
          ))}
        </div>

        <div className="cs-1d-text">
          <span className={`hf-tag ${slide.tag_kind || ""}`}>{t(slide.tag)}</span>
          <h1>{slideField(slide, "title", lang).split("\n").map((l, i) => <span key={i}>{l}<br/></span>)}</h1>
          <p>{slideField(slide, "sub", lang)}</p>
          <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
            <button className="hf-btn">{t(slide.cta_primary)} {HFIcon.arrow}</button>
            <button className="hf-btn hf-btn-ghost">{t(slide.cta_secondary)}</button>
          </div>
        </div>

        <div className="cs-1d-peek">
          <div className="cs-layer-peek">
            <HFImg label={fp.cat} tone={slide.tone === "ink" ? "3" : slide.tone} />
            <span className="hf-tag hf-tag-sale" style={{ position: "absolute", top: 10, left: 10 }}>-{slide.badge_pct}</span>
          </div>
          <div className="cs-1d-peek-meta">
            <span className="cs-1d-peek-cat">Featured · {t(fp.cat) || fp.cat}</span>
            <span className="cs-1d-peek-name">{fp.name}</span>
            <div className="cs-1d-peek-price-row">
              <span className="cs-1d-peek-price">{fp.price}</span>
              {fp.was && <span className="cs-1d-peek-was">{fp.was}</span>}
            </div>
            <div className="cs-1d-peek-cta">{t("add_cart")}</div>
          </div>
        </div>

        <div className="cs-1d-foot">
          <CSCounter i={cs.i} n={n} />
          <CSDots n={n} i={cs.i} setI={cs.setI} />
          <CSArrows prev={cs.prev} next={cs.next} />
        </div>
      </div>

      <CSContext t={t} lang={lang} i={cs.i} setI={cs.setI} />
    </div>
  );
}

// ─── full-page wrapper: header + carousel + page content + footer ─
function CarouselPage({ Variant, t, lang, openCat, setOpenCat, autoplay, intervalMs, externalIndex, onIndex, showVariantPill }) {
  return (
    <div className="hf">
      <HFHeader t={t} lang={lang} openCat={openCat} onMegaToggle={(c) => setOpenCat(c === openCat ? null : c)} />
      <Variant t={t} lang={lang}
               autoplay={autoplay} intervalMs={intervalMs} externalIndex={externalIndex}
               onIndex={onIndex} showVariantPill={showVariantPill} />

      <div className="hf-sec hf-sec-tight">
        <HFSecTitle title={t("shop_cat")} sub="Browse every category — from bedrooms to office storage." action={`${t("view_all")} →`} />
        <HFCats t={t} />
      </div>

      <div className="hf-sec hf-sec-tight" style={{ padding: 0 }}>
        <div style={{ padding: "0 32px 24px" }}>
          <HFSecTitle title="Shop by room" sub="Pre-curated bundles that fit together — at a project price." action="View all rooms →" />
        </div>
        <CSRooms t={t} />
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

// ─── mobile single-variant ──────────────────────────────────────
function CarouselMobile({ t, lang, autoplay, intervalMs }) {
  const n = CAROUSEL_SLIDES.length;
  const cs = useCarousel(n, { autoplay, intervalMs });
  const slide = CAROUSEL_SLIDES[cs.i];
  return (
    <div className="hf hf-m">
      <HFMobileHeader t={t} lang={lang} />
      <div className={`cs-m-stage ${cs.paused ? "paused" : ""}`}
           onTouchStart={() => cs.setPaused(true)}
           onTouchEnd={() => cs.setPaused(false)}>
        {CAROUSEL_SLIDES.map((s, k) => (
          <div key={s.id} className={`cs-layer cs-layer-img ${k === cs.i ? "on" : ""}`}>
            <HFImg label={slideField(s, "img", lang)} tone={s.tone} />
          </div>
        ))}
        <div className="cs-m-text">
          <span className={`hf-tag ${slide.tag_kind || ""}`}>{t(slide.tag)}</span>
          <h2>{slideField(slide, "title", lang).split("\n")[0]}</h2>
          <p>{slideField(slide, "sub", lang)}</p>
          <button className="hf-btn hf-btn-sm" style={{ alignSelf: "flex-start", marginTop: 4 }}>{t(slide.cta_primary)} →</button>
        </div>
      </div>
      <div className="cs-m-foot">
        <CSCounter i={cs.i} n={n} />
        <CSDots n={n} i={cs.i} setI={cs.setI} />
        <CSArrows prev={cs.prev} next={cs.next} />
      </div>
      <div style={{ padding: "0 16px", marginTop: 14 }}>
        <CSContext t={t} lang={lang} i={cs.i} setI={cs.setI} />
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
  CarouselA, CarouselB, CarouselC, CarouselD,
  CarouselPage, CarouselMobile,
  CSDots, CSArrows, CSCounter, CSProgress, CSContext, CSRooms,
});
