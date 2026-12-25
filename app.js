// Fresh Basket App - shared cart, catalog, filters, checkout and forms.

const CART_KEY = 'fresh_basket_cart_v1';

function readCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
        if (!Array.isArray(saved)) return [];
        return saved
            .filter(item => item && typeof item.id === 'string' && Number(item.quantity) > 0)
            .map(item => ({
                id: item.id,
                name: String(item.name || 'Product'),
                price: Number(item.price) || 0,
                unit: String(item.unit || 'each'),
                category: String(item.category || ''),
                quantity: Math.max(1, Math.floor(Number(item.quantity) || 1))
            }));
    } catch (_) {
        return [];
    }
}

let cart = readCart();

function saveCart() {
    try {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (_) {
        // Storage can be unavailable in private mode; keep the in-memory cart.
    }
    updateCartBadge();
}

function formatMoney(value) {
    return '$' + (Number(value) || 0).toFixed(2);
}

function showToast(message) {
    let toast = document.getElementById('fb-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'fb-toast';
        toast.className = 'toast';
        toast.setAttribute('role', 'status');
        toast.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:200;max-width:min(92vw,420px);text-align:center;';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.display = 'block';
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => {
        toast.style.display = 'none';
    }, 3200);
}

function updateCartBadge() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('#cart-count, .cart-count, #cart-toggle .badge, #cart-toggle-btn .badge, #cart-btn .badge').forEach(el => {
        el.textContent = String(count);
    });
}

function categoryEmoji(category) {
    const icons = {
        'produce': '🍎',
        'dairy-eggs': '🥛',
        'bakery': '🍞',
        'meat': '🥩',
        'pantry': '🥫',
        'beverages': '🥤',
        'snacks': '🍪',
        'frozen': '❄️'
    };
    return icons[category] || '🧺';
}

function productEmoji(product) {
    const icons = {
        apple: '🍏', avocado: '🥑', greens: '🥬', tomato: '🍅',
        milk: '🥛', cheese: '🧀', eggs: '🥚', yogurt: '🥣',
        bread: '🍞', croissant: '🥐', buns: '🧁', multiseed: '🍞',
        steak: '🥩', salmon: '🐟', chicken: '🍗', sausage: '🌭',
        oj: '🍊', coffee: '☕', lemonade: '🍋', kombucha: '🫖',
        oil: '🫒', salt: '🧂', balsamic: '🍇', honey: '🍯'
    };
    return icons[product.image] || categoryEmoji(product.category);
}

function productCard(product) {
    const card = document.createElement('article');
    card.className = 'card reveal';
    card.innerHTML = `
        <div class="card-media" aria-hidden="true">
            <span class="badge" style="position:absolute;top:12px;left:12px;">${product.category}</span>
            <span style="font-size:3.2rem;">${productEmoji(product)}</span>
        </div>
        <div class="card-body">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:.5rem;">
                <span class="rating" aria-label="Rated ${product.rating} out of 5">★ ${product.rating.toFixed(1)}</span>
                <span class="price">${formatMoney(product.price)}<span class="muted" style="font-size:.8rem;font-weight:500;"> / ${product.unit}</span></span>
            </div>
            <h3>${product.name}</h3>
            <p>${product.description || ''}</p>
            <div class="card-foot">
                <button class="btn btn-primary btn-sm add-to-cart-btn" type="button" data-id="${product.id}">Add to Basket</button>
            </div>
        </div>
    `;
    return card;
}

function addToCart(productId, quantity) {
    const qty = Math.max(1, Math.floor(Number(quantity) || 1));
    if (typeof products === 'undefined') return;
    const product = products.find(item => item.id === productId);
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
    showToast('Added ' + product.name + ' to your basket.');
}

function ensureCartDrawer() {
    let drawer = document.getElementById('cart-drawer');
    if (!drawer) {
        drawer = document.createElement('aside');
        drawer.id = 'cart-drawer';
        drawer.className = 'drawer';
        drawer.setAttribute('aria-label', 'Shopping cart');
        drawer.innerHTML = `
            <div class="drawer-head">
                <h2 style="margin:0;font-size:1.25rem;">Your Grocery Basket</h2>
                <button class="icon-btn" id="close-cart" aria-label="Close cart" type="button">✕</button>
            </div>
            <div class="drawer-body">
                <div class="cart-items"></div>
            </div>
            <div class="drawer-foot">
                <div style="display:flex;justify-content:space-between;font-weight:700;">
                    <span>Subtotal:</span>
                    <span id="cart-subtotal">$0.00</span>
                </div>
                <a href="checkout.html" class="btn btn-primary btn-block">Proceed to Checkout</a>
            </div>
        `;
        document.body.appendChild(drawer);
    }
    const list = drawer.querySelector('.cart-items, #cart-items');
    if (list) list.classList.add('cart-items');
    if (!document.getElementById('cart-subtotal')) {
        const subtotal = document.createElement('span');
        subtotal.id = 'cart-subtotal';
        subtotal.textContent = '$0.00';
        const foot = drawer.querySelector('.drawer-foot') || drawer;
        foot.appendChild(subtotal);
    }
    let overlay = document.getElementById('overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'overlay';
        overlay.className = 'overlay';
        document.body.appendChild(overlay);
    }
    return drawer;
}

function openCartDrawer() {
    const drawer = ensureCartDrawer();
    const overlay = document.getElementById('overlay');
    renderCartItems();
    drawer.classList.add('is-open');
    if (overlay) overlay.classList.add('is-open');
}

function closeCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('overlay');
    if (drawer) drawer.classList.remove('is-open');
    if (overlay) overlay.classList.remove('is-open');
}

function renderCartItems() {
    const drawer = document.getElementById('cart-drawer');
    if (!drawer) return;
    const container = drawer.querySelector('.cart-items, #cart-items');
    const subtotalEl = drawer.querySelector('#cart-subtotal');
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    if (subtotalEl) subtotalEl.textContent = formatMoney(subtotal);
    if (!container) return;
    if (cart.length === 0) {
        container.innerHTML = '<div class="empty"><p style="font-size:2.2rem;margin:0 0 .5rem;">🧺</p><p style="margin:0 0 .75rem;"><strong>Your basket is empty.</strong></p><p class="muted" style="margin:0 0 1rem;">Add farm-fresh favorites to get started.</p><a href="shop.html" class="btn btn-primary btn-sm">Browse the shop</a></div>';
        return;
    }
    container.innerHTML = '';
    cart.forEach(item => {
        const row = document.createElement('div');
        row.className = 'cart-item';
        row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:.75rem;padding:.85rem 0;border-bottom:1px solid var(--line);';
        row.innerHTML = `
            <div>
                <strong style="display:block;">${item.name}</strong>
                <span class="muted" style="font-size:.85rem;">${formatMoney(item.price)} / ${item.unit}</span>
            </div>
            <div style="display:flex;align-items:center;gap:.4rem;">
                <button class="btn btn-ghost btn-sm qty-dec" type="button" data-id="${item.id}" aria-label="Decrease ${item.name} quantity">−</button>
                <span style="min-width:1.25rem;text-align:center;">${item.quantity}</span>
                <button class="btn btn-ghost btn-sm qty-inc" type="button" data-id="${item.id}" aria-label="Increase ${item.name} quantity">+</button>
                <button class="btn btn-ghost btn-sm remove-item" type="button" data-id="${item.id}" aria-label="Remove ${item.name}">✕</button>
            </div>
        `;
        container.appendChild(row);
    });
    container.querySelectorAll('.qty-inc').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = cart.find(entry => entry.id === btn.dataset.id);
            if (!item) return;
            item.quantity += 1;
            saveCart();
            renderCartItems();
            renderCheckout();
        });
    });
    container.querySelectorAll('.qty-dec').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = cart.find(entry => entry.id === btn.dataset.id);
            if (!item) return;
            item.quantity -= 1;
            if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== btn.dataset.id);
            saveCart();
            renderCartItems();
            renderCheckout();
        });
    });
    container.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', () => {
            cart = cart.filter(entry => entry.id !== btn.dataset.id);
            saveCart();
            renderCartItems();
            renderCheckout();
            showToast('Item removed from your basket.');
        });
    });
}

function renderFeaturedHome() {
    const grid = document.getElementById('featured-grid');
    if (!grid || typeof products === 'undefined') return;
    grid.innerHTML = '';
    products.slice(0, 8).forEach(product => grid.appendChild(productCard(product)));
    grid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', () => addToCart(btn.dataset.id));
    });
}

function renderDepartments() {
    const grid = document.getElementById('departments-grid');
    if (!grid || typeof departments === 'undefined') return;
    grid.innerHTML = '';
    departments.forEach(department => {
        const link = document.createElement('a');
        link.className = 'card';
        link.href = 'shop.html?category=' + encodeURIComponent(department.id);
        link.innerHTML = `
            <div class="card-body">
                <div class="icon-badge" aria-hidden="true" style="font-size:1.4rem;">${department.icon}</div>
                <h3>${department.name}</h3>
                <p>${department.description}</p>
            </div>
        `;
        grid.appendChild(link);
    });
}

function initShopFilters() {
    const grid = document.getElementById('product-grid');
    if (!grid || typeof products === 'undefined') return;
    const chips = Array.from(document.querySelectorAll('#filter-chips .tag'));
    const searchInput = document.getElementById('shop-search');
    const categorySelect = document.getElementById('shop-category');
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');
    const sortSelect = document.getElementById('sort');
    const emptyState = document.getElementById('no-results');
    const countEl = document.getElementById('product-count');
    const resetBtn = document.getElementById('reset-filters');

    const params = new URLSearchParams(window.location.search);
    const urlSearch = params.get('search') || '';
    const urlCategory = params.get('category') || '';
    if (searchInput && urlSearch) searchInput.value = urlSearch;
    if (categorySelect && urlCategory) categorySelect.value = urlCategory;
    if (urlCategory) {
        chips.forEach(chip => {
            const active = chip.dataset.filter === urlCategory;
            chip.classList.toggle('is-active', active);
            chip.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
    } else {
        chips.forEach(chip => {
            const active = chip.dataset.filter === 'all';
            chip.classList.toggle('is-active', active);
            chip.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
    }

    function activeFilter() {
        const selected = chips.find(chip => chip.classList.contains('is-active'));
        return selected ? selected.dataset.filter || 'all' : 'all';
    }

    function filterAndSort() {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const category = categorySelect ? categorySelect.value : activeFilter();
        const sort = sortSelect ? sortSelect.value : 'featured';
        const maxPrice = priceRange ? Number(priceRange.value) : Infinity;
        if (priceValue && priceRange) priceValue.textContent = formatMoney(priceRange.value);

        let result = products.filter(product => {
            const haystack = (product.name + ' ' + product.description + ' ' + product.category).toLowerCase();
            const matchesCategory = !category || category === 'all' || product.category === category;
            const matchesPrice = !priceRange || product.price <= maxPrice;
            return matchesCategory && matchesPrice && (!query || haystack.includes(query));
        });

        if (sort === 'price-low') result.sort((a, b) => a.price - b.price);
        else if (sort === 'price-high') result.sort((a, b) => b.price - a.price);
        else if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
        else if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);

        grid.innerHTML = '';
        result.forEach(product => grid.appendChild(productCard(product)));
        grid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', () => addToCart(btn.dataset.id));
        });
        if (emptyState) emptyState.hidden = result.length !== 0;
        if (countEl) countEl.textContent = result.length + (result.length === 1 ? ' item found' : ' items found');
    }

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(other => {
                other.classList.remove('is-active');
                other.setAttribute('aria-pressed', 'false');
            });
            chip.classList.add('is-active');
            chip.setAttribute('aria-pressed', 'true');
            filterAndSort();
        });
    });
    if (searchInput) searchInput.addEventListener('input', filterAndSort);
    if (categorySelect) categorySelect.addEventListener('change', filterAndSort);
    if (priceRange) priceRange.addEventListener('input', filterAndSort);
    if (sortSelect) sortSelect.addEventListener('change', filterAndSort);
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            if (categorySelect) categorySelect.value = 'all';
            if (priceRange) priceRange.value = priceRange.max || '25';
            if (sortSelect) sortSelect.value = 'featured';
            chips.forEach(chip => {
                const active = chip.dataset.filter === 'all';
                chip.classList.toggle('is-active', active);
                chip.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
            filterAndSort();
        });
    }
    filterAndSort();
}

function renderCheckout() {
    const itemsBox = document.getElementById('checkout-items');
    if (!itemsBox) return;
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal === 0 || subtotal >= 50 ? 0 : 4.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    if (cart.length === 0) {
        itemsBox.innerHTML = '<div class="empty"><p style="margin:0 0 .75rem;"><strong>Your basket is empty.</strong></p><a class="btn btn-primary btn-sm" href="shop.html">Browse the shop</a></div>';
    } else {
        itemsBox.innerHTML = '';
        cart.forEach(item => {
            const line = document.createElement('div');
            line.style.cssText = 'display:flex;justify-content:space-between;gap:.75rem;padding:.4rem 0;';
            line.innerHTML = `<span>${item.name} × ${item.quantity}</span><strong>${formatMoney(item.price * item.quantity)}</strong>`;
            itemsBox.appendChild(line);
        });
    }
    const set = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    };
    set('checkout-subtotal', formatMoney(subtotal));
    set('checkout-shipping', shipping === 0 ? 'Free' : formatMoney(shipping));
    set('checkout-tax', formatMoney(tax));
    set('checkout-total', formatMoney(total));
    const cartSubtotal = document.getElementById('cart-subtotal');
    if (cartSubtotal) cartSubtotal.textContent = formatMoney(subtotal);
}

function initForms() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', event => {
            event.preventDefault();
            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }
            showToast('Thank you! Your message has been sent. Our team will reply within one business day.');
            contactForm.reset();
        });
    }

    document.querySelectorAll('#newsletter-form, .newsletter-form').forEach(form => {
        form.addEventListener('submit', event => {
            event.preventDefault();
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }
            showToast('Thanks for subscribing! Look out for our next seasonal email.');
            form.reset();
        });
    });

    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        const orderSuccess = document.getElementById('order-success');
        const checkoutSection = document.getElementById('checkout-section');
        const deliveryDate = document.getElementById('delivery-date');
        if (deliveryDate) {
            const today = new Date();
            const iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
            deliveryDate.min = iso;
            if (!deliveryDate.value) deliveryDate.value = iso;
        }
        checkoutForm.addEventListener('submit', event => {
            event.preventDefault();
            if (cart.length === 0) {
                showToast('Your basket is empty. Add a few fresh items first.');
                return;
            }
            if (!checkoutForm.checkValidity()) {
                checkoutForm.reportValidity();
                return;
            }
            const emailInput = document.getElementById('shipping-email');
            const dateInput = document.getElementById('delivery-date');
            const orderNumber = 'FB-' + Math.floor(100000 + Math.random() * 900000);
            const orderNumberEl = document.getElementById('order-number');
            const emailEl = document.getElementById('customer-email');
            const dateEl = document.getElementById('delivery-date-confirm');
            if (orderNumberEl) orderNumberEl.textContent = '#' + orderNumber;
            if (emailEl) emailEl.textContent = emailInput ? emailInput.value.trim() : 'your email';
            if (dateEl) dateEl.textContent = dateInput && dateInput.value ? dateInput.value : 'your selected date';
            cart = [];
            saveCart();
            renderCartItems();
            checkoutForm.reset();
            if (checkoutSection) checkoutSection.hidden = true;
            if (orderSuccess) {
                orderSuccess.hidden = false;
                orderSuccess.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            showToast('Order ' + orderNumber + ' placed successfully!');
        });
        renderCheckout();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    ensureCartDrawer();
    renderCartItems();
    renderFeaturedHome();
    renderDepartments();
    initShopFilters();
    initForms();

    // Mobile menu.
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            const open = navLinks.classList.toggle('is-open');
            navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    }

    // Search bar shown below the header.
    let searchForm = document.querySelector('.search-form');
    if (!searchForm) {
        searchForm = document.createElement('form');
        searchForm.className = 'search-form';
        searchForm.setAttribute('role', 'search');
        searchForm.innerHTML = '<div class="container" style="padding:1rem 24px;display:flex;gap:.5rem;"><input type="search" id="global-search-input" placeholder="Search 24 farm-fresh products..." aria-label="Search products" style="flex:1;margin:0;padding:.78rem .95rem;border-radius:12px;border:1px solid var(--line);background:var(--surface);"/><button type="submit" class="btn btn-primary">Search</button></div>';
        const header = document.querySelector('.site-header');
        if (header) header.insertAdjacentElement('afterend', searchForm);
        else document.body.prepend(searchForm);
    }
    const searchInput = searchForm.querySelector('input');
    const searchButtons = Array.from(new Set(document.querySelectorAll('#search-toggle, #search-toggle-btn, #search-btn, .icon-btn[aria-label^="Search"]')));
    searchButtons.forEach(button => {
        button.addEventListener('click', event => {
            event.preventDefault();
            const open = searchForm.classList.toggle('is-open');
            if (open && searchInput) searchInput.focus();
        });
    });
    searchForm.addEventListener('submit', event => {
        event.preventDefault();
        const query = searchInput ? searchInput.value.trim() : '';
        window.location.href = 'shop.html' + (query ? '?search=' + encodeURIComponent(query) : '');
    });

    // Cart drawer buttons.
    const cartButtons = Array.from(new Set(document.querySelectorAll('#cart-toggle, #cart-toggle-btn, #cart-btn, .icon-btn[aria-label^="Cart"], .icon-btn[aria-label^="Open cart"]')));
    cartButtons.forEach(button => {
        button.addEventListener('click', event => {
            event.preventDefault();
            openCartDrawer();
        });
    });
    document.querySelectorAll('#close-cart, #continue-shopping').forEach(button => {
        button.addEventListener('click', closeCartDrawer);
    });
    const overlay = document.getElementById('overlay');
    if (overlay) overlay.addEventListener('click', closeCartDrawer);

    // FAQ accordions.
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const item = question.closest('.faq-item');
            const answer = item ? item.querySelector('.faq-answer') : null;
            const open = question.getAttribute('aria-expanded') !== 'true';
            question.setAttribute('aria-expanded', open ? 'true' : 'false');
            if (item) item.classList.toggle('active', open);
            if (answer) answer.style.maxHeight = open ? '420px' : '0px';
        });
    });
});
