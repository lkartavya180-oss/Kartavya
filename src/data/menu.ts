import { MenuItem, MenuCategory } from '../types';
import kulhadChai from '../assets/images/kulhad_chai_1780921225564.png';
import noodles from '../assets/images/noodles_1780921241474.png';

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'best-sellers', name: 'Our Signature', hindiName: 'विशेषताएँ', iconName: 'Flame' },
  { id: 'beverages', name: 'Chai & Beverages', hindiName: 'पेय और चाय', iconName: 'Coffee' },
  { id: 'noodles-starts', name: 'Noodles & Starters', hindiName: 'नूडल्स और नाश्ता', iconName: 'Soup' },
  { id: 'tandoor-chaap', name: 'Tandoor & Chaap', hindiName: 'तंदूर और चाप', iconName: 'ChefHat' },
  { id: 'main-course', name: 'Main Course & Thalis', hindiName: 'मुख्य भोजन और थाली', iconName: 'Utensils' },
  { id: 'desserts', name: 'Shakes & Desserts', hindiName: 'शेक और डेसर्ट', iconName: 'IceCream' },
];

export const MENU_ITEMS: MenuItem[] = [
  // Beverages
  {
    id: 'bev-1',
    name: 'Special Ginger-Cardamom Kulhad Chai',
    nativeName: 'अदरक-इलायची कुल्हड़ चाय',
    category: 'beverages',
    price: 35,
    description: 'Our iconic slow-brewed tea with crushed ginger and freshly ground green cardamom, served piping hot in traditional organic clay cups.',
    isBestSeller: true,
    image: kulhadChai
  },
  {
    id: 'bev-2',
    name: 'Kesari Saffron Kulhad Chai',
    nativeName: 'केसरी केसर कुल्हड़ चाय',
    category: 'beverages',
    price: 45,
    description: 'Premium rich milk tea infused with hand-picked saffron strands, giving it a royal aroma and deep, smooth golden warmth.',
    isBestSeller: true,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'bev-3',
    name: 'Royal Cold Coffee with Vanilla Ice Cream',
    nativeName: 'कोल्ड कॉफ़ी विथ आइसक्रीम',
    category: 'beverages',
    price: 110,
    description: 'Double-shot espresso blended with chilled milk and cream, topped with a generous scoop of rich vanilla ice cream and chocolate drizzle.',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'bev-4',
    name: 'Classic Masala Chai (Kulhad)',
    nativeName: 'क्लासिक मसाला कुल्हड़ चाय',
    category: 'beverages',
    price: 25,
    description: 'Traditional Indian tea spiced with black pepper, cloves, cinnamon, and cardamom.',
    image: 'https://images.unsplash.com/photo-1563887522-6609505c6b73?auto=format&fit=crop&w=500&q=80'
  },

  // Noodles & Starters
  {
    id: 'start-1',
    name: 'Apna Special Veg Hakka Noodles',
    nativeName: 'अपना स्पेशल वेज हक्का नूडल्स',
    category: 'noodles-starts',
    price: 130,
    description: 'Slightly smoky, wok-tossed premium noodles packed with julienned colorful peppers, carrots, and cabbage in our home-ground spices. Highly popular!',
    isBestSeller: true,
    image: noodles
  },
  {
    id: 'start-2',
    name: 'Spicy Schezwan Garlic Noodles',
    nativeName: 'शेज़वान गार्लिक नूडल्स',
    category: 'noodles-starts',
    price: 140,
    description: 'Fiery wok-tossed noodles tossed in our freshly house-made red Schezwan pepper garlic sauce, fresh scallions, and sprouts.',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'start-3',
    name: 'Crispy Honey Chili Potatoes',
    nativeName: 'हनी चिली पोटैटो',
    category: 'noodles-starts',
    price: 120,
    description: 'Crisp hand-cut potato wedges tossed in an exquisite glaze of pure raw honey, red chilies, soy, and toasted sesame seeds.',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'start-4',
    name: 'Golden Spring Rolls with Sweet Chilly Dip',
    nativeName: 'वेज स्प्रिंग रोल',
    category: 'noodles-starts',
    price: 110,
    description: 'Crispy golden fried delicate sheets loaded with sautéed ginger, cabbage, carrots, bell peppers, and thin glass glass noodles.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80'
  },

  // Tandoor & Chaap
  {
    id: 'tand-1',
    name: 'Afghani Malai Soya Chaap',
    nativeName: 'अफ़गानी मलाई सोया चाप',
    category: 'tandoor-chaap',
    price: 180,
    description: 'Soft soya chaap marinated overnight in thick cashew paste, cold-pressed mustard oil, and fresh cream, roasted softly in tandoor.',
    isBestSeller: true,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'tand-2',
    name: 'Sizzling Paneer Tikka Multani',
    nativeName: 'सिज़लिंग पनीर टिक्का मुल्तानी',
    category: 'tandoor-chaap',
    price: 210,
    description: 'Fresh organic cottage cheese chunks stuffed with mint chutney, marinated in robust hung curd spices, skewered and char-grilled.',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'tand-3',
    name: 'Spicy Achari Soya Chaap',
    nativeName: 'अचारी सोया चाप',
    category: 'tandoor-chaap',
    price: 160,
    description: 'Char-cooked tandoori soya chaap pieces coated in highly tangy and spicy homestyle pickle (achar) spices and mustard seed oil.',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=500&q=80'
  },

  // Main Course
  {
    id: 'main-1',
    name: 'Apna Special Desi Veg Thali',
    nativeName: 'अपना स्पेशल देसी वेज थाली',
    category: 'main-course',
    price: 260,
    description: 'A comforting, complete meal: Butter Paneer Masala, Dal Makhani, Dry Mix Veg, steamed Basmati rice, Fresh Raita, 1 Butter Naan, 1 Tandoori Butter Roti, salad, and a sweet Gulab Jamun.',
    isBestSeller: true,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'main-2',
    name: 'Premium Shahi Kadhai Paneer',
    nativeName: 'शाही कढ़ाई पनीर',
    category: 'main-course',
    price: 190,
    description: 'Tender cottage cheese wedges tossed in fresh kadhai gravy with freshly crushed coriander seeds, dried red chilies, and chunky dice onion-capsicum.',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'main-3',
    name: 'Midnight Slow-Cooked Dal Makhani',
    nativeName: 'दाल मखनी स्पेशल',
    category: 'main-course',
    price: 160,
    description: 'Creamy black lentils and red kidney beans slow-simmered for 12 hours with fresh tomatoes, pure butter, and garlic, finished with heavy cream.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'main-4',
    name: 'Fresh Tandoori Butter Naan',
    nativeName: 'बटर नान फ्रेश',
    category: 'main-course',
    price: 45,
    description: 'Pillowy-soft clay oven bread made of fine flour, brushed generously with real pure Amul butter.',
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=500&q=80'
  },

  // Desserts
  {
    id: 'dess-1',
    name: 'Sizzling Chocolate Brownie with Ice Cream',
    nativeName: 'सिज़लिंग ब्राउनी विथ आइसक्रीम',
    category: 'desserts',
    price: 140,
    description: 'Our house-baked warm fudgy dark chocolate walnut brownie, served sizzling on a hot iron skillet with smooth premium vanilla bean scoop and molten chocolate fudge.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'dess-2',
    name: 'Hot Shahi Gulab Jamun (2 Pcs)',
    nativeName: 'गरम गुलाब जामुन स्पेशल',
    category: 'desserts',
    price: 50,
    description: 'Golden fried reduced milk dumplings, steeped warm in deep rose-cardamom flavored sugar syrup and dusted with crushed pistachios.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=500&q=80'
  }
];

// Helper to get BestSellers easily
export const BEST_SELLERS = MENU_ITEMS.filter(item => item.isBestSeller);
