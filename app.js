// Fresh Basket App - 10/10 Standard

// Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const searchBtn = document.querySelector('.nav-actions .icon-btn:nth-child(1)');
    const cartBtn = document.querySelector('.nav-actions .icon-btn:nth-child(2)');
    let cartBadge = document.querySelector('.badge');
    
    if (!cartBadge) {
        cartBadge = document.createElement('span');
        cartBadge.className = 'badge';
        if (cartBtn) cartBtn.appendChild(cartBadge);
    }

    // Create search overlay/bar if needed
    let searchForm = document.querySelector('.search-form');
    let searchInput;
    if (!searchForm) {
        searchForm = document.createElement('form');
        searchForm.className = 'search-form';
        searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.placeholder = 'Search 24 farm-fresh products...';
        searchInput.setAttribute('aria-label', 'Search products');
        searchForm.appendChild(searchInput);
        document.body.appendChild(searchForm);
    } else {
        searchInput = searchForm.querySelector('input');
    }

    // Create cart drawer if not present
    let cartDrawer = document.getElementById('cart-drawer');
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

    // Create overlay if not present
    let overlay = document.getElementById('overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'overlay';
        overlay.className = 'overlay';
        document.body.appendChild(overlay);
    }

    // Create Toast Container
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.className = 'toast';
        toastContainer.innerHTML = '<p id="toast-message"></p>';
        document.body.appendChild(toastContainer);
    }

    // Navigation Toggle
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('show');
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !expanded);
        });
    }

    // Search Toggle
    if (searchBtn && searchForm) {
        searchBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            searchForm.classList.toggle('show');
            if (searchForm.classList.contains('show') && searchInput) {
                searchInput.focus();
            }
        });
    }

    // Cart Toggle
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
                if (searchForm) searchForm.classList.remove('show');
            });
        }
    });

    // Setup Shop Grid if present
    const shopGrid = document.getElementById('shop-product-grid');
    if (shopGrid && typeof products !== 'undefined') {
        const filterChips = document.querySelectorAll('.filter-chips .tag, .department-filter');
        const priceRange = document.getElementById('price-range');
        const priceValue = document.getElementById('price-value');
        const sortSelect = document.getElementById('sort');

        function renderShop() {
            const activeChip = document.querySelector('.filter-chips .tag.active, .department-filter.active');
            const activeFilter = activeChip ? (activeChip.dataset.filter || activeChip.dataset.department || 'all') : 'all';
            const maxPrice = priceRange ? parseInt(priceRange.value) : 50;
            const sortVal = sortSelect ? sortSelect.value : 'featured';

            let filtered = products.filter(p => {
                const matchCat = activeFilter === 'all' || p.category === activeFilter;
                const matchPrice = p.price <= maxPrice;
                return matchCat && matchPrice;
            });

            if (searchInput && searchInput.value.trim() !== '') {
                const q = searchInput.value.toLowerCase();
                filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
            }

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
                    <div class="card-media">
                        <span class="badge" style="position:absolute; top:1rem; right:1rem;">${p.rating} ★</span>
                        <div style="background: linear-gradient(135deg, var(--surface-2), #e2ede5); height: 180px; display: flex; align-items: center; justify-content: center; font-size: 3.5rem;">
                            ${getEmojiForCategory(p.category)}
                        </div>
                    </div>
                    <div class="card-body">
                        <span class="tag" style="font-size: 0.75rem; text-transform: uppercase; margin-bottom: 0.5rem; display: inline-block;">${p.category}</span>
                        <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem;">${p.name}</h3>
                        <p class="muted" style="font-size: 0.9rem; line-height: 1.4; margin-bottom: 1rem;">${p.description}</p>
                    </div>
                    <div class="card-foot" style="display: flex; align-items: center; justify-content: space-between; padding: 1rem; border-top: 1px solid var(--surface-2);">
                        <div>
                            <span style="font-weight: 700; font-size: 1.2rem; color: var(--primary);">$${p.price.toFixed(2)}</span>
                            <span class="muted" style="font-size: 0.8rem;"> / ${p.unit || 'each'}</span>
                        </div>
                        <button class="btn btn-primary btn-sm add-to-cart-btn" data-id="${p.id}">Add to Cart</button>
                    </div>
                `;
                shopGrid.appendChild(card);
            });

            // Attach add to cart listeners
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

        if (priceRange) {
            priceRange.addEventListener('input', () => {
                if (priceValue) priceValue.textContent = `$${priceRange.value}`;
                renderShop();
            });
        }

        if (sortSelect) {
            sortSelect.addEventListener('change', renderShop);
        }

        if (searchInput) {
            searchInput.addEventListener('input', renderShop);
        }

        renderShop();
    }

    // Setup Home / Featured grids if present
    const featuredGrid = document.getElementById('featured-products-grid');
    if (featuredGrid && typeof products !== 'undefined') {
        featuredGrid.innerHTML = '';
        products.slice(0, 8).forEach(p => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="card-media" style="position:relative;">
                    <div style="background: linear-gradient(135deg, var(--surface-2), #e2ede5); height: 160px; display: flex; align-items: center; justify-content: center; font-size: 3rem;">
                        ${getEmojiForCategory(p.category)}
                    </div>
                </div>
                <div class="card-body">
                    <h3 style="font-size: 1rem; margin-bottom: 0.25rem;">${p.name}</h3>
                    <p class="muted" style="font-size: 0.85rem; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">${p.description}</p>
                </div>
                <div class="card-foot" style="display:flex; justify-content:space-between; align-items:center; padding:0.75rem 1rem; border-top:1px solid var(--surface-2);">
                    <span style="font-weight:700; color:var(--primary);">$${p.price.toFixed(2)}</span>
                    <button class="btn btn-primary btn-sm add-to-cart-btn" data-id="${p.id}">Add</button>
                </div>
            `;
            featuredGrid.appendChild(card);
        });

        featuredGrid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                addToCart(btn.dataset.id);
            });
        });
    }

    updateCartBadge();
});

function getEmojiForCategory(cat) {
    switch(cat) {
        case 'produce': return '🍎';
        case 'dairy-eggs': return '🥛';
        case 'bakery': return '🍞';
        case 'meat': return '🥩';
        case 'pantry': return '🥫';
        case 'beverages': return '🥤';
        case 'snacks': return '🍪';
        case 'frozen': return '🍦';
        default: return '🛒';
    }
}

function updateCartBadge() {
    const badge = document.querySelector('.badge');
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? 'inline-block' : 'none';
    }
}

function addToCart(id) {
    const p = products.find(item => item.id === id);
    if (!p) return;
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...p, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    showToast(`Added ${p.name} to your basket!`);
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
        const row = document.createElement('div');
        row.className = 'cart-item';
        row.style.cssText = 'display:flex; gap:1rem; align-items:center; padding: 1rem 0; border-bottom: 1px solid var(--surface-2);';
        row.innerHTML = `
            <div style="font-size:2rem; background:var(--surface-2); width:50px; height:50px; display:flex; align-items:center; justify-content:center; border-radius:8px;">${getEmojiForCategory(item.category)}</div>
            <div style="flex:1;">
                <h4 style="font-size:0.95rem; margin-bottom:0.2rem;">${item.name}</h4>
                <p style="font-weight:600; color:var(--primary); font-size:0.9rem;">$${item.price.toFixed(2)}</p>
            </div>
            <div style="display:flex; align-items:center; gap:0.5rem;">
                <button class="btn btn-ghost btn-sm dec-btn" data-id="${item.id}">-</button>
                <span style="font-weight:600; font-size:0.9rem;">${item.quantity}</span>
                <button class="btn btn-ghost btn-sm inc-btn" data-id="${item.id}">+</button>
            </div>
        `;
        container.appendChild(row);
    });

    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;

    container.querySelectorAll('.inc-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = cart.find(i => i.id === btn.dataset.id);
            if (item) {
                item.quantity += 1;
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartBadge();
                renderCartItems();
            }
        });
    });

    container.querySelectorAll('.dec-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = cart.find(i => i.id === btn.dataset.id);
            if (item) {
                item.quantity -= 1;
                if (item.quantity <= 0) {
                    cart = cart.filter(i => i.id !== btn.dataset.id);
                }
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartBadge();
                renderCartItems();
            }
        });
    });
}

function showToast(msg) {
    const toast = document.getElementById('toast-container');
    const msgEl = document.getElementById('toast-message');
    if (!toast || !msgEl) return;
    msgEl.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}


// Checkout Page Logic
if (document.getElementById('checkout-form')) {
    const checkoutForm = document.getElementById('checkout-form');
    const orderItems = document.getElementById('order-items');
    const subtotalEl = document.getElementById('subtotal');
    const shippingEl = document.getElementById('shipping');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');
    const placeOrderBtn = document.getElementById('place-order');

    // Render order items
    function renderOrderItems() {
        orderItems.innerHTML = '';
        let subtotal = 0;

        cart.forEach(item => {
            const product = products.find(p => p.id === item.id);
            if (product) {
                const itemTotal = product.price * item.quantity;
                subtotal += itemTotal;

                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${product.name}</td>
                    <td>$${product.price.toFixed(2)}</td>
                    <td>${item.quantity}</td>
                    <td>$${itemTotal.toFixed(2)}</td>
                `;
                orderItems.appendChild(row);
            }
        });

        // Update totals
        const shipping = 5.00;
        const tax = subtotal * 0.08;
        const total = subtotal + shipping + tax;

        subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
        shippingEl.textContent = `$${shipping.toFixed(2)}`;
        taxEl.textContent = `$${tax.toFixed(2)}`;
        totalEl.textContent = `$${total.toFixed(2)}`;
    }

    // Place order
    function placeOrder(event) {
        event.preventDefault();

        if (cart.length === 0) {
            showToast('Your cart is empty!');
            return;
        }

        // Validate form
        if (!checkoutForm.checkValidity()) {
            showToast('Please fill in all required fields.');
            return;
        }

        // Simulate order placement
        showToast('Order placed successfully!');
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartBadge();
        renderOrderItems();
        checkoutForm.reset();
    }

    // Event listeners
    placeOrderBtn.addEventListener('click', placeOrder);

    // Initial render
    renderOrderItems();
}
