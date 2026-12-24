// Fresh Basket Data

// Departments
const departments = [
  { id: 'produce', name: 'Produce', icon: '🍎' },
  { id: 'dairy-eggs', name: 'Dairy & Eggs', icon: '🥛' },
  { id: 'bakery', name: 'Bakery', icon: '🍞' },
  { id: 'pantry', name: 'Pantry', icon: '🥫' },
  { id: 'beverages', name: 'Beverages', icon: '🥤' },
  { id: 'snacks', name: 'Snacks', icon: '🍪' },
  { id: 'frozen', name: 'Frozen', icon: '🍦' },
  { id: 'household', name: 'Household', icon: '🧼' }
];

// Products
const products = [
  { id: '1', name: 'Organic Apples', price: 2.99, unit: 'lb', category: 'produce', rating: 4.8, description: 'Fresh, organic apples from local farms. Perfect for snacking or baking.' },
  { id: '2', name: 'Whole Milk', price: 3.49, unit: 'gallon', category: 'dairy-eggs', rating: 4.5, description: 'Fresh whole milk from local dairy farms. Great for cooking and drinking.' },
  { id: '3', name: 'Sourdough Bread', price: 4.99, unit: 'loaf', category: 'bakery', rating: 4.7, description: 'Artisan sourdough bread baked daily. Perfect for sandwiches or toast.' },
  { id: '4', name: 'Organic Chicken', price: 8.99, unit: 'lb', category: 'frozen', rating: 4.6, description: 'Fresh organic chicken from local farms. Great for grilling or roasting.' },
  { id: '5', name: 'Organic Bananas', price: 0.99, unit: 'lb', category: 'produce', rating: 4.9, description: 'Sweet and ripe organic bananas. Perfect for snacking or baking.' },
  { id: '6', name: 'Greek Yogurt', price: 4.99, unit: '16oz', category: 'dairy-eggs', rating: 4.7, description: 'Creamy Greek yogurt with live cultures. Great for breakfast or snacks.' },
  { id: '7', name: 'Whole Wheat Bread', price: 3.99, unit: 'loaf', category: 'bakery', rating: 4.6, description: 'Nutritious whole wheat bread. Perfect for sandwiches or toast.' },
  { id: '8', name: 'Organic Carrots', price: 1.99, unit: 'lb', category: 'produce', rating: 4.8, description: 'Fresh organic carrots. Great for snacking or cooking.' },
  { id: '9', name: 'Organic Spinach', price: 2.49, unit: 'lb', category: 'produce', rating: 4.7, description: 'Fresh organic spinach. Perfect for salads or cooking.' },
  { id: '10', name: 'Eggs', price: 3.99, unit: 'dozen', category: 'dairy-eggs', rating: 4.6, description: 'Fresh eggs from local farms. Great for breakfast or baking.' },
  { id: '11', name: 'Cheddar Cheese', price: 4.99, unit: 'lb', category: 'dairy-eggs', rating: 4.5, description: 'Fresh cheddar cheese from local dairy farms. Perfect for sandwiches or snacks.' },
  { id: '12', name: 'Cinnamon Rolls', price: 3.99, unit: 'each', category: 'bakery', rating: 4.8, description: 'Freshly baked cinnamon rolls. Great for breakfast or snacks.' },
  { id: '13', name: 'Organic Blueberries', price: 3.99, unit: 'lb', category: 'produce', rating: 4.9, description: 'Fresh organic blueberries. Perfect for snacking or baking.' },
  { id: '14', name: 'Almond Milk', price: 3.49, unit: 'gallon', category: 'dairy-eggs', rating: 4.7, description: 'Fresh almond milk. Great for cooking and drinking.' },
  { id: '15', name: 'Chocolate Chip Cookies', price: 2.99, unit: 'dozen', category: 'bakery', rating: 4.6, description: 'Freshly baked chocolate chip cookies. Perfect for snacks.' },
  { id: '16', name: 'Organic Strawberries', price: 3.99, unit: 'lb', category: 'produce', rating: 4.8, description: 'Fresh organic strawberries. Great for snacking or baking.' },
  { id: '17', name: 'Cottage Cheese', price: 3.99, unit: '16oz', category: 'dairy-eggs', rating: 4.7, description: 'Fresh cottage cheese. Perfect for breakfast or snacks.' },
  { id: '18', name: 'Pumpkin Bread', price: 3.99, unit: 'loaf', category: 'bakery', rating: 4.6, description: 'Freshly baked pumpkin bread. Great for breakfast or snacks.' },
  { id: '19', name: 'Organic Bell Peppers', price: 2.49, unit: 'lb', category: 'produce', rating: 4.7, description: 'Fresh organic bell peppers. Perfect for cooking or snacking.' },
  { id: '20', name: 'Butter', price: 4.99, unit: 'lb', category: 'dairy-eggs', rating: 4.6, description: 'Fresh butter from local dairy farms. Great for cooking or baking.' },
  { id: '21', name: 'Banana Bread', price: 3.99, unit: 'loaf', category: 'bakery', rating: 4.8, description: 'Freshly baked banana bread. Perfect for breakfast or snacks.' },
  { id: '22', name: 'Organic Grapes', price: 3.99, unit: 'lb', category: 'produce', rating: 4.9, description: 'Fresh organic grapes. Great for snacking or baking.' },
  { id: '23', name: 'Yogurt', price: 3.49, unit: '32oz', category: 'dairy-eggs', rating: 4.7, description: 'Fresh yogurt with live cultures. Perfect for breakfast or snacks.' },
  { id: '24', name: 'Apple Pie', price: 4.99, unit: 'each', category: 'bakery', rating: 4.6, description: 'Freshly baked apple pie. Great for breakfast or snacks.' }
];

// Weekly Deals
const weeklyDeals = [
  { id: '1', name: 'Organic Apples', price: 2.99, unit: 'lb', category: 'produce', rating: 4.8, description: 'Fresh, organic apples from local farms.' },
  { id: '2', name: 'Whole Milk', price: 3.49, unit: 'gallon', category: 'dairy-eggs', rating: 4.5, description: 'Fresh whole milk from local dairy farms.' },
  { id: '3', name: 'Sourdough Bread', price: 4.99, unit: 'loaf', category: 'bakery', rating: 4.7, description: 'Artisan sourdough bread baked daily.' },
  { id: '4', name: 'Organic Chicken', price: 8.99, unit: 'lb', category: 'frozen', rating: 4.6, description: 'Fresh organic chicken from local farms.' }
];

// Best Sellers
const bestSellers = [
  { id: '5', name: 'Organic Bananas', price: 0.99, unit: 'lb', category: 'produce', rating: 4.9, description: 'Sweet and ripe organic bananas.' },
  { id: '6', name: 'Greek Yogurt', price: 4.99, unit: '16oz', category: 'dairy-eggs', rating: 4.7, description: 'Creamy Greek yogurt with live cultures.' },
  { id: '7', name: 'Whole Wheat Bread', price: 3.99, unit: 'loaf', category: 'bakery', rating: 4.6, description: 'Nutritious whole wheat bread.' },
  { id: '8', name: 'Organic Carrots', price: 1.99, unit: 'lb', category: 'produce', rating: 4.8, description: 'Fresh organic carrots.' }
];

// FAQs
const faqs = [
  { question: 'What are your store hours?', answer: 'Our store is open Monday through Saturday from 8:00 AM to 8:00 PM and Sunday from 9:00 AM to 7:00 PM.' },
  { question: 'Do you offer delivery?', answer: 'Yes, we offer delivery services. You can place an order online and choose the delivery option at checkout.' },
  { question: 'What payment methods do you accept?', answer: 'We accept cash, credit cards, debit cards, and mobile payment apps like Apple Pay and Google Pay.' },
  { question: 'Do you have a loyalty program?', answer: 'Yes, we have a loyalty program. You can earn points with every purchase and redeem them for discounts on future purchases.' }
];

// Testimonials
const testimonials = [
  { name: 'John Doe', text: 'I love shopping at Fresh Basket. The produce is always fresh and the staff is very friendly.' },
  { name: 'Jane Smith', text: 'Fresh Basket is my go-to grocery store. I appreciate their commitment to fresh, local products.' },
  { name: 'Michael Johnson', text: 'I have been a customer of Fresh Basket for years. They never disappoint with their quality products and excellent service.' }
];

// Team
const team = [
  { name: 'Sarah Williams', role: 'Store Manager', bio: 'Sarah has been with Fresh Basket for over 10 years. She is passionate about providing the best shopping experience for our customers.' },
  { name: 'David Brown', role: 'Assistant Manager', bio: 'David joined Fresh Basket 5 years ago. He is dedicated to ensuring our customers find everything they need and love our products.' },
  { name: 'Emily Davis', role: 'Customer Service Representative', bio: 'Emily has been with Fresh Basket for 3 years. She is committed to helping customers with any questions or concerns they may have.' }
];

// Store Information
const storeInfo = {
  address: '123 Main Street, Portland, OR 97201',
  hours: 'Monday-Saturday: 8:00 AM - 8:00 PM, Sunday: 9:00 AM - 7:00 PM',
  phone: '(503) 123-4567',
  email: 'info@freshbasket.com'
};

// Expose data to window
window.FRESH_DATA = {
  departments,
  products,
  weeklyDeals,
  bestSellers,
  faqs,
  testimonials,
  team,
  storeInfo
};
