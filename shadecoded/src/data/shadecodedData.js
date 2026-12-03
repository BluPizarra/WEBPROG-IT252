import maybellineImg from "../assets/swatches/maybelline.jpg";
import fentyImg from "../assets/swatches/fenty.jpg";
import lorealImg from "../assets/swatches/loreal.jpg";
import macImg from "../assets/swatches/mac.jpg";
import narsImg from "../assets/swatches/nars.jpg";

import maybellineSwatchImg from "../assets/swatches/maybelline_swatch.jpg";
import fentySwatchImg from "../assets/swatches/fenty_swatch.jpg";
import lorealSwatchImg from "../assets/swatches/loreal_swatch.jpg";
import macSwatchImg from "../assets/swatches/mac_swatch.jpg";
import narsSwatchImg from "../assets/swatches/nars_swatch.webp";

export const NAV_ITEMS = [
  { id: "matcher", label: "Shade Matcher" },
  { id: "compare", label: "Compare" },
  { id: "routine", label: "Routine" },
  { id: "ingredients", label: "Ingredients" },
  { id: "community", label: "Community" },
  { id: "faq", label: "FAQ" },
  { id: "journal", label: "Journal" },
];

export const MATRIX = [
  { id: "fair-cool", tone: "Fair", undertone: "Cool", maybelline: "110 Porcelain", fenty: "110", loreal: "C1 Rose Ivory", mac: "NW10", nars: "Oslo" },
  { id: "fair-neutral", tone: "Fair", undertone: "Neutral", maybelline: "112 Natural Ivory", fenty: "120", loreal: "N1 Ivory", mac: "N4", nars: "Mont Blanc" },
  { id: "fair-warm", tone: "Fair", undertone: "Warm", maybelline: "118 Light Beige", fenty: "140", loreal: "W1 Golden Ivory", mac: "NC10", nars: "Gobi" },
  { id: "light-cool", tone: "Light", undertone: "Cool", maybelline: "115 Ivory", fenty: "150", loreal: "C2 Rose Vanilla", mac: "NW15", nars: "Vienna" },
  { id: "light-neutral", tone: "Light", undertone: "Neutral", maybelline: "120 Classic Ivory", fenty: "150", loreal: "N2 Vanilla", mac: "N15", nars: "Deauville" },
  { id: "light-warm", tone: "Light", undertone: "Warm", maybelline: "128 Warm Beige", fenty: "190", loreal: "W3 Golden Beige", mac: "NC15", nars: "Fiji" },
  { id: "light-medium-neutral", tone: "Light-Medium", undertone: "Neutral", maybelline: "125 Nude Beige", fenty: "210", loreal: "N3 Natural Buff", mac: "N20", nars: "Punjab" },
  { id: "light-medium-warm", tone: "Light-Medium", undertone: "Warm", maybelline: "130 Buff Beige", fenty: "220", loreal: "W4 Natural Beige", mac: "NC20", nars: "Punjab" },
  { id: "medium-cool", tone: "Medium", undertone: "Cool", maybelline: "220 Natural Beige", fenty: "230", loreal: "C4 Rose Beige", mac: "NW25", nars: "Salzburg" },
  { id: "medium-neutral", tone: "Medium", undertone: "Neutral", maybelline: "220 Natural Beige", fenty: "230", loreal: "N4 Beige", mac: "N25", nars: "Punjab" },
  { id: "medium-warm", tone: "Medium", undertone: "Warm", maybelline: "230 Natural Buff", fenty: "240", loreal: "W6 Sun Beige", mac: "NC30", nars: "Barcelona" },
  { id: "tan-neutral", tone: "Tan", undertone: "Neutral", maybelline: "228 Soft Tan", fenty: "290", loreal: "N6 Honey Beige", mac: "N35", nars: "Stromboli" },
  { id: "tan-warm", tone: "Tan", undertone: "Warm", maybelline: "310 Sun Beige", fenty: "310-320", loreal: "W7 Sand Beige", mac: "NC35-NC40", nars: "Barcelona/Valencia" },
  { id: "deep-neutral", tone: "Deep", undertone: "Neutral", maybelline: "322 Warm Honey", fenty: "420", loreal: "N8 Cappuccino", mac: "NW45", nars: "Macao" },
  { id: "deep-warm", tone: "Deep", undertone: "Warm", maybelline: "322 Warm Honey", fenty: "430-450", loreal: "W8 Crème Brûlée", mac: "NC45-NC50", nars: "New Caledonia" },
];

export const TONES = ["Fair", "Light", "Light-Medium", "Medium", "Tan", "Deep"];
export const UNDERTONES = ["Cool", "Neutral", "Warm"];

export const BRANDS = [
  { key: "maybelline", label: "Maybelline Fit Me Matte", ingredients: "Perlite, clay/silica, dimethicone", bestFor: "Oily, combination", image: maybellineImg },
  { key: "fenty", label: "Fenty Pro Filt'r", ingredients: "Dimethicone, silicones, glycerin", bestFor: "Normal, combination, oily", image: fentyImg },
  { key: "loreal", label: "L'Oréal True Match", ingredients: "Glycerin, dimethicone, silicones", bestFor: "Normal, combination", image: lorealImg },
  { key: "mac", label: "MAC Studio Fix", ingredients: "Dimethicone, silica, glycerin", bestFor: "Combination, oily", image: macImg },
  { key: "nars", label: "NARS Foundation", ingredients: "Glycerin, skincare-inspired botanicals, biomimetic oat", bestFor: "Normal, dry, combination", image: narsImg },
];

export const SKIN_TYPES = [
  { key: "Dry", finish: "Hydrating / Luminous Finish", example: "NARS Light Reflecting" },
  { key: "Normal", finish: "Natural / Skin-like Finish", example: "L'Oréal True Match" },
  { key: "Combination", finish: "Satin / Demi-matte Finish", example: "MAC Studio Fix" },
  { key: "Oily", finish: "Matte / Oil-Control Finish", example: "Maybelline Fit Me Matte + Poreless" },
  { key: "Acne-prone", finish: "Lightweight + Non-comedogenic", example: "Maybelline Fit Me" },
  { key: "Sensitive", finish: "Fragrance-free / Calming Finish", example: "Maybelline Fit Me" },
];

export const BRAND_PRODUCTS = {
  Maybelline: ["Fit Me Matte + Poreless", "Fit Me Dewy + Smooth", "Superstay Full Coverage", "Instant Age Rewind"],
  "Fenty Beauty": ["Pro Filt'r Soft Matte Longwear", "Pro Filt'r Hydrating Longwear", "Eaze Drop Blurring Skin Tint"],
  "L'Oréal Paris": ["True Match", "Infallible 24H Fresh Wear", "Magic Skin Beautifier BB Cream"],
  "MAC Cosmetics": ["Studio Fix Fluid", "Studio Fix Powder Plus Foundation", "Face and Body Foundation"],
  NARS: ["Light Reflecting Foundation", "Natural Radiant Longwear Foundation", "Soft Matte Complete Foundation"],
};

export const BRAND_KEY_MAP = {
  Maybelline: "maybelline",
  "Fenty Beauty": "fenty",
  "L'Oréal Paris": "loreal",
  "MAC Cosmetics": "mac",
  NARS: "nars",
};

export const LIGHTING_PRESETS = [
  {
    key: "daylight",
    label: "Daylight",
    temperature: "5500K",
    filter: "none",
    title: "True Neutral Natural Sunlight (Zero Artificial Cast)",
    note: "Swatches adapt dynamically to daylight and undertone absorption.",
  },
  {
    key: "warm",
    label: "Warm Indoor",
    temperature: "2900K",
    filter: "sepia(.2) saturate(1.14) brightness(1.03)",
    title: "Tungsten Evening Glow (Amber Shift Applied)",
    note: "Warm indoor light can make the same shade read more golden.",
  },
  {
    key: "flash",
    label: "Studio Flash",
    temperature: "4200K",
    filter: "saturate(.82) brightness(1.12) contrast(1.03)",
    title: "High-CRI Flash Photography (Neutral White)",
    note: "Flash can lift brightness and reveal surface contrast.",
  },
];

export const VISUALIZER_BRANDS = [
  BRANDS.find((b) => b.key === "nars"),
  BRANDS.find((b) => b.key === "mac"),
  BRANDS.find((b) => b.key === "maybelline"),
];

export const VISUALIZER_DETAILS = {
  nars: { tier: "Prestige tier", isValue: false, coverage: "Medium Buildable", finish: "Luminous Skincare", base: "Clean Water-Gel", best: "Normal, dry, combination" },
  mac: { tier: "Prestige tier", isValue: false, coverage: "Full Buildable", finish: "Matte Control", base: "Silicone-Polymer", best: "Combination, oily" },
  maybelline: { tier: "Drugstore value", isValue: true, coverage: "Medium-Full", finish: "Velvet Matte", base: "Water-in-Silicone", best: "Oily, combination" },
};

export const STYLES = [
  {
    key: "natural",
    label: "Natural / Nude",
    steps: ["Primer", "Skin tint / Light foundation", "Concealer", "Brow pencil / Brow gel", "Neutral eyeshadow", "Mascara", "Natural blush", "Bronzer", "Nude lipstick / Lip tint", "Setting spray"],
  },
  {
    key: "matte",
    label: "Matte",
    steps: ["Mattifying primer", "Matte foundation", "Concealer", "Setting powder", "Matte bronzer", "Matte blush", "Brow pencil / Brow pomade", "Matte eyeshadow", "Mascara", "Matte lipstick", "Setting spray"],
  },
  {
    key: "dewy",
    label: "Dewy",
    steps: ["Hydrating primer", "Skin tint / Dewy foundation", "Concealer", "Cream bronzer", "Cream blush", "Liquid highlighter", "Brow gel", "Mascara", "Lip gloss / Tinted lip balm", "Setting spray"],
  },
  {
    key: "hd",
    label: "HD",
    steps: ["Smoothing primer", "HD foundation", "Color corrector", "Concealer", "Setting powder", "Contour", "Blush", "Highlighter", "Brow pencil / Brow gel", "Eyeshadow", "Eyeliner", "Mascara", "Lip liner", "Lipstick", "Setting spray"],
  },
  {
    key: "airbrush",
    label: "Airbrush",
    steps: ["Primer", "Airbrush foundation", "Airbrush concealer", "Airbrush bronzer", "Airbrush blush", "Brow product", "Eyeshadow", "Eyeliner", "Mascara", "Lip color", "Setting spray"],
  },
  {
    key: "bridal",
    label: "Bridal",
    steps: ["Primer", "Long-wear foundation", "Concealer", "Setting powder", "Contour", "Bronzer", "Blush", "Highlighter", "Brow pencil / Brow pomade", "Eyeshadow", "Eyeliner", "Mascara / False lashes", "Lip liner", "Long-wear lipstick", "Setting spray"],
  },
  {
    key: "smokey",
    label: "Smokey Eye",
    steps: ["Primer", "Foundation", "Concealer", "Setting powder", "Contour", "Bronzer", "Blush", "Brow pencil / Brow pomade", "Eyeshadow primer", "Dark eyeshadow", "Eyeliner", "Mascara / False lashes", "Highlighter", "Lip liner", "Nude lipstick / Lip gloss", "Setting spray"],
  },
  {
    key: "editorial",
    label: "Editorial",
    steps: ["Primer", "Foundation / Skin tint", "Concealer", "Setting powder", "Contour", "Blush", "Highlighter", "Brow product", "Eyeshadow", "Graphic eyeliner", "Mascara / False lashes", "Face gems / Face stickers", "Lip liner", "Statement lipstick / Lip gloss", "Setting spray"],
  },
];

export const WATCHLIST = {
  fragrance: "Common irritant; can trigger sensitivity on reactive skin barriers.",
  parfum: "Same family as fragrance; check for reactions if skin is reactive.",
  "alcohol denat": "Drying alcohol; can aggravate dehydrated or acne-prone skin barriers.",
  "denatured alcohol": "Drying alcohol; can aggravate dehydrated or acne-prone skin barriers.",
  "coconut oil": "Comedogenic for many; can clog pores on acne-prone skin.",
  "isopropyl myristate": "Known comedogenic ester; watch for breakouts.",
  talc: "Can feel heavy or grey-cast on deeper tones; otherwise low risk.",
  silicone: "Can sit on top of dry patches; worth patch-testing.",
  dimethicone: "Silicone; generally non-comedogenic, blurs texture and locks in moisture.",
  "sd alcohol": "Drying alcohol type; caution for sensitive or dry skin.",
  "essential oil": "Fragrant plant extract; common contact allergy trigger for reactive skin.",
  niacinamide: "Generally well tolerated; supports barrier health, tone evenness, and oil balance.",
  "hyaluronic acid": "Hydrating humectant; deeply plumps and holds water across all skin types.",
  glycerin: "Hydrating humectant; universally well-tolerated classic skin moisturizer.",
};

export const WARN_WORDS = ["fragrance", "parfum", "alcohol", "coconut oil", "isopropyl myristate", "essential oil"];
export const INGREDIENT_LIST = Object.keys(WATCHLIST).sort();

export const INITIAL_POLLS = [
  {
    id: "shade-range",
    question: "Best shade range overall",
    options: [
      { id: "fenty", label: "Fenty Pro Filt'r", votes: 0 },
      { id: "mac", label: "MAC Studio Fix", votes: 0 },
      { id: "loreal", label: "L'Oréal True Match", votes: 0 },
    ],
  },
  {
    id: "oily-skin",
    question: "Best for oily skin",
    options: [
      { id: "maybelline", label: "Maybelline Fit Me Matte", votes: 0 },
      { id: "mac", label: "MAC Studio Fix", votes: 0 },
      { id: "fenty", label: "Fenty Pro Filt'r", votes: 0 },
    ],
  },
  {
    id: "dry-skin",
    question: "Best for dry skin",
    options: [
      { id: "nars", label: "NARS Foundation", votes: 0 },
      { id: "loreal", label: "L'Oréal True Match", votes: 0 },
      { id: "fenty", label: "Fenty Pro Filt'r", votes: 0 },
    ],
  },
];

export const FEEDBACK_CATEGORIES = ["Shade match", "Formula & finish", "Skin prep"];

export const FAQ_ITEMS = [
  {
    id: "accuracy",
    question: "How accurate are the cross-brand matches?",
    answer:
      "They are approximate references based on tone depth and undertone. Lighting, formula, oxidation, and application can shift the final result, so test a sample along your jawline when possible.",
  },
  {
    id: "undertone",
    question: "Why does undertone matter as much as depth?",
    answer:
      "Two shades can be equally deep but pull pink, golden, or balanced on the skin. Matching both helps avoid a shade that looks too orange, grey, or flushed in natural light.",
  },
  {
    id: "no-shade",
    question: "Can I use the matcher without knowing my shade?",
    answer:
      "Yes. Start with your tone depth, undertone, and skin type. The comparison view lets you browse nearby references before choosing a current product to anchor the match.",
  },
  {
    id: "seasonal",
    question: "What should I do if my skin changes through the year?",
    answer:
      "Run the matcher again when your depth or undertone shifts, especially after seasonal sun exposure. Save the closest result for each season rather than forcing one shade year-round.",
  },
];

export const FEATURED_STORIES = [
  {
    id: "featured-undertone",
    badge: "Featured story",
    title: "Warm, cool, or neutral? Read the clues.",
    description:
      "A practical guide to noticing the subtle skin signals that make undertone matching intuitive and reliable.",
    cta: "Read full guide",
    href: "https://axiologybeauty.com/blogs/our-blog/how-to-find-your-skin-undertone",
    gradient: "linear-gradient(135deg, #4A3A44, #984B40)",
  },
  {
    id: "featured-finish",
    badge: "Formula breakdown",
    title: "Matte, satin, or dewy: what lasts on you?",
    description:
      "Finish is more than aesthetics. Learn how your skin type, wear time, and texture interact under active heat.",
    cta: "Explore routines",
    href: "https://colorsqueen.com/blogs/beauty/dewy-makeup-vs-matte-makeup-guide",
    gradient: "linear-gradient(135deg, #755B22, #4A3A44)",
  },
  {
    id: "featured-daylight",
    badge: "Testing ritual",
    title: "The five-minute daylight check.",
    description:
      "Use one simple window test to determine whether a foundation still looks harmonious beyond shop lighting.",
    cta: "Check your formula",
    href: "https://www.clinique.com.au/skin-school-blog/5-skin-loving-ingredients-to-look-for-in-foundation",
    gradient: "linear-gradient(135deg, #1A1A1A, #984B40)",
  },
];

export const JOURNAL_ARTICLES = [
  {
    id: "undertone-clues",
    tag: "Shade science",
    readTime: "4 min read",
    title: "Warm, cool, or neutral? Read the clues.",
    summary: "A practical guide to noticing the subtle skin signals that make undertone matching easier.",
    cta: "Read the guide",
    href: "https://axiologybeauty.com/blogs/our-blog/how-to-find-your-skin-undertone",
  },
  {
    id: "finish-notes",
    tag: "Formula notes",
    readTime: "3 min read",
    title: "Matte, satin, or dewy: what lasts on you?",
    summary: "Finish is more than a preference. Learn how skin type, wear time, and texture work together.",
    cta: "Explore routines",
    href: "https://colorsqueen.com/blogs/beauty/dewy-makeup-vs-matte-makeup-guide",
  },
  {
    id: "daylight-check",
    tag: "Testing ritual",
    readTime: "2 min read",
    title: "The five-minute daylight check.",
    summary: "Use one simple test to see whether a foundation still looks right beyond the shop mirror.",
    cta: "Check your formula",
    href: "https://www.clinique.com.au/skin-school-blog/5-skin-loving-ingredients-to-look-for-in-foundation",
  },
];

export const JOURNAL_SWATCHES = [
  { id: "maybelline", brand: "Maybelline", src: maybellineSwatchImg, alt: "Maybelline foundation shade swatches" },
  { id: "fenty", brand: "Fenty", src: fentySwatchImg, alt: "Fenty foundation shade swatches" },
  { id: "loreal", brand: "L'Oréal", src: lorealSwatchImg, alt: "L'Oréal foundation shade swatches" },
  { id: "mac", brand: "MAC", src: macSwatchImg, alt: "MAC foundation shade swatches" },
  { id: "nars", brand: "NARS", src: narsSwatchImg, alt: "NARS foundation shade swatches" },
];

export function swatchColor(tone, undertone) {
  const base = { Fair: 245, Light: 225, "Light-Medium": 205, Medium: 180, Tan: 150, Deep: 110 };
  const l = base[tone] ?? 200;
  const hue = undertone === "Warm" ? 32 : undertone === "Cool" ? 350 : 28;
  const sat = undertone === "Neutral" ? 22 : 38;
  const light = Math.max(28, Math.min(88, (l / 255) * 100));
  return `hsl(${hue} ${sat}% ${light}%)`;
}

export function findRow(tone, undertone) {
  return MATRIX.find((r) => r.tone === tone && r.undertone === undertone) || MATRIX.find((r) => r.tone === tone);
}
