/**
 * Tienda Virtual ImanBox
 * Carrito funcional sin recargar página.
 * Solo se ejecuta si existe el contenedor #tienda.
 */
(function () {
    'use strict';

    const PRODUCTS = [
        {
            id: 'proteina-whey',
            name: 'Proteína Whey ImanBox',
            price: 34.99,
            image: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 'camiseta-box',
            name: 'Camiseta Entrenamiento',
            price: 24.99,
            image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 'rodillo-masaje',
            name: 'Rodillo de Masaje',
            price: 19.99,
            image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 'cinturon-peso',
            name: 'Cinturón de Peso',
            price: 49.99,
            image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 'bandas-resistencia',
            name: 'Bandas de Resistencia',
            price: 22.99,
            image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 'botella-shaker',
            name: 'Shaker ImanBox',
            price: 12.99,
            image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        }
    ];

    let cart = [];

    const shopSection = document.getElementById('tienda');
    if (!shopSection) return;

    const cartTrigger = document.querySelector('.shop-cart-trigger');
    const cartOverlay = document.querySelector('.shop-cart-overlay');
    const cartDrawer = document.querySelector('.shop-cart-drawer');
    const cartCloseBtn = document.querySelector('.shop-cart-close');
    const cartItemsEl = document.querySelector('.shop-cart-drawer .cart-items');
    const cartTotalEl = document.querySelector('.shop-cart-total-amount');
    const cartCountBadge = document.querySelector('.cart-count-badge');

    function formatPrice(price) {
        return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(price);
    }

    function getCartCount() {
        return cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
    }

    function getCartTotal() {
        return cart.reduce(function (sum, item) { return sum + item.price * item.qty; }, 0);
    }

    function findInCart(id) {
        return cart.find(function (item) { return item.id === id; });
    }

    function addToCart(productId) {
        const product = PRODUCTS.find(function (p) { return p.id === productId; });
        if (!product) return;

        const existing = findInCart(productId);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty: 1 });
        }
        saveCart();
        updateCartUI();
        showAddedFeedback(productId);
    }

    function removeFromCart(productId) {
        cart = cart.filter(function (item) { return item.id !== productId; });
        saveCart();
        updateCartUI();
    }

    function saveCart() {
        try {
            sessionStorage.setItem('imanbox-cart', JSON.stringify(cart));
        } catch (e) {}
    }

    function loadCart() {
        try {
            const saved = sessionStorage.getItem('imanbox-cart');
            if (saved) cart = JSON.parse(saved);
        } catch (e) {
            cart = [];
        }
    }

    function updateCartUI() {
        const count = getCartCount();
        if (cartCountBadge) {
            cartCountBadge.textContent = count;
            cartCountBadge.style.display = count > 0 ? 'flex' : 'none';
        }
        if (cartTrigger) cartTrigger.classList.toggle('hidden', count === 0);

        if (cartTotalEl) cartTotalEl.textContent = formatPrice(getCartTotal());

        if (cartItemsEl) {
            if (cart.length === 0) {
                cartItemsEl.innerHTML = '<p class="cart-empty-msg">Tu carrito está vacío.<br>Añade productos desde la tienda.</p>';
                return;
            }
            cartItemsEl.innerHTML = cart.map(function (item) {
                const sub = (item.price * item.qty).toFixed(2);
                return '<div class="cart-item" data-id="' + item.id + '">' +
                    '<img class="cart-item-image" src="' + item.image + '" alt="">' +
                    '<div class="cart-item-details">' +
                    '<div class="cart-item-name">' + item.name + '</div>' +
                    '<div class="cart-item-qty-price">' + item.qty + ' x ' + formatPrice(item.price) + '</div>' +
                    '<div class="cart-item-total">' + formatPrice(parseFloat(sub)) + '</div>' +
                    '</div>' +
                    '<button type="button" class="cart-item-remove" aria-label="Quitar"><i class="fas fa-trash-alt"></i></button>' +
                    '</div>';
            }).join('');

            cartItemsEl.querySelectorAll('.cart-item-remove').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    const id = btn.closest('.cart-item').getAttribute('data-id');
                    removeFromCart(id);
                });
            });
        }
    }

    function showAddedFeedback(productId) {
        const btn = shopSection.querySelector('[data-product-id="' + productId + '"]');
        if (btn) {
            btn.classList.add('added');
            var text = btn.querySelector('.btn-add-cart-text');
            if (text) text.textContent = 'Añadido';
            setTimeout(function () {
                btn.classList.remove('added');
                if (text) text.textContent = 'Añadir al Carrito';
            }, 2000);
        }
    }

    function openCart() {
        if (cartOverlay) cartOverlay.classList.add('open');
        if (cartDrawer) cartDrawer.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        if (cartOverlay) cartOverlay.classList.remove('open');
        if (cartDrawer) cartDrawer.classList.remove('open');
        document.body.style.overflow = '';
    }

    function renderProductGrid() {
        const grid = shopSection.querySelector('.shop-grid');
        if (!grid) return;

        grid.innerHTML = PRODUCTS.map(function (p) {
            return '<article class="shop-product-card animate-on-scroll">' +
                '<div class="product-image-wrap">' +
                '<img src="' + p.image + '" alt="' + p.name + '" loading="lazy">' +
                '</div>' +
                '<div class="product-info">' +
                '<h3 class="product-name">' + p.name + '</h3>' +
                '<div class="product-price">' + formatPrice(p.price) + '</div>' +
                '<button type="button" class="btn-add-cart" data-product-id="' + p.id + '">' +
                '<i class="fas fa-shopping-cart"></i> <span class="btn-add-cart-text">Añadir al Carrito</span>' +
                '</button>' +
                '</div>' +
                '</article>';
        }).join('');

        grid.querySelectorAll('.btn-add-cart').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var id = btn.getAttribute('data-product-id');
                if (id) addToCart(id);
            });
        });

        var animated = shopSection.querySelectorAll('.animate-on-scroll');
        if (typeof IntersectionObserver !== 'undefined') {
            var obs = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) entry.target.classList.add('visible');
                });
            }, { threshold: 0.1 });
            animated.forEach(function (el) { obs.observe(el); });
        }
    }

    loadCart();
    renderProductGrid();
    updateCartUI();

    if (cartTrigger) cartTrigger.addEventListener('click', openCart);
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

    var checkoutBtn = document.querySelector('.shop-cart-drawer .btn-checkout');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function () {
            if (cart.length === 0) return;
            closeCart();
            alert('Gracias por tu interés. Para finalizar la compra contacta con nosotros por WhatsApp o en el box.');
        });
    }
})();
