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

// Initialize app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}