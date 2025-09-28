// DOM elements
const totalOrders = document.getElementById('totalOrders');
const totalProducts = document.getElementById('totalProducts');
const totalMessages = document.getElementById('totalMessages');
const totalRevenue = document.getElementById('totalRevenue');
const productList = document.getElementById('productList');
const orderList = document.getElementById('orderList');
const messageList = document.getElementById('messageList');
const addProductModal = document.getElementById('addProductModal');
const editProductModal = document.getElementById('editProductModal');
const addProductForm = document.getElementById('addProductForm');
const editProductForm = document.getElementById('editProductForm');

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    updateDashboardStats();
    loadProducts();
    loadOrders();
    loadMessages();
    addProductForm.addEventListener('submit', handleAddProduct);
    editProductForm.addEventListener('submit', handleEditProduct);
});

// Update dashboard stats
function updateDashboardStats() {
    const products = JSON.parse(localStorage.getItem('farmersMarketProducts') || '[]');
    const orders = JSON.parse(localStorage.getItem('farmersMarketOrders') || '[]');
    const messages = JSON.parse(localStorage.getItem('farmersMarketMessages') || '[]');
    
    totalProducts.textContent = products.length;
    totalOrders.textContent = orders.length;
    totalMessages.textContent = messages.length;
    
    const revenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
    totalRevenue.textContent = `₱${revenue.toFixed(2)}`;
}

// Load products
function loadProducts() {
    const products = JSON.parse(localStorage.getItem('farmersMarketProducts') || '[]');
    productList.innerHTML = '';
    
    products.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'admin-product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" 
                     alt="${product.name}" 
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                     style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;">
                <div class="product-image-fallback" style="display: none; align-items: center; justify-content: center; width: 100%; height: 100%; font-size: 2rem; color: #4caf50;">
                    ${product.fallback}
                </div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>Vendor: ${product.vendor}</p>
                <p>Category: ${product.category}</p>
                <p>Price: ₱${product.price.toFixed(2)}</p>
                <p>Stock: ${product.stock}</p>
                <p>${product.description}</p>
                <button class="edit-btn" onclick="openEditProductModal(${index})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="delete-btn" onclick="deleteProduct(${index})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;
        productList.appendChild(productCard);
    });
}

// Load orders with vendor and pickup day
function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('farmersMarketOrders') || '[]');
    orderList.innerHTML = '';
    
    orders.forEach((order, index) => {
        const orderCard = document.createElement('div');
        orderCard.className = 'admin-order-card';
        
        const orderDate = new Date(order.orderDate).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        const statusClass = order.status || 'pending';
        const vendors = [...new Set(order.items.map(item => item.vendor))];
        
        orderCard.innerHTML = `
            <div class="order-header">
                <div class="order-number">Order #${order.orderNumber}</div>
                <div class="order-date">${orderDate}</div>
                <div class="order-status ${statusClass}">${statusClass.charAt(0).toUpperCase() + statusClass.slice(1)}</div>
            </div>
            <div class="order-details">
                <p><strong>Customer:</strong> ${order.customer.firstName} ${order.customer.lastName}</p>
                <p><strong>Email:</strong> ${order.customer.email}</p>
                <p><strong>Phone:</strong> ${order.customer.phone}</p>
                <p><strong>Pickup Day:</strong> ${order.customer.pickupDay}</p>
                <p><strong>Payment:</strong> ${order.paymentMethod.charAt(0).toUpperCase() + order.paymentMethod.slice(1)}</p>
                <div class="order-items">
                    <h4>Items</h4>
                    ${vendors.map(vendor => `
                        <div class="vendor-section">
                            <h5>${vendor}</h5>
                            ${order.items.filter(item => item.vendor === vendor).map(item => `
                                <div class="order-item">
                                    <span>${item.name} x${item.quantity}</span>
                                    <span>₱${item.total.toFixed(2)}</span>
                                </div>
                            `).join('')}
                        </div>
                    `).join('')}
                </div>
                <p><strong>Total:</strong> ₱${order.total.toFixed(2)}</p>
            </div>
            <div class="order-actions">
                <select onchange="updateOrderStatus(${index}, this.value)">
                    <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                    <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                    <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>Completed</option>
                    <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                </select>
                <button class="delete-btn" onclick="deleteOrder(${index})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;
        orderList.appendChild(orderCard);
    });
}

// Load messages
function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('farmersMarketMessages') || '[]');
    messageList.innerHTML = '';
    
    messages.forEach((message, index) => {
        const messageCard = document.createElement('div');
        messageCard.className = 'message-card';
        
        const messageDate = new Date(message.timestamp).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        messageCard.innerHTML = `
            <div class="message-header">
                <h3>${message.subject}</h3>
                <div class="message-date">${messageDate}</div>
            </div>
            <div class="message-details">
                <p><strong>Name:</strong> ${message.name}</p>
                <p><strong>Email:</strong> ${message.email}</p>
                ${message.phone ? `<p><strong>Phone:</strong> ${message.phone}</p>` : ''}
                <p><strong>Message:</strong> ${message.message}</p>
            </div>
            <button class="delete-btn" onclick="deleteMessage(${index})">
                <i class="fas fa-trash"></i> Delete
            </button>
        `;
        messageList.appendChild(messageCard);
    });
}

// Add product
function handleAddProduct(e) {
    e.preventDefault();
    
    const products = JSON.parse(localStorage.getItem('farmersMarketProducts') || '[]');
    
    const newProduct = {
        id: products.length ? Math.max(...products.map(p => p.id)) + 1 : 1,
        name: document.getElementById('productName').value,
        price: parseFloat(document.getElementById('productPrice').value),
        description: document.getElementById('productDescription').value,
        image: document.getElementById('productImage').value || 'https://via.placeholder.com/300',
        fallback: document.getElementById('productFallback').value,
        category: document.getElementById('productCategory').value,
        vendor: document.getElementById('productVendor').value,
        stock: parseInt(document.getElementById('productStock').value)
    };
    
    products.push(newProduct);
    localStorage.setItem('farmersMarketProducts', JSON.stringify(products));
    
    loadProducts();
    updateDashboardStats();
    closeAddProductModal();
    addProductForm.reset();
}

// Open edit product modal
function openEditProductModal(index) {
    const products = JSON.parse(localStorage.getItem('farmersMarketProducts') || '[]');
    const product = products[index];
    
    document.getElementById('editProductId').value = index;
    document.getElementById('editProductName').value = product.name;
    document.getElementById('editProductPrice').value = product.price;
    document.getElementById('editProductDescription').value = product.description;
    document.getElementById('editProductImage').value = product.image;
    document.getElementById('editProductFallback').value = product.fallback;
    document.getElementById('editProductCategory').value = product.category;
    document.getElementById('editProductVendor').value = product.vendor;
    document.getElementById('editProductStock').value = product.stock;
    
    editProductModal.classList.add('open');
}

// Handle edit product
function handleEditProduct(e) {
    e.preventDefault();
    
    const index = parseInt(document.getElementById('editProductId').value);
    const products = JSON.parse(localStorage.getItem('farmersMarketProducts') || '[]');
    
    products[index] = {
        ...products[index],
        name: document.getElementById('editProductName').value,
        price: parseFloat(document.getElementById('editProductPrice').value),
        description: document.getElementById('editProductDescription').value,
        image: document.getElementById('editProductImage').value || 'https://via.placeholder.com/300',
        fallback: document.getElementById('editProductFallback').value,
        category: document.getElementById('editProductCategory').value,
        vendor: document.getElementById('editProductVendor').value,
        stock: parseInt(document.getElementById('editProductStock').value)
    };
    
    localStorage.setItem('farmersMarketProducts', JSON.stringify(products));
    
    loadProducts();
    updateDashboardStats();
    closeEditProductModal();
}

// Delete product
function deleteProduct(index) {
    if (confirm('Are you sure you want to delete this product?')) {
        const products = JSON.parse(localStorage.getItem('farmersMarketProducts') || '[]');
        products.splice(index, 1);
        localStorage.setItem('farmersMarketProducts', JSON.stringify(products));
        loadProducts();
        updateDashboardStats();
    }
}

// Update order status
function updateOrderStatus(index, status) {
    const orders = JSON.parse(localStorage.getItem('farmersMarketOrders') || '[]');
    orders[index].status = status;
    localStorage.setItem('farmersMarketOrders', JSON.stringify(orders));
    loadOrders();
    updateDashboardStats();
}

// Delete order
function deleteOrder(index) {
    if (confirm('Are you sure you want to delete this order?')) {
        const orders = JSON.parse(localStorage.getItem('farmersMarketOrders') || '[]');
        orders.splice(index, 1);
        localStorage.setItem('farmersMarketOrders', JSON.stringify(orders));
        loadOrders();
        updateDashboardStats();
    }
}

// Delete message
function deleteMessage(index) {
    if (confirm('Are you sure you want to delete this message?')) {
        const messages = JSON.parse(localStorage.getItem('farmersMarketMessages') || '[]');
        messages.splice(index, 1);
        localStorage.setItem('farmersMarketMessages', JSON.stringify(messages));
        loadMessages();
        updateDashboardStats();
    }
}

// Modal controls
function openAddProductModal() {
    addProductModal.classList.add('open');
}

function closeAddProductModal() {
    addProductModal.classList.remove('open');
}

function closeEditProductModal() {
    editProductModal.classList.remove('open');
}

// Close modals with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeAddProductModal();
        closeEditProductModal();
    }
});

// Close modals when clicking outside
document.addEventListener('click', function(e) {
    if (e.target === addProductModal) {
        closeAddProductModal();
    }
    if (e.target === editProductModal) {
        closeEditProductModal();
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            document.querySelectorAll('.admin-nav a').forEach(link => link.classList.remove('active'));
            this.classList.add('active');
        }
    });
});
