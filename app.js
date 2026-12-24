// Fresh Basket App

// DOM Elements
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const searchBtn = document.querySelector('.nav-actions .icon-btn:nth-child(1)');
const cartBtn = document.querySelector('.nav-actions .icon-btn:nth-child(2)');
const cartBadge = document.querySelector('.badge');
const searchInput = document.createElement('input');
const searchForm = document.createElement('form');
const cartDrawer = document.createElement('div');
const quickViewModal = document.createElement('div');
const toastContainer = document.createElement('div');

// Initialize UI
function initUI() {
    // Create search form
    searchForm.className = 'search-form';
    searchInput.type = 'text';
    searchInput.placeholder = 'Search products...';
    searchInput.ariaLabel = 'Search products';
    searchForm.appendChild(searchInput);
    document.body.appendChild(searchForm);
    
    // Create cart drawer
    cartDrawer.className = 'drawer';
    cartDrawer.innerHTML = `
        <div class="drawer-head">
            <h2>Your Cart</h2>
            <button class="icon-btn" aria-label="Close cart">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>
        <div class="drawer-body">
            <div class="cart-items"></div>
            <div class="cart-empty">Your cart is empty</div>
        </div>
        <div class="drawer-foot">
            <div class="cart-subtotal">
                <span>Subtotal:</span>
                <span class="subtotal-amount">$0.00</span>
            </div>
            <div class="cart-actions">
                <a href="checkout.html" class="btn btn-primary">Checkout</a>
                <button class="btn btn-ghost">Continue Shopping</button>
            </div>
        </div>
    `;
    document.body.appendChild(cartDrawer);
    
    // Create quick view modal
    quickViewModal.className = 'modal';
    quickViewModal.innerHTML = `
        <div class="modal-content">
            <button class="icon-btn" aria-label="Close modal">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <div class="quick-view-content"></div>
        </div>
    `;
    document.body.appendChild(quickViewModal);
    
    // Create toast container
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
}

// Event Listeners
function bindEvents() {
    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
    
    // Search button
    searchBtn.addEventListener('click', () => {
        searchForm.classList.toggle('active');
        if (searchForm.classList.contains('active')) {
            searchInput.focus();
        }
    });
    
    // Cart button
    cartBtn.addEventListener('click', () => {
        cartDrawer.classList.toggle('active');
        updateCartUI();
    });
    
    // Close cart drawer
    cartDrawer.querySelector('.icon-btn').addEventListener('click', () => {
        cartDrawer.classList.remove('active');
    });
    
    // Close modal
    quickViewModal.querySelector('.icon-btn').addEventListener('click', () => {
        quickViewModal.classList.remove('active');
    });
    
    // Search form submission
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
            window.location.href = `shop.html?search=${encodeURIComponent(searchTerm)}`;
        }
    });
    
    // Initialize cart from localStorage
function initCart() {
    const savedCart = localStorage.getItem('freshBasketCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartBadge();
        updateCartUI();
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('freshBasketCart', JSON.stringify(cart));
}

// Update cart badge
function updateCartBadge() {
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
    cartBadge.textContent = itemCount;
}

// Add to cart
function addToCart(productId) {
    const product = window.FRESH_DATA.products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartBadge();
    updateCartUI();
    showToast(`${product.name} added to cart`);
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartBadge();
    updateCartUI();
    showToast('Item removed from cart');
}

// Update quantity
function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveCart();
        updateCartUI();
    }
}

// Update cart UI
function updateCartUI() {
    const cartItemsContainer = cartDrawer.querySelector('.cart-items');
    const cartEmpty = cartDrawer.querySelector('.cart-empty');
    const subtotalAmount = cartDrawer.querySelector('.subtotal-amount');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '';
        cartEmpty.style.display = 'block';
        subtotalAmount.textContent = '$0.00';
        return;
    }
    
    cartEmpty.style.display = 'none';
    cartItemsContainer.innerHTML = cart.map(item => {
        const totalPrice = (item.price * item.quantity).toFixed(2);
        return `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p class="price">$${item.price.toFixed(2)} / ${item.unit}</p>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-control">
                        <button class="btn btn-sm" aria-label="Decrease quantity">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="btn btn-sm" aria-label="Increase quantity">+</button>
                    </div>
                    <button class="btn btn-ghost btn-sm" aria-label="Remove from cart">Remove</button>
                </div>
                <div class="cart-item-total">$${totalPrice}</div>
            </div>
        `;
    }).join('');
    
    // Calculate subtotal
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    subtotalAmount.textContent = `$${subtotal.toFixed(2)}`;
    
    // Add event listeners to quantity controls
    cartItemsContainer.querySelectorAll('.quantity-control').forEach(control => {
        const itemId = control.closest('.cart-item').dataset.id;
        const decreaseBtn = control.querySelector('button:first-child');
        const increaseBtn = control.querySelector('button:last-child');
        
        decreaseBtn.addEventListener('click', () => {
            const quantitySpan = control.querySelector('.quantity');
            let quantity = parseInt(quantitySpan.textContent);
            quantity = Math.max(1, quantity - 1);
            quantitySpan.textContent = quantity;
            updateQuantity(itemId, quantity);
        });
        
        increaseBtn.addEventListener('click', () => {
            const quantitySpan = control.querySelector('.quantity');
            let quantity = parseInt(quantitySpan.textContent);
            quantity += 1;
            quantitySpan.textContent = quantity;
            updateQuantity(itemId, quantity);
        });
    });
    
    // Add event listeners to remove buttons
    cartItemsContainer.querySelectorAll('.btn-ghost').forEach(button => {
        const itemId = button.closest('.cart-item').dataset.id;
        button.addEventListener('click', () => {
            removeFromCart(itemId);
        });
    });
}

// Show toast message
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Initialize scroll reveal
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    revealElements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize app
function initApp() {
    initUI();
    bindEvents();
    initCart();
    initScrollReveal();
}

// Run when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

    initCart();
    
    // Scroll reveal
    initScrollReveal();
}

// Cart Management
let cart = [];

function initCart() {
    const savedCart = localStorage.getItem('freshBasketCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartBadge();
    }
}

function saveCart() {
    localStorage.setItem('freshBasketCart', JSON.stringify(cart));
}

function updateCartBadge() {
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
    cartBadge.textContent = itemCount;
}

function addToCart(productId) {
    const product = window.FRESH_DATA.products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartBadge();
    showToast(`${product.name} added to cart`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartBadge();
    updateCartUI();
}

function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveCart();
        updateCartUI();
    }
}

function updateCartUI() {
    const cartItemsContainer = cartDrawer.querySelector('.cart-items');
    const cartEmpty = cartDrawer.querySelector('.cart-empty');
    const subtotalAmount = cartDrawer.querySelector('.subtotal-amount');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '';
        cartEmpty.style.display = 'block';
        subtotalAmount.textContent = '$0.00';
        return;
    }
    
    cartEmpty.style.display = 'none';
    cartItemsContainer.innerHTML = cart.map(item => {
        const totalPrice = (item.price * item.quantity).toFixed(2);
        return `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p class="price">$${item.price.toFixed(2)} / ${item.unit}</p>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-control">
                        <button class="btn btn-sm" aria-label="Decrease quantity">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="btn btn-sm" aria-label="Increase quantity">+</button>
                    </div>
                    <button class="btn btn-ghost btn-sm" aria-label="Remove from cart">Remove</button>
                </div>
                <div class="cart-item-total">$${totalPrice}</div>
            </div>
        `;
    }).join('');
    
    // Calculate subtotal
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    subtotalAmount.textContent = `$${subtotal.toFixed(2)}`;
    
    // Add event listeners to quantity controls
    cartItemsContainer.querySelectorAll('.quantity-control').forEach(control => {
        const itemId = control.closest('.cart-item').dataset.id;
        const decreaseBtn = control.querySelector('button:first-child');
        const increaseBtn = control.querySelector('button:last-child');
        
        decreaseBtn.addEventListener('click', () => {
            const quantitySpan = control.querySelector('.quantity');
            let quantity = parseInt(quantitySpan.textContent);
            quantity = Math.max(1, quantity - 1);
            quantitySpan.textContent = quantity;
            updateQuantity(itemId, quantity);
        });
        
        increaseBtn.addEventListener('click', () => {
            const quantitySpan = control.querySelector('.quantity');
            let quantity = parseInt(quantitySpan.textContent);
            quantity += 1;
            quantitySpan.textContent = quantity;
            updateQuantity(itemId, quantity);
        });
    });
    
    // Add event listeners to remove buttons
    cartItemsContainer.querySelectorAll('.btn-ghost').forEach(btn => {
        btn.addEventListener('click', () => {
            const itemId = btn.closest('.cart-item').dataset.id;
            removeFromCart(itemId);
        });
    });
}

// Toast Notifications
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    
    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Scroll Reveal
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    revealElements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize App
function initApp() {
    initUI();
    bindEvents();
}

// Run when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}


// Contact form submission
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        if (this.checkValidity()) {
            showToast('Message sent successfully!');
            this.reset();
        }
    });
}

// Newsletter form submission
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        if (this.checkValidity()) {
            showToast('Thank you for subscribing!');
            this.reset();
        }
    });
}

// Checkout form submission
const checkoutForm = document.getElementById('checkout-form');
if (checkoutForm) {
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();
        if (this.checkValidity()) {
            showToast('Order placed successfully!');
            localStorage.removeItem('cart');
            window.location.href = 'index.html';
        }
    });
}

// Load cart from localStorage
function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartBadge = document.querySelector('.badge');
    const cartDrawerBody = document.querySelector('#cart-drawer .drawer-body');
    const cartDrawerTotal = document.querySelector('#cart-drawer .cart-total span:last-child');

    if (cart.length === 0) {
        cartBadge.textContent = '0';
        cartDrawerBody.innerHTML = '<p>Your cart is empty.</p>';
        cartDrawerTotal.textContent = '$0.00';
    } else {
        let totalItems = 0;
        let subtotal = 0;
        let cartHTML = '';

        cart.forEach(item => {
            totalItems += item.quantity;
            subtotal += item.price * item.quantity;
            cartHTML += `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>Quantity: ${item.quantity}</p>
                        <p>Price: $${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <button class="btn btn-sm btn-ghost" onclick="removeFromCart('${item.id}')">Remove</button>
                </div>
            `;
        });

        cartBadge.textContent = totalItems;
        cartDrawerBody.innerHTML = cartHTML;
        cartDrawerTotal.textContent = `$${subtotal.toFixed(2)}`;
    }
}

// Remove item from cart
function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    showToast('Item removed from cart');
}

// Show toast message
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.querySelector('p').textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Initialize the app
function init() {
    // Load cart
    loadCart();

    // Mobile menu toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }

    // Cart drawer toggle
    const cartButton = document.querySelector('.nav-actions .icon-btn[aria-label="Cart"]');
    const cartDrawer = document.getElementById('cart-drawer');
    const closeCartButton = document.querySelector('#cart-drawer .icon-btn[aria-label="Close cart"]');

    if (cartButton && cartDrawer && closeCartButton) {
        cartButton.addEventListener('click', function() {
            cartDrawer.classList.add('active');
        });

        closeCartButton.addEventListener('click', function() {
            cartDrawer.classList.remove('active');
        });
    }

    // Scroll reveal animation
    const revealElements = document.querySelectorAll('.reveal');
    const revealCallback = function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.1
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

// DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', init);