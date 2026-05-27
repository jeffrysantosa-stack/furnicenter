// hifi-app.jsx — DesignCanvas + Tweaks for hi-fi homepage

const HF_DEFAULTS = /*EDITMODE-BEGIN*/{
  "lang": "en",
  "openCat": null,
  "accent": "terracotta"
}/*EDITMODE-END*/;

function HFApp() {
  const [tweaks, setTweak] = useTweaks(HF_DEFAULTS);
  const lang = tweaks.lang;
  const t = useT(lang);

  const [openCat, setOpenCatLocal] = React.useState(tweaks.openCat);
  React.useEffect(() => { setOpenCatLocal(tweaks.openCat); }, [tweaks.openCat]);

  const setOpenCat = (c) => { setOpenCatLocal(c); setTweak("openCat", c); };

  // apply accent on root
  React.useEffect(() => {
    document.documentElement.setAttribute("data-accent", tweaks.accent);
  }, [tweaks.accent]);

  const W_D = 1280, H_D = 2400;
  const W_M = 390,  H_M = 1900;

  const variants = [
    { id: "v1", name: "01 · Rotating Carousel",
      sub: "Familiar e-commerce hero. One promo at a time, big lifestyle shot.",
      Desktop: HV1Desktop, Mobile: HV1Mobile },
    { id: "v2", name: "02 · Bento Promo Grid",
      sub: "All three offers visible at once. Clearance leads, Ramadan + free-chair side by side.",
      Desktop: HV2Desktop, Mobile: HV2Mobile },
    { id: "v3", name: "03 · Flash Sale Countdown",
      sub: "Urgency-first. Live timer + per-product stock bars. Highest conversion lever.",
      Desktop: HV3Desktop, Mobile: HV3Mobile },
    { id: "v4", name: "04 · Editorial Split",
      sub: "Premium feel. Big full-bleed photo, promos as a tidy sidebar list.",
      Desktop: HV4Desktop, Mobile: HV4Mobile },
  ];

  return (
    <div>
      <DesignCanvas>
        {variants.map((v) => (
          <DCSection key={v.id} id={v.id} title={v.name} subtitle={v.sub}>
            <DCArtboard id={`${v.id}-d`} label="Desktop · 1280" width={W_D} height={H_D}>
              <v.Desktop t={t} lang={lang} openCat={openCat} setOpenCat={setOpenCat} />
            </DCArtboard>
            <DCArtboard id={`${v.id}-m`} label="Mobile · 390" width={W_M} height={H_M}>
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
        <TweakSelect
          label="Open category dropdown"
          value={tweaks.openCat || "_off"}
          onChange={(v) => setTweak("openCat", v === "_off" ? null : v)}
          options={[
            { value: "_off",    label: "— closed —" },
            { value: "bed",     label: "Bed" },
            { value: "dining",  label: "Dining" },
            { value: "office",  label: "Office" },
            { value: "storage", label: "Storage" },
            { value: "stairs",  label: "Stairs" },
            { value: "others",  label: "Others" },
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
      </TweaksPanel>
    </div>
  );
}

const hfRoot = ReactDOM.createRoot(document.getElementById("root"));
hfRoot.render(<HFApp />);
