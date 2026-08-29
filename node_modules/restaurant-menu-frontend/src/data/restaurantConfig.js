/**
 * Centralized Restaurant Configuration & Demo Data
 * Dark Green Elegant Theme - No Emojis, No Gradients
 */
export const restaurantConfig = {
  name: 'Tarik Shiro',
  slug: 'tarik-shiro',
  tagline: 'Authentic Taste. Tradition on Every Plate.',
  description:
    'We bring time-honored Ethiopian culinary recipes to your table, crafted with handpicked spices, authentic clay pots, and freshly prepared Teff Injera.',
  currency: 'ETB',
  rating: 4.9,
  reviewsCount: '1.2k+',
  established: 2018,

  hero: {
    badge: 'Authentic Ethiopian Kitchen',
    titleLine1: 'Authentic Taste.',
    titleLine2: 'Tradition on Every Plate.',
    subtitle:
      'Discover our carefully prepared dishes made with authentic ingredients, traditional recipes, and warm hospitality.',
    primaryCta: 'View Digital Menu',
    secondaryCta: 'Explore Tradition',
  },

  qrSection: {
    badge: 'Contactless Dining Experience',
    title: 'Your Menu, One Scan Away',
    description:
      'Scan the QR code at your table to explore our complete digital menu instantly from your phone. View live item availability, ingredients, and pricing.',
    steps: [
      { step: '1', title: 'Open Camera', desc: 'Scan the QR code placed on your table' },
      { step: '2', title: 'Browse Menu', desc: 'Explore categories, daily specials, and prices' },
      { step: '3', title: 'Order with Server', desc: 'Tell your server your order with total clarity' },
    ],
  },

  categories: [
    {
      id: 'cat-1',
      name: 'Shiro Specialties',
      iconName: 'Flame',
      description: 'Signature spiced chickpea stews served bubbling in traditional clay pots.',
      itemCount: 6,
      featured: true,
    },
    {
      id: 'cat-2',
      name: 'Meat Classics',
      iconName: 'Beef',
      description: 'Tender beef and lamb stir-fries, seasoned with Ethiopian spiced butter.',
      itemCount: 8,
      featured: true,
    },
    {
      id: 'cat-3',
      name: 'Vegetarian & Fasting',
      iconName: 'Salad',
      description: 'Wholesome Beyaynetu platters, lentils, split peas, and seasoned collard greens.',
      itemCount: 7,
      featured: true,
    },
    {
      id: 'cat-4',
      name: 'Traditional Beverages',
      iconName: 'Coffee',
      description: 'Traditional Ethiopian roasted coffee, spiced tea, and fresh fruit juices.',
      itemCount: 9,
      featured: true,
    },
  ],

  featuredItems: [
    {
      id: 'item-1',
      name: 'Special Tegabino Shiro',
      category: 'Shiro Specialties',
      description: 'Thick, seasoned chickpea stew served in a hot clay pot with fresh green peppers and Teff Injera.',
      price: 180,
      iconName: 'Soup',
      isAvailable: true,
      tag: 'Chef Choice',
      prepTime: '10-15 min',
    },
    {
      id: 'item-2',
      name: 'Bozena Shiro',
      category: 'Shiro Specialties',
      description: 'Traditional spiced Shiro cooked with marinated tender lean beef cubes and herbal butter.',
      price: 240,
      iconName: 'Flame',
      isAvailable: true,
      tag: 'Popular Dish',
      prepTime: '15 min',
    },
    {
      id: 'item-3',
      name: 'Beyaynetu Veggie Feast',
      category: 'Vegetarian & Fasting',
      description: 'A colorful platter of Misir Wat, Kik Alicha, Gomen, Fosolia, and beetroot salad on Teff Injera.',
      price: 210,
      iconName: 'Salad',
      isAvailable: true,
      tag: '100% Vegan',
      prepTime: '10 min',
    },
    {
      id: 'item-4',
      name: 'Special Beef Tibs',
      category: 'Meat Classics',
      description: 'Tender cubed prime beef sautéed with onions, rosemary, garlic, and sliced green peppers.',
      price: 320,
      iconName: 'Beef',
      isAvailable: true,
      tag: 'House Special',
      prepTime: '15-20 min',
    },
  ],

  whyChooseUs: [
    {
      icon: 'Leaf',
      title: 'Fresh Ingredients',
      description: 'We carefully select quality ingredients, authentic spices, and organic legumes daily.',
    },
    {
      icon: 'Utensils',
      title: 'Traditional Preparation',
      description: 'Authentic recipes and traditional clay pot slow-cooking honor ancient heritage.',
    },
    {
      icon: 'Clock',
      title: 'Fast Service',
      description: 'Enjoy quality food with efficient preparation and tabletop QR menu convenience.',
    },
    {
      icon: 'Heart',
      title: 'Welcoming Experience',
      description: 'A comfortable, authentic dining environment celebrating traditional hospitality.',
    },
  ],

  about: {
    title: 'Authentic Taste. Traditional Preparation.',
    subtitle: 'About Tarik Shiro',
    content:
      'At Tarik Shiro, we bring authentic Ethiopian flavors to your table using traditional recipes, hand-selected spices, and time-tested cooking methods. Shiro is an essential centerpiece of Ethiopian culinary culture—a dish of community, togetherness, and warmth.',
    stats: [
      { label: 'Guests Served', value: '50,000+' },
      { label: 'Traditional Dishes', value: '30+' },
      { label: 'Years of Heritage', value: '8+' },
    ],
  },

  contact: {
    address: 'Bole Sub-City, Next to Edna Mall, Addis Ababa, Ethiopia',
    phone: '+251 911 234 567',
    secondaryPhone: '+251 116 789 012',
    email: 'contact@tarikshiro.com',
    hours: [
      { days: 'Monday – Friday', time: '10:00 AM – 10:30 PM' },
      { days: 'Saturday – Sunday', time: '09:00 AM – 11:00 PM' },
    ],
  },
};
