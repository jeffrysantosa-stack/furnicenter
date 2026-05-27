// carousel-app.jsx — DesignCanvas + Tweaks for deep-dive carousel

const CAROUSEL_DEFAULTS = /*EDITMODE-BEGIN*/{
  "lang": "en",
  "autoplay": true,
  "speed": 5500,
  "syncSlides": false,
  "currentSlide": 0,
  "accent": "terracotta",
  "showPill": true
}/*EDITMODE-END*/;

function CarouselApp() {
  const [tweaks, setTweak] = useTweaks(CAROUSEL_DEFAULTS);
  const t = useT(tweaks.lang);

  React.useEffect(() => {
    document.documentElement.setAttribute("data-accent", tweaks.accent);
    document.documentElement.style.setProperty("--cs-duration", `${tweaks.speed}ms`);
  }, [tweaks.accent, tweaks.speed]);

  const [openCat, setOpenCat] = React.useState(null);

  const externalIndex = tweaks.syncSlides ? tweaks.currentSlide : null;
  const onIndex = tweaks.syncSlides ? null : (i) => { /* let each carousel rotate independently */ };

  // dimensions — page is long; canvas can scroll inside artboard
  const W_D = 1280, H_D = 2700;
  const W_M = 390,  H_M = 1900;

  const variants = [
    { id: "1a", label: "1A · Split", Variant: CarouselA,
      sub: "Image-left, text-right. Familiar e-commerce flow. Best when you have great single-subject photography." },
    { id: "1b", label: "1B · Full-bleed", Variant: CarouselB,
      sub: "Cinematic edge-to-edge image, glass card + side thumbnail rail. Most immersive." },
    { id: "1c", label: "1C · Editorial", Variant: CarouselC,
      sub: "21:9 cinematic banner with structured content strip below. Magazine feel." },
    { id: "1d", label: "1D · Magazine", Variant: CarouselD,
      sub: "Photo + side text + overlapping featured-product peek. Best for highlighting one hero SKU per slide." },
  ];

  return (
    <div>
      <DesignCanvas>
        {variants.map((v) => (
          <DCSection key={v.id} id={v.id} title={v.label} subtitle={v.sub}>
            <DCArtboard id={`${v.id}-d`} label="Desktop · 1280" width={W_D} height={H_D}>
              <CarouselPage
                Variant={v.Variant}
                t={t} lang={tweaks.lang}
                openCat={openCat} setOpenCat={setOpenCat}
                autoplay={tweaks.autoplay} intervalMs={tweaks.speed}
                externalIndex={externalIndex}
                onIndex={(i) => tweaks.syncSlides ? setTweak("currentSlide", i) : null}
                showVariantPill={tweaks.showPill}
              />
            </DCArtboard>
            <DCArtboard id={`${v.id}-m`} label="Mobile · 390" width={W_M} height={H_M}>
              <CarouselMobile
                t={t} lang={tweaks.lang}
                autoplay={tweaks.autoplay} intervalMs={tweaks.speed}
              />
            </DCArtboard>
          </DCSection>
        ))}
      </DesignCanvas>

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

        <TweakSection label="Carousel behaviour" />
        <TweakToggle
          label="Autoplay"
          value={tweaks.autoplay}
          onChange={(v) => setTweak("autoplay", v)}
        />
        <TweakSlider
          label="Slide duration"
          value={tweaks.speed}
          min={2500} max={9000} step={500}
          unit="ms"
          onChange={(v) => setTweak("speed", v)}
        />
        <TweakToggle
          label="Sync all 4 carousels"
          value={tweaks.syncSlides}
          onChange={(v) => setTweak("syncSlides", v)}
        />
        <TweakSelect
          label="Current slide (when synced)"
          value={String(tweaks.currentSlide)}
          onChange={(v) => setTweak("currentSlide", parseInt(v, 10))}
          options={[
            { value: "0", label: "01 · Ramadan 30%" },
            { value: "1", label: "02 · Clearance 50%" },
            { value: "2", label: "03 · Free chair" },
          ]}
        />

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

        <TweakSection label="Canvas" />
        <TweakToggle
          label="Show variant labels (1A/1B/...)"
          value={tweaks.showPill}
          onChange={(v) => setTweak("showPill", v)}
        />
      </TweaksPanel>
    </div>
  );
}

const csRoot = ReactDOM.createRoot(document.getElementById("root"));
csRoot.render(<CarouselApp />);
