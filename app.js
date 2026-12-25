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
        if (el.id === 'cart-count' || el.classList.contains('cart-count') || el.classList.contains('badge')) {
            el.textContent = count;
            el.style.display = count > 0 ? 'inline-block' : 'none';
        }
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
    renderCartItems();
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

function renderShopProducts(filteredProducts) {
    const grid = document.getElementById('shop-grid');
    const countEl = document.getElementById('product-count');
    const emptyState = document.getElementById('shop-empty');
    if (!grid) return;

    if (countEl) countEl.textContent = `${filteredProducts.length} items found`;
    grid.innerHTML = '';

    if (filteredProducts.length === 0) {
        if (emptyState) emptyState.style.display = 'block';
        return;
    }
    if (emptyState) emptyState.style.display = 'none';

    filteredProducts.forEach(p => {
        const card = document.createElement('article');
        card.className = 'card reveal';
        card.innerHTML = `
            <div class="card-media" style="background: linear-gradient(135deg, var(--surface-2), var(--surface)); display:flex; align-items:center; justify-content:center; font-size:3rem; position:relative; min-height:180px;">
                <span>${p.emoji || '🥬'}</span>
                ${p.badge ? `<span class="badge" style="position:absolute; top:12px; left:12px;">${p.badge}</span>` : ''}
            </div>
            <div class="card-body">
                <span class="tag" style="font-size:0.75rem; text-transform:uppercase; letter-spacing:0.05em; color:var(--primary); font-weight:700;">${p.category}</span>
                <h3 style="font-size:1.1rem; margin:0.3rem 0;">${p.name}</h3>
                <p class="muted" style="font-size:0.9rem; line-height:1.5; margin-bottom:1rem;">${p.desc1} ${p.desc2}</p>
                <div class="card-foot" style="display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <span class="price" style="font-weight:700; font-size:1.1rem; color:var(--ink);">$${p.price.toFixed(2)}</span>
                        <span class="muted" style="font-size:0.8rem;"> / ${p.unit}</span>
                    </div>
                    <button class="btn btn-sm btn-primary add-to-cart-btn" data-id="${p.id}">Add to Cart</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    grid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            addToCart(btn.dataset.id);
        });
    });
}

function initShopFilters() {
    const searchInput = document.getElementById('shop-search');
    const categorySelect = document.getElementById('shop-category');
    const sortSelect = document.getElementById('shop-sort');
    if (!searchInput && !categorySelect) return;

    const urlParams = new URLSearchParams(window.location.search);
    const searchParam = urlParams.get('search') || '';
    const catParam = urlParams.get('category') || 'all';

    if (searchInput && searchParam) searchInput.value = searchParam;
    if (categorySelect && catParam) categorySelect.value = catParam;

    function filterAndSort() {
        if (typeof products === 'undefined') return;
        let result = [...products];

        const q = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const cat = categorySelect ? categorySelect.value : 'all';
        const sort = sortSelect ? sortSelect.value : 'featured';

        if (q) {
            result = result.filter(p => p.name.toLowerCase().includes(q) || p.desc1.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
        }

        if (cat && cat !== 'all') {
            result = result.filter(p => p.category.toLowerCase() === cat.toLowerCase());
        }

        if (sort === 'price-low') {
            result.sort((a, b) => a.price - b.price);
        } else if (sort === 'price-high') {
            result.sort((a, b) => b.price - a.price);
        } else if (sort === 'name') {
            result.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sort === 'rating') {
            result.sort((a, b) => b.rating - a.rating);
        }

        renderShopProducts(result);
    }

    if (searchInput) searchInput.addEventListener('input', filterAndSort);
    if (categorySelect) categorySelect.addEventListener('change', filterAndSort);
    if (sortSelect) sortSelect.addEventListener('change', filterAndSort);

    filterAndSort();
}

function renderFeaturedHome() {
    const grid = document.getElementById('featured-grid');
    if (!grid || typeof products === 'undefined') return;

    const featured = products.slice(0, 4);
    grid.innerHTML = '';
    featured.forEach(p => {
        const card = document.createElement('article');
        card.className = 'card reveal';
        card.innerHTML = `
            <div class="card-media" style="background: linear-gradient(135deg, var(--surface-2), var(--surface)); display:flex; align-items:center; justify-content:center; font-size:3rem; position:relative; min-height:180px;">
                <span>${p.emoji || '🥬'}</span>
                ${p.badge ? `<span class="badge" style="position:absolute; top:12px; left:12px;">${p.badge}</span>` : ''}
            </div>
            <div class="card-body">
                <span class="tag" style="font-size:0.75rem; text-transform:uppercase; letter-spacing:0.05em; color:var(--primary); font-weight:700;">${p.category}</span>
                <h3 style="font-size:1.1rem; margin:0.3rem 0;">${p.name}</h3>
                <p class="muted" style="font-size:0.9rem; line-height:1.5; margin-bottom:1rem;">${p.desc1} ${p.desc2}</p>
                <div class="card-foot" style="display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <span class="price" style="font-weight:700; font-size:1.1rem; color:var(--ink);">$${p.price.toFixed(2)}</span>
                        <span class="muted" style="font-size:0.8rem;"> / ${p.unit}</span>
                    </div>
                    <button class="btn btn-sm btn-primary add-to-cart-btn" data-id="${p.id}">Add to Cart</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    grid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            addToCart(btn.dataset.id);
        });
    });
}

// Single DOMContentLoaded Listener & Init Block
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();

    // Mobile Nav Toggle
    const navToggle = document.getElementById('nav-toggle') || document.querySelector('.nav-toggle');
    const navLinks = document.getElementById('nav-links') || document.querySelector('.nav-links');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('show');
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !expanded);
        });
    }

    // Search Toggle & Form handling
    const searchToggleBtn = document.getElementById('search-toggle-btn');
    let searchForm = document.querySelector('.search-form');
    let searchInput;
    if (!searchForm) {
        searchForm = document.createElement('form');
        searchForm.className = 'search-form';
        searchForm.innerHTML = `<div class="container" style="padding: 1rem; display:flex; gap:0.5rem; background:var(--surface); border-bottom:1px solid var(--surface-2);"><input type="text" class="field" id="global-search-input" placeholder="Search 24 farm-fresh products..." aria-label="Search products" style="flex:1;"/><button type="submit" class="btn btn-primary">Search</button></div>`;
        const header = document.querySelector('.site-header');
        if (header) header.insertAdjacentElement('afterend', searchForm);
        else document.body.insertBefore(searchForm, document.body.firstChild);
        searchInput = searchForm.querySelector('input');
    } else {
        searchInput = searchForm.querySelector('input');
    }

    if (searchToggleBtn && searchForm) {
        searchToggleBtn.addEventListener('click', (e) => {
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
                <a href="checkout.html" class="btn btn-primary" style="width:100%; text-align:center; display:block;">Proceed to Checkout</a>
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

    const cartToggleBtns = document.querySelectorAll('#cart-toggle-btn, #cart-btn');
    const closeCartBtn = document.getElementById('close-cart');

    function openCartDrawer() {
        renderCartItems();
        cartDrawer.classList.add('open');
        overlay.classList.add('open');
    }

    function closeCartDrawer() {
        cartDrawer.classList.remove('open');
        overlay.classList.remove('open');
    }

    cartToggleBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openCartDrawer();
        });
    });

    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartDrawer);
    if (overlay) overlay.addEventListener('click', closeCartDrawer);

    // Initialize page components
    renderFeaturedHome();
    initShopFilters();
    renderCartItems();

    // Contact Form Validation
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Thank you! Your message has been sent successfully.');
            contactForm.reset();
        });
    }

    // Checkout form handling
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        const summaryItems = document.getElementById('checkout-summary-items');
        const summaryTotal = document.getElementById('checkout-subtotal');
        const summaryGrandTotal = document.getElementById('checkout-grand-total');

        function renderCheckoutSummary() {
            if (!summaryItems) return;
            summaryItems.innerHTML = '';
            let subtotal = 0;
            cart.forEach(item => {
                subtotal += item.price * item.quantity;
                const row = document.createElement('div');
                row.style.cssText = 'display:flex; justify-content:space-between; margin-bottom:0.5rem; font-size:0.95rem;';
                row.innerHTML = `<span>${item.name} × ${item.quantity}</span><span>$${(item.price * item.quantity).toFixed(2)}</span>`;
                summaryItems.appendChild(row);
            });
            const deliveryFee = subtotal > 50 || subtotal === 0 ? 0 : 4.99;
            if (summaryTotal) summaryTotal.textContent = `$${subtotal.toFixed(2)}`;
            if (summaryGrandTotal) summaryGrandTotal.textContent = `$${(subtotal + deliveryFee).toFixed(2)}`;
        }
        renderCheckoutSummary();

        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (cart.length === 0) {
                showToast('Your cart is empty!');
                return;
            }
            cart = [];
            saveCart();
            const successModal = document.getElementById('order-success-modal') || document.createElement('div');
            successModal.id = 'order-success-modal';
            successModal.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); display:flex; align-items:center; justify-content:center; z-index:1000;';
            successModal.innerHTML = `
                <div style="background:var(--surface); padding:2.5rem; border-radius:16px; max-width:500px; width:90%; text-align:center;">
                    <div style="font-size:4rem; margin-bottom:1rem;">🎉</div>
                    <h2 style="margin-bottom:0.5rem; color:var(--ink);">Order Placed Successfully!</h2>
                    <p class="muted" style="margin-bottom:1.5rem;">Thank you for shopping with Fresh Basket. Your farm-fresh order #FB-${Math.floor(100000 + Math.random() * 900000)} is on its way!</p>
                    <a href="index.html" class="btn btn-primary">Return to Home</a>
                </div>
            `;
            if (!document.getElementById('order-success-modal')) document.body.appendChild(successModal);
        });
    }
});
