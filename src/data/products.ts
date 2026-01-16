import productClassic from '@/assets/product-classic.jpg';
import productHoney from '@/assets/product-honey.jpg';
import productDateFig from '@/assets/product-date-fig.jpg';
import productDigestive from '@/assets/product-digestive.jpg';

export interface Product {
  id: string;
  name: string;
  benefit: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'organic' | 'flavored' | 'wellness';
  badge?: string;
}

export const bestSellingProducts: Product[] = [
  {
    id: '1',
    name: 'Classic Talbina',
    benefit: 'Traditional barley porridge for digestive wellness',
    price: 24.99,
    image: productClassic,
    category: 'organic',
    badge: 'Best Seller',
  },
  {
    id: '2',
    name: 'Honey Talbina',
    benefit: 'Naturally sweetened with pure organic honey',
    price: 29.99,
    image: productHoney,
    category: 'flavored',
  },
  {
    id: '3',
    name: 'Date & Fig Talbina',
    benefit: 'Rich in natural sugars and fiber',
    price: 32.99,
    image: productDateFig,
    category: 'flavored',
    badge: 'New',
  },
  {
    id: '4',
    name: 'Digestive Blend',
    benefit: 'Enhanced with probiotics for gut health',
    price: 34.99,
    originalPrice: 39.99,
    image: productDigestive,
    category: 'wellness',
  },
];

export const organicProducts: Product[] = [
  {
    id: '5',
    name: 'Pure Organic Talbina',
    benefit: '100% certified organic barley',
    price: 26.99,
    image: productClassic,
    category: 'organic',
  },
  {
    id: '6',
    name: 'Stone Ground Talbina',
    benefit: 'Traditional stone milling process',
    price: 28.99,
    image: productClassic,
    category: 'organic',
  },
  {
    id: '7',
    name: 'Sprouted Barley Talbina',
    benefit: 'Enhanced nutrient absorption',
    price: 31.99,
    image: productClassic,
    category: 'organic',
    badge: 'Premium',
  },
];

export const flavoredProducts: Product[] = [
  {
    id: '8',
    name: 'Vanilla Talbina',
    benefit: 'Smooth vanilla bean infusion',
    price: 27.99,
    image: productHoney,
    category: 'flavored',
  },
  {
    id: '9',
    name: 'Cinnamon Spice Talbina',
    benefit: 'Warming cinnamon blend',
    price: 27.99,
    image: productDateFig,
    category: 'flavored',
  },
  {
    id: '10',
    name: 'Cocoa Talbina',
    benefit: 'Rich chocolate flavor naturally',
    price: 29.99,
    image: productHoney,
    category: 'flavored',
    badge: 'Popular',
  },
];

export const wellnessProducts: Product[] = [
  {
    id: '11',
    name: 'Energy Boost Blend',
    benefit: 'With maca and ginseng',
    price: 36.99,
    image: productDigestive,
    category: 'wellness',
  },
  {
    id: '12',
    name: 'Calm & Rest Talbina',
    benefit: 'With chamomile and lavender',
    price: 34.99,
    image: productDigestive,
    category: 'wellness',
  },
  {
    id: '13',
    name: 'Immunity Shield',
    benefit: 'Vitamin C and elderberry infused',
    price: 38.99,
    image: productDigestive,
    category: 'wellness',
    badge: 'New',
  },
];

export const collections = [
  {
    id: 'weight',
    title: 'Weight Management',
    description: 'Balanced nutrition for healthy weight goals',
    image: productClassic,
  },
  {
    id: 'digestive',
    title: 'Digestive Health',
    description: 'Support your gut with natural fiber',
    image: productDigestive,
  },
  {
    id: 'energy',
    title: 'Energy Boost',
    description: 'Natural sustained energy all day',
    image: productHoney,
  },
  {
    id: 'family',
    title: 'Family Nutrition',
    description: 'Wholesome goodness for everyone',
    image: productDateFig,
  },
];

export const reviews = [
  {
    id: '1',
    name: 'Sarah M.',
    rating: 5,
    text: 'The Classic Talbina has become my morning ritual. I feel more energized and my digestion has improved significantly.',
  },
  {
    id: '2',
    name: 'Ahmed K.',
    rating: 5,
    text: 'Finally found authentic Talbina that reminds me of my grandmother\'s recipe. The quality is exceptional.',
  },
  {
    id: '3',
    name: 'Fatima R.',
    rating: 5,
    text: 'My whole family loves the Honey Talbina. It\'s the perfect healthy breakfast option for my kids.',
  },
  {
    id: '4',
    name: 'Omar S.',
    rating: 4,
    text: 'Great product, fast delivery, and beautiful packaging. The Date & Fig flavor is incredible!',
  },
];
