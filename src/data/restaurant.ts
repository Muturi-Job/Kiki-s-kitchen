export type MenuCategory = 'Swahili' | 'Somali' | 'Drinks' | 'Desserts';

export interface DishItem {
  id: string;
  name: string;
  subtitle?: string;
  cuisine: MenuCategory;
  description: string;
  priceKes: number;
  note?: string;
  featured?: boolean;
  image?: string;
  alt?: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  context: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  caption: string;
  aspect: 'landscape' | 'portrait' | 'square';
}

// Placeholder restaurant contact details — update before publishing live.
export const RESTAURANT = {
  name: "Kiki's Kitchen",
  tagline: 'Coast to Horn, on one table.',
  welcomeLine: 'Karibu mezani · Soo dhawow',
  addressShort: "Kitengela, next to Nairobi Women's Hospital",
  addressFull: "Off Namanga Road, right next to Nairobi Women's Hospital, Kitengela, Kajiado County",
  phoneDisplay: '+254 712 000 000',
  phoneHref: 'tel:+254712000000',
  whatsappNumber: '254712000000',
  whatsappDefaultMsg:
    "Hello Kiki's Kitchen, I would like to reserve a table or place an order.",
  email: 'hello@kikiskitchen.co.ke',
  directionsHref:
    "https://www.google.com/maps/search/?api=1&query=Nairobi+Women's+Hospital+Kitengela+Kenya",
  hours: [
    {days: 'Monday – Thursday', time: '7:00 AM – 10:00 PM'},
    {days: 'Friday – Saturday', time: '7:00 AM – 11:00 PM'},
    {days: 'Sunday', time: '8:00 AM – 9:30 PM'},
  ],
  socials: [
    {label: 'Instagram', handle: '@kikiskitchen.ke', href: 'https://instagram.com'},
    {label: 'Facebook', handle: "Kiki's Kitchen Kitengela", href: 'https://facebook.com'},
    {label: 'TikTok', handle: '@kikiskitchenke', href: 'https://tiktok.com'},
  ],
} as const;

export const ASSETS = {
  hero: '/src/assets/images/hero_swahili_somali_feast_1797701868122.jpg',
  samaki: '/src/assets/images/dish_samaki_kupaka_1797701868123.jpg',
  bariis: '/src/assets/images/dish_bariis_iskukaris_1797701871090.jpg',
  mishkaki: '/src/assets/images/dish_mishkaki_chapati_1797701870097.jpg',
  suqaar: '/src/assets/images/dish_suqaar_canjeero_1797701871469.jpg',
  ambience: '/src/assets/images/ambience_dining_room_1797701871181.jpg',
} as const;

export function formatKes(amount: number): string {
  return `KES ${amount.toLocaleString('en-KE')}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// 8 highlighted signature dishes spanning Swahili and Somali kitchens
export const SIGNATURE_PHOTO_DISHES: DishItem[] = [
  {
    id: 'samaki-wa-kupaka',
    name: 'Samaki wa Kupaka',
    subtitle: 'Swahili Coast',
    cuisine: 'Swahili',
    description:
      'Charcoal-grilled fillet bathed in thick coconut cream, turmeric, tamarind, garlic, and blistered lime.',
    priceKes: 950,
    note: 'Mild · Gluten-free',
    featured: true,
    image: ASSETS.samaki,
    alt: 'Charcoal-grilled Samaki wa Kupaka fillet swimming in golden coconut turmeric sauce with red chili, coriander, and charred lime in dark stoneware.',
  },
  {
    id: 'bariis-iskukaris',
    name: 'Bariis Iskukaris',
    subtitle: 'Somali Classic',
    cuisine: 'Somali',
    description:
      'Saffron and cardamom basmati steamed with caramelized onions, golden raisins, and tender spiced lamb shank, served with banana.',
    priceKes: 1150,
    note: 'House favorite · Sharing',
    featured: true,
    image: ASSETS.bariis,
    alt: 'Steaming Somali Bariis Iskukaris saffron basmati rice topped with slow-roasted lamb shank, raisins, whole cardamom pods, fresh lime, and yellow banana.',
  },
  {
    id: 'mishkaki-platter',
    name: 'Mishkaki, Sambusa & Chapati',
    subtitle: 'From the Charcoal Grill',
    cuisine: 'Swahili',
    description:
      'Smoky marinated beef skewers seared over live jiko embers alongside crisp spiced sambusas, flaky layered chapati, and kachumbari.',
    priceKes: 850,
    note: 'Smoky · Charcoal-grilled',
    featured: true,
    image: ASSETS.mishkaki,
    alt: 'Charcoal-grilled beef mishkaki skewers with crispy golden sambusas, flaky layered chapati, lime wedges, and fresh tomato-onion kachumbari.',
  },
  {
    id: 'suqaar-canjeero',
    name: 'Suqaar & Canjeero',
    subtitle: 'Horn of Africa',
    cuisine: 'Somali',
    description:
      'Finely diced tender beef or camel meat seared with cumin, turmeric, peppers, and garlic, served hot with soft rolled canjeero and green basbaas.',
    priceKes: 900,
    note: 'Beef or Camel · Savory',
    featured: true,
    image: ASSETS.suqaar,
    alt: 'Sizzling Somali suqaar diced spiced meat with bell peppers and cilantro in a cast-iron skillet alongside rolled spongy canjeero and green basbaas chili sauce.',
  },
];

export const SIGNATURE_LEDGER_DISHES: DishItem[] = [
  {
    id: 'swahili-biryani',
    name: 'Swahili Chicken Biryani',
    cuisine: 'Swahili',
    description:
      'Slow-braised spiced chicken masala layered beneath saffron-tinted aged basmati, golden potatoes, and crispy shallots.',
    priceKes: 850,
    note: 'Weekend & daily lunch',
  },
  {
    id: 'beef-pilau',
    name: 'Spiced Coastal Beef Pilau',
    cuisine: 'Swahili',
    description:
      'Fragrant rice simmered in clove, cinnamon bark, cardamom, and black peppercorn beef broth with bright kachumbari.',
    priceKes: 650,
    note: 'Whole spices',
  },
  {
    id: 'maharagwe-ya-nazi',
    name: 'Maharagwe ya Nazi',
    cuisine: 'Swahili',
    description:
      'Velvety red kidney beans slow-cooked in fresh pressed coconut milk, cardamom, and tomatoes. Pairs naturally with chapati or wali.',
    priceKes: 450,
    note: 'Vegan · Comfort',
  },
  {
    id: 'viazi-karai',
    name: 'Viazi Karai & Ukwaju',
    cuisine: 'Swahili',
    description:
      'Golden turmeric-battered potato halves fried crisp to order, served with tangy coastal tamarind and green chili chutney.',
    priceKes: 350,
    note: 'Vegetarian · Crisp',
  },
];

export const FULL_MENU: DishItem[] = [
  // Swahili
  {
    id: 'menu-samaki',
    name: 'Samaki wa Kupaka',
    cuisine: 'Swahili',
    description: 'Charcoal-grilled tilapia fillet finished in rich spiced coconut-tamarind gravy with lime.',
    priceKes: 950,
    note: 'Coastal signature',
  },
  {
    id: 'menu-biryani-chicken',
    name: 'Swahili Chicken Biryani',
    cuisine: 'Swahili',
    description: 'Fragrant saffron basmati layered with yogurt-marinated chicken, soft potato, and fried onion.',
    priceKes: 850,
    note: 'Slow-cooked',
  },
  {
    id: 'menu-biryani-beef',
    name: 'Swahili Beef Biryani',
    cuisine: 'Swahili',
    description: 'Tender braised beef in warm coastal masala with aromatic layered rice and pickled mango.',
    priceKes: 900,
    note: 'Rich spice',
  },
  {
    id: 'menu-pilau',
    name: 'Coastal Beef Pilau',
    cuisine: 'Swahili',
    description: 'Long-grain rice braised in toasted whole spices and beef stock, served with kachumbari.',
    priceKes: 650,
    note: 'Daily favorite',
  },
  {
    id: 'menu-mishkaki',
    name: 'Beef Mishkaki (4 Skewers)',
    cuisine: 'Swahili',
    description: 'Tender beef cubes marinated overnight in ginger, garlic, lime, and tamarind, grilled over charcoal.',
    priceKes: 600,
    note: 'From the jiko',
  },
  {
    id: 'menu-maharagwe',
    name: 'Maharagwe ya Nazi',
    cuisine: 'Swahili',
    description: 'Creamy red beans simmered in first-press coconut milk, cardamom, and crushed coriander.',
    priceKes: 450,
    note: 'Vegan',
  },
  {
    id: 'menu-chapati',
    name: 'Layered Swahili Chapati (2 pcs)',
    cuisine: 'Swahili',
    description: 'Hand-rolled, pan-toasted flatbread with tender, golden flaky spirals.',
    priceKes: 150,
    note: 'Fresh on griddle',
  },
  {
    id: 'menu-viazi-karai',
    name: 'Viazi Karai',
    cuisine: 'Swahili',
    description: 'Spiced turmeric-battered potato halves served piping hot with ukwaju tamarind chutney.',
    priceKes: 350,
    note: 'Vegetarian',
  },
  {
    id: 'menu-sambusa',
    name: 'Beef or Lentil Sambusa (3 pcs)',
    cuisine: 'Swahili',
    description: 'Hand-folded crisp pastry triangles filled with fragrant minced beef or spiced green lentils.',
    priceKes: 300,
    note: 'Starter',
  },
  {
    id: 'menu-mkate-wa-sinia',
    name: 'Mbaazi za Nazi',
    cuisine: 'Swahili',
    description: 'Pigeon peas slow-braised in lightly sweetened coconut milk with green chili and cardamom.',
    priceKes: 450,
    note: 'Vegan',
  },

  // Somali
  {
    id: 'menu-bariis-lamb',
    name: 'Bariis Iskukaris with Lamb Shank',
    cuisine: 'Somali',
    description: 'Saffron and xawaash-scented basmati with roasted bone-in lamb, caramelized onions, raisins, and banana.',
    priceKes: 1150,
    note: 'House centerpiece',
  },
  {
    id: 'menu-bariis-chicken',
    name: 'Bariis Iskukaris with Roasted Chicken',
    cuisine: 'Somali',
    description: 'Aromatic one-pot Somali spiced rice served alongside oven-roasted spiced quarter chicken and basbaas.',
    priceKes: 800,
    note: 'Mild & fragrant',
  },
  {
    id: 'menu-camel-meat',
    name: 'Hilib Geel (Spiced Camel Meat)',
    cuisine: 'Somali',
    description: 'Slow-braised then pan-seared tender camel meat with garlic, cumin, coriander, and green chili.',
    priceKes: 1100,
    note: 'Horn specialty',
  },
  {
    id: 'menu-beef-suqaar',
    name: 'Beef Suqaar',
    cuisine: 'Somali',
    description: 'Quick-seared tender beef cubes tossed with red peppers, onion, turmeric, and toasted cumin.',
    priceKes: 850,
    note: 'Served with canjeero or rice',
  },
  {
    id: 'menu-chicken-suqaar',
    name: 'Chicken Suqaar',
    cuisine: 'Somali',
    description: 'Diced chicken breast sauteed with xawaash spice, sweet peppers, cilantro, and fresh lemon.',
    priceKes: 780,
    note: 'Light & aromatic',
  },
  {
    id: 'menu-canjeero',
    name: 'Canjeero (Anjero) Plate (3 pcs)',
    cuisine: 'Somali',
    description: 'Soft, delicate fermented flatbread brushed with spiced sesame oil or served warm with honey and tea.',
    priceKes: 350,
    note: 'All-day classic',
  },
  {
    id: 'menu-beer',
    name: 'Beer Ari (Breakfast Liver)',
    cuisine: 'Somali',
    description: 'Traditional morning saute of tender liver, onions, garlic, and green chili served with warm canjeero.',
    priceKes: 650,
    note: 'Morning favorite',
  },
  {
    id: 'menu-baasto',
    name: 'Baasto Saldato',
    cuisine: 'Somali',
    description: 'Spaghetti tossed in cinnamon-and-cardamom kissed tomato beef sauce, served with fresh lime and banana.',
    priceKes: 700,
    note: 'Comfort classic',
  },
  {
    id: 'menu-malawax',
    name: 'Savory Malawax Fold',
    cuisine: 'Somali',
    description: 'Soft Somali cardamom crepe folded with spiced egg, herbs, and caramelized onions.',
    priceKes: 400,
    note: 'Breakfast or supper',
  },

  // Drinks
  {
    id: 'menu-shaah-xawaash',
    name: 'Somali Spiced Chai (Shaah)',
    cuisine: 'Drinks',
    description: 'Slow-simmered black tea infused with crushed cardamom pods, cinnamon bark, cloves, and fresh ginger.',
    priceKes: 180,
    note: 'Pot or mug',
  },
  {
    id: 'menu-kahawa-tungu',
    name: 'Kahawa Tungu',
    cuisine: 'Drinks',
    description: 'Traditional coastal spiced black coffee steeped with ginger and whole cardamom in small brass cups.',
    priceKes: 160,
    note: 'Bold & aromatic',
  },
  {
    id: 'menu-ukwaju-juice',
    name: 'Chilled Ukwaju (Tamarind Juice)',
    cuisine: 'Drinks',
    description: 'House-pressed sweet-tart tamarind cooled with crushed mint and a whisper of ginger.',
    priceKes: 220,
    note: 'Refresher',
  },
  {
    id: 'menu-mango-juice',
    name: 'Fresh Coastal Mango & Passion',
    cuisine: 'Drinks',
    description: 'Thick pressed Kenyan mango brightened with tangy passion fruit, zero added syrups.',
    priceKes: 280,
    note: 'Seasonal fruit',
  },
  {
    id: 'menu-hibiscus',
    name: 'Iced Hibiscus & Lime',
    cuisine: 'Drinks',
    description: 'Ruby-red steeped hibiscus petals balanced with cane sugar, ginger, and squeezed lime.',
    priceKes: 240,
    note: 'Cooling',
  },
  {
    id: 'menu-camel-tea',
    name: 'Spiced Milk Tea (Special)',
    cuisine: 'Drinks',
    description: 'Rich whole milk brewed slowly with green cardamom, nutmeg, and loose Kenyan highland tea leaves.',
    priceKes: 220,
    note: 'Comforting',
  },

  // Desserts
  {
    id: 'menu-mahamri',
    name: 'Warm Mahamri (4 pcs)',
    cuisine: 'Desserts',
    description: 'Hollow, golden coconut-cardamom Swahili doughnuts fried crisp and lightly dusted with sugar.',
    priceKes: 240,
    note: 'Best with chai',
  },
  {
    id: 'menu-halwa',
    name: 'Somali Cardamom Halwa',
    cuisine: 'Desserts',
    description: 'Glossy, amber spiced confection studded with roasted peanuts, saffron, nutmeg, and ghee.',
    priceKes: 320,
    note: 'House-made',
  },
  {
    id: 'menu-kashata',
    name: 'Coconut & Cardamom Kashata',
    cuisine: 'Desserts',
    description: 'Traditional coastal toasted coconut fudge with a delicate hint of freshly ground green cardamom.',
    priceKes: 220,
    note: 'Sweet bite',
  },
  {
    id: 'menu-kaimati',
    name: 'Kaimati in Sugar Syrup',
    cuisine: 'Desserts',
    description: 'Crisp sweet dumplings glazed in warm cardamom-rosewater syrup, served warm.',
    priceKes: 280,
    note: 'Shareable',
  },
  {
    id: 'menu-date-cake',
    name: 'Spiced Date & Honey Malawax',
    cuisine: 'Desserts',
    description: 'Sweet cardamom crepe drizzled with wildflower honey, toasted sesame, and soft chopped dates.',
    priceKes: 380,
    note: 'Evening treat',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-ambience',
    image: ASSETS.ambience,
    alt: 'Kiki’s Kitchen intimate dining room with carved dark Lamu archway, burnt terracotta walls, woven Somali baskets, and glowing brass pendant lanterns.',
    caption: 'Carved timber, brass lanterns, and quiet tables built for lingering.',
    aspect: 'portrait',
  },
  {
    id: 'gal-samaki',
    image: ASSETS.samaki,
    alt: 'Samaki wa Kupaka grilled fish in spiced golden coconut sauce with charred lime.',
    caption: 'Samaki wa Kupaka, finished over live charcoal.',
    aspect: 'landscape',
  },
  {
    id: 'gal-bariis',
    image: ASSETS.bariis,
    alt: 'Somali Bariis Iskukaris saffron rice and lamb shank served with banana and lime.',
    caption: 'Bariis Iskukaris with slow-roasted lamb shank.',
    aspect: 'landscape',
  },
  {
    id: 'gal-mishkaki',
    image: ASSETS.mishkaki,
    alt: 'Beef mishkaki skewers, golden sambusas, flaky chapati, and fresh kachumbari on hammered brass.',
    caption: 'Evening jiko skewers, sambusa, and layered chapati.',
    aspect: 'landscape',
  },
  {
    id: 'gal-suqaar',
    image: ASSETS.suqaar,
    alt: 'Sizzling Somali suqaar beef in cast iron alongside warm rolled canjeero and green basbaas.',
    caption: 'Skillet suqaar with soft canjeero and green basbaas.',
    aspect: 'landscape',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote:
      "My wife was admitted next door at Nairobi Women's Hospital for three days. Kiki's became our calm sanctuary—warm Somali shaah at dawn, generous suqaar at night, and staff who truly looked after us.",
    author: 'David Mwangi',
    context: 'Hospital visitor · Kitengela',
  },
  {
    id: 'rev-2',
    quote:
      "Finding proper Samaki wa Kupaka and authentic Bariis Iskukaris in the same kitchen without driving into town feels like a gift. The rice is always fluffy and you can smell the cardamom the moment you walk in.",
    author: 'Amina Hassan',
    context: 'Regular guest · Syokimau',
  },
  {
    id: 'rev-3',
    quote:
      'Between long shifts we call ahead on WhatsApp and pick up hot mishkaki with chapati in ten minutes. Consistently well-spiced, generous portions, and genuinely welcoming.',
    author: 'Dr. Grace Otieno',
    context: 'Local clinician · Kitengela',
  },
];
