
// ===== Products Data =====
const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones - Noise Cancelling Over Ear",
        price: 79.99,
        category: "electronics",
        categoryDisplay: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
        badge: "Best Seller"
    },
    {
        id: 2,
        name: "Men's Casual Slim Fit T-Shirt - Cotton Blend",
        price: 24.99,
        category: "fashion",
        categoryDisplay: "Fashion",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
        badge: "-20%"
    },

    
    {
        id: 3,
        name: "Smart Watch Fitness Tracker - Heart Rate Monitor",
        price: 149.99,
        category: "electronics",
        categoryDisplay: "Electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
        badge: "New"
    },
    {
        id: 4,
        name: "Modern Ceramic Vase Set - Home Decor",
        price: 45.99,
        category: "home",
        categoryDisplay: "Home & Living",
        image: "https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?w=400&h=300&fit=crop",
        badge: null
    },
    {
        id: 5,
        name: "Women's Running Shoes - Lightweight Sneakers",
        price: 89.99,
        category: "fashion",
        categoryDisplay: "Fashion",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
        badge: "Hot Deal"
    },
    {
        id: 6,
        name: "Organic Skincare Set - Natural Beauty Products",
        price: 59.99,
        category: "beauty",
        categoryDisplay: "Beauty",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop",
        badge: null
    },
    {
        id: 7,
        name: "Yoga Mat & Exercise Kit - Non-Slip Surface",
        price: 34.99,
        category: "sports",
        categoryDisplay: "Sports",
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=300&fit=crop",
        badge: "-15%"
    },
    {
        id: 8,
        name: "4K Ultra HD Smart TV - 55 Inch Display",
        price: 499.99,
        category: "electronics",
        categoryDisplay: "Electronics",
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop",
        badge: "Limited"
    },
    {
        id: 9,
        name: "Cozy Throw Blanket - Soft Fleece Material",
        price: 29.99,
        category: "home",
        categoryDisplay: "Home & Living",
        image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&h=300&fit=crop",
        badge: null
    },
    {
        id: 10,
        name: "Professional Makeup Brush Set - 12 Pieces",
        price: 39.99,
        category: "beauty",
        categoryDisplay: "Beauty",
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=300&fit=crop",
        badge: "Best Seller"
    },
    {
        id: 11,
        name: "Basketball - Official Size - Indoor/Outdoor",
        price: 29.99,
        category: "sports",
        categoryDisplay: "Sports",
        image: "https://images.unsplash.com/photo-1519861531473-920026393112?w=400&h=300&fit=crop",
        badge: null
    },
    {
        id: 12,
        name: "Designer Sunglasses - UV Protection",
        price: 119.99,
        category: "fashion",
        categoryDisplay: "Fashion",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
        badge: "New"
    },
    {    id: 13,
        name: "Designer Bracelette ",
        price: 117.99,
        category: "fashion",
        categoryDisplay: "Fashion",
        image: "https://images.unsplash.com/photo-1676291055501-286c48bb186f?q=80&w=690&auto=format&fit=crop",
        badge: "New"
    }

];

// ===== State Management =====
let cart = [];
let currentCategory = 'all';
let searchQuery = '';

// ===== DOM Elements =====
const productsGrid = document.getElementById('productsGrid');
const productsTitle = document.getElementById('productsTitle');
const productsCount = document.getElementById('productsCount');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const categoryBtns = document.querySelectorAll('.category-btn');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const totalPrice = document.getElementById('totalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notificationText');

// ===== Initialization =====
document.addEventListener('DOMContentLoaded', () => {
    loadCartFromStorage();
    renderProducts();
    updateCartUI();
    setupEventListeners();
});

// ===== Event Listeners =====
function setupEventListeners() {
    // Search functionality
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase();
        renderProducts();
    });

    // Category filters
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderProducts();
        });
    });

    // Cart sidebar
    cartBtn.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartSidebar);
    cartOverlay.addEventListener('click', closeCartSidebar);

    // Checkout
    checkoutBtn.addEventListener('click', handleCheckout);
}

// ===== Search Handler =====
function handleSearch() {
    searchQuery = searchInput.value.toLowerCase();
    renderProducts();
}

// ===== Render Products =====
function renderProducts() {
    let filteredProducts = products;

    // Apply category filter
    if (currentCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === currentCategory);
    }

    // Apply search filter
    if (searchQuery) {
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(searchQuery) ||
            p.categoryDisplay.toLowerCase().includes(searchQuery)
        );
    }

    // Update title and count
    const categoryName = currentCategory === 'all' ? 'All Products' : 
        currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1);
    productsTitle.textContent = searchQuery ? `Search: "${searchQuery}"` : categoryName;
    productsCount.textContent = `${filteredProducts.length} item${filteredProducts.length !== 1 ? 's' : ''} found`;

    // Render grid
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
                <i class="fas fa-search" style="font-size: 48px; color: #ddd; margin-bottom: 20px;"></i>
                <h3 style="color: #666; margin-bottom: 10px;">No products found</h3>
                <p style="color: #999;">Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${product.categoryDisplay}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> ADD TO CART
                </button>
            </div>
        </div>
    `).join('');
}

// ===== Cart Functions =====
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCartToStorage();
    updateCartUI();
    showNotification('Item added to cart!');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartUI();
    showNotification('Item removed from cart');
}

function incrementQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity++;
        saveCartToStorage();
        updateCartUI();
    }
}

function decrementQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (item.quantity > 1) {
            item.quantity--;
        } else {
            removeFromCart(productId);
            return;
        }
        saveCartToStorage();
        updateCartUI();
    }
}

// ===== Cart UI Updates =====
function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '';
        cartEmpty.classList.remove('hidden');
        cartFooter.classList.add('hidden');
    } else {
        cartEmpty.classList.add('hidden');
        cartFooter.classList.remove('hidden');
        
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="decrementQuantity(${item.id})">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="cart-item-qty">${item.quantity}</span>
                        <button class="qty-btn" onclick="incrementQuantity(${item.id})">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i> Remove
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        // Update total price
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        totalPrice.textContent = `$${total.toFixed(2)}`;
    }
}

// ===== Cart Sidebar =====
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== Checkout =====
function handleCheckout() {
    if (cart.length === 0) return;

    // Clear cart
    cart = [];
    saveCartToStorage();
    updateCartUI();
    closeCartSidebar();

    // Show success notification
    showNotification('Order placed successfully! Thank you for shopping.', 4000);
}

// ===== Notification =====
function showNotification(message, duration = 2500) {
    notificationText.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, duration);
}

// ===== localStorage Functions =====
function saveCartToStorage() {
    try {
        localStorage.setItem('jumiaCart', JSON.stringify(cart));
    } catch (e) {
        console.warn('Could not save cart to localStorage:', e);
    }
}

function loadCartFromStorage() {
    try {
        const savedCart = localStorage.getItem('jumiaCart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
        }
    } catch (e) {
        console.warn('Could not load cart from localStorage:', e);
        cart = [];
    }
}

// ===== Expose functions globally for onclick handlers =====
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.incrementQuantity = incrementQuantity;
window.decrementQuantity = decrementQuantity;
