/* =========================================================
   YAKUZA — Product data
   Placeholder photography (deterministic via seed) is treated
   with a uniform grayscale/contrast filter in CSS so the whole
   catalogue reads as one consistent editorial shoot.
   ========================================================= */
function ykzImg(seed, w, h){
  return `https://picsum.photos/seed/${seed}/${w||800}/${h||1000}`;
}

const PRODUCTS = [
  {
    id: "ykz-001",
    name: "YKZ Oversized Black Tee",
    category: "T-Shirts",
    price: 1499,
    rating: 4.6,
    reviews: 128,
    tag: "Best Seller",
    sizes: ["S","M","L","XL","XXL"],
    images: [ykzImg("ykz-tee-black-1"), ykzImg("ykz-tee-black-2")],
    description: "A heavyweight 260gsm cotton tee cut for an oversized drop-shoulder silhouette. Garment-dyed for a lived-in finish and printed with the YAKUZA back graphic.",
    details: ["260gsm heavyweight cotton jersey","Drop-shoulder, oversized fit","Garment-dyed for a faded, worn-in tone","Ribbed crew neckline","Screen-printed back graphic"]
  },
  {
    id: "ykz-002",
    name: "Tokyo Shadow Hoodie",
    category: "Hoodies",
    price: 2999,
    rating: 4.8,
    reviews: 214,
    tag: "New Drop",
    sizes: ["S","M","L","XL","XXL"],
    images: [ykzImg("ykz-hoodie-tokyo-1"), ykzImg("ykz-hoodie-tokyo-2")],
    description: "Brushed-fleece hoodie built heavy and boxy. Dropped shoulders, oversized hood, and a tonal embroidered wordmark across the chest.",
    details: ["420gsm brushed fleece","Boxy, oversized fit","Oversized hood with adjustable drawcord","Embroidered chest wordmark","Kangaroo pocket"]
  },
  {
    id: "ykz-003",
    name: "YKZ Crimson Tee",
    category: "T-Shirts",
    price: 1699,
    rating: 4.5,
    reviews: 96,
    tag: "",
    sizes: ["S","M","L","XL"],
    images: [ykzImg("ykz-tee-crimson-1"), ykzImg("ykz-tee-crimson-2")],
    description: "Off-white heavyweight tee with a bold crimson graphic across the chest. Boxy fit with a ribbed collar built to hold shape.",
    details: ["260gsm heavyweight cotton","Boxy regular fit","High-density crimson print","Ribbed collar","Pre-shrunk"]
  },
  {
    id: "ykz-004",
    name: "Blackout Cargo Pants",
    category: "Pants",
    price: 2499,
    rating: 4.4,
    reviews: 73,
    tag: "",
    sizes: ["28","30","32","34","36"],
    images: [ykzImg("ykz-cargo-black-1"), ykzImg("ykz-cargo-black-2")],
    description: "Technical cotton-nylon cargo pants with multi-pocket utility detailing and a tapered leg for a clean silhouette on the street.",
    details: ["Cotton-nylon ripstop blend","Tapered leg, adjustable hem","Six-pocket utility layout","YKZ embossed hardware","Elasticated waistband with drawcord"]
  },
  {
    id: "ykz-005",
    name: "YKZ Varsity Jacket",
    category: "Jackets",
    price: 4999,
    rating: 4.9,
    reviews: 51,
    tag: "Limited",
    sizes: ["S","M","L","XL"],
    images: [ykzImg("ykz-varsity-1"), ykzImg("ykz-varsity-2")],
    description: "Wool-body varsity jacket with faux-leather sleeves and chain-stitch chest embroidery. A statement outer layer built for cold nights.",
    details: ["Wool-blend body, faux-leather sleeves","Snap-button front closure","Chain-stitch embroidered chest patch","Ribbed collar, cuffs and hem","Quilted lining"]
  },
  {
    id: "ykz-006",
    name: "Oni Graphic Hoodie",
    category: "Hoodies",
    price: 3299,
    rating: 4.7,
    reviews: 162,
    tag: "New Drop",
    sizes: ["S","M","L","XL","XXL"],
    images: [ykzImg("ykz-oni-1"), ykzImg("ykz-oni-2")],
    description: "Midweight fleece hoodie featuring a large-scale Oni mask print across the back panel. Relaxed fit, dropped shoulder.",
    details: ["360gsm fleece","Relaxed fit","Large back-panel Oni print","Double-layered hood","Ribbed cuffs and hem"]
  },
  {
    id: "ykz-007",
    name: "Shadow Logo Tee",
    category: "T-Shirts",
    price: 1499,
    rating: 4.3,
    reviews: 88,
    tag: "",
    sizes: ["S","M","L","XL","XXL"],
    images: [ykzImg("ykz-shadow-tee-1"), ykzImg("ykz-shadow-tee-2")],
    description: "A minimal essential tee with a tonal shadow-print wordmark. Straight fit for everyday wear, layered or alone.",
    details: ["220gsm combed cotton","Straight, true-to-size fit","Tonal shadow-print wordmark","Reinforced shoulder seams"]
  },
  {
    id: "ykz-008",
    name: "YKZ Utility Vest",
    category: "Jackets",
    price: 2799,
    rating: 4.2,
    reviews: 44,
    tag: "",
    sizes: ["S","M","L","XL"],
    images: [ykzImg("ykz-vest-1"), ykzImg("ykz-vest-2")],
    description: "A layering-first utility vest with a full loadout of pockets. Structured shell, cropped body length.",
    details: ["Ripstop nylon shell","Cropped, boxy body","Eight functional pockets","Adjustable side straps","Zip and snap front closure"]
  },
  {
    id: "ykz-009",
    name: "Street Code Cargo",
    category: "Pants",
    price: 2699,
    rating: 4.5,
    reviews: 67,
    tag: "",
    sizes: ["28","30","32","34","36","38"],
    images: [ykzImg("ykz-street-cargo-1"), ykzImg("ykz-street-cargo-2")],
    description: "Relaxed straight-leg cargos in washed cotton twill, printed with a subtle streetcode graphic down the left leg.",
    details: ["Washed cotton twill","Relaxed straight leg","Printed streetcode graphic","Four cargo pockets","Internal drawcord waist"]
  },
  {
    id: "ykz-010",
    name: "Crimson Bomber Jacket",
    category: "Jackets",
    price: 4499,
    rating: 4.8,
    reviews: 39,
    tag: "Limited",
    sizes: ["S","M","L","XL"],
    images: [ykzImg("ykz-bomber-1"), ykzImg("ykz-bomber-2")],
    description: "Satin-finish bomber in off-black with a deep crimson interior lining revealed at the collar and cuffs. Embroidered dragon at the back yoke.",
    details: ["Satin-finish shell","Crimson-lined collar and cuffs","Embroidered back-yoke dragon","Ribbed hem and cuffs","Snap chest pocket"]
  },
  {
    id: "ykz-011",
    name: "YKZ Signature Cap",
    category: "Accessories",
    price: 999,
    rating: 4.6,
    reviews: 205,
    tag: "Best Seller",
    sizes: ["One Size"],
    images: [ykzImg("ykz-cap-1"), ykzImg("ykz-cap-2")],
    description: "A structured six-panel cap with a raised YKZ embroidery and adjustable strap-back closure.",
    details: ["Structured six-panel construction","Raised chain-stitch embroidery","Adjustable strap-back","Curved brim"]
  },
  {
    id: "ykz-012",
    name: "Tokyo Nights Hoodie",
    category: "Hoodies",
    price: 3199,
    rating: 4.7,
    reviews: 118,
    tag: "",
    sizes: ["S","M","L","XL","XXL"],
    images: [ykzImg("ykz-tokyo-nights-1"), ykzImg("ykz-tokyo-nights-2")],
    description: "Midnight-black hoodie with a reflective skyline print across the front, built for the after-hours crowd.",
    details: ["380gsm fleece","Reflective front print","Oversized fit","Double-lined hood","Split kangaroo pocket"]
  },
  {
    id: "ykz-013",
    name: "YKZ Ribbed Beanie",
    category: "Accessories",
    price: 899,
    rating: 4.4,
    reviews: 77,
    tag: "",
    sizes: ["One Size"],
    images: [ykzImg("ykz-beanie-1"), ykzImg("ykz-beanie-2")],
    description: "Fine-rib knit beanie with a tonal woven YKZ tab. Slouch fit, unlined.",
    details: ["Fine-rib acrylic-wool knit","Slouch fit","Woven YKZ tab","Unlined"]
  },
  {
    id: "ykz-014",
    name: "Midnight Denim Jacket",
    category: "Jackets",
    price: 3799,
    rating: 4.5,
    reviews: 58,
    tag: "New Drop",
    sizes: ["S","M","L","XL"],
    images: [ykzImg("ykz-denim-1"), ykzImg("ykz-denim-2")],
    description: "Overdyed black denim trucker jacket with a back-panel dragon embroidery and distressed detailing throughout.",
    details: ["Overdyed rigid denim","Boxy trucker silhouette","Back-panel dragon embroidery","Distressed wash","Button-flap chest pockets"]
  }
];

const CATEGORIES = ["T-Shirts","Hoodies","Jackets","Pants","Accessories"];

function getProductById(id){
  return PRODUCTS.find(p => p.id === id);
}
