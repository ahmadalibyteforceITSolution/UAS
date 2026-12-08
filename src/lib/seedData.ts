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
    _id: "prod-knee-pro",
    slug: "thermaknee-pro-heated-knee-massager",
    name: "ThermaKnee Pro — Heated Red Light Knee Massager",
    subtitle: "Triple-Action Infrared Heat, Air Compression & Vibration Relief",
    category: "Knee & Joint",
    price: 8999,
    compareAtPrice: 14999,
    badge: "Best Seller",
    rating: 4.9,
    reviewCount: 412,
    stock: 38,
    featured: true,
    image: "/images/knee-massager.svg",
    gallery: ["/images/knee-massager.svg"],
    shortDescription:
      "Targets deep joint stiffness, arthritis discomfort, and post-walk knee fatigue in just 15 minutes a day.",
    description:
      "Engineered with physical therapists, the ThermaKnee Pro combines 3-level graphene rapid heat (45°C–55°C), 660nm red-light infrared therapy, and dual-motor rhythmic vibration to boost synovial circulation and soothe tired, aching knees from the comfort of your sofa.",
    highlights: [
      "Rapid 10-second graphene heat therapy (45°C / 50°C / 55°C)",
      "Built-in 660nm red light & infrared deep-tissue penetration",
      "Cordless 3000mAh rechargeable battery (up to 10 sessions per charge)",
      "Intuitive LED touchscreen with 15-minute smart auto shut-off",
      "Universal ergonomic wrap fits both left and right knees, shoulders, or elbows",
    ],
    howItWorks: [
      "Wrap securely around your knee using the breathable Velcro straps.",
      "Tap the LED touchscreen to select your preferred heat and vibration intensity.",
      "Relax for 15 minutes while deep infrared warmth restores joint mobility.",
    ],
    specs: [
      { label: "Heating Range", value: "45°C / 50°C / 55°C (3 Levels)" },
      { label: "Therapy Modes", value: "Red Light + Heat + 3-Speed Vibration" },
      { label: "Battery Capacity", value: "3000mAh USB-C Fast Charging" },
      { label: "Auto Shut-Off", value: "15 Minutes Smart Safety Timer" },
      { label: "Warranty", value: "1-Year Replacement Warranty" },
    ],
    reviews: [
      {
        id: "rev-1",
        author: "Tariq Mahmood",
        city: "Lahore",
        rating: 5,
        title: "Bought this for my mother's knee pain",
        comment:
          "She uses it twice a day for 15 minutes and says her morning stiffness has reduced noticeably within two weeks. COD delivery arrived in 2 days.",
        verified: true,
        date: "2026-11-18",
      },
      {
        id: "rev-2",
        author: "Sana Khalid",
        city: "Islamabad",
        rating: 5,
        title: "Feels like a mini physio clinic at home",
        comment:
          "The heat warms up super fast and the wireless battery lasts all week. Build quality is way better than cheap pads.",
        verified: true,
        date: "2026-11-29",
      },
    ],
  },
  {
    _id: "prod-eye-zen",
    slug: "oculazen-smart-heated-eye-massager",
    name: "OculaZen Smart Heated Eye Massager",
    subtitle: "Acupressure Air Compression, Gentle Warmth & Bluetooth Audio",
    category: "Eye & Head",
    price: 6499,
    compareAtPrice: 10999,
    badge: "40% OFF",
    rating: 4.8,
    reviewCount: 289,
    stock: 52,
    featured: true,
    image: "/images/eye-massager.svg",
    gallery: ["/images/eye-massager.svg"],
    shortDescription:
      "Melts away screen fatigue, tension headaches, dry eyes, and restless nights with 42°C rhythmic temple compression.",
    description:
      "Designed for long screen hours and migraine-prone evenings, OculaZen uses dual-zone airbags to gently knead ocular acupressure points around the brow and temples while maintaining a soothing 42°C spa-level warm compress.",
    highlights: [
      "5 therapeutic modes: Sleep, Vitality, Relief, Eye-Care & Smart Auto",
      "Constant 42°C soothing warm compress to relieve eye strain & puffiness",
      "180° foldable travel-ready design with skin-friendly protein leather",
      "Built-in calming nature sounds + Bluetooth 5.3 for your own playlist",
      "Whisper-quiet motor (<40dB) for undisturbed relaxation",
    ],
    howItWorks: [
      "Adjust the elastic head strap for a snug, comfortable fit.",
      "Hold the power button for 2 seconds and cycle through 5 therapy modes.",
      "Pair with Bluetooth or enjoy built-in ambient rain audio for 15 minutes.",
    ],
    specs: [
      { label: "Warm Compress", value: "Constant 40°C–42°C Graphene Heat" },
      { label: "Massage Tech", value: "Dual Air Compression + Vibration" },
      { label: "Audio", value: "Bluetooth 5.3 + Built-in Nature Tracks" },
      { label: "Foldability", value: "180° Compact Travel Fold" },
      { label: "Warranty", value: "1-Year Replacement Warranty" },
    ],
    reviews: [
      {
        id: "rev-3",
        author: "Hamza Siddiqui",
        city: "Karachi",
        rating: 5,
        title: "Lifesaver after 10 hours of coding",
        comment:
          "My eyes used to burn every night. 15 minutes with the warm compress and temple compression puts me right to sleep.",
        verified: true,
        date: "2026-11-24",
      },
    ],
  },
  {
    _id: "prod-ankle-pro",
    slug: "anklerelief-pro-compression-heat-wrap",
    name: "AnkleRelief Pro — Air Compression & Heat Wrap",
    subtitle: "360° Dynamic Ankle, Arch & Achilles Recovery System",
    category: "Foot & Ankle",
    price: 7499,
    compareAtPrice: 12499,
    badge: "New Arrival",
    rating: 4.9,
    reviewCount: 164,
    stock: 27,
    featured: true,
    image: "/images/ankle-massager.svg",
    gallery: ["/images/ankle-massager.svg"],
    shortDescription:
      "Alleviates plantar fasciitis, swollen ankles, sprain recovery soreness, and long-standing foot fatigue.",
    description:
      "Whether you spend hours on your feet or are recovering from an ankle twist, AnkleRelief Pro delivers targeted 360-degree rhythmic compression paired with deep far-infrared warmth to flush lactic acid and restore comfortable stride.",
    highlights: [
      "360° ergonomic wrap hugs ankle, heel, and Achilles tendon evenly",
      "3 heat temperatures + 3 rhythmic air-compression intensity levels",
      "Breathable antimicrobial neoprene lining — easy to wipe clean",
      "Completely wireless operation with digital snap-on controller",
      "Ideal for nurses, runners, seniors, and plantar fasciitis relief",
    ],
    howItWorks: [
      "Slip your foot into the wrap and fasten the ankle and arch straps.",
      "Choose your heat level and compression intensity on the LED display.",
      "Enjoy a 15-minute restorative session while seated or resting.",
    ],
    specs: [
      { label: "Heat Levels", value: "42°C / 48°C / 54°C" },
      { label: "Compression", value: "3 Rhythmic Air-Wave Intensities" },
      { label: "Fit", value: "Universal Left & Right Foot (EU 36–46)" },
      { label: "Battery", value: "2500mAh USB-C Rechargeable" },
      { label: "Warranty", value: "1-Year Replacement Warranty" },
    ],
    reviews: [
      {
        id: "rev-4",
        author: "Dr. Ayesha Farooq",
        city: "Rawalpindi",
        rating: 5,
        title: "Essential after long hospital shifts",
        comment:
          "Standing for 12 hours wrecks my arches and ankles. This wrap gives genuine compression plus steady warmth.",
        verified: true,
        date: "2026-12-01",
      },
    ],
  },
  {
    _id: "prod-percussion-mini",
    slug: "myopulse-compact-percussion-massager",
    name: "MyoPulse Compact Power Massager",
    subtitle: "3200 RPM Brushless Deep Tissue Percussion Gun with 4 Heads",
    category: "Deep Tissue",
    price: 5999,
    compareAtPrice: 9999,
    badge: "Top Rated",
    rating: 4.9,
    reviewCount: 341,
    stock: 64,
    featured: true,
    image: "/images/percussion-massager.svg",
    gallery: ["/images/percussion-massager.svg"],
    shortDescription:
      "Pocket-sized clinical percussion power to break up neck knots, shoulder tension, and post-workout soreness.",
    description:
      "Weighing less than 480g, MyoPulse packs a high-torque brushless motor capable of up to 3200 percussions per minute with 8mm deep-tissue amplitude—quiet enough for office use, strong enough for serious athletic recovery.",
    highlights: [
      "6 precision speed levels from 1800 to 3200 RPM",
      "Includes 4 medical-grade silicone heads (Ball, Fork, Bullet, Flat)",
      "Ultra-quiet brushless motor (<42dB) in anodized aluminum body",
      "Up to 6 hours battery life on a single USB-C charge",
      "Compact carry case included for gym, office, or travel",
    ],
    howItWorks: [
      "Snap in the attachment head matched to your target muscle group.",
      "Press the base button to dial in your speed from gentle to deep.",
      "Glide smoothly over sore muscles for 1–2 minutes per area.",
    ],
    specs: [
      { label: "Speed Range", value: "6 Levels (1800 – 3200 RPM)" },
      { label: "Amplitude", value: "8mm Deep Tissue Stroke" },
      { label: "Attachments", value: "4 Interchangeable Heads + Case" },
      { label: "Weight", value: "475g Anodized Alloy Body" },
      { label: "Warranty", value: "1-Year Replacement Warranty" },
    ],
    reviews: [
      {
        id: "rev-5",
        author: "Bilal Ahmed",
        city: "Lahore",
        rating: 5,
        title: "Small size, seriously strong motor",
        comment:
          "Doesn't stall when you press hard on tight calves or shoulders. Battery lasts forever.",
        verified: true,
        date: "2026-11-12",
      },
    ],
  },
  {
    _id: "prod-lumbar-belt",
    slug: "spinedecomp-heated-lumbar-support-belt",
    name: "SpineDecomp Heated Lumbar & Posture Belt",
    subtitle: "Orthopedic Lower Back Decompression + Far-Infrared Heat",
    category: "Back & Posture",
    price: 7999,
    compareAtPrice: 13499,
    badge: "Physio Pick",
    rating: 4.8,
    reviewCount: 218,
    stock: 31,
    featured: true,
    image: "/images/lumbar-belt.svg",
    gallery: ["/images/lumbar-belt.svg"],
    shortDescription:
      "Relieves lower back ache, sciatica stiffness, and desk-posture fatigue with ergonomic lumbar stabilization.",
    description:
      "Built for drivers, desk professionals, and chronic lower-back discomfort, the SpineDecomp Belt combines 4 contoured ergonomic support stays with detachable cordless infrared heating and gentle vibration massage.",
    highlights: [
      "3-stage cordless infrared heat therapy + 3 soothing vibration pulses",
      "4 memory-curved orthopedic support stays align the lumbar spine",
      "Breathable 3D air-mesh fabric comfortable under or over clothing",
      "Fits waist sizes 28\" to 48\" with included extension strap",
      "Detachable 4000mAh power bank keeps you mobile while wearing it",
    ],
    howItWorks: [
      "Center the lumbar pad against your lower back and secure the main belt.",
      "Pull the dual tension straps for customized orthopedic support.",
      "Switch on heat or vibration anytime while sitting, walking, or driving.",
    ],
    specs: [
      { label: "Waist Fit", value: "28\" – 48\" (Extension Strap Included)" },
      { label: "Heating Tech", value: "Far-Infrared Carbon Fiber (3 Levels)" },
      { label: "Support Structure", value: "4 Ergonomic Orthopedic Stays" },
      { label: "Battery", value: "4000mAh Detachable USB-C Pack" },
      { label: "Warranty", value: "1-Year Replacement Warranty" },
    ],
    reviews: [
      {
        id: "rev-6",
        author: "Kamran Qureshi",
        city: "Faisalabad",
        rating: 5,
        title: "Game changer for long highway drives",
        comment:
          "Lower back used to lock up after 2 hours in the car. The support plus gentle heat makes a massive difference.",
        verified: true,
        date: "2026-12-03",
      },
    ],
  },
  {
    _id: "prod-recovery-bundle",
    slug: "complete-home-recovery-bundle",
    name: "Complete At-Home Relief Bundle (Knee + Back + Pulse)",
    subtitle: "Full-Body Clinical Recovery Kit — Save Rs. 6,000 Instantly",
    category: "Knee & Joint",
    price: 16999,
    compareAtPrice: 22999,
    badge: "Save Rs. 6,000",
    rating: 5.0,
    reviewCount: 97,
    stock: 15,
    featured: true,
    image: "/images/knee-massager.svg",
    gallery: [
      "/images/knee-massager.svg",
      "/images/lumbar-belt.svg",
      "/images/percussion-massager.svg",
    ],
    shortDescription:
      "Our #1 family wellness bundle combining ThermaKnee Pro, SpineDecomp Lumbar Belt, and MyoPulse Massager.",
    description:
      "Equip your entire household with clinical-grade daily relief. The Complete At-Home Relief Bundle includes our flagship ThermaKnee Pro, SpineDecomp Heated Lumbar Belt, and MyoPulse Compact Massager with priority express delivery and extended 18-month warranty.",
    highlights: [
      "Includes ThermaKnee Pro + SpineDecomp Belt + MyoPulse Massager",
      "Instant Rs. 6,000 bundle savings + Free Express Nationwide Shipping",
      "Extended 18-Month Replacement Warranty on all 3 devices",
      "Perfect gift set for parents, seniors, and active families",
    ],
    howItWorks: [
      "Unbox all three pre-charged wireless recovery devices.",
      "Follow the included 15-minute daily joint & muscle relief guide.",
      "Share across family members with wipe-clean medical-grade surfaces.",
    ],
    specs: [
      { label: "Included Devices", value: "3 Flagship Wireless Therapy Devices" },
      { label: "Total Savings", value: "Rs. 6,000 Off Individual Prices" },
      { label: "Shipping", value: "Free Priority Express COD" },
      { label: "Warranty", value: "18-Month Extended Replacement Warranty" },
    ],
    reviews: [
      {
        id: "rev-7",
        author: "Zainab Malik",
        city: "Lahore",
        rating: 5,
        title: "Best gift I bought for my parents",
        comment:
          "Mom uses the knee massager, dad uses the lumbar belt, and I stole the percussion gun. Everyone loves it.",
        verified: true,
        date: "2026-12-05",
      },
    ],
  },
];
