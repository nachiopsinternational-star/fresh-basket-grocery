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
            result = result.filter(p => p.category === cat);
        }

        if (sort === 'price-low') {
            result.sort((a, b) => a.price - b.price);
        } else if (sort === 'price-high') {
            result.sort((a, b) => b.price - a.price);
        } else if (sort === 'rating') {
            result.sort((a, b) => b.rating - a.rating);
        }

        renderShopProducts(result);
    }

    if (searchInput) {
        searchInput.addEventListener('input', filterAndSort);
    }
    if (categorySelect) {
        categorySelect.addEventListener('change', filterAndSort);
    }
    if (sortSelect) {
        sortSelect.addEventListener('change', filterAndSort);
    }

    filterAndSort();
}

function initMobileMenu() {
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
        links.classList.toggle('active');
        toggle.setAttribute('aria-expanded', links.classList.contains('active'));
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            links.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });
}

function initCartDrawer() {
    const toggle = document.getElementById('cart-toggle');
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('overlay');
    if (!toggle || !drawer || !overlay) return;

    function openDrawer() {
        drawer.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
        drawer.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    toggle.addEventListener('click', openDrawer);
    overlay.addEventListener('click', closeDrawer);

    document.querySelectorAll('.close-drawer').forEach(btn => {
        btn.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('active')) {
            closeDrawer();
        }
    });

    renderCartItems();
}

function initSearchDrawer() {
    const toggle = document.getElementById('search-toggle');
    const drawer = document.getElementById('search-drawer');
    const overlay = document.getElementById('overlay');
    const input = document.getElementById('search-input');
    if (!toggle || !drawer || !overlay || !input) return;

    function openDrawer() {
        drawer.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        input.focus();
    }

    function closeDrawer() {
        drawer.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    toggle.addEventListener('click', openDrawer);
    overlay.addEventListener('click', closeDrawer);

    document.querySelectorAll('.close-search').forEach(btn => {
        btn.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('active')) {
            closeDrawer();
        }
    });

    input.addEventListener('input', () => {
        const q = input.value.toLowerCase().trim();
        if (typeof products === 'undefined') return;
        const results = products.filter(p => p.name.toLowerCase().includes(q) || p.desc1.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
        renderSearchResults(results);
    });
}

function renderSearchResults(results) {
    const container = document.getElementById('search-results');
    if (!container) return;

    container.innerHTML = '';

    if (results.length === 0) {
        container.innerHTML = '<p class="muted" style="text-align:center; padding:2rem;">No results found</p>';
        return;
    }

    results.forEach(p => {
        const item = document.createElement('div');
        item.className = 'search-result';
        item.style.cssText = 'display:flex; align-items:center; padding:0.75rem 0; border-bottom:1px solid var(--surface-2);';
        item.innerHTML = `
            <div style="flex:1;">
                <h4 style="font-size:0.95rem; margin-bottom:0.2rem; color:var(--ink);">${p.name}</h4>
                <p class="muted" style="font-size:0.85rem;">${p.category}</p>
            </div>
            <span class="price" style="font-weight:700; font-size:1rem; color:var(--ink); margin-left:1rem;">$${p.price.toFixed(2)}</span>
        `;
        item.addEventListener('click', () => {
            window.location.href = `shop.html?search=${encodeURIComponent(p.name)}`;
        });
        container.appendChild(item);
    });
}

function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => {
        observer.observe(el);
    });
}

function init() {
    updateCartBadge();
    initMobileMenu();
    initCartDrawer();
    initSearchDrawer();
    initScrollReveal();

    if (document.getElementById('shop-grid')) {
        initShopFilters();
    }
}

document.addEventListener('DOMContentLoaded', init);