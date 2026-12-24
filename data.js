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

// Products
const products = [
  { id: '1', name: 'Organic Apples', price: 2.99, unit: 'lb', category: 'produce', rating: 4.8, description: 'Fresh, organic apples from local farms.' },
  { id: '2', name: 'Whole Milk', price: 3.49, unit: 'gallon', category: 'dairy-eggs', rating: 4.5, description: 'Fresh whole milk from local dairy farms.' },
  { id: '3', name: 'Sourdough Bread', price: 4.99, unit: 'loaf', category: 'bakery', rating: 4.7, description: 'Artisan sourdough bread baked daily.' },
  { id: '4', name: 'Organic Chicken', price: 8.99, unit: 'lb', category: 'frozen', rating: 4.6, description: 'Fresh organic chicken from local farms.' },
  { id: '5', name: 'Organic Bananas', price: 0.99, unit: 'lb', category: 'produce', rating: 4.9, description: 'Sweet and ripe organic bananas.' },
  { id: '6', name: 'Greek Yogurt', price: 4.99, unit: '16oz', category: 'dairy-eggs', rating: 4.7, description: 'Creamy Greek yogurt with live cultures.' },
  { id: '7', name: 'Whole Wheat Bread', price: 3.99, unit: 'loaf', category: 'bakery', rating: 4.6, description: 'Nutritious whole wheat bread.' },
  { id: '8', name: 'Organic Carrots', price: 1.99, unit: 'lb', category: 'produce', rating: 4.8, description: 'Fresh organic carrots.' },
  { id: '9', name: 'Organic Potatoes', price: 2.49, unit: 'lb', category: 'produce', rating: 4.7, description: 'Fresh organic potatoes.' },
  { id: '10', name: 'Eggs', price: 3.99, unit: 'dozen', category: 'dairy-eggs', rating: 4.6, description: 'Fresh farm eggs.' },
  { id: '11', name: 'Cheddar Cheese', price: 5.99, unit: 'lb', category: 'dairy-eggs', rating: 4.8, description: 'Aged cheddar cheese.' },
  { id: '12', name: 'Cinnamon Rolls', price: 3.99, unit: 'dozen', category: 'bakery', rating: 4.7, description: 'Freshly baked cinnamon rolls.' },
  { id: '13', name: 'Pasta', price: 1.99, unit: 'lb', category: 'pantry', rating: 4.6, description: 'High-quality pasta.' },
  { id: '14', name: 'Rice', price: 2.99, unit: 'lb', category: 'pantry', rating: 4.7, description: 'Long-grain rice.' },
  { id: '15', name: 'Coffee', price: 8.99, unit: 'lb', category: 'beverages', rating: 4.8, description: 'Freshly roasted coffee.' },
  { id: '16', name: 'Tea', price: 4.99, unit: 'lb', category: 'beverages', rating: 4.7, description: 'Assorted loose-leaf teas.' },
  { id: '17', name: 'Chips', price: 2.99, unit: 'bag', category: 'snacks', rating: 4.6, description: 'Crunchy potato chips.' },
  { id: '18', name: 'Cookies', price: 3.99, unit: 'box', category: 'snacks', rating: 4.7, description: 'Assorted cookies.' },
  { id: '19', name: 'Frozen Vegetables', price: 2.99, unit: 'lb', category: 'frozen', rating: 4.8, description: 'Fresh frozen vegetables.' },
  { id: '20', name: 'Ice Cream', price: 4.99, unit: 'pint', category: 'frozen', rating: 4.7, description: 'Creamy ice cream.' },
  { id: '21', name: 'Laundry Detergent', price: 9.99, unit: 'bottle', category: 'household', rating: 4.6, description: 'Effective laundry detergent.' },
  { id: '22', name: 'Dish Soap', price: 3.99, unit: 'bottle', category: 'household', rating: 4.7, description: 'Powerful dish soap.' },
  { id: '23', name: 'Paper Towels', price: 2.99, unit: 'roll', category: 'household', rating: 4.8, description: 'Strong paper towels.' },
  { id: '24', name: 'Toilet Paper', price: 4.99, unit: 'roll', category: 'household', rating: 4.7, description: 'Soft toilet paper.' }
];

// FAQs
const faqs = [
  { question: 'What are your store hours?', answer: 'Our store is open Monday through Saturday from 8:00 AM to 8:00 PM and Sunday from 9:00 AM to 7:00 PM.' },
  { question: 'Do you offer delivery?', answer: 'Yes, we offer delivery services. You can place an order online and choose a delivery time that suits you.' },
  { question: 'What payment methods do you accept?', answer: 'We accept cash, credit cards, debit cards, and mobile payments.' },
  { question: 'Do you have a loyalty program?', answer: 'Yes, we have a loyalty program where you can earn points on every purchase. You can redeem these points for discounts on future purchases.' }
];

// Testimonials
const testimonials = [
  { name: 'John Doe', text: 'Fresh Basket is my go-to grocery store. The quality of their products is outstanding, and the staff is always friendly and helpful.' },
  { name: 'Jane Smith', text: 'I love the convenience of their online ordering and delivery service. It has made grocery shopping so much easier for me.' },
  { name: 'Mike Johnson', text: 'The variety of products available at Fresh Basket is impressive. I can always find what I need, and the prices are very reasonable.' }
];

// Contact Info
const contactInfo = {
  address: '123 Main Street, Portland, OR 97201',
  phone: '(503) 123-4567',
  email: 'info@freshbasket.com',
  hours: 'Mon-Sat: 8:00 AM - 8:00 PM, Sun: 9:00 AM - 7:00 PM'
};

// Export data
window.FRESH_DATA = {
  departments,
  weeklyDeals,
  bestSellers,
  products,
  faqs,
  testimonials,
  contactInfo
};
