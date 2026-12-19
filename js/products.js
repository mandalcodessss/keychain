// =========================================================================
// PRODUCT CATALOG — PUT YOUR PHOTOS INSIDE /images/ FOLDER
// =========================================================================
window.CHRISTMAS_HAMPERS = [
  {
    id: "XMAS-HER",
    sku: "XMAS-001",
    name: "Christmas Hamper — For Her",
    category: "christmas",
    price: 499,
    mrp: 699,
    badge: "BEST SELLER",
    badgeClass: "badge-rose",
    image: "images/hamper-her.png",
    emoji: "🎁",
    desc: "Sleek black & gold gift box with central KC/resin keychain + chunky gold hoops, pearl studs, heart pendant necklace & crystal bracelet.",
    isHamper: true
  },
  {
    id: "XMAS-HIM",
    sku: "XMAS-002",
    name: "Christmas Hamper — For Him",
    category: "christmas",
    price: 499,
    mrp: 699,
    badge: "LIMITED",
    badgeClass: "badge-amber",
    image: "images/hamper-him.png",
    emoji: "🖤",
    desc: "Sleek black & gold gift box with hero resin/character keychain + 2 statement rings, chunky curb chain & braided bracelet.",
    isHamper: true
  },
  {
    id: "XMAS-MINI",
    sku: "XMAS-003",
    name: "Christmas Mini Gift Box",
    category: "christmas",
    price: 299,
    mrp: 399,
    badge: "UNDER ₹300",
    badgeClass: "badge-emerald",
    image: "images/hamper-her.png",
    emoji: "✨",
    desc: "1 Hero Keychain + 2 light curated accessories in festive packaging. Perfect for Secret Santa!",
    isHamper: true
  },
  {
    id: "XMAS-SIG",
    sku: "XMAS-004",
    name: "Signature Custom Hamper",
    category: "christmas",
    price: 799,
    mrp: 999,
    badge: "PREMIUM",
    badgeClass: "badge-sky",
    image: "images/hamper-him.png",
    emoji: "👑",
    desc: "1 Hero Resin/Character Keychain + 4 full premium accessories (stainless steel / heavy pieces) in a luxury magnetic box.",
    isHamper: true
  }
];

window.RESIN_KEYCHAINS = [
  {
    id: "RSN-001",
    sku: "RSN-PHOTO",
    name: "Only Resin Photo Keychain",
    category: "resin",
    price: 199,
    mrp: 249,
    badge: "REGULAR ORDER",
    badgeClass: "badge-emerald",
    image: "images/resin-photo.png",
    emoji: "🔑",
    desc: "Custom glossy resin photo keychain (orders start 20 Dec — pre-book now). Includes 1 FREE surprise mini add-on (pick or keep it a surprise)!",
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
    badgeClass: "badge-amber",
    image: "images/hamper-her.png",
    emoji: "💞",
    desc: "Set of 2 custom resin photo keychains — ideal for couples or best friends. Includes free mini surprise add-on.",
    isHamper: false
  }
];

window.ACCESSORIES = [
  { id: "ACC-EAR", name: "Earrings Collection (Hoops / Pearls / Butterfly)", image: "images/earrings.png", emoji: "✨", note: "For Her hampers" },
  { id: "ACC-NCK", name: "Necklaces & Pendants (Heart / Cherry / Floral)", image: "images/necklaces.png", emoji: "📿", note: "For Her hampers" },
  { id: "ACC-BRC", name: "Crystal Beaded Bracelets (Multi-colour)", image: "images/bracelets.png", emoji: "💎", note: "For Her hampers" },
  { id: "ACC-MEN", name: "Men's Rings, Curb Chains & Bracelets", image: "images/mens-rings-chains.png", emoji: "⛓️", note: "For Him hampers" }
];

// Fallback inventory used when CHARACTER_SHEET_CSV_URL is empty or unreachable
window.CHARACTER_KEYCHAINS = [
  { id: "CHR-001", sku: "CHR-001", name: "Anime Hero Mini Keychain", category: "Anime", price: 149, status: "IN STOCK", image: "images/chr-anime.jpg", emoji: "⚡", desc: "Glossy acrylic finish" },
  { id: "CHR-002", sku: "CHR-002", name: "Chibi Cat Keychain", category: "Cute", price: 129, status: "LOW STOCK", image: "images/chr-cat.jpg", emoji: "🐱", desc: "Only 2 pieces left" },
  { id: "CHR-003", sku: "CHR-003", name: "Marvel Shield Keychain", category: "Superhero", price: 179, status: "SOLD OUT", image: "images/chr-shield.jpg", emoji: "🛡️", desc: "Restocking soon" },
  { id: "CHR-004", sku: "CHR-004", name: "Mini Sneaker Keychain (Assorted)", category: "Add-On", price: 99, status: "IN STOCK", image: "images/sneaker-pink.jpg", emoji: "👟", desc: "Pink / Red-Black / Yellow-Black" },
  { id: "CHR-005", sku: "CHR-005", name: "Rainbow Pop-It Keychain", category: "Add-On", price: 79, status: "IN STOCK", image: "images/popit-butterfly.jpg", emoji: "🦋", desc: "Butterfly / Unicorn / Frog / Hexagon" }
];
