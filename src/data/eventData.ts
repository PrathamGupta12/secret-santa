export type GiftCategoryId =
  | "all"
  | "stationery"
  | "plushies"
  | "keychains-tech"
  | "treats"
  | "cozy-plants";

export type SectionTargetId = "venue-booth" | "schedule-rules" | "golden-rules";

export type WingOption =
  | "All Wings"
  | "BCA"
  | "B.Sc Data Science"
  | "Life Sciences"
  | "EMS / CMS & Faculty";

export type DateOption =
  | "Dec 2026"
  | "Dec 14 – 16 Drop-off"
  | "Dec 18 Reveal";

export type BudgetOption =
  | "₹200 – ₹500"
  | "Under ₹250"
  | "₹250 – ₹400"
  | "₹400 – ₹500";

export type ArtworkVariant =
  | "prism"
  | "keycap"
  | "terrarium"
  | "cocoa"
  | "mystery-box"
  | "nebula-lamp"
  | "flask-candle"
  | "cookie-tin"
  | "campus-map"
  | "photobooth"
  | "rules-scroll"
  | "binary-socks";

export interface GiftCategoryItem {
  id: GiftCategoryId;
  label: string;
  iconName:
    | "Sparkles"
    | "BookOpen"
    | "Smile"
    | "KeyRound"
    | "Coffee"
    | "Flower2";
}

export interface SectionJumpItem {
  id: SectionTargetId;
  label: string;
  iconName: "MapPin" | "Calendar" | "ScrollText";
}

export interface GiftExperienceItem {
  id: string;
  title: string;
  category: Exclude<GiftCategoryId, "all">;
  categoryLabel: string;
  subtitle: string;
  wings: Exclude<WingOption, "All Wings">[];
  dateWindow: Exclude<DateOption, "Dec 2026"> | "Both Dates";
  dateLabel: string;
  minPrice: number;
  maxPrice: number;
  priceDisplay: string;
  rating: number;
  reviewCount: number;
  badge: string;
  imageUrl: string;
  artwork: ArtworkVariant;
  description: string;
  specs: string[];
  santaTip: string;
}

export interface CampusSpotlightItem {
  id: string;
  title: string;
  tag: string;
  timing: string;
  location: string;
  summary: string;
  imageUrl: string;
  artwork: ArtworkVariant;
  details: string[];
}

export interface ScienceCodename {
  codename: string;
  wing: string;
  clue: string;
  suggestedGift: string;
  badgeColor: "crimson" | "evergreen" | "gold" | "frost";
}

export interface TimelineEvent {
  date: string;
  time: string;
  title: string;
  location: string;
  description: string;
  tag: string;
}

export interface GoldenRule {
  id: string;
  title: string;
  description: string;
  iconName: "IndianRupee" | "EyeOff" | "Leaf" | "StickyNote";
}

export interface SecretSantaRegistration {
  fullName: string;
  registerNumber: string;
  department: string;
  campusEmail: string;
  preferredCategory: string;
  dietaryNote: string;
  clueTags: string[];
  participantCode: string;
  codename: string;
  registeredAt: string;
}

export const WINGS: WingOption[] = [
  "All Wings",
  "BCA",
  "B.Sc Data Science",
  "Life Sciences",
  "EMS / CMS & Faculty",
];

export const DATE_OPTIONS: DateOption[] = [
  "Dec 2026",
  "Dec 14 – 16 Drop-off",
  "Dec 18 Reveal",
];

export const BUDGET_OPTIONS: BudgetOption[] = [
  "₹200 – ₹500",
  "Under ₹250",
  "₹250 – ₹400",
  "₹400 – ₹500",
];

export const GIFT_CATEGORIES: GiftCategoryItem[] = [
  { id: "all", label: "All Gifts", iconName: "Sparkles" },
  { id: "stationery", label: "Diaries, Pens & Books", iconName: "BookOpen" },
  { id: "plushies", label: "Soft Toys & Plushies", iconName: "Smile" },
  { id: "keychains-tech", label: "Keychains & Desk Toys", iconName: "KeyRound" },
  { id: "treats", label: "Cocoa & Chocolates", iconName: "Coffee" },
  { id: "cozy-plants", label: "Plants, Candles & Cozy", iconName: "Flower2" },
];

export const SECTION_JUMPS: SectionJumpItem[] = [
  { id: "venue-booth", label: "Venue & Photo Booth", iconName: "MapPin" },
  { id: "schedule-rules", label: "Gala Dates", iconName: "Calendar" },
  { id: "golden-rules", label: "Santa Rules", iconName: "ScrollText" },
];

export const GIFT_IDEAS: GiftExperienceItem[] = [
  // 1. Diaries, Pens & Books (4 items)
  {
    id: "hardcover-diary-pen",
    title: "Hardcover Diary & Pen Set",
    category: "stationery",
    categoryLabel: "Diaries, Pens & Books",
    subtitle: "Dotted Journal + Roller Pen • Great for notes",
    wings: ["BCA", "B.Sc Data Science", "Life Sciences", "EMS / CMS & Faculty"],
    dateWindow: "Both Dates",
    dateLabel: "Drop Dec 14–16",
    minPrice: 220,
    maxPrice: 360,
    priceDisplay: "₹220 – ₹360",
    rating: 4.95,
    reviewCount: 68,
    badge: "Most Wished",
    imageUrl: "https://live.staticflickr.com/4099/4827013488_60953318d3_b.jpg",
    artwork: "rules-scroll",
    description:
      "A neat A5 hardcover diary paired with a smooth black-ink pen. Ideal for class notes, daily journaling, or sketching between lectures.",
    specs: [
      "160 thick ivory pages (no ink bleed)",
      "Bookmark ribbon & elastic band closure",
      "Paired with a smooth 0.5mm roller pen",
    ],
    santaTip: "Write a warm Christmas wish on the very first page!",
  },
  {
    id: "pastel-gel-pens",
    title: "Aesthetic Gel Pens & Highlighters",
    category: "stationery",
    categoryLabel: "Diaries, Pens & Books",
    subtitle: "Pack of 10 Pens • Study & lab notebook fav",
    wings: ["Life Sciences", "B.Sc Data Science", "EMS / CMS & Faculty"],
    dateWindow: "Dec 14 – 16 Drop-off",
    dateLabel: "Drop Dec 14–16",
    minPrice: 180,
    maxPrice: 250,
    priceDisplay: "₹180 – ₹250",
    rating: 4.89,
    reviewCount: 44,
    badge: "Under ₹250",
    imageUrl: "https://live.staticflickr.com/3152/2757067856_590439cce6.jpg",
    artwork: "rules-scroll",
    description:
      "A colourful bundle of quick-dry gel pens and soft pastel highlighters packed in a clear pouch. Every college student secretly loves fresh pens!",
    specs: [
      "Smudge-free quick-dry ink",
      "6 pastel highlighters + 4 fine-tip pens",
      "Compact zip pouch included",
    ],
    santaTip: "Add a pack of colourful sticky tabs to complete the combo.",
  },
  {
    id: "cozy-paperback-book",
    title: "Bestselling Paperback & Bookmark",
    category: "stationery",
    categoryLabel: "Diaries, Pens & Books",
    subtitle: "Fiction or Sci-Fi Read • Winter break companion",
    wings: ["BCA", "B.Sc Data Science", "Life Sciences", "EMS / CMS & Faculty"],
    dateWindow: "Dec 18 Reveal",
    dateLabel: "Reveal Dec 18",
    minPrice: 250,
    maxPrice: 420,
    priceDisplay: "₹250 – ₹420",
    rating: 4.94,
    reviewCount: 57,
    badge: "Thoughtful Pick",
    imageUrl: "https://live.staticflickr.com/2498/4134040427_3a6797747a_b.jpg",
    artwork: "rules-scroll",
    description:
      "A crisp paperback novel (sci-fi, mystery, or short stories) tucked with a cute magnetic bookmark—perfect for cozy post-exam December evenings.",
    specs: [
      "Popular fiction / mystery / science reads",
      "Includes a festive magnetic bookmark",
      "Easy to wrap neatly in brown paper",
    ],
    santaTip: "Add a sticky note explaining why you picked this book!",
  },
  {
    id: "kraft-scrapbook-kit",
    title: "Vintage Kraft Travel Journal",
    category: "stationery",
    categoryLabel: "Diaries, Pens & Books",
    subtitle: "Handmade Diary • Refillable & eco-friendly",
    wings: ["Life Sciences", "EMS / CMS & Faculty"],
    dateWindow: "Dec 14 – 16 Drop-off",
    dateLabel: "Drop Dec 14–16",
    minPrice: 240,
    maxPrice: 380,
    priceDisplay: "₹240 – ₹380",
    rating: 4.91,
    reviewCount: 33,
    badge: "Eco Pick",
    imageUrl: "https://live.staticflickr.com/3787/11289145593_4d6c7f1441_b.jpg",
    artwork: "rules-scroll",
    description:
      "A charming textured kraft-paper notebook tied with rustic twine. Great for Polaroids, poetry, lab sketches, or travel memories.",
    specs: [
      "100% recycled handmade paper sheets",
      "Pocket size for backpacks & totes",
      "Includes 1 sheet of holiday stickers",
    ],
    santaTip: "Tuck a Polaroid frame or pressed leaf inside the cover.",
  },

  // 2. Soft Toys & Plushies (4 items)
  {
    id: "christmas-teddy-plush",
    title: "Mini Christmas Teddy Bear",
    category: "plushies",
    categoryLabel: "Soft Toys & Plushies",
    subtitle: "Soft Plush Toy • Classic Secret Santa favourite",
    wings: ["BCA", "B.Sc Data Science", "Life Sciences", "EMS / CMS & Faculty"],
    dateWindow: "Both Dates",
    dateLabel: "Drop Dec 14–16",
    minPrice: 260,
    maxPrice: 440,
    priceDisplay: "₹260 – ₹440",
    rating: 4.97,
    reviewCount: 74,
    badge: "Festive Hit",
    imageUrl: "https://live.staticflickr.com/8617/16097839512_ed53e7681f_b.jpg",
    artwork: "mystery-box",
    description:
      "An ultra-soft mini teddy bear wearing a tiny red scarf or Santa cap. Instantly brings Christmas cheer to any hostel bed or study desk.",
    specs: [
      "20cm huggable plush cotton fill",
      "Soft velvet finish with festive scarf",
      "Lightweight & easy to gift-wrap",
    ],
    santaTip: "Pin your Secret Santa clue card onto the bear's scarf!",
  },
  {
    id: "fluffy-yeti-plushie",
    title: "Fluffy Snow Yeti Soft Toy",
    category: "plushies",
    categoryLabel: "Soft Toys & Plushies",
    subtitle: "Cute Desk Plush • Adorable winter buddy",
    wings: ["BCA", "B.Sc Data Science", "Life Sciences"],
    dateWindow: "Dec 18 Reveal",
    dateLabel: "Reveal Dec 18",
    minPrice: 250,
    maxPrice: 390,
    priceDisplay: "₹250 – ₹390",
    rating: 4.93,
    reviewCount: 41,
    badge: "Cute Pick",
    imageUrl: "https://live.staticflickr.com/4149/5010034145_1ae4c14678_b.jpg",
    artwork: "mystery-box",
    description:
      "A quirky little snow-monster plushie that sits upright beside laptops and monitors. Guaranteed smile on unboxing day!",
    specs: [
      "Super soft faux-fur plush exterior",
      "Weighted bean base so it sits on desks",
      "Hand-washable fabric",
    ],
    santaTip: "Pair with a funny tag: 'Your new late-night study buddy!'",
  },
  {
    id: "crochet-star-keyring",
    title: "Handmade Crochet Star Plush",
    category: "plushies",
    categoryLabel: "Soft Toys & Plushies",
    subtitle: "Crochet Plushie • Cute bag charm or pillow buddy",
    wings: ["Life Sciences", "EMS / CMS & Faculty", "B.Sc Data Science"],
    dateWindow: "Dec 14 – 16 Drop-off",
    dateLabel: "Drop Dec 14–16",
    minPrice: 200,
    maxPrice: 320,
    priceDisplay: "₹200 – ₹320",
    rating: 4.95,
    reviewCount: 36,
    badge: "Handmade",
    imageUrl: "https://live.staticflickr.com/2295/2504243070_0861f93f2e_b.jpg",
    artwork: "mystery-box",
    description:
      "A charming hand-crocheted soft star plush with cute stitched eyes. Works as a mini desk pillow or oversized backpack charm.",
    specs: [
      "Soft acrylic yarn crochet finish",
      "Optional metal keyring loop attached",
      "Eco-friendly handmade charm",
    ],
    santaTip: "Great for anyone who loves cute, handmade trinkets.",
  },
  {
    id: "mini-animal-plush-charm",
    title: "Cute Animal Plushie Cushion",
    category: "plushies",
    categoryLabel: "Soft Toys & Plushies",
    subtitle: "Squishy Soft Toy • Perfect for bags & beds",
    wings: ["BCA", "B.Sc Data Science", "Life Sciences"],
    dateWindow: "Dec 14 – 16 Drop-off",
    dateLabel: "Drop Dec 14–16",
    minPrice: 220,
    maxPrice: 350,
    priceDisplay: "₹220 – ₹350",
    rating: 4.9,
    reviewCount: 49,
    badge: "Student Pick",
    imageUrl: "https://live.staticflickr.com/6156/6167656022_c1c56f543c_b.jpg",
    artwork: "mystery-box",
    description:
      "A squishy pastel plush creature that doubles as a mini wrist rest while typing or a cheerful corner buddy in hostel rooms.",
    specs: [
      "Squishy memory-soft polyester stuffing",
      "15cm compact gift-box size",
      "Cute embroidered details",
    ],
    santaTip: "Pop it inside a patterned Christmas gift bag with tissue paper.",
  },

  // 3. Keychains & Desk Toys (4 items)
  {
    id: "cute-character-keychain",
    title: "Cute Silicone & Enamel Keychain",
    category: "keychains-tech",
    categoryLabel: "Keychains & Desk Toys",
    subtitle: "Bag & Key Charm • Everyday pocket-friendly gift",
    wings: ["BCA", "B.Sc Data Science", "Life Sciences", "EMS / CMS & Faculty"],
    dateWindow: "Both Dates",
    dateLabel: "Drop Dec 14–16",
    minPrice: 180,
    maxPrice: 245,
    priceDisplay: "₹180 – ₹245",
    rating: 4.91,
    reviewCount: 62,
    badge: "Under ₹250",
    imageUrl: "https://live.staticflickr.com/5049/5264798430_2b6d0b6ee1_b.jpg",
    artwork: "keycap",
    description:
      "A durable, colourful keyring charm (astronaut, Santa, or cute food design) with a sturdy metal clasp for hostel keys, scooter keys, or backpacks.",
    specs: [
      "Scratch-resistant silicone & brass ring",
      "Includes matching mini lanyard strap",
      "Pairs easily with a chocolate bar",
    ],
    santaTip: "Attach it to a handwritten Christmas card for a neat surprise!",
  },
  {
    id: "tactile-keycap-set",
    title: "Mechanical Keycap Keychain",
    category: "keychains-tech",
    categoryLabel: "Keychains & Desk Toys",
    subtitle: "Clicky Fidget • Ideal for BCA & CS peers",
    wings: ["BCA", "B.Sc Data Science"],
    dateWindow: "Dec 14 – 16 Drop-off",
    dateLabel: "Drop Dec 14–16",
    minPrice: 210,
    maxPrice: 360,
    priceDisplay: "₹210 – ₹360",
    rating: 4.94,
    reviewCount: 64,
    badge: "Tech Pick",
    imageUrl: "https://live.staticflickr.com/3754/19311746731_9d74bc5a3a_b.jpg",
    artwork: "keycap",
    description:
      "A miniature mechanical keyboard switch keychain with satisfying clicky feedback and crisp festive keycaps—a massive hit among coding students.",
    specs: [
      "Real hot-swappable mechanical switch",
      "Clips onto laptop sleeves or keys",
      "Sturdy frosted acrylic housing",
    ],
    santaTip: "Write your Secret Santa clue like a line of Python or C++ code!",
  },
  {
    id: "optical-prism-cube",
    title: "Rainbow Glass Desk Prism",
    category: "keychains-tech",
    categoryLabel: "Keychains & Desk Toys",
    subtitle: "Crystal Cube • Splits sunlight into rainbows",
    wings: ["B.Sc Data Science", "EMS / CMS & Faculty", "BCA"],
    dateWindow: "Dec 14 – 16 Drop-off",
    dateLabel: "Drop Dec 14–16",
    minPrice: 260,
    maxPrice: 420,
    priceDisplay: "₹260 – ₹420",
    rating: 4.96,
    reviewCount: 48,
    badge: "Lab Favorite",
    imageUrl: "https://live.staticflickr.com/2200/2238010657_da9d32012e_b.jpg",
    artwork: "prism",
    description:
      "A polished crystal glass prism that splits sunlight or phone flashlights into bright rainbow patterns across study desks.",
    specs: [
      "25mm clear optical glass cube",
      "Includes soft velvet drawstring pouch",
      "Zero batteries required",
    ],
    santaTip: "Fun for both photography lovers and science nerds.",
  },
  {
    id: "constellation-usb-lamp",
    title: "Warm Moon & Galaxy Night Lamp",
    category: "keychains-tech",
    categoryLabel: "Keychains & Desk Toys",
    subtitle: "USB Desk Lamp • Cozy hostel night lighting",
    wings: ["BCA", "B.Sc Data Science", "Life Sciences", "EMS / CMS & Faculty"],
    dateWindow: "Dec 18 Reveal",
    dateLabel: "Reveal Dec 18",
    minPrice: 380,
    maxPrice: 495,
    priceDisplay: "₹380 – ₹495",
    rating: 4.97,
    reviewCount: 61,
    badge: "Top Rated",
    imageUrl: "https://live.staticflickr.com/1168/542780943_f2784d8639_b.jpg",
    artwork: "nebula-lamp",
    description:
      "A glowing moon / crystal sphere on a wooden stand that plugs into any laptop or phone charger for warm, relaxing evening light.",
    specs: [
      "Warm ambient LED glow",
      "USB powered with wooden cradle",
      "Fits cleanly under the ₹500 limit",
    ],
    santaTip: "Wrap in dark starry paper so it looks magical when opened.",
  },

  // 4. Cocoa & Chocolates (4 items)
  {
    id: "winter-cocoa-beaker-kit",
    title: "Hot Chocolate & Mug Gift Set",
    category: "treats",
    categoryLabel: "Cocoa & Chocolates",
    subtitle: "Ceramic Mug + Cocoa • Cozy December treat",
    wings: ["BCA", "B.Sc Data Science", "Life Sciences", "EMS / CMS & Faculty"],
    dateWindow: "Both Dates",
    dateLabel: "Drop Dec 14–16",
    minPrice: 250,
    maxPrice: 400,
    priceDisplay: "₹250 – ₹400",
    rating: 4.98,
    reviewCount: 77,
    badge: "Most Wished",
    imageUrl: "https://live.staticflickr.com/4003/4201039209_d1e457b1e8_b.jpg",
    artwork: "cocoa",
    description:
      "A festive ceramic or glass mug filled with dark hot chocolate sachets, candy canes, and mini marshmallows—made for chilly Ghaziabad evenings.",
    specs: [
      "350ml microwave-safe festive mug",
      "100% veg & eggless hot cocoa mix",
      "Includes candy cane & marshmallows",
    ],
    santaTip: "Tape a small Santa note right onto the mug handle.",
  },
  {
    id: "mitochondria-cookie-tin",
    title: "Christmas Gingerbread Cookie Tin",
    category: "treats",
    categoryLabel: "Cocoa & Chocolates",
    subtitle: "Eggless Cookies • Festive keepsake tin",
    wings: ["BCA", "B.Sc Data Science", "Life Sciences", "EMS / CMS & Faculty"],
    dateWindow: "Dec 18 Reveal",
    dateLabel: "Reveal Dec 18",
    minPrice: 200,
    maxPrice: 295,
    priceDisplay: "₹200 – ₹295",
    rating: 4.93,
    reviewCount: 52,
    badge: "Eggless",
    imageUrl: "https://live.staticflickr.com/8048/8134569254_177762d70e.jpg",
    artwork: "cookie-tin",
    description:
      "A reusable holiday tin packed with fresh eggless gingerbread stars, butter cookies, and choco-chip treats ready to share with friends.",
    specs: [
      "100% eggless & vegetarian bakery batch",
      "Airtight keepsake tin",
      "Clear ingredient tag on back",
    ],
    santaTip: "Always check your match's dietary note before choosing snacks!",
  },
  {
    id: "chocolate-truffles-box",
    title: "Assorted Chocolate Truffles Box",
    category: "treats",
    categoryLabel: "Cocoa & Chocolates",
    subtitle: "Rich Chocolates • Classic crowd-pleaser",
    wings: ["BCA", "B.Sc Data Science", "Life Sciences", "EMS / CMS & Faculty"],
    dateWindow: "Dec 18 Reveal",
    dateLabel: "Reveal Dec 18",
    minPrice: 280,
    maxPrice: 460,
    priceDisplay: "₹280 – ₹460",
    rating: 4.96,
    reviewCount: 65,
    badge: "Classic Gift",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/a/ac/Chocolate_truffles_box.jpg",
    artwork: "cookie-tin",
    description:
      "A sleek ribbon-tied gift box of hazelnut, dark cocoa, and caramel chocolate truffles—you simply cannot go wrong with good chocolate.",
    specs: [
      "12-piece assorted vegetarian truffles",
      "Ribbon-ready festive presentation box",
      "No refrigeration needed indoors",
    ],
    santaTip: "Drop off on Dec 16 or bring fresh to the Dec 18 Reveal.",
  },
  {
    id: "coffee-travel-tumbler",
    title: "Insulated Coffee Travel Tumbler",
    category: "treats",
    categoryLabel: "Cocoa & Chocolates",
    subtitle: "Steel Sipper Mug • For 8:30 AM campus runs",
    wings: ["BCA", "B.Sc Data Science", "EMS / CMS & Faculty"],
    dateWindow: "Dec 14 – 16 Drop-off",
    dateLabel: "Drop Dec 14–16",
    minPrice: 340,
    maxPrice: 490,
    priceDisplay: "₹340 – ₹490",
    rating: 4.92,
    reviewCount: 46,
    badge: "Daily Use",
    imageUrl: "https://live.staticflickr.com/4090/5033401089_6e9df8c118_b.jpg",
    artwork: "cocoa",
    description:
      "A spill-resistant stainless steel travel mug that keeps chai or coffee piping hot through back-to-back morning classes.",
    specs: [
      "Double-wall insulated steel interior",
      "Fits easily in backpack side pockets",
      "Includes 2 instant coffee sachets inside",
    ],
    santaTip: "Drop two gourmet coffee sachets inside the tumbler as a bonus!",
  },

  // 5. Plants, Candles & Cozy (4 items)
  {
    id: "mini-jade-succulent",
    title: "Mini Jade Succulent Desk Plant",
    category: "cozy-plants",
    categoryLabel: "Plants, Candles & Cozy",
    subtitle: "Potted Plant • Brings life to hostel desks",
    wings: ["Life Sciences", "EMS / CMS & Faculty", "B.Sc Data Science"],
    dateWindow: "Dec 14 – 16 Drop-off",
    dateLabel: "Drop Dec 14–16",
    minPrice: 220,
    maxPrice: 350,
    priceDisplay: "₹220 – ₹350",
    rating: 4.95,
    reviewCount: 51,
    badge: "Eco Pick",
    imageUrl: "https://live.staticflickr.com/2879/12931883754_2b0e2b06c1_b.jpg",
    artwork: "terrarium",
    description:
      "A hardy mini jade or echeveria succulent in a cute ceramic planter. Needs watering only once a week and brightens up any desk.",
    specs: [
      "Low-maintenance indoor succulent",
      "Painted terracotta or ceramic pot",
      "Handwritten care card included",
    ],
    santaTip: "Carry in a small open kraft gift bag so the leaves stay safe!",
  },
  {
    id: "cinnamon-jar-candle",
    title: "Cinnamon & Vanilla Soy Candle",
    category: "cozy-plants",
    categoryLabel: "Plants, Candles & Cozy",
    subtitle: "Scented Glass Jar • Warm Christmas aroma",
    wings: ["Life Sciences", "EMS / CMS & Faculty", "BCA"],
    dateWindow: "Dec 14 – 16 Drop-off",
    dateLabel: "Drop Dec 14–16",
    minPrice: 230,
    maxPrice: 360,
    priceDisplay: "₹230 – ₹360",
    rating: 4.92,
    reviewCount: 38,
    badge: "Cozy Vibe",
    imageUrl: "https://live.staticflickr.com/8676/16660843850_96f92790bb_b.jpg",
    artwork: "flask-candle",
    description:
      "A hand-poured scented candle in a frosted glass jar with warm winter notes of cinnamon, clove, and vanilla bean.",
    specs: [
      "22+ hours clean soy wax burn",
      "Reusable glass jar with wooden lid",
      "Subtle festive fragrance",
    ],
    santaTip: "Tie a pine sprig or cinnamon stick onto the jar with jute string.",
  },
  {
    id: "winter-christmas-socks",
    title: "Cozy Knitted Christmas Socks",
    category: "cozy-plants",
    categoryLabel: "Plants, Candles & Cozy",
    subtitle: "Warm Wool-Blend • Winter morning essential",
    wings: ["BCA", "B.Sc Data Science", "Life Sciences", "EMS / CMS & Faculty"],
    dateWindow: "Both Dates",
    dateLabel: "Drop Dec 14–16",
    minPrice: 180,
    maxPrice: 245,
    priceDisplay: "₹180 – ₹245",
    rating: 4.89,
    reviewCount: 43,
    badge: "Under ₹250",
    imageUrl: "https://live.staticflickr.com/5161/5235236074_ee78e174e8_b.jpg",
    artwork: "binary-socks",
    description:
      "Thick, cozy knitted winter socks in festive red and pine patterns—practical, warm, and super cute for chilly December mornings.",
    specs: [
      "Soft breathable cotton-wool blend",
      "Free size fits UK 5–10",
      "Easy to pair with a hot cocoa sachet",
    ],
    santaTip: "Roll them up with a red ribbon so they look like a festive log!",
  },
  {
    id: "fairy-lights-gift-box",
    title: "Warm Fairy Lights & Mystery Box",
    category: "cozy-plants",
    categoryLabel: "Plants, Candles & Cozy",
    subtitle: "LED String Lights + Stickers • Hostel favourite",
    wings: ["BCA", "B.Sc Data Science", "Life Sciences", "EMS / CMS & Faculty"],
    dateWindow: "Dec 18 Reveal",
    dateLabel: "Reveal Dec 18",
    minPrice: 240,
    maxPrice: 420,
    priceDisplay: "₹240 – ₹420",
    rating: 4.96,
    reviewCount: 59,
    badge: "Hostel Hit",
    imageUrl: "https://live.staticflickr.com/2220/2067241832_8b32c9cf8c_b.jpg",
    artwork: "nebula-lamp",
    description:
      "Warm golden USB/battery fairy lights packed inside a ribbon-tied keepsake box with holiday stickers, Polaroid clips, and chocolates.",
    specs: [
      "3-meter warm golden copper wire LEDs",
      "Includes 10 wooden photo clips",
      "Wrapped inside a reusable gift box",
    ],
    santaTip: "Switch the fairy lights ON inside the box right before handing it over!",
  },
];

export const CAMPUS_SPOTLIGHTS: CampusSpotlightItem[] = [
  {
    id: "block-a-drop-box",
    title: "Block A Science Atrium Drop Box",
    tag: "Gift Drop-off",
    timing: "Dec 14 – 16 • 10:00 AM – 4:00 PM",
    location: "Block A Ground Floor, CHRIST Delhi NCR",
    summary:
      "Drop your wrapped Secret Santa parcel at the giant Christmas tree desk. Make sure your recipient's codename is clearly written on top.",
    imageUrl: "https://live.staticflickr.com/2247/2145108004_0d42338d34.jpg",
    artwork: "mystery-box",
    details: [
      "Volunteers verify your Secret Santa Pass code at the desk",
      "Eco-wrapped gifts get an instant Best-Wrapped entry stamp",
      "Keep perishable bakery tins until Dec 16 afternoon",
    ],
  },
  {
    id: "main-auditorium-reveal",
    title: "Main Auditorium Reveal Party",
    tag: "Grand Reveal",
    timing: "Dec 18 • 2:30 PM – 4:30 PM",
    location: "Main Auditorium, CHRIST Delhi NCR",
    summary:
      "Gather across BCA, Data Science, Life Sciences & Faculty to unwrap gifts together, read clue notes aloud, and guess your Secret Santa.",
    imageUrl: "https://live.staticflickr.com/3117/3142255088_b5591a90ce_b.jpg",
    artwork: "campus-map",
    details: [
      "Bring your college ID card for entry & gift pickup",
      "Free warm cocoa counter opens at 2:15 PM",
      "Acoustic Christmas carols & science quiz at 4:00 PM",
    ],
  },
  {
    id: "christmas-polaroid-booth",
    title: "Christmas Polaroid Photo Booth",
    tag: "Photo Booth",
    timing: "Dec 18 • 2:30 PM – 5:00 PM",
    location: "Auditorium Foyer Corner",
    summary:
      "Snap instant Polaroid memories with your matched Secret Santa! Santa caps, reindeer antlers, and festive props are waiting for you.",
    imageUrl: "https://live.staticflickr.com/164/417213728_46293fb2aa_b.jpg",
    artwork: "photobooth",
    details: [
      "Complimentary Polaroid strip for registered pairs",
      "Custom 'Eulim Secret Santa 2026' frame border",
      "Digital copy shared via campus QR gallery",
    ],
  },
  {
    id: "eco-wrap-tag-bar",
    title: "Free Eco-Wrap & Tag Station",
    tag: "Wrapping Help",
    timing: "Dec 14 – 16 • 11:00 AM – 3:30 PM",
    location: "Block A Atrium Volunteer Table",
    summary:
      "Forgot to wrap your gift? Stop by the Eulim volunteer table for free kraft paper, red jute ribbon, and printable Christmas clue cards.",
    imageUrl: "https://live.staticflickr.com/8059/8260796025_f1f6f6a430_b.jpg",
    artwork: "rules-scroll",
    details: [
      "Free brown kraft paper & festive twine",
      "Blank Eulim Secret Santa clue cards provided",
      "Zero single-use plastic wrapping policy",
    ],
  },
];

export const SCIENCE_CODENAMES: ScienceCodename[] = [
  {
    codename: "Santa's Chai Buddy",
    wing: "BCA • 2nd Year",
    clue: "Loves hot chocolate, cozy socks & late-night coding snacks.",
    suggestedGift: "Hot Chocolate & Mug Gift Set",
    badgeColor: "crimson",
  },
  {
    codename: "Jingle Botanist",
    wing: "Life Sciences",
    clue: "Collects cute desk plants, scented candles & hardcover diaries.",
    suggestedGift: "Mini Jade Succulent Desk Plant",
    badgeColor: "evergreen",
  },
  {
    codename: "Frosty Coder",
    wing: "B.Sc Data Science",
    clue: "Obsessed with mechanical keychains, chocolates & desk toys.",
    suggestedGift: "Mechanical Keycap Keychain",
    badgeColor: "frost",
  },
  {
    codename: "Starry Elf",
    wing: "EMS / CMS",
    clue: "Wants warm fairy lights or a moon lamp for hostel study nights.",
    suggestedGift: "Warm Moon & Galaxy Night Lamp",
    badgeColor: "gold",
  },
  {
    codename: "Cocoa Reindeer",
    wing: "BCA • Final Year",
    clue: "Never says no to gingerbread cookies, plushies & winter warmth.",
    suggestedGift: "Mini Christmas Teddy Bear",
    badgeColor: "crimson",
  },
  {
    codename: "Snowy Bookworm",
    wing: "School of Sciences",
    clue: "Always reading a paperback with a cup of coffee and gel pens nearby.",
    suggestedGift: "Bestselling Paperback & Bookmark",
    badgeColor: "evergreen",
  },
];

export const GALA_TIMELINE: TimelineEvent[] = [
  {
    date: "Dec 11",
    time: "Till 11:59 PM",
    title: "Registration Closes",
    location: "Online & Block A Desk",
    description:
      "Sign up with your CHRIST email, pick 3 quick gift clues, and get your Secret Santa pass.",
    tag: "Step 1",
  },
  {
    date: "Dec 14 – 16",
    time: "10 AM – 4 PM",
    title: "Gift Drop-off",
    location: "Block A Science Atrium",
    description:
      "Drop your wrapped gift at the Christmas tree desk with your recipient's codename on top.",
    tag: "Step 2",
  },
  {
    date: "Dec 18",
    time: "2:30 PM – 4 PM",
    title: "Secret Santa Reveal",
    location: "Main Auditorium",
    description:
      "Unwrap your gift together, read the clue notes aloud, and guess who your Secret Santa is!",
    tag: "Big Day",
  },
  {
    date: "Dec 18",
    time: "4:00 PM – 5 PM",
    title: "Carols, Cocoa & Prizes",
    location: "Central Lawn & Stage",
    description:
      "Warm hot chocolate, Christmas carols, Polaroid photo booth & Best-Wrapped gift awards.",
    tag: "Celebration",
  },
];

export const GOLDEN_RULES: GoldenRule[] = [
  {
    id: "budget-cap",
    title: "₹200 – ₹500 Budget Only",
    description:
      "Keep gifts within ₹200 to ₹500 so it stays affordable and fair for every college student.",
    iconName: "IndianRupee",
  },
  {
    id: "no-spoilers",
    title: "Keep Your Name Secret",
    description:
      "Write only your giftee's codename on the wrapper. Save the big reveal for Dec 18!",
    iconName: "EyeOff",
  },
  {
    id: "eco-wrapping",
    title: "Simple Eco-Friendly Wrap",
    description:
      "Brown paper, old newspapers, or cloth wraps look super festive and compete for Best-Wrapped.",
    iconName: "Leaf",
  },
  {
    id: "clue-note",
    title: "Add a Short Clue Note",
    description:
      "Slip a fun 2-line hint inside your gift so your friend can guess who their Santa was.",
    iconName: "StickyNote",
  },
];

export const SUGGESTED_CLUE_TAGS: string[] = [
  "Diaries & Pens",
  "Soft Toys",
  "Keychains",
  "Coffee & Cocoa",
  "Chocolates",
  "Desk Plants",
  "Scented Candles",
  "Cozy Socks",
  "Fairy Lights",
  "Novels & Books",
];
