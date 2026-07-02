// ============================================
// CART.JS - GESTIÓN DEL CARRITO
// ============================================

const CART_KEY = 'cart';

// ============================================
// INICIALIZAR CARRITO
// ============================================

function loadCartFromStorage() {
    const cart = getFromStorage(CART_KEY) || [];
    updateCartUI();
    return cart;
}

// ============================================
// AGREGAR AL CARRITO
// ============================================

function addToCart(productName, price, image) {
    // Obtener carrito actual
    let cart = getFromStorage(CART_KEY) || [];

    // Verificar si el producto ya existe
    const existingProduct = cart.find(item => item.name === productName);

    if (existingProduct) {
        // Incrementar cantidad
        existingProduct.quantity += 1;
    } else {
        // Agregar nuevo producto
        cart.push({
            name: productName,
            price: price,
            image: image,
            quantity: 1,
            id: Date.now()
        });
    }

    // Guardar en localStorage
    saveToStorage(CART_KEY, cart);

    // Actualizar UI
    updateCartUI();

    // Mostrar notificación
    showAlert(`${productName} agregado al carrito`, 'success');

    // Scroll suave al carrito
    setTimeout(() => {
        const cartButton = document.querySelector('[data-bs-target="#cartOffcanvas"]');
        if (cartButton) {
            cartButton.click();
        }
    }, 300);
}

// ============================================
// ACTUALIZAR UI DEL CARRITO
// ============================================

function updateCartUI() {
    const cart = getFromStorage(CART_KEY) || [];

    // Actualizar contador
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }

    // Actualizar items del carrito
    const cartItemsContainer = document.getElementById('cart-items');
    const cartEmpty = document.getElementById('cart-empty');

    if (cartItemsContainer) {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '';
            if (cartEmpty) cartEmpty.style.display = 'block';
        } else {
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">${formatCurrency(item.price)}</div>
                    </div>
                    <div class="cart-item-quantity">
                        <button onclick="decrementQuantity('${item.name}')">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="incrementQuantity('${item.name}')">+</button>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart('${item.name}')">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            `).join('');

            if (cartEmpty) cartEmpty.style.display = 'none';
        }
    }

    // Actualizar totales
    updateCartTotals();

    // Habilitar/deshabilitar botón checkout
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
    }
}

// ============================================
// ACTUALIZAR TOTALES
// ============================================

function updateCartTotals() {
    const cart = getFromStorage(CART_KEY) || [];
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal; // Sin impuestos por ahora

    const subtotalElement = document.getElementById('cart-subtotal');
    const totalElement = document.getElementById('cart-total');

    if (subtotalElement) {
        subtotalElement.textContent = formatCurrency(subtotal);
    }

    if (totalElement) {
        totalElement.textContent = formatCurrency(total);
    }
}

// ============================================
// INCREMENTAR CANTIDAD
// ============================================

function incrementQuantity(productName) {
    let cart = getFromStorage(CART_KEY) || [];
    const product = cart.find(item => item.name === productName);

    if (product) {
        product.quantity += 1;
        saveToStorage(CART_KEY, cart);
        updateCartUI();
    }
}

// ============================================
// DECREMENTAR CANTIDAD
// ============================================

function decrementQuantity(productName) {
    let cart = getFromStorage(CART_KEY) || [];
    const product = cart.find(item => item.name === productName);

    if (product) {
        if (product.quantity > 1) {
            product.quantity -= 1;
            saveToStorage(CART_KEY, cart);
            updateCartUI();
        } else {
            removeFromCart(productName);
        }
    }
}

// ============================================
// ELIMINAR DEL CARRITO
// ============================================

function removeFromCart(productName) {
    let cart = getFromStorage(CART_KEY) || [];
    cart = cart.filter(item => item.name !== productName);
    saveToStorage(CART_KEY, cart);
    updateCartUI();
    showAlert(`${productName} eliminado del carrito`, 'info');
}

// ============================================
// VACIAR CARRITO
// ============================================

function clearCart() {
    if (confirm('¿Estás seguro de que deseas vaciar el carrito?')) {
        removeFromStorage(CART_KEY);
        updateCartUI();
        showAlert('Carrito vaciado', 'info');
    }
}

// ============================================
// OBTENER CARRITO
// ============================================

function getCart() {
    return getFromStorage(CART_KEY) || [];
}

// ============================================
// VALIDAR CANTIDAD MÍNIMA
// ============================================

function validateMinimumOrder(city) {
    const cart = getFromStorage(CART_KEY) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    // Si es Huancayo, no hay restricción
    if (city === 'Huancayo') {
        return { valid: true, message: '' };
    }

    // Para otras provincias, mínimo 3 unidades
    if (totalItems < 3) {
        return {
            valid: false,
            message: `Para clientes de ${city}, el pedido mínimo es de 3 unidades. Actualmente tienes ${totalItems}.`
        };
    }

    return { valid: true, message: '' };
}

// ============================================
// EXPORTAR CARRITO COMO OBJETO
// ============================================

function exportCartData() {
    const cart = getFromStorage(CART_KEY) || [];
    return {
        items: cart,
        total: calculateCartTotal(),
        itemCount: calculateCartItems(),
        timestamp: new Date().toISOString()
    };
}

// ============================================
// INICIALIZAR CARRITO AL CARGAR
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    loadCartFromStorage();
});
