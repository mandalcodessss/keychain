// =========================================================================
// PRODUCT CATALOG — YAHAN SE HAR PRODUCT KA NAME, PRICE AUR DESCRIPTION BADLO
// =========================================================================

// 1. RESIN KEYCHAINS (Keychains tab mein FIRST dikhenge)
window.RESIN_KEYCHAINS = [
  {
    id: "RSN-001",
    sku: "RSN-PHOTO",
    name: "Resin Photo Keychain",
    category: "resin",
    price: 199,
    mrp: 249,
    badge: "SIGNATURE",
    badgeClass: "badge-gold",
    image: "images/resin-photo.png",
    emoji: "🔑",
    desc: "Apna description yahan js/products.js mein edit karein.",
    isHamper: false
  },
  {
    id: "RSN-002",
    sku: "RSN-COUPLE",
    name: "Couple / Double Resin Keychain Set",
    category: "resin",
    price: 349,
    mrp: 449,
    badge: "COMBO",
    badgeClass: "badge-emerald",
    image: "images/hamper-her.png",
    emoji: "💞",
    desc: "Set of 2 custom resin keychains — description js/products.js se badal sakte hain.",
    isHamper: false
  }
];

// 2. SPECIAL HAMPERS (Christmas, New Year, Valentine's — sab ke liye reusable)
window.SPECIAL_HAMPERS = [
  {
    id: "HMP-HER",
    sku: "HMP-001",
    name: "Special Hamper — For Her",
    category: "hampers",
    price: 499,
    mrp: 699,
    badge: "BEST SELLER",
    badgeClass: "badge-rose",
    image: "images/hamper-her.png",
    emoji: "🎁",
    desc: "Black & gold gift box with central keychain + curated women's accessories.",
    isHamper: true
  },
  {
    id: "HMP-HIM",
    sku: "HMP-002",
    name: "Special Hamper — For Him",
    category: "hampers",
    price: 499,
    mrp: 699,
    badge: "LIMITED",
    badgeClass: "badge-gold",
    image: "images/hamper-him.png",
    emoji: "🖤",
    desc: "Black & gold gift box with hero keychain + curated men's rings, chain & bracelet.",
    isHamper: true
  },
  {
    id: "HMP-MINI",
    sku: "HMP-003",
    name: "Mini Gift Hamper",
    category: "hampers",
    price: 299,
    mrp: 399,
    badge: "UNDER ₹300",
    badgeClass: "badge-emerald",
    image: "images/hamper-her.png",
    emoji: "✨",
    desc: "1 Hero Keychain + 2 light curated accessories in festive packaging.",
    isHamper: true
  },
  {
    id: "HMP-SIG",
    sku: "HMP-004",
    name: "Signature Custom Hamper",
    category: "hampers",
    price: 799,
    mrp: 999,
    badge: "PREMIUM",
    badgeClass: "badge-pearl",
    image: "images/hamper-him.png",
    emoji: "👑",
    desc: "1 Hero Resin/Character Keychain + 4 full premium accessories in a magnetic box.",
    isHamper: true
  }
];

// 3. ACCESSORIES GALLERY (Customise It picker mein bhi yahi photos dikhti hain)
window.ACCESSORIES = [
  { id: "ACC-EAR", name: "Earrings Collection (Hoops / Pearls / Butterfly)", image: "images/earrings.png", emoji: "✨", note: "For Her hampers" },
  { id: "ACC-NCK", name: "Necklaces & Pendants (Heart / Cherry / Floral)", image: "images/necklaces.png", emoji: "📿", note: "For Her hampers" },
  { id: "ACC-BRC", name: "Crystal Beaded Bracelets (Multi-colour)", image: "images/bracelets.png", emoji: "💎", note: "For Her hampers" },
  { id: "ACC-MEN", name: "Men's Rings, Curb Chains & Bracelets", image: "images/mens-rings-chains.png", emoji: "⛓️", note: "For Him hampers" }
];

// 4. FALLBACK CHARACTER KEYCHAINS (Sirf tab dikhenge jab Google Sheet CSV URL khali ho)
window.CHARACTER_KEYCHAINS_FALLBACK = [
  { id: "CHR-001", sku: "CHR-001", name: "Anime Hero Mini Keychain", category: "Anime", price: 149, status: "IN STOCK", image: "images/chr-anime.jpg", emoji: "⚡", desc: "Glossy acrylic finish" },
  { id: "CHR-002", sku: "CHR-002", name: "Chibi Cat Keychain", category: "Cute", price: 129, status: "LOW STOCK", image: "images/chr-cat.jpg", emoji: "🐱", desc: "Only 2 pieces left" },
  { id: "CHR-003", sku: "CHR-003", name: "Marvel Shield Keychain", category: "Superhero", price: 179, status: "SOLD OUT", image: "images/chr-shield.jpg", emoji: "🛡️", desc: "Restocking soon" }
];
