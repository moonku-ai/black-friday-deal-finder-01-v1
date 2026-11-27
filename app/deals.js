// Real Black Friday 2026 deals, each read from the named source on the date
// shown in `checked`. `usual` is the store's list price (or the list price
// the source quotes); `signal` is our honest verdict on the cut:
//   new-low  — lowest price the source has tracked for this listing
//   strong   — a large genuine cut off the usual price
//   routine  — a real cut, but small; only worth it if you need it now
// `url` is the store's own search page for the exact product, so the link
// always opens that product at that store. Prices move during Black Friday
// week: the footer says to re-check at checkout.
export const DEALS = [
  {
    id: "airpods-pro-3",
    name: "Apple AirPods Pro 3",
    store: "Amazon",
    category: "Electronics",
    price: 149, usual: 249,
    url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3",
    signal: "new-low",
    evidence: "$100 off and the lowest price ever for AirPods Pro 3; dropped from $169 overnight on 27 Nov.",
    source: "9to5Toys / TrendThread diary", checked: "27 Nov 2026",
    alsoAt: [
      { store: "Walmart", price: 149, url: "https://www.walmart.com/search?q=Apple+AirPods+Pro+3" },
      { store: "Target", price: 179.99, url: "https://www.target.com/s?searchTerm=Apple+AirPods+Pro+3" }
    ]
  },
  {
    id: "macbook-air-m5-13",
    name: "Apple MacBook Air 13-inch (M5)",
    store: "Amazon",
    category: "Electronics",
    price: 989, usual: 1299,
    url: "https://www.amazon.com/s?k=Apple+MacBook+Air+13-inch+M5",
    signal: "new-low",
    evidence: "$310 off the list price; the cheapest M5 Air has been, with the 15-inch from $1,199.",
    source: "9to5Toys / TrendThread diary", checked: "27 Nov 2026"
  },
  {
    id: "apple-watch-series-12",
    name: "Apple Watch Series 12 (GPS)",
    store: "Amazon",
    category: "Electronics",
    price: 299, usual: 399,
    url: "https://www.amazon.com/s?k=Apple+Watch+Series+12+GPS",
    signal: "new-low",
    evidence: "$100 off; 9to5Toys calls it the all-time low for Series 12.",
    source: "9to5Toys", checked: "27 Nov 2026"
  },
  {
    id: "ipad-mini-a17",
    name: "Apple iPad mini (A17 Pro)",
    store: "Amazon",
    category: "Electronics",
    price: 499, usual: 599,
    url: "https://www.amazon.com/s?k=Apple+iPad+mini+A17+Pro",
    signal: "strong",
    evidence: "$100 off list; 9to5Toys notes the OLED iPad mini is selling fast at this price.",
    source: "Amazon roundup (Medium)", checked: "19 Nov 2026"
  },
  {
    id: "mac-mini-m6",
    name: "Apple Mac mini (M6)",
    store: "Amazon",
    category: "Electronics",
    price: 779, usual: 899,
    url: "https://www.amazon.com/s?k=Apple+Mac+mini+M6",
    signal: "strong",
    evidence: "$120 off the new M6 desktop's list price.",
    source: "Amazon roundup (Medium)", checked: "19 Nov 2026"
  },
  {
    id: "ipad-11-a16",
    name: "Apple iPad 11-inch (A16, 128GB)",
    store: "Amazon",
    category: "Electronics",
    price: 399, usual: 449,
    url: "https://www.amazon.com/s?k=Apple+iPad+11-inch+A16+128GB",
    signal: "strong",
    evidence: "$50 off list; Target lists the same model at the same $399.",
    source: "Amazon roundup (Medium)", checked: "19 Nov 2026"
  },
  {
    id: "airtag-2",
    name: "Apple AirTag 2 (single)",
    store: "Amazon",
    category: "Electronics",
    price: 18, usual: 29,
    url: "https://www.amazon.com/s?k=Apple+AirTag+2",
    signal: "new-low",
    evidence: "Lowest price yet for the new AirTag 2; the 4-pack is $80 (was $99).",
    source: "TrendThread diary", checked: "27 Nov 2026"
  },
  {
    id: "airpods-max-2",
    name: "Apple AirPods Max 2",
    store: "Amazon",
    category: "Electronics",
    price: 429, usual: 549,
    url: "https://www.amazon.com/s?k=Apple+AirPods+Max+2",
    signal: "strong",
    evidence: "$120 off list; Walmart lists them around $419, Target at $449.99.",
    source: "Amazon roundup (Medium)", checked: "19 Nov 2026",
    alsoAt: [
      { store: "Target", price: 449.99, url: "https://www.target.com/s?searchTerm=Apple+AirPods+Max+2" }
    ]
  },
  {
    id: "apple-watch-se-3",
    name: "Apple Watch SE 3 (40mm GPS)",
    store: "Amazon",
    category: "Electronics",
    price: 179, usual: 249,
    url: "https://www.amazon.com/s?k=Apple+Watch+SE+3+40mm+GPS",
    signal: "strong",
    evidence: "$70 off list; Target lists it at $199.99, Walmart from $179.",
    source: "Android Authority", checked: "26 Nov 2026",
    alsoAt: [
      { store: "Target", price: 199.99, url: "https://www.target.com/s?searchTerm=Apple+Watch+SE+3" },
      { store: "Walmart", price: 179, url: "https://www.walmart.com/search?q=Apple+Watch+SE+3" }
    ]
  },
  {
    id: "apple-watch-ultra-4",
    name: "Apple Watch Ultra 4 (49mm, GPS + Cellular)",
    store: "Amazon",
    category: "Electronics",
    price: 649.99, usual: 799.99,
    url: "https://www.amazon.com/s?k=Apple+Watch+Ultra+4",
    signal: "strong",
    evidence: "$149 off list; 9to5Toys notes it is nearly $100 off with the new band.",
    source: "Android Authority", checked: "26 Nov 2026"
  },
  {
    id: "pixel-11-pro",
    name: "Google Pixel 11 Pro",
    store: "Amazon",
    category: "Electronics",
    price: 749, usual: 1099,
    url: "https://www.amazon.com/s?k=Google+Pixel+11+Pro",
    signal: "strong",
    evidence: "$350 off list — the deepest Pixel cut in Android Authority's roundup.",
    source: "Android Authority", checked: "26 Nov 2026"
  },
  {
    id: "pixel-11",
    name: "Google Pixel 11",
    store: "Amazon",
    category: "Electronics",
    price: 692, usual: 899,
    url: "https://www.amazon.com/s?k=Google+Pixel+11",
    signal: "strong",
    evidence: "$207 off list.",
    source: "Android Authority", checked: "26 Nov 2026"
  },
  {
    id: "nothing-phone-3",
    name: "Nothing Phone (3)",
    store: "Amazon",
    category: "Electronics",
    price: 499, usual: 699,
    url: "https://www.amazon.com/s?k=Nothing+Phone+3",
    signal: "strong",
    evidence: "$200 off list.",
    source: "Android Authority", checked: "26 Nov 2026"
  },
  {
    id: "galaxy-watch-8",
    name: "Samsung Galaxy Watch 8 (40mm)",
    store: "Amazon",
    category: "Electronics",
    price: 199.99, usual: 299.99,
    url: "https://www.amazon.com/s?k=Samsung+Galaxy+Watch+8+40mm",
    signal: "strong",
    evidence: "$100 off list.",
    source: "Android Authority", checked: "26 Nov 2026"
  },
  {
    id: "oura-ring-5",
    name: "Oura Ring 5 (Silver)",
    store: "Amazon",
    category: "Electronics",
    price: 299, usual: 399,
    url: "https://www.amazon.com/s?k=Oura+Ring+5",
    signal: "strong",
    evidence: "$100 off list; the Ring 4 is $249 (was $349) at the same store.",
    source: "Android Authority / Product Bible", checked: "26 Nov 2026"
  },
  {
    id: "sony-xm5",
    name: "Sony WH-1000XM5 headphones",
    store: "Best Buy",
    category: "Audio",
    price: 169, usual: 399.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
    signal: "new-low",
    evidence: "Best Buy's Black Friday price; the long-running flagship at its lowest this season.",
    source: "BeeBulletin / TrendThread", checked: "24 Nov 2026"
  },
  {
    id: "sony-xm6",
    name: "Sony WH-1000XM6 headphones",
    store: "Amazon",
    category: "Audio",
    price: 348, usual: 448,
    url: "https://www.amazon.com/s?k=Sony+WH-1000XM6",
    signal: "strong",
    evidence: "$100 off the $448 list price, checked on Amazon.",
    source: "Product Bible / Android Authority", checked: "19 Nov 2026"
  },
  {
    id: "beats-studio-pro",
    name: "Beats Studio Pro headphones",
    store: "Amazon",
    category: "Audio",
    price: 139.95, usual: 299.99,
    url: "https://www.amazon.com/s?k=Beats+Studio+Pro",
    signal: "strong",
    evidence: "53% off list; Target lists the same pair at $149.99.",
    source: "Amazon roundup (Medium)", checked: "19 Nov 2026",
    alsoAt: [
      { store: "Target", price: 149.99, url: "https://www.target.com/s?searchTerm=Beats+Studio+Pro" }
    ]
  },
  {
    id: "marshall-acton-3",
    name: "Marshall Acton III Bluetooth speaker",
    store: "Amazon",
    category: "Audio",
    price: 169.99, usual: 299.99,
    url: "https://www.amazon.com/s?k=Marshall+Acton+III+speaker",
    signal: "strong",
    evidence: "43% off list.",
    source: "Amazon roundup (Medium)", checked: "19 Nov 2026"
  },
  {
    id: "tcl-65-fire-tv",
    name: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)",
    store: "Best Buy",
    category: "TVs",
    price: 229.99, usual: 469.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+Fire+TV",
    signal: "new-low",
    evidence: "$240 off in Best Buy's own Black Friday release (17 Nov).",
    source: "BeeBulletin (Best Buy release)", checked: "24 Nov 2026"
  },
  {
    id: "samsung-frame-55",
    name: "Samsung 55-inch The Frame TV",
    store: "Target",
    category: "TVs",
    price: 899.99, usual: 1199.99,
    url: "https://www.target.com/s?searchTerm=Samsung+55-inch+The+Frame+TV",
    signal: "strong",
    evidence: "$300 off list; shows art when off.",
    source: "FlashDealFeed (Target)", checked: "25 Nov 2026"
  },
  {
    id: "hisense-75-h5r1",
    name: "Hisense 75-inch H5R1 4K UHD HDR Smart Roku TV",
    store: "Walmart",
    category: "TVs",
    price: 328, usual: 668,
    url: "https://www.walmart.com/search?q=Hisense+75-inch+H5R1+4K+Roku+TV",
    signal: "strong",
    evidence: "$340 off list in Walmart's Black Friday wave.",
    source: "ComicBook (Walmart)", checked: "12 Nov 2026"
  },
  {
    id: "hisense-98-qd5",
    name: "Hisense 98-inch QD5 Hi-QLED 4K TV",
    store: "Best Buy",
    category: "TVs",
    price: 800, usual: 2500,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98-inch+QD5",
    signal: "new-low",
    evidence: "$1,700 off; Best Buy's second-wave headline TV deal for 26 Nov.",
    source: "TrendThread diary", checked: "26 Nov 2026"
  },
  {
    id: "tcl-65-qled-frame",
    name: "TCL 65-inch QLED Smart Frame TV",
    store: "Target",
    category: "TVs",
    price: 799.99, usual: 994.99,
    url: "https://www.target.com/s?searchTerm=TCL+65-inch+QLED+Smart+Frame+TV",
    signal: "strong",
    evidence: "$195 off list.",
    source: "FlashDealFeed (Target)", checked: "25 Nov 2026"
  },
  {
    id: "dyson-v9-motorbar",
    name: "Dyson V9 Motorbar Cordless Vacuum",
    store: "Target",
    category: "Home & Cleaning",
    price: 269.99, usual: 599.99,
    url: "https://www.target.com/s?searchTerm=Dyson+V9+Motorbar+Cordless+Vacuum",
    signal: "new-low",
    evidence: "$330 off; 9to5Toys calls it a new $270 low, the deepest Dyson cut of the week.",
    source: "FlashDealFeed / 9to5Toys", checked: "25 Nov 2026"
  },
  {
    id: "dyson-v12-detect-slim",
    name: "Dyson V12 Detect Slim Cordless Vacuum",
    store: "Walmart",
    category: "Home & Cleaning",
    price: 429.99, usual: 729.99,
    url: "https://www.walmart.com/search?q=Dyson+V12+Detect+Slim+Cordless+Vacuum",
    signal: "strong",
    evidence: "$300 off list in Walmart's Black Friday wave.",
    source: "ComicBook (Walmart)", checked: "12 Nov 2026"
  },
  {
    id: "dyson-ball-animal",
    name: "Dyson Ball Animal Total Clean Vacuum",
    store: "Target",
    category: "Home & Cleaning",
    price: 299.99, usual: 499.99,
    url: "https://www.target.com/s?searchTerm=Dyson+Ball+Animal+Total+Clean",
    signal: "strong",
    evidence: "$200 off list.",
    source: "FlashDealFeed (Target)", checked: "25 Nov 2026"
  },
  {
    id: "dyson-v15-detect",
    name: "Dyson V15 Detect Cordless Vacuum",
    store: "Amazon",
    category: "Home & Cleaning",
    price: 598.50, usual: 849.99,
    url: "https://www.amazon.com/s?k=Dyson+V15+Detect",
    signal: "new-low",
    evidence: "Lowest price ever on this Amazon listing, about $130 under its long-run average.",
    source: "Product Bible", checked: "19 Nov 2026"
  },
  {
    id: "shark-powerdetect-pet",
    name: "Shark PowerDetect Pet Plus Clean & Empty Stick Vacuum",
    store: "Amazon",
    category: "Home & Cleaning",
    price: 359.99, usual: 599.99,
    url: "https://www.amazon.com/s?k=Shark+PowerDetect+Pet+Plus",
    signal: "new-low",
    evidence: "365-day low and $20 under its Prime Day price.",
    source: "Product Bible", checked: "19 Nov 2026"
  },
  {
    id: "eufy-omni-c28",
    name: "Eufy Omni C28 Robot Vacuum & Mop",
    store: "Amazon",
    category: "Home & Cleaning",
    price: 379.99, usual: 799.99,
    url: "https://www.amazon.com/s?k=Eufy+Omni+C28",
    signal: "new-low",
    evidence: "Lowest Amazon price ever; $50 under Prime Day and about $160 under its average since launch.",
    source: "Product Bible", checked: "19 Nov 2026"
  },
  {
    id: "roborock-qrevo-2-pro",
    name: "Roborock Qrevo 2 Pro Robot Vacuum & Mop",
    store: "Amazon",
    category: "Home & Cleaning",
    price: 449.99, usual: 799.99,
    url: "https://www.amazon.com/s?k=Roborock+Qrevo+2+Pro",
    signal: "strong",
    evidence: "44% off list.",
    source: "Amazon roundup (Medium)", checked: "19 Nov 2026"
  },
  {
    id: "roomba-plus-415",
    name: "iRobot Roomba Plus 415 Combo Robot Vacuum & Mop",
    store: "Target",
    category: "Home & Cleaning",
    price: 379.99, usual: 599.99,
    url: "https://www.target.com/s?searchTerm=iRobot+Roomba+Plus+415",
    signal: "strong",
    evidence: "$220 off list.",
    source: "FlashDealFeed (Target)", checked: "25 Nov 2026"
  },
  {
    id: "roborock-qrevo-s5v",
    name: "Roborock Qrevo S5V Robot Vacuum & Mop",
    store: "Walmart",
    category: "Home & Cleaning",
    price: 499.99, usual: 899.99,
    url: "https://www.walmart.com/search?q=Roborock+Qrevo+S5V",
    signal: "strong",
    evidence: "$400 off list in Walmart's Black Friday wave.",
    source: "CosasLatinas (Walmart)", checked: "16 Nov 2026"
  },
  {
    id: "bissell-little-green",
    name: "Bissell Little Green Portable Carpet Cleaner",
    store: "Amazon",
    category: "Home & Cleaning",
    price: 84.99, usual: 129.99,
    url: "https://www.amazon.com/s?k=Bissell+Little+Green+portable+cleaner",
    signal: "new-low",
    evidence: "New best price of 2026 for Prime members, $10 better than Prime Day.",
    source: "BuzzFeed", checked: "26 Nov 2026"
  },
  {
    id: "vitamix-5200",
    name: "Vitamix 5200 Blender",
    store: "Amazon",
    category: "Kitchen",
    price: 299.95, usual: 499.95,
    url: "https://www.amazon.com/s?k=Vitamix+5200",
    signal: "strong",
    evidence: "$45 under Prime Day and about $140 under its long-run Amazon average.",
    source: "Product Bible", checked: "19 Nov 2026"
  },
  {
    id: "breville-barista-pro",
    name: "Breville Barista Pro Espresso Machine",
    store: "Amazon",
    category: "Kitchen",
    price: 564.95, usual: 849.95,
    url: "https://www.amazon.com/s?k=Breville+Barista+Pro",
    signal: "new-low",
    evidence: "Lowest ever on Amazon; previous low was $569.99 in June.",
    source: "Product Bible", checked: "19 Nov 2026"
  },
  {
    id: "ninja-flip-toaster",
    name: "Ninja Flip Toaster Oven & Air Fryer",
    store: "Amazon",
    category: "Kitchen",
    price: 150, usual: 250,
    url: "https://www.amazon.com/s?k=Ninja+Flip+Toaster+Oven+Air+Fryer",
    signal: "strong",
    evidence: "$100 off list.",
    source: "Yahoo Shopping", checked: "22 Nov 2026"
  },
  {
    id: "kitchenaid-artisan",
    name: "KitchenAid Artisan 5-Qt Stand Mixer",
    store: "Amazon",
    category: "Kitchen",
    price: 349.95, usual: 499.95,
    url: "https://www.amazon.com/s?k=KitchenAid+Artisan+Stand+Mixer+5-Qt",
    signal: "strong",
    evidence: "Up to 30% off; best price in over a year in most colours. Kohl's lists it at $350 (was $500).",
    source: "BuzzFeed / WalletHub", checked: "26 Nov 2026"
  },
  {
    id: "nespresso-vertuo-pop",
    name: "Nespresso Vertuo Pop Coffee & Espresso Maker",
    store: "Walmart",
    category: "Kitchen",
    price: 59, usual: 119,
    url: "https://www.walmart.com/search?q=Nespresso+Vertuo+Pop",
    signal: "new-low",
    evidence: "50% off; BuzzFeed calls it a best-of-the-web price and the cheapest it has ever been.",
    source: "BuzzFeed", checked: "26 Nov 2026"
  },
  {
    id: "ninja-luxe-cafe",
    name: "Ninja Luxe Cafe Premier Espresso & Coffee Maker",
    store: "Walmart",
    category: "Kitchen",
    price: 489, usual: 549,
    url: "https://www.walmart.com/search?q=Ninja+Luxe+Cafe+Premier",
    signal: "new-low",
    evidence: "$60 off and a reported new low for this model.",
    source: "BetaTechnology (Walmart)", checked: "13 Nov 2026"
  },
  {
    id: "crock-pot-7qt",
    name: "Crock-Pot Manual 7-Quart Slow Cooker",
    store: "Walmart",
    category: "Kitchen",
    price: 34.96, usual: 79.99,
    url: "https://www.walmart.com/search?q=Crock-Pot+7-Quart+Slow+Cooker",
    signal: "strong",
    evidence: "$45 off list in Walmart's Black Friday wave.",
    source: "BetaTechnology (Walmart)", checked: "13 Nov 2026"
  },
  {
    id: "switch-2-mkw-bundle",
    name: "Nintendo Switch 2 + Mario Kart World Bundle",
    store: "Walmart",
    category: "Gaming",
    price: 499.99, usual: 549.99,
    url: "https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+bundle",
    signal: "routine",
    evidence: "$50 off the bundle's list price, plus a 3-month Switch Online membership; a modest cut on a brand-new console.",
    source: "BeeBulletin / Passion for Savings", checked: "24 Nov 2026"
  },
  {
    id: "ps5-slim-bundle",
    name: "PlayStation 5 Slim Digital + Extra DualSense Bundle",
    store: "Walmart",
    category: "Gaming",
    price: 699.99, usual: 749.99,
    url: "https://www.walmart.com/search?q=PlayStation+5+Slim+Digital+console+bundle",
    signal: "routine",
    evidence: "$50 off the bundle; a real cut, but small — buy it only if you want the console now.",
    source: "ComicBook (Walmart)", checked: "12 Nov 2026"
  },
  {
    id: "logitech-superlight-2-se",
    name: "Logitech G PRO X Superlight 2 SE Gaming Mouse",
    store: "Walmart",
    category: "Gaming",
    price: 69, usual: 139.99,
    url: "https://www.walmart.com/search?q=Logitech+G+PRO+X+Superlight+2+SE",
    signal: "strong",
    evidence: "Half price in Walmart's Black Friday wave.",
    source: "ComicBook (Walmart)", checked: "12 Nov 2026"
  },
  {
    id: "ryzen-9800x3d",
    name: "AMD Ryzen 7 9800X3D CPU",
    store: "Amazon",
    category: "Gaming",
    price: 400, usual: 479,
    url: "https://www.amazon.com/s?k=AMD+Ryzen+7+9800X3D",
    signal: "new-low",
    evidence: "$400 with coupon; $44 below its 90-day average and the lowest in 90 days.",
    source: "GameGavel", checked: "25 Nov 2026",
    note: "Price with coupon at checkout."
  },
  {
    id: "ryzen-9900x",
    name: "AMD Ryzen 9 9900X CPU (12-core)",
    store: "Amazon",
    category: "Gaming",
    price: 331, usual: 499,
    url: "https://www.amazon.com/s?k=AMD+Ryzen+9+9900X",
    signal: "strong",
    evidence: "$168 off list; best price-to-performance pick for work and gaming in its roundup.",
    source: "GameGavel", checked: "25 Nov 2026"
  },
  {
    id: "lego-pokemon-pikachu",
    name: "LEGO Pokemon Pikachu and Poke Ball",
    store: "Walmart",
    category: "Toys",
    price: 159.95, usual: 199.99,
    url: "https://www.walmart.com/search?q=LEGO+Pokemon+Pikachu+Poke+Ball",
    signal: "strong",
    evidence: "$40 off list in Walmart's Black Friday wave.",
    source: "ComicBook (Walmart)", checked: "12 Nov 2026"
  },
  {
    id: "lego-f1-super-race",
    name: "LEGO Ultimate F1 Super Race Car 10-in-1 (66802)",
    store: "Amazon",
    category: "Toys",
    price: 161.99, usual: 269.99,
    url: "https://www.amazon.com/s?k=LEGO+Ultimate+F1+Super+Race+Car+66802",
    signal: "strong",
    evidence: "40% off list.",
    source: "Amazon roundup (Medium)", checked: "19 Nov 2026"
  },
  {
    id: "lego-majestic-tiger",
    name: "LEGO Creator 3-in-1 Majestic Tiger (31129)",
    store: "Amazon",
    category: "Toys",
    price: 29.99, usual: 49.99,
    url: "https://www.amazon.com/s?k=LEGO+Creator+Majestic+Tiger+31129",
    signal: "strong",
    evidence: "40% off list.",
    source: "Amazon roundup (Medium)", checked: "19 Nov 2026"
  },
  {
    id: "lego-mini-plants",
    name: "LEGO Botanicals Mini Plants (10373)",
    store: "Amazon",
    category: "Toys",
    price: 44.99, usual: 64.99,
    url: "https://www.amazon.com/s?k=LEGO+Botanicals+Mini+Plants+10373",
    signal: "strong",
    evidence: "31% off list.",
    source: "Amazon roundup (Medium)", checked: "19 Nov 2026"
  },
  {
    id: "lego-fifa-trophy",
    name: "LEGO Editions FIFA World Cup Official Trophy",
    store: "Target",
    category: "Toys",
    price: 119.99, usual: 199.99,
    url: "https://www.target.com/s?searchTerm=LEGO+FIFA+World+Cup+Trophy",
    signal: "strong",
    evidence: "$80 off list.",
    source: "FlashDealFeed (Target)", checked: "25 Nov 2026"
  },
  {
    id: "lego-london-skyline",
    name: "LEGO Architecture London Skyline",
    store: "Target",
    category: "Toys",
    price: 23.99, usual: 39.99,
    url: "https://www.target.com/s?searchTerm=LEGO+Architecture+London+Skyline",
    signal: "strong",
    evidence: "$16 off list.",
    source: "FlashDealFeed (Target)", checked: "25 Nov 2026"
  },
  {
    id: "ring-doorbell-2k",
    name: "Ring Battery Doorbell 2K (newest model)",
    store: "Amazon",
    category: "Smart Home",
    price: 38.99, usual: 99.99,
    url: "https://www.amazon.com/s?k=Ring+Battery+Doorbell+2K",
    signal: "new-low",
    evidence: "$61 off list; Best Buy lists the same doorbell at $40 (was $100).",
    source: "Android Authority / 9to5Toys", checked: "26 Nov 2026",
    alsoAt: [
      { store: "Best Buy", price: 40, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Ring+Battery+Doorbell+2K" }
    ]
  },
  {
    id: "echo-show-8",
    name: "Amazon Echo Show 8 (newest model)",
    store: "Amazon",
    category: "Smart Home",
    price: 99.99, usual: 199.99,
    url: "https://www.amazon.com/s?k=Amazon+Echo+Show+8",
    signal: "strong",
    evidence: "$100 off list.",
    source: "Android Authority", checked: "26 Nov 2026"
  },
  {
    id: "echo-dot-max",
    name: "Amazon Echo Dot Max",
    store: "Amazon",
    category: "Smart Home",
    price: 49.99, usual: 119.99,
    url: "https://www.amazon.com/s?k=Amazon+Echo+Dot+Max",
    signal: "strong",
    evidence: "$70 off list.",
    source: "Android Authority", checked: "26 Nov 2026"
  },
  {
    id: "echo-show-15",
    name: "Amazon Echo Show 15",
    store: "Amazon",
    category: "Smart Home",
    price: 229.99, usual: 349.99,
    url: "https://www.amazon.com/s?k=Amazon+Echo+Show+15",
    signal: "strong",
    evidence: "$120 off list.",
    source: "Android Authority", checked: "26 Nov 2026"
  },
  {
    id: "ring-doorbell-2k-plus",
    name: "Ring Battery Doorbell 2K Plus",
    store: "Amazon",
    category: "Smart Home",
    price: 89.99, usual: 179.99,
    url: "https://www.amazon.com/s?k=Ring+Battery+Doorbell+2K+Plus",
    signal: "strong",
    evidence: "$90 off list.",
    source: "Android Authority", checked: "26 Nov 2026"
  }
];
