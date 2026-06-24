export type Product = {
  slug: string;
  name: string;
  emoji: string;
  price: number;
  costLow: number;
  costHigh: number;
  description: string;
  longDescription: string;
  badge?: string;
};

export const products: Product[] = [
  {
    slug: 'mini-projector',
    name: 'Mini Portable Projector',
    emoji: '📽️',
    price: 45,
    costLow: 9,
    costHigh: 15,
    description: 'Turn any wall into a movie screen. Connects to your phone in seconds.',
    longDescription:
      'WiFi + Bluetooth 5.0, 1080p support. Point it at any wall or ceiling and you have a 100-inch screen for movie nights, gaming, or background ambiance while you study. No TV required, no cable bill, no excuses.',
    badge: 'Ultimate Bundle',
  },
  {
    slug: 'galaxy-projector',
    name: 'LED Galaxy Projector',
    emoji: '🌌',
    price: 25,
    costLow: 5,
    costHigh: 10,
    description: 'Your ceiling becomes a planetarium. 16 color modes, Bluetooth speaker built in.',
    longDescription:
      'Rotating stars, nebula clouds, and a built-in Bluetooth speaker. Turn off the lights, turn this on, and your dorm becomes a different room entirely. Our best-selling product and the one most likely to end up in your roommate\'s "wait, where\'d you get that" texts.',
    badge: 'Top Seller',
  },
  {
    slug: 'cleaning-gel',
    name: 'Tech Cleaning Gel',
    emoji: '🧹',
    price: 12,
    costLow: 1,
    costHigh: 2,
    description: 'Pulls dust from keyboards, phones, AirPods. Oddly satisfying. You will film it.',
    longDescription:
      'Press it into your keyboard, your laptop vents, your AirPods case — it pulls out everything you did not know was in there. Two-pack so you can keep one at your desk and one in your bag. Warning: extremely satisfying, mildly addictive to use.',
    badge: 'Best Margin',
  },
  {
    slug: 'cord-organizers',
    name: 'Cord Organizers (6-Pack)',
    emoji: '🔌',
    price: 14,
    costLow: 1.5,
    costHigh: 3,
    description: 'Finally. No more cable spaghetti. Your desk is about to look like Pinterest.',
    longDescription:
      'Six silicone cable clips that stick to any desk surface and keep your charging cables exactly where you need them. The five-minute fix for the desk you have been embarrassed about since move-in day.',
  },
  {
    slug: 'wireless-earbuds',
    name: 'Wireless Earbuds BT 5.3',
    emoji: '🎧',
    price: 35,
    costLow: 8,
    costHigh: 12,
    description: 'Noise-cancelling. 28hr battery. Everyday earbuds at a fraction of the price.',
    longDescription:
      'Bluetooth 5.3, active noise cancelling, 28 hours of battery across the case. Built for walking to class, studying in loud common rooms, and everything in between.',
    badge: 'Ultimate Bundle',
  },
  {
    slug: 'stylus-pen',
    name: 'Stylus Pen',
    emoji: '✏️',
    price: 16,
    costLow: 2,
    costHigh: 5,
    description: 'Note-taking, drawing, annotating PDFs. Your tablet thanks you.',
    longDescription:
      'Fine-tip capacitive stylus, universal fit for tablets and phones. Built for the student who takes notes digitally and is tired of typing everything.',
  },
  {
    slug: 'smart-bulb',
    name: 'Smart RGB Bulb',
    emoji: '💡',
    price: 18,
    costLow: 3,
    costHigh: 6,
    description: 'Works with Alexa & Google. 16 million colors. Control from your phone.',
    longDescription:
      'Swap your default dorm lighting in two minutes. App-controlled, voice-assistant compatible, 16 million colors. The single fastest way to change how your room feels.',
  },
  {
    slug: 'ring-light',
    name: 'Ring Light + Tripod',
    emoji: '🎬',
    price: 38,
    costLow: 10,
    costHigh: 15,
    description: 'Content creation ready. Adjustable brightness, fits any phone.',
    longDescription:
      '10-inch ring light with adjustable tripod and phone mount. Three light modes, USB powered. Whether it is class presentations on Zoom or your own content, this is the lighting upgrade that actually shows up on camera.',
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export type Bundle = {
  slug: string;
  tier: string;
  name: string;
  tagline: string;
  price: number;
  retailValue: number;
  featured?: boolean;
  productSlugs: string[];
};

export const bundles: Bundle[] = [
  {
    slug: 'starter-pack',
    tier: 'Tier 1 · Entry Level',
    name: 'The Starter Pack',
    tagline:
      'Clean desk. Smart light. Fresh gear. Everything that makes a dorm look intentional.',
    price: 29,
    retailValue: 44,
    productSlugs: ['cleaning-gel', 'cord-organizers', 'smart-bulb'],
  },
  {
    slug: 'setup-kit',
    tier: 'Tier 2 · Most Popular',
    name: 'The Setup Kit',
    tagline:
      'Galaxy ceiling. Smart bulbs. Organized desk. This is the setup everyone asks about.',
    price: 59,
    retailValue: 97,
    featured: true,
    productSlugs: ['galaxy-projector', 'smart-bulb', 'stylus-pen', 'cord-organizers', 'cleaning-gel'],
  },
  {
    slug: 'ultimate-dorm',
    tier: 'Tier 3 · Full Experience',
    name: 'The Ultimate Dorm',
    tagline:
      'Movie nights. Content creation. Galaxy ceiling. The dorm everyone is trying to get into.',
    price: 99,
    retailValue: 168,
    productSlugs: [
      'mini-projector',
      'galaxy-projector',
      'wireless-earbuds',
      'ring-light',
      'smart-bulb',
      'cord-organizers',
      'cleaning-gel',
    ],
  },
];

export const getBundle = (slug: string) => bundles.find((b) => b.slug === slug);
