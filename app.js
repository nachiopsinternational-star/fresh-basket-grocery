// Fresh Basket App - 10/10 Standard

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function showToast(message) {
    let toast = document.getElementById('toast-container');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast-container';
        toast.className = 'toast';
        toast.innerHTML = '<p id="toast-message"></p>';
        document.body.appendChild(toast);
    }
    const msgEl = toast.querySelector('p') || toast;
    msgEl.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function updateCartBadge() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.badge, .cart-count').forEach(el => {
        el.textContent = count;
        el.style.display = count > 0 ? 'inline-block' : 'none';
    });
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
}

function addToCart(productId, qty = 1) {
    if (typeof products === 'undefined') return;
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += qty;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            unit: product.unit || 'each',
            category: product.category,
            quantity: qty
        });
    }
    saveCart();
    showToast(`Added ${product.name} to your basket!`);
}

function renderCartItems() {
    const container = document.querySelector('.cart-items');
    const emptyState = document.querySelector('.cart-empty');
    const subtotalEl = document.getElementById('cart-subtotal');
    if (!container) return;

    container.innerHTML = '';
    if (cart.length === 0) {
        if (emptyState) emptyState.style.display = 'block';
        if (subtotalEl) subtotalEl.textContent = '$0.00';
        return;
    }
    if (emptyState) emptyState.style.display = 'none';

    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.style.cssText = 'display:flex; justify-content:space-between; align-items:center; padding: 1rem 0; border-bottom: 1px solid var(--surface-2);';
        itemEl.innerHTML = `
            <div>
                <h4 style="font-size:0.95rem; margin-bottom:0.2rem; color:var(--ink);">${item.name}</h4>
                <p class="muted" style="font-size:0.85rem;">$${item.price.toFixed(2)} / ${item.unit}</p>
            </div>
            <div style="display:flex; align-items:center; gap:0.5rem;">
                <button class="btn btn-sm btn-ghost qty-dec" data-id="${item.id}">-</button>
                <span style="font-weight:600; min-width:1.5rem; text-align:center;">${item.quantity}</span>
                <button class="btn btn-sm btn-ghost qty-inc" data-id="${item.id}">+</button>
                <button class="btn btn-sm btn-ghost remove-item" data-id="${item.id}" style="color:#dc2626; margin-left:0.5rem;">×</button>
            </div>
        `;
        container.appendChild(itemEl);
    });

    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;

    // Cart item listeners
    container.querySelectorAll('.qty-inc').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = cart.find(i => i.id === btn.dataset.id);
            if (item) { item.quantity++; saveCart(); renderCartItems(); }
        });
    });
    container.querySelectorAll('.qty-dec').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = cart.find(i => i.id === btn.dataset.id);
            if (item) {
                item.quantity--;
                if (item.quantity <= 0) {
                    cart = cart.filter(i => i.id !== btn.dataset.id);
                }
                saveCart();
                renderCartItems();
            }
        });
    });
    container.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', () => {
            cart = cart.filter(i => i.id !== btn.dataset.id);
            saveCart();
            renderCartItems();
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();

    // Mobile Nav Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('show');
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !expanded);
        });
    }

    // Search Overlay & Input
    const searchBtn = document.querySelector('.nav-actions .icon-btn:nth-child(1)');
    let searchForm = document.querySelector('.search-form');
    let searchInput;
    if (!searchForm) {
        searchForm = document.createElement('form');
        searchForm.className = 'search-form';
        searchForm.innerHTML = `<div class="container" style="padding: 1rem; display:flex; gap:0.5rem;"><input type="text" class="field" placeholder="Search 24 farm-fresh products..." aria-label="Search products" style="flex:1;"/><button type="submit" class="btn btn-primary">Search</button></div>`;
        document.body.insertBefore(searchForm, document.body.firstChild);
        searchInput = searchForm.querySelector('input');
    } else {
        searchInput = searchForm.querySelector('input');
    }

    if (searchBtn && searchForm) {
        searchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            searchForm.classList.toggle('show');
            if (searchForm.classList.contains('show') && searchInput) searchInput.focus();
        });
    }

    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = searchInput ? searchInput.value.trim() : '';
        if (q) {
            window.location.href = `shop.html?search=${encodeURIComponent(q)}`;
        }
    });

    // Cart Drawer setup
    let cartDrawer = document.getElementById('cart-drawer');
    let overlay = document.getElementById('overlay');
    if (!cartDrawer) {
        cartDrawer = document.createElement('div');
        cartDrawer.id = 'cart-drawer';
        cartDrawer.className = 'drawer';
        cartDrawer.innerHTML = `
            <div class="drawer-head">
                <h2>Your Grocery Cart</h2>
                <button class="icon-btn" id="close-cart" aria-label="Close cart">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
            </div>
            <div class="drawer-body">
                <div class="cart-items"></div>
                <div class="cart-empty" style="display:none; text-align:center; padding: 3rem 1rem;">
                    <p style="font-size: 3rem; margin-bottom: 1rem;">🧺</p>
                    <p style="font-weight:600; color:var(--ink);">Your basket is empty</p>
                    <p class="muted" style="font-size:0.9rem; margin-bottom:1.5rem;">Add farm-fresh produce and artisanal goods to get started.</p>
                    <a href="shop.html" class="btn btn-primary btn-sm">Explore Shop</a>
                </div>
            </div>
            <div class="drawer-foot">
                <div class="cart-total" style="display:flex; justify-content:space-between; margin-bottom:1rem; font-weight:700;">
                    <span>Subtotal:</span>
                    <span id="cart-subtotal">$0.00</span>
                </div>
                <div class="cart-actions" style="display:flex; gap:0.5rem;">
                    <a href="checkout.html" class="btn btn-primary" style="flex:1; text-align:center;">Proceed to Checkout</a>
                    <button class="btn btn-ghost" id="continue-shopping">Continue</button>
                </div>
            </div>
        `;
        document.body.appendChild(cartDrawer);
    }

    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'overlay';
        overlay.className = 'overlay';
        document.body.appendChild(overlay);
    }

    const cartBtn = document.querySelector('.nav-actions .icon-btn:nth-child(2)');
    if (cartBtn && cartDrawer && overlay) {
        cartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            cartDrawer.classList.add('show');
            overlay.classList.add('show');
            renderCartItems();
        });
    }

    const closeCartBtn = document.getElementById('close-cart');
    const continueShoppingBtn = document.getElementById('continue-shopping');
    [closeCartBtn, continueShoppingBtn, overlay].forEach(el => {
        if (el) {
            el.addEventListener('click', () => {
                cartDrawer.classList.remove('show');
                overlay.classList.remove('show');
            });
        }
    });

    // Setup Shop Page Grid if present
    const shopGrid = document.getElementById('shop-product-grid');
    if (shopGrid && typeof products !== 'undefined') {
        const filterChips = document.querySelectorAll('.filter-chips .tag, .department-filter');
        const priceRange = document.getElementById('price-range');
        const priceValue = document.getElementById('price-value');
        const sortSelect = document.getElementById('sort');

        // Check URL for initial search query
        const urlParams = new URLSearchParams(window.location.search);
        const urlSearch = urlParams.get('search');
        const urlCat = urlParams.get('category');
        if (urlSearch && searchInput) {
            searchInput.value = urlSearch;
        }

        if (urlCat) {
            filterChips.forEach(c => {
                if (c.dataset.filter === urlCat || c.dataset.department === urlCat) {
                    filterChips.forEach(x => x.classList.remove('active'));
                    c.classList.add('active');
                }
            });
        }

        function renderShop() {
            const activeChip = document.querySelector('.filter-chips .tag.active, .department-filter.active');
            const activeFilter = activeChip ? (activeChip.dataset.filter || activeChip.dataset.department || 'all') : 'all';
            const maxPrice = priceRange ? parseInt(priceRange.value) : 50;
            if (priceValue) priceValue.textContent = `$${maxPrice}`;
            const sortVal = sortSelect ? sortSelect.value : 'featured';
            const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

            let filtered = products.filter(p => {
                const matchCat = activeFilter === 'all' || p.category === activeFilter;
                const matchPrice = p.price <= maxPrice;
                const matchSearch = !query || p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
                return matchCat && matchPrice && matchSearch;
            });

            filtered.sort((a, b) => {
                if (sortVal === 'price-asc') return a.price - b.price;
                if (sortVal === 'price-desc') return b.price - a.price;
                if (sortVal === 'name-asc') return a.name.localeCompare(b.name);
                if (sortVal === 'rating') return b.rating - a.rating;
                return 0;
            });

            shopGrid.innerHTML = '';
            if (filtered.length === 0) {
                shopGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 4rem;"><p style="font-size: 2rem;">🔍</p><h3>No products found</h3><p class="muted">Try adjusting your filters or search query.</p></div>';
                return;
            }

            filtered.forEach(p => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
                    <div class="card-media" style="background: linear-gradient(135deg, var(--surface-2), var(--bg)); display:flex; align-items:center; justify-content:center; padding: 2rem; position:relative;">
                        <span class="badge" style="position:absolute; top:1rem; left:1rem;">${p.category}</span>
                        <span style="font-size: 3.5rem;">${p.image === 'apple' ? '🍏' : p.image === 'avocado' ? '🥑' : p.image === 'bread' ? '🍞' : p.image === 'milk' ? '🥛' : p.image === 'steak' ? '🥩' : p.image === 'coffee' ? '☕' : '🛒'}</span>
                    </div>
                    <div class="card-body">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
                            <span class="rating">⭐ ${p.rating}</span>
                            <span class="price" style="font-weight:700; color:var(--primary);">$${p.price.toFixed(2)} / ${p.unit}</span>
                        </div>
                        <h3 style="font-size:1.1rem; margin-bottom:0.5rem; color:var(--ink);">${p.name}</h3>
                        <p class="muted" style="font-size:0.9rem; line-height:1.5; margin-bottom:1rem;">${p.description}</p>
                        <button class="btn btn-primary btn-sm add-to-cart-btn" data-id="${p.id}" style="width:100%;">Add to Basket</button>
                    </div>
                `;
                shopGrid.appendChild(card);
            });

            shopGrid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    addToCart(btn.dataset.id);
                });
            });
        }

        filterChips.forEach(chip => {
            chip.addEventListener('click', (e) => {
                e.preventDefault();
                filterChips.forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                renderShop();
            });
        });

        if (priceRange) priceRange.addEventListener('input', renderShop);
        if (sortSelect) sortSelect.addEventListener('change', renderShop);
        if (searchInput) searchInput.addEventListener('input', renderShop);

        renderShop();
    }

    // Global Add to Cart buttons on index or other pages
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        if (!btn.dataset.listenerAttached) {
            btn.dataset.listenerAttached = 'true';
            btn.addEventListener('click', () => {
                if (btn.dataset.id) addToCart(btn.dataset.id);
            });
        }
    });
});

// Contact Form Handler
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate form
        if (!this.checkValidity()) {
            this.reportValidity();
            return;
        }

        // Show success toast
        showToast('Thank you for your message! We will get back to you soon.');

        // Reset form
        this.reset();
    });
}

// FAQ Accordion
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            const isExpanded = question.getAttribute('aria-expanded') === 'true';
            question.setAttribute('aria-expanded', !isExpanded);
            item.classList.toggle('active');
        });
    });
}

// Initialize contact page features
function initContactPage() {
    initContactForm();
    initFAQAccordion();
}

// Add to existing init function
function init() {
    // Existing initialization code...
    initContactPage();
}


function renderOrderSummary() {
    const orderItems = document.getElementById('order-items');
    orderItems.innerHTML = '';
    let subtotal = 0;

    cart.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.name}</td>
            <td>$${item.price.toFixed(2)}</td>
            <td>${item.quantity}</td>
            <td>$${(item.price * item.quantity).toFixed(2)}</td>
        `;
        orderItems.appendChild(row);
        subtotal += item.price * item.quantity;
    });

    const tax = subtotal * 0.1;
    const total = subtotal + tax + 5;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

function placeOrder() {
    const form = document.getElementById('checkout-form');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const orderNumber = Math.floor(Math.random() * 1000000);
    const email = document.getElementById('shipping-email').value;
    const deliveryDate = document.getElementById('delivery-date').value;

    document.getElementById('order-number').textContent = orderNumber;
    document.getElementById('customer-email').textContent = email;
    document.getElementById('delivery-date-confirm').textContent = deliveryDate;

    document.querySelector('.section').style.display = 'none';
    document.getElementById('order-success').style.display = 'block';

    cart = [];
    saveCart();
}

function initCheckout() {
    renderOrderSummary();
    document.getElementById('place-order').addEventListener('click', placeOrder);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCheckout);
} else {
    initCheckout();
}