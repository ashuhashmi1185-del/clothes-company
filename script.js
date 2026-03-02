// Product Database
const products = [
    {
        id: 1,
        name: 'Classic Blue Jeans',
        category: 'men',
        price: 59.99,
        description: 'Premium denim jeans with comfortable fit. Perfect for everyday wear.',
        emoji: '👖'
    },
    {
        id: 2,
        name: 'Summer T-Shirt',
        category: 'women',
        price: 24.99,
        description: 'Lightweight and breathable cotton t-shirt. Available in multiple colors.',
        emoji: '👕'
    },
    {
        id: 3,
        name: 'Casual Jacket',
        category: 'men',
        price: 89.99,
        description: 'Stylish casual jacket perfect for any season. Wind and water resistant.',
        emoji: '🧥'
    },
    {
        id: 4,
        name: 'Floral Dress',
        category: 'women',
        price: 79.99,
        description: 'Beautiful floral pattern dress. Elegant and comfortable for special occasions.',
        emoji: '👗'
    },
    {
        id: 5,
        name: 'Kids Hoodie',
        category: 'kids',
        price: 34.99,
        description: 'Warm and comfortable hoodie for kids. Fun designs and vibrant colors.',
        emoji: '🦸'
    },
    {
        id: 6,
        name: 'Leather Belt',
        category: 'men',
        price: 29.99,
        description: 'Premium leather belt with quality buckle. Timeless accessory.',
        emoji: '🎯'
    },
    {
        id: 7,
        name: 'Athletic Shorts',
        category: 'women',
        price: 39.99,
        description: 'Perfect for sports and casual wear. Breathable and flexible fabric.',
        emoji: '⚽'
    },
    {
        id: 8,
        name: 'Wool Sweater',
        category: 'men',
        price: 69.99,
        description: 'High-quality wool sweater. Warm and soft for cozy days.',
        emoji: '🧶'
    },
    {
        id: 9,
        name: 'Kids Coat',
        category: 'kids',
        price: 54.99,
        description: 'Warm winter coat for kids. Water-resistant and durable.',
        emoji: '⛄'
    },
    {
        id: 10,
        name: 'Casual Sneakers',
        category: 'women',
        price: 89.99,
        description: 'Comfortable and stylish sneakers for everyday wear.',
        emoji: '👟'
    },
    {
        id: 11,
        name: 'Formal Shirt',
        category: 'men',
        price: 49.99,
        description: 'Classic formal shirt perfect for work or special events.',
        emoji: '👔'
    },
    {
        id: 12,
        name: 'Summer Hat',
        category: 'kids',
        price: 19.99,
        description: 'Cute and colorful hat to protect from sun. Perfect for summer.',
        emoji: '🧢'
    }
];

// Shopping Cart
let cart = [];
let currentModal = null;

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    loadCartFromStorage();
    updateCartUI();
});

// Display Products
function displayProducts(productsToDisplay) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    if (productsToDisplay.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999;">No products found</p>';
        return;
    }

    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-price">$${product.price}</p>
                <div class="product-actions">
                    <button class="view-btn" onclick="openModal(${product.id})">View</button>
                    <button class="add-btn" onclick="addToCart(${product.id})">Add Cart</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Filter Products
function filterProducts() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;

    let filtered = products.filter(product => {
        let categoryMatch = categoryFilter === 'all' || product.category === categoryFilter;
        
        let priceMatch = true;
        if (priceFilter === '0-50') {
            priceMatch = product.price >= 0 && product.price <= 50;
        } else if (priceFilter === '50-100') {
            priceMatch = product.price > 50 && product.price <= 100;
        } else if (priceFilter === '100-200') {
            priceMatch = product.price > 100;
        }

        return categoryMatch && priceMatch;
    });

    displayProducts(filtered);
}

// Open Modal
function openModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    currentModal = product;

    document.getElementById('modalImage').src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2VjZjBmMSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjEyMCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIFBsYWNlaG9sZGVyPC90ZXh0Pjwvc3ZnPg==';
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalCategory').textContent = product.category.toUpperCase();
    document.getElementById('modalDescription').textContent = product.description;
    document.getElementById('modalPrice').textContent = product.price;
    document.getElementById('quantityInput').value = 1;

    document.getElementById('productModal').classList.add('active');
}

// Close Modal
function closeModal() {
    document.getElementById('productModal').classList.remove('active');
    currentModal = null;
}

// Add to Cart from Modal
function addToCartFromModal() {
    if (!currentModal) return;
    
    const quantity = parseInt(document.getElementById('quantityInput').value);
    addToCart(currentModal.id, quantity);
    closeModal();
}

// Add to Cart
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }

    saveCartToStorage();
    updateCartUI();
    showNotification(`${product.name} added to cart!`);
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartUI();
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCartToStorage();
            updateCartUI();
        }
    }
}

// Update Cart UI
function updateCartUI() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');

    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems > 0 ? totalItems : '0';

    // Clear cart items display
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotal.textContent = '0.00';
        return;
    }

    // Display cart items
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">${item.emoji}</div>
            <div class="cart-item-details">
                <p class="cart-item-name">${item.name}</p>
                <p class="cart-item-price">$${item.price}</p>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    // Calculate and display total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

// Toggle Cart Sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('active');
}

// Close cart when clicking outside
document.addEventListener('click', function(event) {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartIcon = document.querySelector('.cart-icon');
    
    if (!cartSidebar.contains(event.target) && !cartIcon.contains(event.target)) {
        cartSidebar.classList.remove('active');
    }
});

// Close modal when clicking outside
document.getElementById('productModal').addEventListener('click', function(event) {
    if (event.target === this) {
        closeModal();
    }
});

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Thank you for your order!\nTotal: $${total.toFixed(2)}\n\nYour order will be delivered within 5-7 business days.`);
    
    cart = [];
    saveCartToStorage();
    updateCartUI();
    document.getElementById('cartSidebar').classList.remove('active');
}

// Scroll to Section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Local Storage Functions
function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (e) {
            console.error('Error loading cart from storage:', e);
            cart = [];
        }
    }
}

// Notification System
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #4ECDC4;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        z-index: 1000;
        animation: slideInUp 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutDown 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            transform: translateY(100px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutDown {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(100px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
