// carousel-data.jsx — slide content + useCarousel hook

const CAROUSEL_SLIDES = [
  {
    id: "ramadan",
    eyebrow: "hero1_eyebrow",          // "Limited Ramadan offer"
    title: { en: "Sleep better.\nFor 30% less.", id: "Tidur lebih nyenyak.\nHarga 30% lebih murah." },
    sub:   { en: "All spring & foam beds discounted through Apr 10. Free delivery in Jabodetabek.",
             id: "Semua kasur pegas & busa diskon hingga 10 April. Gratis ongkir Jabodetabek." },
    cta_primary: "shop_now",
    cta_secondary: "view_offer",
    tag: "ramadan",            // tag-key i18n
    tag_kind: "hf-tag",        // default
    tone: "2",
    img: { en: "bedroom · linen · golden hour", id: "kamar tidur · linen" },
    accent_overlay: "rgba(214, 116, 78, 0.18)",
    badge_pct: "30%",
    featured_product: { name: "Hana King Frame", price: "Rp 4.299.000", was: "Rp 5.999.000", cat: "spring_bed" },
  },
  {
    id: "clearance",
    eyebrow: { en: "Clearance · ends Sunday", id: "Cuci Gudang · berakhir Minggu" },
    title: { en: "Half price.\nFull living rooms.", id: "Setengah harga.\nRuang penuh." },
    sub:   { en: "Dining, storage & office picks — up to 50% off. While stocks last.",
             id: "Pilihan ruang makan, penyimpanan & kantor — diskon hingga 50%. Selama stok masih ada." },
    cta_primary: "shop_now",
    cta_secondary: "view_offer",
    tag: "clearance",
    tag_kind: "hf-tag-sale",
    tone: "3",
    img: { en: "living room · clearance lifestyle", id: "ruang keluarga · cuci gudang" },
    accent_overlay: "rgba(183, 54, 30, 0.22)",
    badge_pct: "50%",
    featured_product: { name: "Sora 6-Seat Dining Set", price: "Rp 4.625.000", was: "Rp 9.250.000", cat: "dining_set" },
  },
  {
    id: "free_chair",
    eyebrow: { en: "This month only", id: "Hanya bulan ini" },
    title: { en: "Buy a dining set.\nGet a chair free.", id: "Beli set meja makan.\nGratis 1 kursi." },
    sub:   { en: "Any 6-seat dining set. Plus 0% installments up to 12 months.",
             id: "Setiap set meja makan 6-seater. Plus cicilan 0% hingga 12 bulan." },
    cta_primary: "shop_now",
    cta_secondary: "view_offer",
    tag: "free_chair",
    tag_kind: "hf-tag-new",
    tone: "4",
    img: { en: "dining set · soft afternoon light", id: "meja makan · cahaya sore" },
    accent_overlay: "rgba(101, 122, 75, 0.18)",
    badge_pct: "+1",
    featured_product: { name: "Aaron Dining Chair", price: "Rp 0", was: "Rp 1.250.000", cat: "dining_chair" },
  },
];

// helper to read localized slide field
function slideField(slide, key, lang) {
  const v = slide[key];
  if (v == null) return "";
  if (typeof v === "string") return v;
  return v[lang] || v.en || "";
}

// useCarousel — autoplay + keyboard + pause-on-hover. Pure state, no DOM refs.
function useCarousel(n, opts = {}) {
  const { autoplay = true, intervalMs = 5500, externalIndex } = opts;
  const [i, setI] = React.useState(externalIndex ?? 0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (externalIndex != null) setI(externalIndex);
  }, [externalIndex]);

  React.useEffect(() => {
    if (!autoplay || paused || externalIndex != null) return;
    const id = setInterval(() => setI((x) => (x + 1) % n), intervalMs);
    return () => clearInterval(id);
  }, [autoplay, paused, intervalMs, n, externalIndex]);

  return {
    i,
    setI: (v) => setI(((v % n) + n) % n),
    paused, setPaused,
    next: () => setI((x) => (x + 1) % n),
    prev: () => setI((x) => (x - 1 + n) % n),
  };
}

Object.assign(window, { CAROUSEL_SLIDES, slideField, useCarousel });
