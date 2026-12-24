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
            <div class="cart-total">
                <p>Subtotal: <span id="cart-subtotal">$0.00</span></p>
            </div>
            <div class="cart-actions">
                <a href="checkout.html" class="btn btn-primary">Checkout</a>
                <button class="btn btn-ghost" id="continue-shopping">Continue Shopping</button>
            </div>
        </div>
    `;
    document.body.appendChild(cartDrawer);
    
    // Create quick view modal
    quickViewModal.className = 'modal';
    quickViewModal.innerHTML = `
        <div class="modal-content">
            <button class="icon-btn" aria-label="Close quick view">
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
    toastContainer.className = 'toast';
    toastContainer.innerHTML = '<p id="toast-message"></p>';
    document.body.appendChild(toastContainer);
}

// Initialize app
function initApp() {
    initUI();
    
    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navLinks.classList.toggle('show');
        this.setAttribute('aria-expanded', navLinks.classList.contains('show'));
    });
    
    // Search button
    searchBtn.addEventListener('click', function() {
        searchForm.classList.toggle('show');
        searchInput.focus();
    });
    
    // Cart button
    cartBtn.addEventListener('click', function() {
        cartDrawer.classList.toggle('show');
        document.getElementById('overlay').classList.toggle('show');
    });
    
    // Close cart drawer
    const closeCartBtn = document.querySelector('#cart-drawer .icon-btn');
    closeCartBtn.addEventListener('click', function() {
        cartDrawer.classList.remove('show');
        document.getElementById('overlay').classList.remove('show');
    });
    
    // Continue shopping button
    const continueShoppingBtn = document.getElementById('continue-shopping');
    continueShoppingBtn.addEventListener('click', function() {
        cartDrawer.classList.remove('show');
        document.getElementById('overlay').classList.remove('show');
    });
    
    // Close cart drawer when clicking on overlay
    document.getElementById('overlay').addEventListener('click', function() {
        cartDrawer.classList.remove('show');
        this.classList.remove('show');
    });
}

// Shop Page Functions

// DOM Elements for Shop Page
const filterChips = document.querySelectorAll('.filter-chips .tag');
const priceRange = document.getElementById('price-range');
const priceValue = document.getElementById('price-value');
const sortSelect = document.getElementById('sort');

// Event Listeners for Shop Page
filterChips.forEach(chip => {
    chip.addEventListener('click', function() {
        filterChips.forEach(c => c.classList.remove('active'));
        this.classList.add('active');
        filterProducts();
    });
});

priceRange.addEventListener('input', function() {
    priceValue.textContent = `$${this.value}+`;
    filterProducts();
});

sortSelect.addEventListener('change', filterProducts);

// Filter and Sort Products
function filterProducts() {
    const activeFilter = document.querySelector('.filter-chips .tag.active').dataset.filter;
    const priceMax = parseInt(priceRange.value);
    const sortValue = sortSelect.value;
    
    let filteredProducts = products.filter(product => {
        const matchesFilter = activeFilter === 'all' || product.category === activeFilter;
        const matchesPrice = product.price <= priceMax;
        return matchesFilter && matchesPrice;
    });
    
    // Sort products
    filteredProducts.sort((a, b) => {
        switch(sortValue) {
            case 'name-asc': return a.name.localeCompare(b.name);
            case 'name-desc': return b.name.localeCompare(a.name);
            case 'price-asc': return a.price - b.price;
            case 'price-desc': return b.price - a.price;
            case 'rating': return b.rating - a.rating;
            default: return 0;
        }
    });
    
    renderProductCards(filteredProducts);
}

// Initialize Shop Page
function initShop() {
    // Initial render of all products
    renderProductCards(products);
}

// Cart Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartBadge() {
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
    cartBadge.textContent = itemCount;
    cartBadge.style.display = itemCount > 0 ? 'block' : 'none';
}

function addToCart(productId, quantity = 1) {
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        const product = products.find(p => p.id === productId);
        cart.push({ ...product, quantity });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    showToast(`${quantity} item${quantity > 1 ? 's' : ''} added to cart`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    showToast('Item removed from cart');
}

function updateCartItemQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartBadge();
        }
    }
}

function showToast(message) {
    const toastMessage = document.getElementById('toast-message');
    toastMessage.textContent = message;
    toastContainer.classList.add('show');
    
    setTimeout(() => {
        toastContainer.classList.remove('show');
    }, 3000);
}

// Initialize app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Call init functions
initUI();
initShop();
updateCartBadge();
