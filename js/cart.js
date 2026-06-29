// js/cart.js

// LocalStorage se cart data load karne ka function
function loadCartFromStorage() {
    const savedCart = localStorage.getItem("shopping-cart");
    return savedCart ? JSON.parse(savedCart) : [];
}

// Cart ko LocalStorage me save karne ka function (Under 20 lines)
function saveCartToStorage(cart) {
    localStorage.setItem("shopping-cart", JSON.stringify(cart));
}

// Cart me item add karne ka logic (Under 20 lines)
function addItemToCart(cart, product, quantity = 1) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity: quantity });
    }
    
    saveCartToStorage(cart);
    return cart;
}

// Cart se item remove karne ka logic
function removeItemFromCart(cart, productId) {
    const updatedCart = cart.filter(item => item.id !== productId);
    saveCartToStorage(updatedCart);
    return updatedCart;
}

// Cart ki quantity update karne ka logic (+ / - buttons ke liye)
function updateItemQuantity(cart, productId, newQty) {
    const item = cart.find(item => item.id === productId);
    if (item && newQty > 0) {
        item.quantity = newQty;
    }
    saveCartToStorage(cart);
    return cart;
}

// Subtotal calculate karne ka function
function calculateCartSubtotal(cart) {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
}