// prototype-data.jsx — product catalog for the prototype

const PX_PRODUCTS = [
  { id: "hana-king",   name: "Hana King Frame",           cat: "bed",            sub: "bed_set",         price: 4299000, was: 5999000, rating: 4.8, reviews: 312, tone: "2",   colors: ["#8B6F47", "#1F1813", "#D4C7B3"], sizes: ["Q", "K", "SK"], stock: 38, desc: "A solid oak bedframe with low headboard and integrated side ledges. Made in Yogyakarta from FSC-certified wood." },
  { id: "mendoza-q",   name: "Mendoza Spring Mattress",   cat: "bed",            sub: "spring_bed",      price: 6499000, was: null,    rating: 4.9, reviews: 521, tone: "4",   colors: ["#D4C7B3"],                        sizes: ["S", "Q", "K"], stock: 12, desc: "Pocketed-coil mattress with euro-top and breathable bamboo cover. 5-year warranty included." },
  { id: "citra-foam",  name: "Citra Foam Mattress",       cat: "bed",            sub: "foam_bed",        price: 3999000, was: null,    rating: 4.6, reviews: 188, tone: "3",   colors: ["#D4C7B3"],                        sizes: ["S", "Q", "K"], stock: 24, desc: "Medium-firm high-density foam. Hypoallergenic and Indo-climate friendly." },
  { id: "aaron-chair", name: "Aaron Office Chair",        cat: "office",         sub: "office_chair",    price: 1899000, was: 2499000, rating: 4.7, reviews: 244, tone: "3",   colors: ["#1F1813", "#5A6B5C", "#A8967D"], sizes: ["M", "L"],      stock: 67, desc: "Ergonomic mesh-back chair with adjustable lumbar, 3D armrests, and 12-year warranty." },
  { id: "sora-dining", name: "Sora 6-Seat Dining Set",    cat: "dining",         sub: "dining_set",      price: 9250000, was: null,    rating: 4.9, reviews: 156, tone: "2",   colors: ["#8B6F47", "#D4C7B3"],            sizes: ["6"],          stock:  8, desc: "Solid teak table with six matching upholstered chairs. Hand-finished in Jepara." },
  { id: "lana-board",  name: "Lana Side Board",           cat: "dining",         sub: "side_board",      price: 3799000, was: null,    rating: 4.5, reviews: 72,  tone: "4",   colors: ["#1F1813", "#8B6F47"],            sizes: ["Std"],         stock: 18, desc: "Three-door side board with brass pulls and adjustable internal shelving." },
  { id: "wira-cab",    name: "Wira Filing Cabinet",       cat: "office",         sub: "filing_cabinet",  price: 2450000, was: null,    rating: 4.4, reviews: 31,  tone: "3",   colors: ["#1F1813", "#A8967D"],            sizes: ["3D", "5D"],   stock: 22, desc: "Three-drawer steel filing cabinet with lock and silent runners." },
  { id: "pinus-desk",  name: "Pinus Study Desk",          cat: "office",         sub: "study_desk",      price: 2150000, was: null,    rating: 4.6, reviews: 88,  tone: "2",   colors: ["#D4C7B3", "#8B6F47"],            sizes: ["120", "140"], stock: 34, desc: "Solid pine top with cable tray and pull-out drawer. Assembles in 15 minutes." },
  { id: "satu-ward",   name: "Satu Modular Wardrobe",     cat: "storage",        sub: "wardrobe",        price: 5499000, was: 6999000, rating: 4.7, reviews: 95,  tone: "4",   colors: ["#1F1813", "#D4C7B3"],            sizes: ["120", "180", "240"], stock: 15, desc: "Modular wardrobe system. Mix-and-match doors, drawers and hanging rails." },
];

const PX_PLP_BANNER = {
  bed:     { title: "Beds & Mattresses",      tone: "2", sub: "Sleep is the foundation of everything. Pieces from Rp 1.2jt." },
  dining:  { title: "Dining Room",            tone: "4", sub: "Sets and side boards that make a real dinner table." },
  office:  { title: "Home Office",            tone: "3", sub: "Made for long workdays without a backache." },
  storage: { title: "Storage & Wardrobes",    tone: "2", sub: "Modular and flat-pack pieces that work with any room shape." },
  stairs:  { title: "Stairs",                 tone: "3", sub: "Made-to-order wooden and metal stairs. Installed in 7-14 days." },
  others:  { title: "Accessories & Extras",   tone: "4", sub: "Lamps, mirrors, rugs and the small things." },
};

function formatRp(n) {
  if (n === 0) return "Free";
  return "Rp " + n.toLocaleString("id-ID");
}

Object.assign(window, { PX_PRODUCTS, PX_PLP_BANNER, formatRp });
