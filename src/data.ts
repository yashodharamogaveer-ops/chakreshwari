import { MenuItem, Branch, Review, MenuCategory } from "./types";

// Import local images using ES modules to guarantee proper Vite bundling and offline/local execution
import heroDosaImg from "./assets/images/luxury_hero_dosa_1784123726073.jpg";
import paneerGheeRoastImg from "./assets/images/paneer_ghee_roast_1784123748099.jpg";
import gudbudIceCreamImg from "./assets/images/gudbud_ice_cream_1784123766525.jpg";
import restaurantAmbianceImg from "./assets/images/restaurant_ambiance_1784123783811.jpg";

// Core Images (Generated Assets & High-Quality Unsplash Fallbacks)
export const IMAGES = {
  heroDosa: heroDosaImg,
  paneerGheeRoast: paneerGheeRoastImg,
  gudbudIceCream: gudbudIceCreamImg,
  restaurantAmbiance: restaurantAmbianceImg,
  
  // High-end Unsplash images for additional items (all safe, public domain, high quality)
  vegBiryani: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop",
  gobiManchurian: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=800&auto=format&fit=crop",
  northIndianThali: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=800&auto=format&fit=crop",
  freshJuice: "https://images.unsplash.com/photo-1536882240095-0379873feb4e?q=80&w=800&auto=format&fit=crop",
  pavBhaji: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=800&auto=format&fit=crop",
  filterCoffee: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop",
  neerDosa: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=800&auto=format&fit=crop",
  southIndianMeals: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=800&auto=format&fit=crop",
  mangaloreBuns: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?q=80&w=800&auto=format&fit=crop",
  vegNoodles: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop",
  gulabJamun: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800&auto=format&fit=crop"
};

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: "all", name: "Full Menu", iconName: "Utensils" },
  { id: "breakfast", name: "Breakfast & Sacks", iconName: "Coffee" },
  { id: "south-indian", name: "South Indian Classic", iconName: "Compass" },
  { id: "north-indian", name: "North Indian Gourmet", iconName: "Layers" },
  { id: "chinese", name: "Indo-Chinese", iconName: "Flame" },
  { id: "rice-noodles", name: "Rice & Noodles", iconName: "Soup" },
  { id: "desserts", name: "Sweet Desserts", iconName: "Candy" },
  { id: "juices-icecream", name: "Juices & Ice Cream", iconName: "IceCream" }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "masala-dosa",
    name: "Golden Masala Dosa",
    description: "Our signature crispy rice crepe, rolled with a perfectly spiced yellow potato mash, glazed with pure cow ghee. Served with traditional coconut chutney, spicy red tomato chutney, and home-cooked piping hot sambar.",
    price: 90,
    category: "south-indian",
    rating: 4.9,
    isSignature: true,
    isPopular: true,
    image: IMAGES.heroDosa
  },
  {
    id: "paneer-ghee-roast",
    name: "Kundapura Paneer Ghee Roast",
    description: "An authentic coastal Karnataka culinary masterpiece. Cubes of rich, fresh cottage cheese pan-roasted in home-churned organic ghee with a heavy, secret dry spice masala. Draped in curry leaves.",
    price: 240,
    category: "north-indian",
    rating: 5.0,
    isSignature: true,
    isSpicy: true,
    isPopular: true,
    image: IMAGES.paneerGheeRoast
  },
  {
    id: "gudbud-ice-cream",
    name: "Traditional Kundapura Gudbud",
    description: "The absolute pride of coastal Karnataka. A tall glass layered with fresh strawberry, natural vanilla, and mango ice creams, interspersed with a bounty of roasted cashew nuts, sliced almonds, sweet raisins, and red fruit jelly, finished with a fresh cherry.",
    price: 150,
    category: "juices-icecream",
    rating: 4.9,
    isSignature: true,
    isPopular: true,
    image: IMAGES.gudbudIceCream
  },
  {
    id: "neer-dosa",
    name: "Classic Neer Dosa (3 Pcs)",
    description: "Light, airy, lace-like rice crepes that melt in your mouth. Traditional coastal recipe served with a luscious combination of fresh grated coconut-jaggery mixture and spicy coconut curry.",
    price: 80,
    category: "south-indian",
    rating: 4.8,
    isPopular: true,
    image: IMAGES.neerDosa
  },
  {
    id: "mangalore-buns",
    name: "Mangalore Banana Buns (2 Pcs)",
    description: "Sweet, fluffy, golden-fried flatbread made from a fermented dough of ripe local bananas, flour, and a hint of cumin. Served with spicy coconut chutney and hot potato sagu.",
    price: 70,
    category: "breakfast",
    rating: 4.7,
    image: IMAGES.mangaloreBuns
  },
  {
    id: "veg-biryani",
    name: "Royal Veg Dum Biryani",
    description: "Long-grain fragrant Basmati rice slow-cooked on dum in handi with layered seasonal vegetables, exotic coastal whole spices, fresh mint, coriander, and saffron threads. Served with creamy cucumber raita.",
    price: 190,
    category: "rice-noodles",
    rating: 4.8,
    isPopular: true,
    image: IMAGES.vegBiryani
  },
  {
    id: "north-indian-thali",
    name: "Grand Maharaja North Indian Thali",
    description: "A complete royal experience. Includes Paneer Butter Masala, Dal Fry, Seasonal Vegetable Dry Sabzi, Steaming Jeera Rice, two Butter Rotis, roasted Papad, Sweet Gulab Jamun, Pickle, and fresh onion salad.",
    price: 220,
    category: "north-indian",
    rating: 4.9,
    isSignature: true,
    image: IMAGES.northIndianThali
  },
  {
    id: "south-indian-meals",
    name: "Chakreshwari Special Meals",
    description: "A traditional feast served in style. Featuring premium Sona Masuri rice, house special Sambar, aromatic Pepper Rasam, Special Vegetable Palya, Majjige (buttermilk), crispy papad, pickle, and slow-simmered payasam.",
    price: 130,
    category: "south-indian",
    rating: 4.9,
    isPopular: true,
    image: IMAGES.southIndianMeals
  },
  {
    id: "gobi-manchurian",
    name: "Crispy Gobi Manchurian",
    description: "Fresh cauliflower florets deep-fried in a delicate crispy batter, then tossed in a sizzling pan with chopped garlic, green chilies, dark soy sauce, and a sweet-tangy glaze. Finished with scallions.",
    price: 140,
    category: "chinese",
    rating: 4.6,
    isSpicy: true,
    image: IMAGES.gobiManchurian
  },
  {
    id: "pav-bhaji",
    name: "Butter-Drenched Pav Bhaji",
    description: "A thick, spicy mash of mixed garden vegetables simmered on a flat tawa with a secret Pav Bhaji spice blend and copious amounts of Amul butter. Served with two super-soft, butter-toasted pav buns, onions, and lime.",
    price: 110,
    category: "breakfast",
    rating: 4.7,
    image: IMAGES.pavBhaji
  },
  {
    id: "filter-coffee",
    name: "Traditional Udupi Filter Coffee",
    description: "Authentic coastal decoction brewed from fresh dark roasted chicory-blend beans, frothed with steaming creamy milk and served piping hot in a traditional brass Dabarah.",
    price: 40,
    category: "breakfast",
    rating: 4.9,
    image: IMAGES.filterCoffee
  },
  {
    id: "veg-schezwan-noodles",
    name: "Sizzling Veg Schezwan Noodles",
    description: "Wok-tossed noodles with shredded cabbage, bell peppers, carrots, and spring onions, loaded with our fiery in-house Schezwan sauce, garlic, and fresh Asian aromatics.",
    price: 160,
    category: "rice-noodles",
    rating: 4.5,
    isSpicy: true,
    image: IMAGES.vegNoodles
  },
  {
    id: "fresh-watermelon-mint-juice",
    name: "Watermelon Mint Cooler",
    description: "Freshly pressed sweet local watermelon juice, muddled with fresh mint leaves, lemon juice, and a pinch of black salt for an incredibly refreshing experience.",
    price: 80,
    category: "juices-icecream",
    rating: 4.6,
    image: IMAGES.freshJuice
  },
  {
    id: "gulab-jamun",
    name: "Warm Ghee Gulab Jamun (2 Pcs)",
    description: "Soft, delicate golden spheres made from condensed milk solids (khoya), gently fried in pure ghee and slow-steeped in warm cardamom-saffron infused sugar syrup.",
    price: 60,
    category: "desserts",
    rating: 4.8,
    image: IMAGES.gulabJamun
  }
];

export const BRANCHES: Branch[] = [
  {
    name: "Kundapura Head Branch",
    location: "Kundapura",
    address: "NH 66, Near Shastri Circle, Opp. Government Junior College, Kundapura, Karnataka 576201, India",
    phone: "+91 8254 230987",
    hours: "7:00 AM - 10:30 PM (Everyday)",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3873.351296726194!2d74.69345717590497!3d13.878796894459418!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbc18eb0cbff9cb%3A0xc6cb5a6e8731309f!2sKundapura%2C%20Karnataka%20576201!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
    directionUrl: "https://maps.google.com/?q=Sri+Chakreshwari+Veg+Family+Restaurant+Kundapura"
  },
  {
    name: "Hemmady Highway Branch",
    location: "Hemmady",
    address: "National Highway 66, Near Hemmady Junction, Hemmady, Karnataka 576230, India",
    phone: "+91 8254 287654",
    hours: "7:00 AM - 10:30 PM (Everyday)",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3871.916327056024!2d74.7214532759063!3d13.914214594247501!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbc19bc7e8fbf69%3A0x6b7cf4bdf3be8405!2sHemmadi%2C%20Karnataka%20576230!5e0!3m2!1sen!2sin!4v1700000001000!5m2!1sen!2sin",
    directionUrl: "https://maps.google.com/?q=Sri+Chakreshwari+Veg+Family+Restaurant+Hemmady"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Yashwanth Rao",
    rating: 5,
    text: "The Paneer Ghee Roast here is absolutely legendary! Unbelievably rich, soft paneer drenched in premium ghee and loaded with spices that hit the perfect coastal notes. The ambiance is amazing for family dine-ins. Highly recommended when you are in Kundapura!",
    date: "2 days ago",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    branch: "Kundapura"
  },
  {
    id: "rev-2",
    name: "Deepa Shetty",
    rating: 5,
    text: "Sri Chakreshwari has been our family's favorite weekend spot for years. Their Masala Dosa is incredibly thin, crispy, and has that golden shine. And you cannot leave without having their Gudbud ice cream! It's an explosion of flavors in a glass.",
    date: "1 week ago",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    branch: "Kundapura"
  },
  {
    id: "rev-3",
    name: "Rajesh Hegde",
    rating: 5,
    text: "Located right next to the national highway in Hemmady, this restaurant is a lifesaver for long-distance drivers. Huge ample parking space, very clean washrooms, super fast service, and above all, authentic piping hot South Indian meals on banana leaves. Outstanding quality!",
    date: "3 weeks ago",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop",
    branch: "Hemmady"
  },
  {
    id: "rev-4",
    name: "Sowmya Poojary",
    rating: 4,
    text: "Great variety of pure vegetarian food. We ordered Neer Dosa, Gobi Manchurian, and Veg Biryani. Everything tasted extremely fresh. Neer Dosa was super light and airy. The staff was incredibly welcoming and gentle with the kids. 5 stars for customer care!",
    date: "1 month ago",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
    branch: "Hemmady"
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Fresh Ingredients",
    description: "We source our vegetables, milk, and spices daily from local coastal farms to ensure peak freshness and uncompromised quality in every single bite.",
    iconName: "Leaf"
  },
  {
    title: "100% Pure Vegetarian",
    description: "A completely sacred, separate kitchen adhering to the highest standards of pure vegetarianism. No cross-contamination, pure peace of mind.",
    iconName: "ShieldCheck"
  },
  {
    title: "Premium Family Atmosphere",
    description: "Spacious seating layouts, tranquil ambient music, warm lighting, and a child-friendly atmosphere curated specifically for joyous family get-togethers.",
    iconName: "Heart"
  },
  {
    title: "Express, Warm Service",
    description: "Our trained culinary and service crew ensures that your food reaches the table piping hot within minutes, even during peak rush hours.",
    iconName: "Zap"
  },
  {
    title: "Pristine, Clean Kitchen",
    description: "We open-source our hygiene standards. Our kitchen undergoes continuous sanitization, complying with international FSSAI safety ratings.",
    iconName: "Sparkles"
  },
  {
    title: "Ample Secure Parking",
    description: "Both our Kundapura and highway-accessible Hemmady branches offer massive parking zones with security personnel for stress-free dine-ins.",
    iconName: "Car"
  },
  {
    title: "Warm Hospitality",
    description: "A hospitality culture rooted in the ancient Sanskrit ethos 'Atithi Devo Bhava'. Every guest is welcomed with respect, warmth, and a smile.",
    iconName: "Users"
  },
  {
    title: "Generations of Trust",
    description: "Built on culinary secrets handed down over generations, making us the most trusted name for pure vegetarian cuisine in Coastal Karnataka.",
    iconName: "Award"
  }
];
