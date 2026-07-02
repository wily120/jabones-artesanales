// ============================================
// SCRIPT.JS - FUNCIONES GENERALES
// ============================================

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    console.log('Aplicación iniciada');
    loadCartFromStorage();
    setupEventListeners();
}

// ============================================
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
    // Formulario de contacto
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // Cerrar modal al enviar checkout
    const checkoutModal = document.getElementById('checkoutModal');
    if (checkoutModal) {
        checkoutModal.addEventListener('hidden.bs.modal', function() {
            // Resetear si es necesario
        });
    }
}

// ============================================
// FORMULARIO DE CONTACTO
// ============================================

function handleContactForm(e) {
    e.preventDefault();

    const formData = new FormData(this);
    const name = this.querySelector('input[placeholder="Tu nombre"]').value;
    const email = this.querySelector('input[placeholder="Tu email"]').value;
    const subject = this.querySelector('input[placeholder="Asunto"]').value;
    const message = this.querySelector('textarea[placeholder="Tu mensaje"]').value;

    // Validación
    if (!name || !email || !subject || !message) {
        showAlert('Por favor completa todos los campos', 'warning');
        return;
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showAlert('Por favor ingresa un email válido', 'warning');
        return;
    }

    // Simular envío
    showAlert('Mensaje enviado correctamente. Nos pondremos en contacto pronto.', 'success');
    this.reset();
}

// ============================================
// ALERTAS
// ============================================

function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.setAttribute('role', 'alert');
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    // Insertar en el body
    document.body.insertBefore(alertDiv, document.body.firstChild);

    // Auto-cerrar después de 5 segundos
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// ============================================
// UTILIDADES
// ============================================

// Formatear moneda
function formatCurrency(amount) {
    return 'S/ ' + parseFloat(amount).toFixed(2);
}

// Validar número de teléfono peruano
function isValidPeruvianPhone(phone) {
    const phoneRegex = /^9\d{8}$/;
    return phoneRegex.test(phone);
}

// Generar ID único
function generateOrderId() {
    return '#' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

// Obtener fecha actual formateada
function getCurrentDate() {
    const date = new Date();
    return date.toLocaleDateString('es-PE', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// ============================================
// LOCALSTORAGE
// ============================================

function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error('Error al guardar en localStorage:', e);
    }
}

function getFromStorage(key) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (e) {
        console.error('Error al leer de localStorage:', e);
        return null;
    }
}

function removeFromStorage(key) {
    try {
        localStorage.removeItem(key);
    } catch (e) {
        console.error('Error al eliminar de localStorage:', e);
    }
}

// ============================================
// SCROLL SUAVE
// ============================================

function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ============================================
// ANIMACIONES DE ENTRADA
// ============================================

function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// VALIDACIONES
// ============================================

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateFullName(name) {
    return name.trim().length >= 3;
}

function validateAddress(address) {
    return address.trim().length >= 5;
}

// ============================================
// UTILIDADES DE ARRAY
// ============================================

function findProductInCart(productName) {
    const cart = getFromStorage('cart') || [];
    return cart.find(item => item.name === productName);
}

function updateProductQuantity(productName, newQuantity) {
    const cart = getFromStorage('cart') || [];
    const product = cart.find(item => item.name === productName);
    if (product) {
        product.quantity = newQuantity;
        saveToStorage('cart', cart);
    }
}

function removeProductFromCart(productName) {
    let cart = getFromStorage('cart') || [];
    cart = cart.filter(item => item.name !== productName);
    saveToStorage('cart', cart);
}

// ============================================
// CÁLCULOS
// ============================================

function calculateCartTotal() {
    const cart = getFromStorage('cart') || [];
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function calculateCartItems() {
    const cart = getFromStorage('cart') || [];
    return cart.reduce((total, item) => total + item.quantity, 0);
}

// ============================================
// DEBUG
// ============================================

function debugCart() {
    const cart = getFromStorage('cart') || [];
    console.log('Carrito actual:', cart);
    console.log('Total:', calculateCartTotal());
    console.log('Cantidad de items:', calculateCartItems());
}

// ============================================
// INICIALIZAR OBSERVADOR DE ELEMENTOS
// ============================================

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeElements);
} else {
    observeElements();
}

// ============================================
// MANEJO DE ERRORES GLOBAL
// ============================================

window.addEventListener('error', function(event) {
    console.error('Error global:', event.error);
});

window.addEventListener('unhandledrejection', function(event) {
    console.error('Promise rechazada sin manejar:', event.reason);
});
