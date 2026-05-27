// app.jsx — DesignCanvas + Tweaks panel wiring

const DEFAULTS = /*EDITMODE-BEGIN*/{
  "lang": "en",
  "showMega": false,
  "openCat": "bed",
  "showAnnotations": true
}/*EDITMODE-END*/;

function App() {
  const [tweaks, setTweak] = useTweaks(DEFAULTS);
  const lang = tweaks.lang;
  const t = useT(lang);

  // local state for which mega-menu category is open per variation (only used when showMega on)
  const [openCat, setOpenCatLocal] = React.useState(tweaks.openCat);
  React.useEffect(() => { setOpenCatLocal(tweaks.openCat); }, [tweaks.openCat]);

  // expose annotations toggle globally so Note component can check
  React.useEffect(() => {
    window.__showAnnotations = tweaks.showAnnotations;
  }, [tweaks.showAnnotations]);

  const showMega = !!tweaks.showMega;
  const setOpenCat = (c) => { setOpenCatLocal(c); setTweak({ openCat: c || "bed", showMega: !!c }); };

  const heroDesktopH = 1700;
  const heroMobileH  = 1500;
  const W_D = 1240, W_M = 380;

  const variants = [
    { id: "v1", name: "01 · Rotating Carousel", sub: "Single big banner that rotates between offers. Classic, familiar.",
      Desktop: V1Desktop, Mobile: V1Mobile },
    { id: "v2", name: "02 · Bento Promo Grid", sub: "1 big + 2 small promo tiles. All offers visible at once.",
      Desktop: V2Desktop, Mobile: V2Mobile },
    { id: "v3", name: "03 · Flash Sale Countdown", sub: "Urgency-first. Ticking timer + product list with stock bars.",
      Desktop: V3Desktop, Mobile: V3Mobile },
    { id: "v4", name: "04 · Editorial Split", sub: "Premium feel: big hero photo, promos as a sidebar list.",
      Desktop: V4Desktop, Mobile: V4Mobile },
  ];

  return (
    <div className={tweaks.showAnnotations ? "" : "wf-hide-notes"}>
      <DesignCanvas>
        {variants.map((v) => (
          <DCSection key={v.id} id={v.id} title={v.name} subtitle={v.sub}>
            <DCArtboard id={`${v.id}-d`} label="Desktop · 1240px" width={W_D} height={heroDesktopH}>
              <v.Desktop t={t} lang={lang} openCat={openCat} setOpenCat={setOpenCat} showMega={showMega} />
            </DCArtboard>
            <DCArtboard id={`${v.id}-m`} label="Mobile · 380px" width={W_M} height={heroMobileH}>
              <v.Mobile t={t} lang={lang} />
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

        <TweakSection label="Mega menu" />
        <TweakToggle
          label="Show open dropdown"
          value={tweaks.showMega}
          onChange={(v) => setTweak("showMega", v)}
        />
        <TweakSelect
          label="Open category"
          value={tweaks.openCat}
          onChange={(v) => setTweak("openCat", v)}
          options={[
            { value: "bed",     label: "Bed → Spring / Foam / Set" },
            { value: "dining",  label: "Dining → Set / Bufet / Chair" },
            { value: "office",  label: "Office → Chair / Desk / Cabinet" },
            { value: "storage", label: "Storage → Wardrobe / Filing" },
            { value: "stairs",  label: "Stairs → Wood / Metal" },
            { value: "others",  label: "Others → Accessories" },
          ]}
        />

        <TweakSection label="Sketch annotations" />
        <TweakToggle
          label="Show red marker notes"
          value={tweaks.showAnnotations}
          onChange={(v) => setTweak("showAnnotations", v)}
        />
      </TweaksPanel>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
