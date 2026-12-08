export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  title: string;
  comment: string;
  verified: boolean;
  date: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  _id: string;
  slug: string;
  name: string;
  subtitle: string;
  category:
    | "Knee & Joint"
    | "Eye & Head"
    | "Foot & Ankle"
    | "Back & Posture"
    | "Deep Tissue";
  price: number;
  compareAtPrice: number;
  badge?: string;
  rating: number;
  reviewCount: number;
  stock: number;
  featured: boolean;
  image: string;
  gallery: string[];
  shortDescription: string;
  description: string;
  highlights: string[];
  howItWorks: string[];
  specs: ProductSpec[];
  reviews: ProductReview[];
}

export const SEED_PRODUCTS: ProductItem[] = [
  {
    _id: "prod-ankle-pro",
    slug: "ankle-relief-pro",
    name: "Ankle Relief Pro",
    subtitle: "360° Dynamic Heat Therapy, Vibration Massage & Ankle Comfort",
    category: "Foot & Ankle",
    price: 2500,
    compareAtPrice: 5000,
    badge: "Sale",
    rating: 4.9,
    reviewCount: 2573,
    stock: 45,
    featured: true,
    image: "/images/ankle-massager.svg",
    gallery: ["/images/ankle-massager.svg"],
    shortDescription:
      "Thoughtfully engineered cordless ankle wrap with soothing heat therapy and rhythmic vibration for everyday comfort and recovery.",
    description:
      "Whether you spend hours on your feet or want gentle evening recovery, Ankle Relief Pro delivers targeted 360-degree ergonomic compression paired with 3-stage soothing heat therapy to ease daily ankle fatigue and stiffness.",
    highlights: [
      "3 soothing heat temperature settings for deep everyday comfort",
      "Rhythmic multi-mode vibration massage tailored for ankle & arch",
      "Breathable, skin-friendly wrap fits both left and right feet",
      "100% wireless USB-C rechargeable controller with LED screen",
      "Backed by our 90-Day Money-Back Guarantee & Free Shipping",
    ],
    howItWorks: [
      "Slip your foot into the ergonomic wrap and fasten the comfort straps.",
      "Tap the LED controller to choose your preferred heat and vibration mode.",
      "Relax for 15 minutes while soothing warmth restores everyday mobility.",
    ],
    specs: [
      { label: "Heat Levels", value: "3 Adjustable Warmth Levels" },
      { label: "Therapy Modes", value: "Heat Therapy + Vibration Massage" },
      { label: "Fit", value: "Universal Left & Right Ankle" },
      { label: "Battery", value: "USB-C Fast Rechargeable" },
      { label: "Guarantee", value: "90 Days Money-Back Guarantee" },
    ],
    reviews: [
      {
        id: "rev-ankle-1",
        author: "Priya Sharma",
        city: "Mumbai",
        rating: 5,
        title: "Soothing warmth after long workdays",
        comment:
          "After standing all day my ankles feel heavy and tired. 15 minutes with Ankle Relief Pro makes a huge difference every evening.",
        verified: true,
        date: "2026-11-28",
      },
    ],
  },
  {
    _id: "prod-eye-zen",
    slug: "eye-massager",
    name: "Eye Massager",
    subtitle: "Heat Therapy, Air Pressure Massage & Gentle Vibration Relaxation",
    category: "Eye & Head",
    price: 2799,
    compareAtPrice: 3598,
    badge: "Sale",
    rating: 4.8,
    reviewCount: 2613,
    stock: 60,
    featured: true,
    image: "/images/eye-massager.svg",
    gallery: ["/images/eye-massager.svg"],
    shortDescription:
      "Unwind from screen fatigue and daily eye tension with gentle 42°C warm compress, air pressure massage, and 180° foldable comfort.",
    description:
      "Designed for modern screen lifestyles, the MyoMed™ Eye Massager combines soothing heat therapy, gentle temple air-pressure kneading, and whisper-quiet vibration to help you relax, recharge, and sleep better every night.",
    highlights: [
      "Constant 42°C soothing warm compress melts away screen fatigue",
      "Gentle air-pressure massage around temples and brow",
      "180° compact foldable design — perfect for home or travel",
      "Soft, breathable skin-friendly cushion with adjustable strap",
      "90-Day Money-Back Guarantee & Free Shipping all over India",
    ],
    howItWorks: [
      "Adjust the soft elastic strap for a comfortable, light-blocking fit.",
      "Press the power button to cycle through soothing heat & massage modes.",
      "Sit back for a 15-minute screen-free recharge session.",
    ],
    specs: [
      { label: "Warm Compress", value: "Constant 40°C–42°C Heat Therapy" },
      { label: "Massage Tech", value: "Air Pressure + Gentle Vibration" },
      { label: "Design", value: "180° Foldable Travel-Ready" },
      { label: "Charging", value: "USB-C Cordless Battery" },
      { label: "Guarantee", value: "90 Days Money-Back Guarantee" },
    ],
    reviews: [
      {
        id: "rev-eye-1",
        author: "Rohan Verma",
        city: "Bengaluru",
        rating: 5,
        title: "Best wind-down routine after 10 hours on laptop",
        comment:
          "My eyes used to feel strained every night. The warm compress and gentle air pressure feel like a mini spa before sleep.",
        verified: true,
        date: "2026-11-24",
      },
    ],
  },
  {
    _id: "prod-knee-pro",
    slug: "nmes-knee-massager-myomed",
    name: "NMES KNEE MASSAGER – MYOMED™",
    subtitle: "Heat Therapy, Vibration Massage & Targeted NMES Knee Care",
    category: "Knee & Joint",
    price: 2499,
    compareAtPrice: 4999,
    badge: "Sale",
    rating: 4.9,
    reviewCount: 2724,
    stock: 52,
    featured: true,
    image: "/images/knee-massager.svg",
    gallery: ["/images/knee-massager.svg"],
    shortDescription:
      "Our #1 everyday knee recovery essential combining rapid heat therapy, rhythmic vibration massage, and targeted NMES comfort.",
    description:
      "The flagship NMES KNEE MASSAGER – MYOMED™ brings thoughtful, effortless knee care into your daily routine. Featuring 3-stage rapid heat therapy, dual-mode vibration massage, and intuitive LED touchscreen controls, it is built for daily comfort at home.",
    highlights: [
      "Rapid 3-level heat therapy (45°C / 50°C / 55°C) for soothing warmth",
      "Dual-motor rhythmic vibration massage + targeted NMES technology",
      "100% cordless rechargeable battery with crisp LED touchscreen",
      "Smart 15-minute auto shut-off for worry-free daily sessions",
      "90-Day Money-Back Guarantee & Free Shipping all over India",
    ],
    howItWorks: [
      "Wrap securely around your knee using the breathable adjustable straps.",
      "Tap the LED display to select your ideal heat and massage intensity.",
      "Enjoy 15 minutes of soothing cordless comfort anytime at home.",
    ],
    specs: [
      { label: "Heating Range", value: "45°C / 50°C / 55°C (3 Levels)" },
      { label: "Therapy Modes", value: "Heat + Vibration + NMES Care" },
      { label: "Battery", value: "Cordless USB-C Fast Charging" },
      { label: "Auto Shut-Off", value: "15-Minute Smart Timer" },
      { label: "Guarantee", value: "90 Days Money-Back Guarantee" },
    ],
    reviews: [
      {
        id: "rev-knee-1",
        author: "Ananya Iyer",
        city: "Pune",
        rating: 5,
        title: "Bought this for my parents and they love it",
        comment:
          "Heats up quickly, super easy to operate with the big LED buttons, and completely cordless. Delivery was fast and well packed.",
        verified: true,
        date: "2026-12-01",
      },
    ],
  },
  {
    _id: "prod-lumbar-belt",
    slug: "heated-lumbar-support-belt",
    name: "Heated Lumbar & Posture Belt – MYOMED™",
    subtitle: "Ergonomic Lower Back Support + Cordless Infrared Warmth",
    category: "Back & Posture",
    price: 2999,
    compareAtPrice: 5499,
    badge: "Sale",
    rating: 4.8,
    reviewCount: 912,
    stock: 31,
    featured: false,
    image: "/images/lumbar-belt.svg",
    gallery: ["/images/lumbar-belt.svg"],
    shortDescription:
      "Comfortable lower-back stabilization paired with cordless soothing heat and gentle vibration for desk work and long drives.",
    description:
      "Built for professionals, drivers, and everyday posture comfort, our Heated Lumbar Belt combines contoured ergonomic stays with 3-level cordless heat therapy.",
    highlights: [
      "3-stage cordless heat therapy + 3 soothing vibration pulses",
      "4 contoured ergonomic support stays for posture comfort",
      "Breathable 3D air-mesh fabric fits waist sizes 28\" to 48\"",
      "90-Day Money-Back Guarantee & Free Shipping all over India",
    ],
    howItWorks: [
      "Center the pad against your lower back and fasten the main strap.",
      "Adjust the side tension straps for gentle support.",
      "Switch on heat or vibration while working, resting, or traveling.",
    ],
    specs: [
      { label: "Waist Fit", value: "28\" – 48\" Adjustable" },
      { label: "Heat Levels", value: "3 Cordless Levels" },
      { label: "Guarantee", value: "90 Days Money-Back Guarantee" },
    ],
    reviews: [],
  },
  {
    _id: "prod-percussion-mini",
    slug: "compact-percussion-massager",
    name: "MyoPulse Compact Massager – MYOMED™",
    subtitle: "Quiet Brushless Deep-Tissue Percussion with 4 Attachments",
    category: "Deep Tissue",
    price: 2299,
    compareAtPrice: 4499,
    badge: "Sale",
    rating: 4.9,
    reviewCount: 1002,
    stock: 64,
    featured: false,
    image: "/images/percussion-massager.svg",
    gallery: ["/images/percussion-massager.svg"],
    shortDescription:
      "Pocket-sized percussion relief to relax neck knots, shoulder tension, and post-walk muscle tightness.",
    description:
      "Lightweight and whisper-quiet, the MyoPulse Compact Massager fits in your bag and includes 4 interchangeable silicone heads for targeted everyday muscle relaxation.",
    highlights: [
      "6 precision speed levels from gentle to deep relaxation",
      "Includes 4 soft-touch heads + compact travel case",
      "Whisper-quiet brushless motor with USB-C fast charging",
      "90-Day Money-Back Guarantee & Free Shipping all over India",
    ],
    howItWorks: [
      "Attach the head suited for your target muscle area.",
      "Tap the power button to choose your preferred speed.",
      "Glide gently over shoulders, calves, or back for 2 minutes.",
    ],
    specs: [
      { label: "Speeds", value: "6 Precision Levels" },
      { label: "Attachments", value: "4 Heads + Carry Case" },
      { label: "Guarantee", value: "90 Days Money-Back Guarantee" },
    ],
    reviews: [],
  },
];
