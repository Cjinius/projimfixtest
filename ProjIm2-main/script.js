// Sample product data for farmers market
const products = [
    {
        id: 1,
        name: "Fresh Tomatoes",
        description: "Juicy, vine-ripened tomatoes picked fresh from our garden",
        price: 99.60,
        image: "https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?cs=srgb&dl=pexels-pixabay-533280.jpg&fm=jpg",
        fallback: "🍅",
        category: "vegetables",
        vendor: { id: 1, name: "Johnson Farm" },
        stock: 50
    },
    {
        id: 2,
        name: "Organic Carrots",
        description: "Sweet and crunchy organic carrots, perfect for snacking",
        price: 106.79,
        image: "https://media.istockphoto.com/id/185275579/photo/bundles-of-organic-carrots-with-the-stems-still-attached.jpg?s=612x612&w=0&k=20&c=OIdIDUtDF9jxpCFnZlb7ld5tOj8pDMol1XIcfsHFlEk=",
        fallback: "🥕",
        category: "vegetables",
        vendor: { id: 1, name: "Johnson Farm" },
        stock: 50
    },
    {
        id: 3,
        name: "Crisp Lettuce",
        description: "a leafy green vegetable known for its crisp texture and mild flavor.",
        price: 90.00,
        image: "https://www.eatingwell.com/thmb/nSoF5t89wE8PkaWB71xJHof2_Pc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/is-iceberg-lettuce-healthy-aca7e8cc83e74c85a242ada7259cfcc1.jpg",
        fallback: "🥬",
        category: "vegetables",
        vendor: { id: 1, name: "Johnson Farm" },
        stock: 50
    },
    {
        id: 4,
        name: "Sweet Corn",
        description: "Fresh sweet corn on the cob, perfect for grilling",
        price: 35.00,
        image: "https://plus.unsplash.com/premium_photo-1667047165840-803e47970128?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29rbnxlbnwwfHwwfHx8MA%3D%3D",
        fallback: "🌽",
        category: "vegetables",
        vendor: { id: 1, name: "Johnson Farm" },
        stock: 50
    },
    {
        id: 5,
        name: "Red Bell Peppers",
        description: "Colorful and sweet bell peppers, great for cooking",
        price: 100.00,
        image: "https://media.istockphoto.com/id/172238110/photo/red-peppers.jpg?s=612x612&w=0&k=20&c=lnfJqRTOxnR3Mt52CrZDqVrAVy_CJXAiJblUNl0BqZM=",
        fallback: "🫑",
        category: "vegetables",
        vendor: { id: 1, name: "Johnson Farm" },
        stock: 50
    },
    {
        id: 6,
        name: "Fresh Strawberries",
        description: "Sweet, juicy strawberries picked at peak ripeness",
        price: 133.00,
        image: "https://images.unsplash.com/photo-1543528176-61b239494933?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3RyYXdiZXJyaWVzfGVufDB8fDB8fHww",
        fallback: "🍓",
        category: "fruits",
        vendor: { id: 1, name: "Johnson Farm" },
        stock: 50
    },
    {
        id: 7,
        name: "Red Apples",
        description: "Crisp and tart red apples, perfect for baking",
        price: 120.00,
        image: "https://media.istockphoto.com/id/184927564/photo/close-up-of-red-royal-gala-apples.jpg?s=612x612&w=0&k=20&c=b8jFN8AAtNlYDPEVVccDjDxvofsI9m_q--mzMUBy8Zo=",
        fallback: "🍎",
        category: "fruits",
        vendor: { id: 1, name: "Johnson Farm" },
        stock: 50
    },
    {
        id: 8,
        name: "Fresh Bananas",
        description: "Ripe bananas, great for smoothies or snacking",
        price: 110.00,
        image: "https://media.istockphoto.com/id/174959827/photo/banana.jpg?s=612x612&w=0&k=20&c=rx4zQuWlGafwqqIjF_z4wEGh0BzSxiZcMxFjtwFxUXU=",
        fallback: "🍌",
        category: "fruits",
        vendor: { id: 1, name: "Johnson Farm" },
        stock: 50
    },
    {
        id: 9,
        name: "Oranges",
        description: "Juicy, vitamin C rich oranges from our orchard",
        price: 110.00,
        image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8b3Jhbmdlc3xlbnwwfHwwfHx8MA%3D%3D",
        fallback: "🍊",
        category: "fruits",
        vendor: { id: 1, name: "Johnson Farm" },
        stock: 50
    },
    {
        id: 10,
        name: "Fresh Garlic",
        description: "Aromatic bulb used worldwide as a seasoning and for its health benefits",
        price: 100.00,
        image: "https://t3.ftcdn.net/jpg/02/57/54/58/360_F_257545862_MK4YSramzD8GICDZEQygA0nUQUaSiLvu.jpg",
        fallback: "🧄",
        category: "vegetables",
        vendor: { id: 1, name: "Johnson Farm" },
        stock: 50
    },
    {
        id: 11,
        name: "Farm Fresh Eggs",
        description: "A free-range farm fresh eggs from our happy chickens",
        price: 100.00,
        image: "https://images.pexels.com/photos/29802845/pexels-photo-29802845/free-photo-of-close-up-of-fresh-eggs-from-izmir-farm.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        fallback: "🥚",
        category: "dairy",
        vendor: { id: 1, name: "Johnson Farm" },
        stock: 50
    },
    {
        id: 12,
        name: "Organic Onions",
        description: "A bulbous vegetable with a pungent flavor, used in cooking and as a seasoning",
        price: 100.00,
        image: "https://png.pngtree.com/thumb_back/fh260/background/20231103/pngtree-textured-background-of-abundant-red-onions-captivating-photo-image_13717733.png",
        fallback: "🧅",
        category: "vegetables",
        vendor: { id: 1, name: "Johnson Farm" },
        stock: 50
    },
    {
        id: 13,
        name: "Sourdough Bread",
        description: "Artisan sourdough with a crispy crust and tangy flavor",
        price: 150.00,
        image: "https://example.com/sourdough.jpg",
        fallback: "🍞",
        category: "bakery",
        vendor: { id: 2, name: "Baker's Delight" },
        stock: 20
    },
    {
        id: 14,
        name: "Croissants",
        description: "Flaky, buttery croissants freshly baked daily",
        price: 75.00,
        image: "https://example.com/croissants.jpg",
        fallback: "🥐",
        category: "bakery",
        vendor: { id: 2, name: "Baker's Delight" },
        stock: 30
    },
    {
        id: 15,
        name: "Blueberry Muffins",
        description: "Moist muffins bursting with fresh blueberries",
        price: 60.00,
        image: "https://example.com/muffins.jpg",
        fallback: "🧁",
        category: "bakery",
        vendor: { id: 2, name: "Baker's Delight" },
        stock: 25
    }
];

// Shopping cart state
let cart = [];
let cartTotal = 0;

// Order history state
let orderHistory = [];

// DOM elements
const productGrid = document.getElementById('productGrid');
const cartSidebar = document.getElementById('cartSidebar');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotalElement = document.getElementById('cartTotal');
const checkoutModal = document.getElementById('checkoutModal');
const orderSummary = document.getElementById('orderSummary');
const orderTotal = document.getElementById('orderTotal');
const successModal = document.getElementById('successModal');
const orderHistoryModal = document.getElementById('orderHistoryModal');
const orderHistoryBody = document.getElementById('orderHistoryBody');

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateCartDisplay();
    loadOrderHistory();
    initializeContactForm();
    populatePickupDays();
});

// Load products into the grid
function loadProducts(vendorFilter = 'all') {
    productGrid.innerHTML = '';
    let filteredProducts = products;
    if (vendorFilter !== 'all') {
        filteredProducts = products.filter(p => p.vendor.name === vendorFilter);
    }
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" 
                 alt="${product.name}" 
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                 style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;">
            <div class="product-image-fallback" style="display: none; align-items: center; justify-content: center; width: 100%; height: 100%; font-size: 4rem; color: #4caf50;">
                ${product.fallback}
            </div>
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">₱${product.price.toFixed(2)}</div>
            <p class="product-vendor">Vendor: ${product.vendor.name}</p>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                <i class="fas fa-cart-plus"></i> Add to Cart
            </button>
        </div>
    `;
    return card;
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    showCartNotification();
}

// Remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
}

// Update item quantity in cart
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartDisplay();
    }
}

// Update cart display
function updateCartDisplay() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart total
    cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = cartTotal.toFixed(2);
    
    // Update cart items
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">Your cart is empty</p>';
        return;
    }
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" 
                     alt="${item.name}" 
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                     style="width: 100%; height: 100%; object-fit: cover; border-radius: 6px;">
                <div class="cart-item-image-fallback" style="display: none; align-items: center; justify-content: center; width: 100%; height: 100%; font-size: 1.5rem; color: #4caf50;">
                    ${item.fallback}
                </div>
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₱${item.price.toFixed(2)} each</div>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
}

// Toggle cart sidebar
function toggleCart() {
    cartSidebar.classList.toggle('open');
}

// Show cart notification
function showCartNotification() {
    // Simple notification - you could enhance this with a toast notification
    cartCount.style.animation = 'pulse 0.5s ease-in-out';
    setTimeout(() => {
        cartCount.style.animation = '';
    }, 500);
}

// Scroll to products section
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Open checkout modal
function openCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    updateOrderSummary();
    checkoutModal.classList.add('open');
    cartSidebar.classList.remove('open');
}

// Close checkout modal
function closeCheckout() {
    checkoutModal.classList.remove('open');
}

// Update order summary in checkout
function updateOrderSummary() {
    orderSummary.innerHTML = '';
    
    cart.forEach(item => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        orderItem.innerHTML = `
            <span>${item.name} x${item.quantity}</span>
            <span>₱${(item.price * item.quantity).toFixed(2)}</span>
        `;
        orderSummary.appendChild(orderItem);
    });
    
    orderTotal.textContent = cartTotal.toFixed(2);
    populatePickupDays(); // Ensure pickup days are updated
}

// Populate pickup days
function populatePickupDays() {
    const pickupDaySelect = document.getElementById('pickupDay');
    if (!pickupDaySelect) return;

    pickupDaySelect.innerHTML = ''; // Clear existing options
    const today = new Date();
    for (let i = 0; i < 7; i++) {
        const day = new Date(today);
        day.setDate(today.getDate() + i);
        const option = document.createElement('option');
        option.value = day.toISOString().split('T')[0]; // YYYY-MM-DD format
        option.textContent = day.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
        pickupDaySelect.appendChild(option);
    }
}

// Place order
function placeOrder() {
    // Get form data
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    
    // Validate form
    if (!firstName || !lastName || !email || !phone || !address) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Generate order number
    const orderNumber = 'FM' + Date.now().toString().slice(-6);
    
    // Simulate order processing
    const orderData = {
        orderNumber,
        customer: {
            firstName,
            lastName,
            email,
            phone,
            address
        },
        paymentMethod,
        items: cart.map(item => ({
            id: item.id,
            name: item.name,
            image: item.image,
            quantity: item.quantity,
            price: item.price,
            total: item.price * item.quantity
        })),
        total: cartTotal,
        orderDate: new Date().toISOString(),
        status: 'pending'
    };
    
    // Add to order history
    orderHistory.unshift(orderData);
    saveOrderHistory();
    
    console.log('Order placed:', orderData);
    
    // Show success modal
    checkoutModal.classList.remove('open');
    successModal.classList.add('open');
    
    // Clear cart
    cart = [];
    updateCartDisplay();
    
    // Reset form
    document.getElementById('customerForm').reset();
}

// Close success modal
function closeSuccessModal() {
    successModal.classList.remove('open');
}

// Close modals when clicking outside
document.addEventListener('click', function(e) {
    if (e.target === checkoutModal) {
        closeCheckout();
    }
    if (e.target === successModal) {
        closeSuccessModal();
    }
});

// Close modals with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeCheckout();
        closeSuccessModal();
        cartSidebar.classList.remove('open');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Order History Functions
function loadOrderHistory() {
    const saved = localStorage.getItem('farmersMarketOrders');
    if (saved) {
        orderHistory = JSON.parse(saved);
    }
}

function saveOrderHistory() {
    localStorage.setItem('farmersMarketOrders', JSON.stringify(orderHistory));
}

function showOrderHistory() {
    displayOrderHistory();
    orderHistoryModal.classList.add('open');
}

function closeOrderHistory() {
    orderHistoryModal.classList.remove('open');
}

function displayOrderHistory() {
    orderHistoryBody.innerHTML = '';
    
    if (orderHistory.length === 0) {
        orderHistoryBody.innerHTML = `
            <div class="empty-orders">
                <i class="fas fa-shopping-bag"></i>
                <h3>No Orders Yet</h3>
                <p>You haven't placed any orders yet. Start shopping to see your order history here!</p>
            </div>
        `;
        return;
    }
    
    orderHistory.forEach((order, index) => {
        const orderCard = createOrderCard(order, index);
        orderHistoryBody.appendChild(orderCard);
    });
}

function createOrderCard(order, index) {
    const orderCard = document.createElement('div');
    orderCard.className = 'order-card';
    
    const orderDate = new Date(order.orderDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    const statusClass = order.status || 'pending';
    const statusText = statusClass.charAt(0).toUpperCase() + statusClass.slice(1);
    
    orderCard.innerHTML = `
        <div class="order-header">
            <div class="order-number">Order #${order.orderNumber}</div>
            <div class="order-date">${orderDate}</div>
            <div class="order-status ${statusClass}">${statusText}</div>
        </div>
        
        <div class="order-customer">
            <h4>Customer Information</h4>
            <div class="customer-details">
                <div><strong>Name:</strong> ${order.customer.firstName} ${order.customer.lastName}</div>
                <div><strong>Email:</strong> ${order.customer.email}</div>
                <div><strong>Phone:</strong> ${order.customer.phone}</div>
                <div><strong>Address:</strong> ${order.customer.address}</div>
            </div>
        </div>
        
        <div class="order-items">
            <h4>Order Items</h4>
            ${order.items.map(item => `
                <div class="order-item">
                    <div class="item-details">
                        <div class="item-image">
                            <img src="${item.image}" 
                                 alt="${item.name}" 
                                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                                 style="width: 100%; height: 100%; object-fit: cover; border-radius: 6px;">
                            <div class="item-image-fallback" style="display: none; align-items: center; justify-content: center; width: 100%; height: 100%; font-size: 1.2rem; color: #4caf50;">
                                ${item.fallback}
                            </div>
                        </div>
                        <div class="item-info">
                            <div class="item-name">${item.name}</div>
                            <div class="item-quantity">Qty: ${item.quantity}</div>
                        </div>
                    </div>
                    <div class="item-price">₱${item.total.toFixed(2)}</div>
                </div>
            `).join('')}
        </div>
        
        <div class="order-total">
            <span>Total Amount</span>
            <span>₱${order.total.toFixed(2)}</span>
        </div>
        
        <div class="order-actions">
            <button class="order-action-btn reorder-btn" onclick="reorderItems(${index})">
                <i class="fas fa-redo"></i> Reorder
            </button>
            <button class="order-action-btn view-details-btn" onclick="toggleOrderDetails(${index})">
                <i class="fas fa-info-circle"></i> View Details
            </button>
        </div>
        
        <div class="order-details-expanded" id="orderDetails${index}" style="display: none;">
            <div class="payment-info">
                <h5>Payment Information</h5>
                <div class="payment-method">
                    <i class="fas fa-credit-card"></i>
                    <span>Payment Method: ${order.paymentMethod.charAt(0).toUpperCase() + order.paymentMethod.slice(1)}</span>
                </div>
            </div>
        </div>
    `;
    
    return orderCard;
}

function toggleOrderDetails(index) {
    const detailsElement = document.getElementById(`orderDetails${index}`);
    if (detailsElement.style.display === 'none') {
        detailsElement.style.display = 'block';
    } else {
        detailsElement.style.display = 'none';
    }
}

function reorderItems(index) {
    const order = orderHistory[index];
    
    // Clear current cart
    cart = [];
    
    // Add items from the order to cart
    order.items.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (product) {
            cart.push({
                ...product,
                quantity: item.quantity
            });
        }
    });
    
    // Update cart display
    updateCartDisplay();
    
    // Close order history modal
    closeOrderHistory();
    
    // Show cart
    cartSidebar.classList.add('open');
    
    // Scroll to products
    scrollToProducts();
    
    // Show notification
    alert('Items have been added to your cart!');
}

// Update close modals functionality
document.addEventListener('click', function(e) {
    if (e.target === checkoutModal) {
        closeCheckout();
    }
    if (e.target === successModal) {
        closeSuccessModal();
    }
    if (e.target === orderHistoryModal) {
        closeOrderHistory();
    }
});

// Contact Form Functions
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
}

function handleContactForm(e) {
    e.preventDefault();
    
    // Get form data
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const phone = document.getElementById('contactPhone').value;
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value;
    
    // Validate form
    if (!name || !email || !subject || !message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Create contact message object
    const contactData = {
        name,
        email,
        phone,
        subject,
        message,
        timestamp: new Date().toISOString()
    };
    
    // Save to localStorage (in a real app, this would be sent to a server)
    saveContactMessage(contactData);
    
    // Show success message
    showContactSuccess();
    
    // Reset form
    document.getElementById('contactForm').reset();
}

function saveContactMessage(contactData) {
    let messages = JSON.parse(localStorage.getItem('farmersMarketMessages') || '[]');
    messages.unshift(contactData);
    localStorage.setItem('farmersMarketMessages', JSON.stringify(messages));
}

function showContactSuccess() {
    // Create success notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #4caf50, #66bb6a);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        font-weight: 600;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.innerHTML = `
        <i class="fas fa-check-circle" style="margin-right: 0.5rem;"></i>
        Message sent successfully! We'll get back to you soon.
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Update keyboard functionality
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeCheckout();
        closeSuccessModal();
        closeOrderHistory();
        cartSidebar.classList.remove('open');
    }
});

// Add some CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); }
    }
    
    .product-card {
        animation: fadeInUp 0.6s ease-out;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .cart-item {
        animation: slideInRight 0.3s ease-out;
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(20px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(20px);
        }
    }
`;
document.head.appendChild(style);