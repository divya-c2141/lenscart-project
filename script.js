document.addEventListener('DOMContentLoaded', () => {
    // --- UTILITY & SETUP ---
    const getCart = () => JSON.parse(localStorage.getItem('cart')) || [];
    const saveCart = (cart) => localStorage.setItem('cart', JSON.stringify(cart));

    const updateCartCount = () => {
        const cart = getCart();
        const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
        document.querySelectorAll('.cart-count').forEach(el => el.textContent = cartCount);
    };

    const showToast = (message) => {
        const toastContainer = document.getElementById('toast-container');
        if (!toastContainer) {
            const container = document.createElement('div');
            container.id = 'toast-container';
            document.body.appendChild(container);
        }
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.getElementById('toast-container').appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 100);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    };

    const createProductCard = (product) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price.toFixed(2)}</p>
            <a href="product-detail.html?id=${product.id}" class="btn">View Details</a>
        `;
        return card;
    };

    // --- GLOBAL LISTENERS ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger) {
        hamburger.addEventListener('click', () => navLinks.classList.toggle('active'));
    }

    // --- PAGE-SPECIFIC LOGIC ---

    // Homepage
    const featuredGrid = document.getElementById('featured-products-grid');
    if (featuredGrid) {
        const featuredProducts = products.slice(0, 3); // Show first 3 products as featured
        featuredProducts.forEach(product => {
            featuredGrid.appendChild(createProductCard(product));
        });
    }

    // Product Listing Page
    const listingGrid = document.getElementById('product-listing-grid');
    if (listingGrid) {
        products.forEach(product => {
            const card = createProductCard(product);
            card.dataset.category = product.category;
            card.dataset.name = product.name;
            listingGrid.appendChild(card);
        });

        const filterLinks = document.querySelectorAll('.filter-links a');
        const searchInput = document.getElementById('search-input');
        const searchBtn = document.getElementById('search-btn');

        const filterProducts = () => {
            const searchTerm = searchInput.value.toLowerCase();
            const activeCategory = document.querySelector('.filter-links a.active').dataset.category;
            const productCards = listingGrid.querySelectorAll('.product-card');

            productCards.forEach(card => {
                const name = card.dataset.name.toLowerCase();
                const category = card.dataset.category;
                const matchesSearch = name.includes(searchTerm);
                const matchesCategory = activeCategory === 'all' || category === activeCategory;

                card.style.display = (matchesSearch && matchesCategory) ? 'block' : 'none';
            });
        };

        filterLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                filterLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                filterProducts();
            });
        });

        searchBtn.addEventListener('click', filterProducts);
        searchInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') filterProducts();
        });

        // Set initial active filter
        document.querySelector('.filter-links a[data-category="all"]').classList.add('active');
    }

    // Product Detail Page
    const detailContainer = document.getElementById('product-detail-container');
    if (detailContainer) {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');
        const product = products.find(p => p.id === productId);

        if (product) {
            detailContainer.innerHTML = `
                <div class="product-gallery">
                    <div class="main-image">
                        <img src="${product.image}" alt="${product.name}" id="main-product-image">
                        <div class="zoom-container"></div>
                    </div>
                    <div class="thumbnail-images">
                        ${product.thumbnails.map(thumb => `<img src="${thumb}" alt="Thumbnail" class="thumbnail" data-src="${thumb}">`).join('')}
                    </div>
                </div>
                <div class="product-info">
                    <h2>${product.name}</h2>
                    <p class="price">$${product.price.toFixed(2)}</p>
                    <p class="description">${product.description}</p>
                    <button class="btn add-to-cart-btn">Add to Cart</button>
                    ${product.tryOnImage ? '<button class="btn btn-secondary try-on-btn">Virtual Try-On</button>' : ''}
                </div>
            `;

            // Re-add event listener for the newly created button
            const addToCartBtn = detailContainer.querySelector('.add-to-cart-btn');
            addToCartBtn.addEventListener('click', () => {
                let cart = getCart();
                const existingItem = cart.find(item => item.id === product.id);
                if (existingItem) {
                    existingItem.quantity++;
                } else {
                    cart.push({ ...product, quantity: 1 });
                }
                saveCart(cart);
                updateCartCount();
                showToast(`${product.name} has been added to your cart!`);
            });

            // Image Gallery & Zoom Logic
            const mainImage = document.getElementById('main-product-image');
            const thumbnails = detailContainer.querySelectorAll('.thumbnail');
            thumbnails.forEach(thumbnail => {
                thumbnail.addEventListener('click', () => {
                    mainImage.src = thumbnail.dataset.src;
                    thumbnails.forEach(t => t.classList.remove('active'));
                    thumbnail.classList.add('active');
                });
            });
            if (thumbnails.length > 0) thumbnails[0].classList.add('active');

            const mainImageContainer = detailContainer.querySelector('.main-image');
            const zoomContainer = detailContainer.querySelector('.zoom-container');
            mainImageContainer.addEventListener('mousemove', (e) => {
                const rect = mainImageContainer.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                zoomContainer.style.backgroundImage = `url(${mainImage.src})`;
                zoomContainer.style.backgroundPosition = `${(x / rect.width) * 100}% ${(y / rect.height) * 100}%`;
            });

            // Virtual Try-On Modal
            const tryOnBtn = detailContainer.querySelector('.try-on-btn');
            const modal = document.getElementById('try-on-modal');
            const modalCloseBtn = document.getElementById('modal-close-btn');
            const tryOnGlassesImg = document.getElementById('try-on-glasses');

            if (tryOnBtn && modal) {
                tryOnBtn.addEventListener('click', () => {
                    tryOnGlassesImg.src = product.tryOnImage;
                    modal.classList.add('open');
                });

                modalCloseBtn.addEventListener('click', () => {
                    modal.classList.remove('open');
                });

                modal.addEventListener('click', (e) => {
                    if (e.target === modal) {
                        modal.classList.remove('open');
                    }
                });
            }

        } else {
            detailContainer.innerHTML = '<p>Product not found.</p>';
        }
    }

    // Cart Page
    const cartItemsContainer = document.querySelector('.cart-items');
    if (cartItemsContainer) {
        const cart = getCart();
        const cartSummary = document.querySelector('.cart-summary');

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
            if (cartSummary) cartSummary.style.display = 'none';
        } else {
            let total = 0;
            cartItemsContainer.innerHTML = '';
            cart.forEach(item => {
                total += item.price * item.quantity;
                const cartItemEl = document.createElement('div');
                cartItemEl.className = 'cart-item';
                cartItemEl.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-details">
                        <h3>${item.name}</h3>
                        <p>Price: $${item.price.toFixed(2)}</p>
                        <input type="number" value="${item.quantity}" min="1" data-id="${item.id}" class="quantity-input">
                    </div>
                    <button class="btn btn-danger remove-btn" data-id="${item.id}">Remove</button>
                `;
                cartItemsContainer.appendChild(cartItemEl);
            });

            if (cartSummary) {
                cartSummary.innerHTML = `<h3>Total: $${total.toFixed(2)}</h3><a href="checkout.html" class="btn">Proceed to Checkout</a>`;
            }

            cartItemsContainer.addEventListener('change', e => {
                if (e.target.classList.contains('quantity-input')) {
                    const id = e.target.dataset.id;
                    const newQuantity = parseInt(e.target.value);
                    let cart = getCart();
                    const itemToUpdate = cart.find(item => item.id === id);
                    if (itemToUpdate && newQuantity > 0) {
                        itemToUpdate.quantity = newQuantity;
                        saveCart(cart);
                        location.reload();
                    }
                }
            });

            cartItemsContainer.addEventListener('click', e => {
                if (e.target.classList.contains('remove-btn')) {
                    const id = e.target.dataset.id;
                    let cart = getCart().filter(item => item.id !== id);
                    saveCart(cart);
                    location.reload();
                }
            });
        }
    }

    // Order History Page
    const orderHistoryContainer = document.getElementById('order-history-container');
    if (orderHistoryContainer) {
        if (typeof orders === 'undefined' || orders.length === 0) {
            orderHistoryContainer.innerHTML = '<p>You have no past orders.</p>';
        } else {
            orders.forEach(order => {
                const orderCard = document.createElement('div');
                orderCard.className = 'order-card';
                orderCard.innerHTML = `
                    <div class="order-header">
                        <h3>Order #${order.id}</h3>
                        <span>Date: ${order.date}</span>
                        <strong>Total: $${order.total.toFixed(2)}</strong>
                    </div>
                    <div class="order-items">
                        ${order.items.map(item => `
                            <div class="order-item">
                                <img src="${item.image}" alt="${item.name}">
                                <div class="item-details">
                                    <h4>${item.name}</h4>
                                    <p>Price: $${item.price.toFixed(2)}</p>
                                    <p>Quantity: ${item.quantity}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `;
                orderHistoryContainer.appendChild(orderCard);
            });
        }
    }

    // --- CHATBOT LOGIC ---
    const chatIcon = document.getElementById('chat-icon');
    const chatWindow = document.getElementById('chat-window');
    const chatMessages = document.getElementById('chat-messages');
    const chatInputField = document.getElementById('chat-input-field');
    const chatSendBtn = document.getElementById('chat-send-btn');

    const addMessage = (sender, text) => {
        const message = document.createElement('div');
        message.classList.add('message', sender);
        message.innerHTML = `<span>${text}</span>`;
        chatMessages.appendChild(message);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const getBotResponse = (userText) => {
        const text = userText.toLowerCase();
        if (text.includes('hello') || text.includes('hi')) {
            return 'Hello! How can I help you today?';
        } else if (text.includes('shipping')) {
            return 'We offer free shipping on all orders over $50!';
        } else if (text.includes('returns')) {
            return 'You can return any item within 30 days for a full refund.';
        } else if (text.includes('products') || text.includes('glasses')) {
            return 'You can see all our products on the <a href="/products.html">Products</a> page.';
        } else {
            return 'I am just a simple bot. For more complex questions, please contact our customer support.';
        }
    };

    const handleUserMessage = () => {
        const userText = chatInputField.value.trim();
        if (userText) {
            addMessage('user', userText);
            chatInputField.value = '';
            setTimeout(() => {
                const botResponse = getBotResponse(userText);
                addMessage('bot', botResponse);
            }, 500);
        }
    };

    if (chatIcon) {
        chatIcon.addEventListener('click', () => {
            chatWindow.classList.toggle('open');
        });

        chatSendBtn.addEventListener('click', handleUserMessage);
        chatInputField.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') {
                handleUserMessage();
            }
        });

        addMessage('bot', 'Welcome to Eyewear! How can I assist you?');
    }

    // Virtual Try-On Gallery Page
    const tryOnGalleryGrid = document.getElementById('try-on-gallery-grid');
    if (tryOnGalleryGrid) {
        const tryOnProducts = products.filter(p => p.tryOnImage);
        if (tryOnProducts.length > 0) {
            tryOnProducts.forEach(product => {
                tryOnGalleryGrid.appendChild(createProductCard(product));
            });
        } else {
            tryOnGalleryGrid.innerHTML = '<p>No products are currently available for virtual try-on.</p>';
        }
    }

    // --- INITIALIZATION ---
    updateCartCount();

    // Scroll Animations
    const sections = document.querySelectorAll('.fade-in-section');
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    sections.forEach(section => observer.observe(section));
});
