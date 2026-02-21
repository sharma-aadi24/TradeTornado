// Helper functions for localStorage management and Authentication

/**
 * Authentication Guard: Checks if a user is logged in.
 */
function checkAuth() {
    const user = getCurrentUser();
    const isLoginPage = window.location.pathname.includes('login.html');

    if (!user && !isLoginPage) {
        window.location.href = 'login.html';
    } else if (user && isLoginPage) {
        window.location.href = 'index.html';
    }
}

function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

/**
 * Saves a new item with owner details
 */
function saveItem(item) {
    const user = getCurrentUser();
    if (!user) return;

    item.ownerEmail = user.email;
    item.ownerName = user.name;

    const items = getItems();
    items.push(item);
    localStorage.setItem('items', JSON.stringify(items));
}

function getItems() {
    const items = localStorage.getItem('items');
    return items ? JSON.parse(items) : [];
}

function deleteItem(itemId) {
    let items = getItems();
    items = items.filter(item => item.id !== itemId);
    localStorage.setItem('items', JSON.stringify(items));
    if (typeof renderItems === 'function') renderItems();
    if (typeof renderProfileItems === 'function') renderProfileItems();
}

/**
 * Wishlist management
 */
function addToWishlist(item) {
    const wishlist = getWishlist();
    const exists = wishlist.some(fav => fav.id === item.id);
    if (!exists) {
        wishlist.push(item);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        alert('Added to wishlist!');
    } else {
        alert('Item is already in your wishlist!');
    }
}

function getWishlist() {
    const wishlist = localStorage.getItem('wishlist');
    return wishlist ? JSON.parse(wishlist) : [];
}

function removeFromWishlist(itemId) {
    let wishlist = getWishlist();
    wishlist = wishlist.filter(i => i.id !== itemId);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    if (typeof renderWishlist === 'function') renderWishlist();
}

/**
 * Purchase Flow Logic
 */
function navigateToPurchase(itemId) {
    localStorage.setItem('selectedItem', itemId);
    window.location.href = 'purchase.html';
}

function getPurchasedItems() {
    const purchased = localStorage.getItem('purchasedItems');
    return purchased ? JSON.parse(purchased) : [];
}

function confirmPurchase(item) {
    const user = getCurrentUser();
    if (!user) return;

    const purchasedItems = getPurchasedItems();
    const purchaseRecord = {
        ...item,
        buyerEmail: user.email,
        buyerName: user.name,
        purchaseDate: new Date().toLocaleDateString()
    };
    purchasedItems.push(purchaseRecord);
    localStorage.setItem('purchasedItems', JSON.stringify(purchasedItems));

    let items = getItems();
    items = items.filter(i => i.id !== item.id);
    localStorage.setItem('items', JSON.stringify(items));

    let wishlist = getWishlist();
    wishlist = wishlist.filter(i => i.id !== item.id);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));

    // Clear messages for this item as it's sold
    // (Optional: In a real app we might keep them, but here we'll keep storage clean)
    // let messages = getMessages();
    // messages = messages.filter(m => m.itemId !== item.id);
    // localStorage.setItem('messages', JSON.stringify(messages));

    alert('Purchase successful!');
    window.location.href = 'profile.html';
}

/**
 * Messaging & Negotiation Logic
 */
function getMessages() {
    const messages = localStorage.getItem('messages');
    return messages ? JSON.parse(messages) : [];
}

function sendMessage(itemId, receiverEmail, messageText) {
    const user = getCurrentUser();
    if (!user) return;

    const messages = getMessages();
    const newMessage = {
        itemId: itemId,
        senderEmail: user.email,
        senderName: user.name,
        receiverEmail: receiverEmail,
        messageText: messageText,
        timestamp: new Date().toLocaleString()
    };

    messages.push(newMessage);
    localStorage.setItem('messages', JSON.stringify(messages));

    if (typeof renderChat === 'function') {
        renderChat();
    }
}

/**
 * Seeds sample data
 */
function seedSampleData() {
    const items = getItems();
    if (items.length === 0) {
        const sampleItems = [
            {
                id: 1,
                name: "Scientific Calculator CASIO",
                category: "Calculators",
                condition: "Good",
                type: "Resale",
                price: "500",
                contactPhone: "9876543210",
                ownerName: "Admin User",
                ownerEmail: "admin@tradetornado.com"
            }
        ];
        localStorage.setItem('items', JSON.stringify(sampleItems));
    }
}



checkAuth();
seedSampleData();
