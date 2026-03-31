// Product Database
const products = [
    {
        id: 1,
        name: "Hydrating Facial Serum with Hyaluronic Acid",
        price: 29.99,
        comparePrice: 45.00,
        image: "images/shopping1.webp",
        description: "Deeply hydrate and rejuvenate your skin with our natural formula.",
        category: "featured"
    },
    {
        id: 2,
        name: "Vitamin C Brightening Moisturizer",
        price: 34.99,
        comparePrice: 52.00,
        image: "images/shopping2.webp",
        description: "Reduce dark spots and achieve glowing skin.",
        category: "featured"
    },
    {
        id: 3,
        name: "Gentle Exfoliating Face Scrub",
        price: 24.99,
        comparePrice: 38.00,
        image: "images/shopping3.webp",
        description: "Remove dead skin cells and reveal smoother skin.",
        category: "featured"
    }
];

// Cart Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Update cart count in header
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('#cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
}

// Add to cart function
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    alert(`${product.name} added to cart!`);
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    displayCart();
}

// Update quantity
function updateQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            saveCart();
            displayCart();
        }
    }
}

// Display cart items
function displayCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty. <a href="products.html">Continue Shopping</a></p>';
        document.getElementById('subtotal').textContent = '$0.00';
        document.getElementById('total').textContent = '$0.00';
        return;
    }
    
    let subtotal = 0;
    let cartHtml = '';
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        cartHtml += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-title">${item.name}</div>
                <div>
                    <input type="number" value="${item.quantity}" min="1" 
                           onchange="updateQuantity(${item.id}, this.value)" 
                           style="width: 60px; padding: 5px;">
                </div>
                <div class="cart-item-price">$${itemTotal.toFixed(2)}</div>
                <button onclick="removeFromCart(${item.id})" class="remove-item">🗑️</button>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = cartHtml;
    
    const shipping = subtotal > 50 ? 0 : 5.99;
    const total = subtotal + shipping;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Display products on homepage and products page
function displayProducts() {
    const featuredContainer = document.getElementById('featured-products');
    const allProductsContainer = document.getElementById('all-products');
    
    const productCard = (product) => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">
                    $${product.price}
                    <span class="compare-price">$${product.comparePrice}</span>
                </div>
                <button onclick="addToCart(${product.id})" class="add-to-cart">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
    
    if (featuredContainer) {
        const featuredProducts = products.filter(p => p.category === 'featured');
        featuredContainer.innerHTML = featuredProducts.map(productCard).join('');
    }
    
    if (allProductsContainer) {
        allProductsContainer.innerHTML = products.map(productCard).join('');
    }
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    alert('Thank you for your order! (This is a demo store)');
    cart = [];
    saveCart();
    window.location.href = 'index.html';
}

// Newsletter subscription
function initNewsletter() {
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;
            alert(`Thanks for subscribing! 10% off code sent to ${email}`);
            newsletterForm.reset();
        });
    }
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    displayCart();
    updateCartCount();
    initNewsletter();
});