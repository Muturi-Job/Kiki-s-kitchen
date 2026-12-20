export type MenuCategory =
  | 'Fries Corner'
  | 'Main Specials'
  | 'Breakfast'
  | 'Milkshakes'
  | 'Platter';

export interface DishItem {
  id: string;
  name: string;
  subtitle?: string;
  category: MenuCategory;
  description?: string;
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

// Placeholder restaurant contact details, update before publishing live.
export const RESTAURANT = {
  name: "Kiki's Kitchen",
  tagline: 'Just like homemade.',
  welcomeLine: 'Karibu mezani · Soo dhawow',
  addressShort: "Kitengela, next to Nairobi Women's Hospital",
  addressFull: "Off Namanga Road, right next to Nairobi Women's Hospital, Kitengela, Kajiado County",
  phoneDisplay: '+254 704 350 639',
  phoneHref: 'tel:+254704350639',
  whatsappNumber: '254704350639',
  whatsappDefaultMsg:
    "Hello Kiki's Kitchen, I would like to reserve a table or place an order.",
  email: 'hello@kikiskitchen.co.ke',
  directionsHref:
    'https://maps.app.goo.gl/6mst53h2ostBDcfZA',
  mapEmbedHref:
    'https://www.google.com/maps?q=-1.4883446%2C36.9553092&z=17&output=embed',
  hours: [
    {days: 'Monday – Thursday', time: '7:00 AM – 10:00 PM'},
    {days: 'Friday – Saturday', time: '7:00 AM – 11:00 PM'},
    {days: 'Sunday', time: '8:00 AM – 9:30 PM'},
  ],
  socials: [
    {
      label: 'Instagram',
      handle: '@kikiskitchen2025',
      href: 'https://www.instagram.com/kikiskitchen2025/',
    },
    {
      label: 'TikTok',
      handle: '@kikiskitchen8',
      href: 'https://www.tiktok.com/@kikiskitchen8?is_from_webapp=1&sender_device=pc',
    },
  ],
} as const;

export const ASSETS = {
  logo: '/src/assets/images/kikis-kitchen-logo.jpg',
  hero: '/src/assets/images/google-maps-restaurant-hero.jpg',
  samaki: '/src/assets/images/dish_samaki_kupaka_1797701868123.jpg',
  bariis: '/src/assets/images/dish_bariis_iskukaris_1797701871090.jpg',
  mishkaki: '/src/assets/images/dish_mishkaki_chapati_1797701870097.jpg',
  suqaar: '/src/assets/images/dish_suqaar_canjeero_1797701871469.jpg',
  ambience: '/src/assets/images/ambience_dining_room_1797701871181.jpg',
} as const;

export function formatKes(amount: number): string {
  return `KSh ${amount.toLocaleString('en-KE')}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const FULL_MENU: DishItem[] = [
  {id: 'fries-chips-mkorogo', name: 'Chips Mkorogo', category: 'Fries Corner', priceKes: 450},
  {id: 'fries-chips-masala', name: 'Chips Masala', category: 'Fries Corner', priceKes: 300, featured: true},
  {id: 'fries-nyc-chicken-rice', name: 'NYC Chicken and Rice Combo', category: 'Fries Corner', priceKes: 650, featured: true},
  {id: 'fries-garlic-mkorogo', name: 'Garlic Mkorogo', category: 'Fries Corner', priceKes: 450},
  {id: 'fries-poussin-chips', name: 'Poussin Chips', category: 'Fries Corner', priceKes: 250},
  {id: 'fries-plain-chips', name: 'Plain Chips', category: 'Fries Corner', priceKes: 150},
  {id: 'fries-chicken-loaded', name: 'Chicken Loaded', category: 'Fries Corner', priceKes: 500},
  {id: 'fries-nyama-loaded', name: 'Nyama Loaded', category: 'Fries Corner', priceKes: 450},
  {id: 'fries-somali-xawash', name: 'Somali Xawash Fries', category: 'Fries Corner', priceKes: 450, featured: true},
  {id: 'fries-shawarma', name: 'Shawarma', category: 'Fries Corner', priceKes: 300},

  {id: 'special-chicken-biryani', name: 'Chicken Biryani', category: 'Main Specials', priceKes: 550, featured: true},
  {id: 'special-beef-biryani', name: 'Beef Biryani', category: 'Main Specials', priceKes: 500},
  {id: 'special-beef-pilau', name: 'Beef Pilau', category: 'Main Specials', priceKes: 400},
  {id: 'special-chicken-pilau', name: 'Chicken Pilau', category: 'Main Specials', priceKes: 450},
  {id: 'special-samaki', name: 'Samaki', category: 'Main Specials', priceKes: 600, featured: true},
  {id: 'special-ugali-samaki', name: 'Ugali Samaki', category: 'Main Specials', priceKes: 700, featured: true},

  {id: 'breakfast-tea-masala-single', name: 'Tea Masala (Single)', category: 'Breakfast', priceKes: 130},
  {id: 'breakfast-tea-masala-large', name: 'Tea Masala (Large)', category: 'Breakfast', priceKes: 150},
  {id: 'breakfast-black-tea', name: 'Black Tea', category: 'Breakfast', priceKes: 70},
  {id: 'breakfast-samosa', name: 'Samosa', category: 'Breakfast', priceKes: 50},
  {id: 'breakfast-sausage', name: 'Sausage', category: 'Breakfast', priceKes: 60},
  {id: 'breakfast-chapati', name: 'Chapati', category: 'Breakfast', priceKes: 50},
  {id: 'breakfast-spanish-omelette', name: 'Spanish Omelette', category: 'Breakfast', priceKes: 150},
  {id: 'breakfast-chapati-egg-roll', name: 'Chapati Egg Roll', category: 'Breakfast', priceKes: 200},
  {id: 'breakfast-viazi-karai', name: 'Viazi Karai (8 pieces)', category: 'Breakfast', priceKes: 100},

  {id: 'shake-lotus-biscoff-large', name: 'Lotus Biscoff Large', category: 'Milkshakes', priceKes: 500},
  {id: 'shake-lotus-biscoff-small', name: 'Lotus Biscoff Small', category: 'Milkshakes', priceKes: 300},
  {id: 'shake-vanilla-small', name: 'Vanilla Milkshake Small', category: 'Milkshakes', priceKes: 300},
  {id: 'shake-vanilla-large', name: 'Vanilla Milkshake Large', category: 'Milkshakes', priceKes: 500},
  {id: 'shake-oreo-small', name: 'Oreo Milkshake Small', category: 'Milkshakes', priceKes: 350},
  {id: 'shake-oreo-large', name: 'Oreo Milkshake Large', category: 'Milkshakes', priceKes: 500, featured: true},

  {
    id: 'platter-for-2',
    name: 'Platter for 2',
    category: 'Platter',
    description: 'Biryani/Pilau, Shawarma, Tikka/Shawarma/Chips/Chapati and Salad',
    priceKes: 1000,
  },
  {
    id: 'platter-for-3',
    name: 'Platter for 3',
    category: 'Platter',
    description: 'Biryani/Pilau, Shawarma, Tikka/Shawarma/Chips/Chapati and Salad',
    priceKes: 1500,
  },
  {
    id: 'platter-for-4',
    name: 'Platter for 4',
    category: 'Platter',
    description: 'Biryani/Pilau, Shawarma, Tikka/Shawarma/Chips/Chapati and Salad',
    priceKes: 2000,
  },
];

export const SIGNATURE_DISHES = FULL_MENU.filter((item) => item.featured);

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-neon',
    image: '/src/assets/images/google-maps-restaurant-neon.jpg',
    alt: 'A wooden table beneath a neon sign inside Kiki’s Kitchen.',
    caption: 'A welcoming nook inside Kiki’s Kitchen.',
    aspect: 'portrait',
  },
  {
    id: 'gal-interior',
    image: '/src/assets/images/google-maps-restaurant-interior.jpg',
    alt: 'The dining area at Kiki’s Kitchen, with tables, chairs, and a neon sign.',
    caption: 'A bright view of the restaurant dining room.',
    aspect: 'portrait',
  },
  {
    id: 'gal-seating',
    image: '/src/assets/images/google-maps-restaurant-seating.jpg',
    alt: 'Tables, chairs, and plants in Kiki’s Kitchen dining room.',
    caption: 'Tables ready for guests at Kiki’s Kitchen.',
    aspect: 'portrait',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote:
      "My wife was admitted next door at Nairobi Women's Hospital for three days. Kiki's became our calm sanctuary, with warm Somali shaah at dawn, generous suqaar at night, and staff who truly looked after us.",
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
