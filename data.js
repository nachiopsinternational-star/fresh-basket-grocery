// Fresh Basket Data - 10/10 Standard

const departments = [
  { id: 'produce', name: 'Produce', icon: '🍎', description: 'Farm-fresh organic fruits and crisp vegetables delivered daily.' },
  { id: 'dairy-eggs', name: 'Dairy & Eggs', icon: '🥛', description: 'Wholesome milk, artisanal cheeses, and pasture-raised eggs.' },
  { id: 'bakery', name: 'Bakery', icon: '🍞', description: 'Freshly baked artisan breads, pastries, and sweet treats.' },
  { id: 'meat', name: 'Meat & Seafood', icon: '🥩', description: 'Responsibly sourced premium cuts and fresh catch of the day.' },
  { id: 'pantry', name: 'Pantry', icon: '🥫', description: 'Essential grains, oils, organic spices, and gourmet sauces.' },
  { id: 'beverages', name: 'Beverages', icon: '🥤', description: 'Cold-pressed juices, craft sodas, and organic roasted coffees.' },
  { id: 'snacks', name: 'Snacks', icon: '🍪', description: 'Wholesome munchies, artisan crackers, and delicious treats.' },
  { id: 'frozen', name: 'Frozen', icon: '🍦', description: 'Quick family meals, organic frozen berries, and craft gelato.' }
];

const products = [
  {
    id: 'prod-1',
    name: 'Crisp Honeycrisp Apples',
    category: 'produce',
    price: 2.99,
    unit: 'lb',
    rating: 4.9,
    image: 'apple',
    description: 'Hand-picked from orchards in the Hood River Valley, featuring a perfect balance of crisp sweetness and tartness. Ideal for midday snacking, lunchbox treats, or baking into autumn crisps.'
  },
  {
    id: 'prod-2',
    name: 'Organic Hass Avocados',
    category: 'produce',
    price: 4.99,
    unit: '4-pack',
    rating: 4.8,
    image: 'avocado',
    description: 'Creamy, rich-textured organic avocados sourced sustainably from family farms in California. Packed with healthy fats, they make magnificent guacamole or artisan toast toppings.'
  },
  {
    id: 'prod-3',
    name: 'Baby Spinach & Kale Mix',
    category: 'produce',
    price: 3.49,
    unit: '5oz tub',
    rating: 4.7,
    image: 'greens',
    description: 'Pre-washed tender baby greens harvested at dawn for ultimate nutrient retention. Toss with olive oil and lemon or toss into your morning power smoothie.'
  },
  {
    id: 'prod-4',
    name: 'Ripe Vine Tomatoes',
    category: 'produce',
    price: 2.49,
    unit: 'lb',
    rating: 4.6,
    image: 'tomato',
    description: 'Sun-ripened on the vine for deep, aromatic flavor and natural juiciness. Perfect for slicing onto gourmet burgers or simmering into a rustic Italian marinara.'
  },
  {
    id: 'prod-5',
    name: 'Pasture-Raised Whole Milk',
    category: 'dairy-eggs',
    price: 3.89,
    unit: 'gallon',
    rating: 4.9,
    image: 'milk',
    description: 'Creamy whole milk bottled directly from grass-fed local dairy herds with no artificial hormones. Enjoy an ice-cold glass or froth it seamlessly for your morning latte.'
  },
  {
    id: 'prod-6',
    name: 'Artisan Sharp Cheddar',
    category: 'dairy-eggs',
    price: 5.49,
    unit: '8oz block',
    rating: 4.8,
    image: 'cheese',
    description: 'Aged for over 18 months in stone cellars to develop a rich, complex, and delightfully crumbly texture. Melts gorgeously over artisan burgers or pairs wonderfully with green apples.'
  },
  {
    id: 'prod-7',
    name: 'Free-Range Organic Eggs',
    category: 'dairy-eggs',
    price: 4.99,
    unit: 'dozen',
    rating: 4.9,
    image: 'eggs',
    description: 'Collected daily from pasture-raised hens roaming freely on lush green clover pastures. Deep golden yolks deliver unmatched richness for baking and weekend scrambles.'
  },
  {
    id: 'prod-8',
    name: 'Greek Whole Milk Yogurt',
    category: 'dairy-eggs',
    price: 4.29,
    unit: '32oz',
    rating: 4.7,
    image: 'yogurt',
    description: 'Strain-processed the traditional way to achieve a luxuriously thick consistency loaded with live probiotics. Stir in local wildflower honey and toasted walnuts for breakfast.'
  },
  {
    id: 'prod-9',
    name: 'Rustic Sourdough Boule',
    category: 'bakery',
    price: 4.99,
    unit: 'loaf',
    rating: 5.0,
    image: 'bread',
    description: 'Fermented slowly over 36 hours using our signature wild starter to create a blistered crust and airy crumb. Delicious toasted with salted butter or paired with savory soups.'
  },
  {
    id: 'prod-10',
    name: 'All-Butter Croissants',
    category: 'bakery',
    price: 3.99,
    unit: '2-pack',
    rating: 4.8,
    image: 'croissant',
    description: 'Laminated with European-style cultured butter by our master bakers every morning. Each flaky, golden bite melts instantly on your tongue.'
  },
  {
    id: 'prod-11',
    name: 'Cinnamon Pecan Sticky Buns',
    category: 'bakery',
    price: 4.50,
    unit: '2-pack',
    rating: 4.9,
    image: 'buns',
    description: 'Soft brioche dough swirled with Saigon cinnamon and drenched in buttery brown sugar pecan glaze. A decadent weekend treat that warms the soul.'
  },
  {
    id: 'prod-12',
    name: 'Sprouted Grain Multiseed Loaf',
    category: 'bakery',
    price: 5.29,
    unit: 'loaf',
    rating: 4.6,
    image: 'multiseed',
    description: 'Packed with organic sprouted wheat, nutrient-rich flax, chia, and sunflower seeds. Provides long-lasting energy and robust nutty flavor for wholesome sandwiches.'
  },
  {
    id: 'prod-13',
    name: 'Grass-Fed Ribeye Steak',
    category: 'meat',
    price: 14.99,
    unit: '12oz cut',
    rating: 4.9,
    image: 'steak',
    description: 'Expertly marbled pasture-raised beef sourced from trusted regional ranchers. Exceptional tenderness and robust beefy flavor when seared in a cast-iron skillet.'
  },
  {
    id: 'prod-14',
    name: 'Wild Alaskan Sockeye Salmon',
    category: 'meat',
    price: 12.99,
    unit: 'lb',
    rating: 4.9,
    image: 'salmon',
    description: 'Vibrant wild-caught salmon fillets brimming with heart-healthy omega-3 fatty acids. Grill with fresh dill and lemon or bake with a honey-garlic glaze.'
  },
  {
    id: 'prod-15',
    name: 'Organic Herb Chicken Breast',
    category: 'meat',
    price: 8.99,
    unit: 'lb',
    rating: 4.7,
    image: 'chicken',
    description: 'Tender, hormone-free boneless chicken breasts marinated in extra virgin olive oil and rosemary. Quick-cooking and versatile for salads, fajitas, or healthy grain bowls.'
  },
  {
    id: 'prod-16',
    name: 'Heritage Pork Breakfast Sausage',
    category: 'meat',
    price: 6.49,
    unit: '1lb pack',
    rating: 4.8,
    image: 'sausage',
    description: 'Crafted from pasture-raised heritage pork seasoned with aromatic sage and cracked black pepper. Elevates any morning skillet or breakfast sandwich.'
  },
  {
    id: 'prod-17',
    name: 'Cold-Pressed Valencia Orange Juice',
    category: 'beverages',
    price: 4.99,
    unit: '52oz',
    rating: 4.9,
    image: 'oj',
    description: 'Squeezed fresh from sun-ripened Florida Valencia oranges with zero added sugars or concentrates. Delivers a bright, vitamin-packed burst of morning sunshine.'
  },
  {
    id: 'prod-18',
    name: 'Artisan Cold Brew Coffee',
    category: 'beverages',
    price: 3.99,
    unit: '16oz bottle',
    rating: 4.8,
    image: 'coffee',
    description: 'Steeped for 18 hours in cold spring water using single-origin Ethiopian coffee beans. Smooth, low-acidity refreshment with delicate notes of dark chocolate and berries.'
  },
  {
    id: 'prod-19',
    name: 'Sparkling Botanical Lemonade',
    category: 'beverages',
    price: 2.79,
    unit: '12oz can',
    rating: 4.7,
    image: 'lemonade',
    description: 'Crafted with Sicilian lemons, pure cane sugar, and a delicate hint of organic lavender blossom. Crisp, effervescent, and delightfully refreshing on warm afternoons.'
  },
  {
    id: 'prod-20',
    name: 'Organic Kombucha Berry Hibiscus',
    category: 'beverages',
    price: 3.49,
    unit: '16oz bottle',
    rating: 4.6,
    image: 'kombucha',
    description: 'Fermented live culture tea infused with organic tart raspberries and fragrant hibiscus flowers. Supports healthy digestion with a tangy, sparkling kick.'
  },
  {
    id: 'prod-21',
    name: 'Stone-Ground Sea Salt Pita Chips',
    category: 'snacks',
    price: 3.79,
    unit: '8oz bag',
    rating: 4.7,
    image: 'chips',
    description: 'Bavarian sea salt dusted over crispy oven-baked pita triangles made from scratch. The ultimate crunch for dipping into fresh hummus, guacamole, or spinach dip.'
  },
  {
    id: 'prod-22',
    name: 'Dark Chocolate Sea Salt Almonds',
    category: 'snacks',
    price: 4.99,
    unit: '6oz pouch',
    rating: 4.9,
    image: 'almonds',
    description: 'California almonds dry-roasted and enrobed in velvety 72% dark chocolate with a pinch of flaky sea salt. An exquisite balance of sweet and savory indulgence.'
  },
  {
    id: 'prod-23',
    name: 'Organic Berry Granola Clusters',
    category: 'snacks',
    price: 5.49,
    unit: '12oz bag',
    rating: 4.8,
    image: 'granola',
    description: 'Oven-baked whole grain oats tumbled with wild blueberries, pumpkin seeds, and pure maple syrup. Crunchy and sustaining for yogurt parfaits or trail snacking.'
  },
  {
    id: 'prod-24',
    name: 'Artisanal Gelato Madagascar Vanilla',
    category: 'frozen',
    price: 6.99,
    unit: 'pint',
    rating: 4.9,
    image: 'gelato',
    description: 'Slow-churned Italian-style gelato featuring aromatic organic Madagascar vanilla bean specks. Silky smooth and rich for topping warm fruit cobblers.'
  }
];

const weeklyDeals = [
  products[0], // Crisp Honeycrisp Apples
  products[4], // Pasture-Raised Whole Milk
  products[8], // Rustic Sourdough Boule
  products[13] // Wild Alaskan Sockeye Salmon
];

const bestSellers = [
  products[1], // Organic Hass Avocados
  products[6], // Free-Range Organic Eggs
  products[9], // All-Butter Croissants
  products[17] // Artisan Cold Brew Coffee
];

const recipes = [
  {
    id: 'rec-1',
    title: 'Farm-Fresh Avocado Toast with Poached Egg',
    prepTime: '15 mins',
    difficulty: 'Easy',
    image: 'avocado-toast',
    description: 'Start your morning right with thick-cut sourdough, creamy mashed Hass avocados, and a perfectly runny pasture-raised egg.',
    ingredients: ['Rustic Sourdough Boule', 'Organic Hass Avocados', 'Free-Range Organic Eggs', 'Baby Spinach & Kale Mix', 'Extra Virgin Olive Oil']
  },
  {
    id: 'rec-2',
    title: 'Wild Sockeye Salmon with Lemon Herb Slaw',
    prepTime: '25 mins',
    difficulty: 'Medium',
    image: 'salmon-dish',
    description: 'Pan-seared wild Alaskan salmon served atop a crisp, zesty bed of baby greens and organic carrots.',
    ingredients: ['Wild Alaskan Sockeye Salmon', 'Baby Spinach & Kale Mix', 'Ripe Vine Tomatoes', 'Cold-Pressed Valencia Orange Juice']
  },
  {
    id: 'rec-3',
    title: 'Berry Granola Yogurt Breakfast Bowl',
    prepTime: '5 mins',
    difficulty: 'Easy',
    image: 'bowl',
    description: 'Layer probiotic Greek yogurt with crunchy berry granola clusters and fresh seasonal fruit for a vibrant morning boost.',
    ingredients: ['Greek Whole Milk Yogurt', 'Organic Berry Granola Clusters', 'Crisp Honeycrisp Apples', 'Sparkling Botanical Lemonade']
  }
];

const testimonials = [
  {
    id: 'test-1',
    name: 'Clara Jenkins',
    role: 'Local Chef & Food Blogger',
    avatar: '👩‍🍳',
    rating: 5,
    comment: 'Fresh Basket is my absolute secret weapon. The produce is so remarkably crisp and flavorful that it elevates every single dish I create in my kitchen.'
  },
  {
    id: 'test-2',
    name: 'Marcus Vance',
    role: 'Busy Father of Three',
    avatar: '👨‍👧‍👦',
    rating: 5,
    comment: 'Ordering online takes two minutes and delivery is always on time with produce chilled to perfection. The quality beats traditional supermarkets hands down.'
  },
  {
    id: 'test-3',
    name: 'Elena Rostova',
    role: 'Nutritionist & Wellness Coach',
    avatar: '🥗',
    rating: 5,
    comment: 'I love their commitment to local, pasture-raised, and organic goods. Knowing exactly where my food comes from gives me total peace of mind.'
  }
];

const faqs = [
  {
    question: 'How does Fresh Basket delivery work?',
    answer: 'We deliver fresh groceries right to your doorstep within your chosen 2-hour window. Our delivery vans feature climate-controlled compartments to ensure your perishables stay pristine and cold.'
  },
  {
    question: 'Where do you source your produce and meats?',
    answer: 'We partner directly with certified organic family farms, sustainable fisheries, and artisan bakeries within a 100-mile radius of our store locations to guarantee peak freshness.'
  },
  {
    question: 'What is your freshness guarantee?',
    answer: 'If you are ever unsatisfied with the quality of any item in your order, simply let us know within 48 hours through our app or customer service line for an instant refund or replacement.'
  },
  {
    question: 'Can I modify or add to my order after placing it?',
    answer: 'Yes! You can add or remove items from your active order up to 3 hours before your scheduled delivery window directly through your account dashboard.'
  }
];

const storeInfo = {
  name: 'Fresh Basket Grocery',
  address: '482 Hawthorne Blvd, Portland, OR 97214',
  phone: '(503) 555-FARM',
  email: 'hello@freshbasketgrocer.com',
  hours: 'Mon-Sun: 7:00 AM - 9:00 PM'
};
