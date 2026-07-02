// ============================================
// CHECKOUT.JS - GESTIÓN DEL CHECKOUT
// ============================================

const CHECKOUT_KEY = 'checkout_data';

// ============================================
// PROCEDER AL CHECKOUT
// ============================================

function proceedToCheckout() {
    const cart = getFromStorage('cart') || [];

    if (cart.length === 0) {
        showAlert('Tu carrito está vacío', 'warning');
        return;
    }

    // Abrir modal de checkout
    const checkoutModal = new bootstrap.Modal(document.getElementById('checkoutModal'));
    checkoutModal.show();

    // Resetear formulario
    document.getElementById('checkoutForm').reset();
}

// ============================================
// VALIDAR PASO 1: DATOS
// ============================================

function validateCheckoutStep1() {
    const fullName = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value;

    // Validaciones
    if (!validateFullName(fullName)) {
        showAlert('Por favor ingresa un nombre válido (mínimo 3 caracteres)', 'warning');
        return;
    }

    if (!isValidPeruvianPhone(phone)) {
        showAlert('Por favor ingresa un celular válido (9 dígitos)', 'warning');
        return;
    }

    if (!validateAddress(address)) {
        showAlert('Por favor ingresa una dirección válida (mínimo 5 caracteres)', 'warning');
        return;
    }

    if (!city) {
        showAlert('Por favor selecciona tu ciudad/provincia', 'warning');
        return;
    }

    // Validar cantidad mínima según provincia
    const validation = validateMinimumOrder(city);
    if (!validation.valid) {
        showAlert(validation.message, 'warning');
        return;
    }

    // Guardar datos
    const checkoutData = {
        fullName: fullName,
        phone: phone,
        address: address,
        city: city
    };

    saveToStorage(CHECKOUT_KEY, checkoutData);

    // Ir al paso 2 (Pago)
    goToPaymentStep();
}

// ============================================
// IR AL PASO DE PAGO
// ============================================

function goToPaymentStep() {
    // Cambiar tab
    const paymentTab = document.querySelector('[data-bs-target="#step2"]');
    if (paymentTab) {
        paymentTab.click();
    }

    // Mostrar resumen de pago
    displayPaymentSummary();

    // Generar QR
    generateQRCode();
}

// ============================================
// MOSTRAR RESUMEN DE PAGO
// ============================================

function displayPaymentSummary() {
    const cart = getFromStorage('cart') || [];
    const total = calculateCartTotal();

    const summaryHtml = cart.map(item => `
        <div class="d-flex justify-content-between mb-2">
            <span>${item.name} x${item.quantity}</span>
            <span>${formatCurrency(item.price * item.quantity)}</span>
        </div>
    `).join('');

    const paymentSummary = document.getElementById('payment-summary');
    if (paymentSummary) {
        paymentSummary.innerHTML = summaryHtml;
    }

    const paymentTotal = document.getElementById('payment-total');
    if (paymentTotal) {
        paymentTotal.textContent = formatCurrency(total);
    }
}

// ============================================
// GENERAR CÓDIGO QR
// ============================================

function generateQRCode() {
    const total = calculateCartTotal();
    const qrContainer = document.getElementById('qr-code');

    if (!qrContainer) return;

    // Limpiar QR anterior
    qrContainer.innerHTML = '';

    // Crear QR con monto
    const qrText = `Yape/Plin - Monto: S/ ${total.toFixed(2)}`;

    // Para Yape/Plin manual, mostrar instrucciones claras
    // El QR generico no funciona con Yape
    const qrHtml = `
        <div class="alert alert-info mb-3">
            <strong><i class="bi bi-info-circle"></i> Instrucciones de Pago:</strong><br>
            <small>Abre tu aplicacion Yape o Plin y realiza una transferencia al numero que aparece abajo.</small>
        </div>
        <div class="payment-instruction bg-light p-4 rounded text-center">
            <p class="mb-2 text-muted"><strong>Monto a transferir:</strong></p>
            <p style="font-size: 2rem; color: #A7C4A0; font-weight: bold; margin-bottom: 1.5rem;">S/ ${total.toFixed(2)}</p>
            <p class="mb-2 text-muted"><strong>Numero Yape/Plin:</strong></p>
            <p style="font-size: 1.3rem; font-weight: bold; color: #2D3E2D; margin-bottom: 1rem; font-family: monospace; background-color: #f0f0f0; padding: 1rem; border-radius: 8px;">+51 934 820 460</p>
            <button type="button" class="btn btn-sm btn-outline-primary" onclick="copyToClipboard('+51 934 820 460')"><i class="bi bi-clipboard"></i> Copiar numero</button>
            <p class="text-muted mt-3 mb-0"><small>Despues de transferir, haz clic en Ya realice el pago</small></p>
        </div>
    `;

    qrContainer.innerHTML = qrHtml;
}

// ============================================
// CONFIRMAR PAGO
// ============================================

function confirmPayment() {
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

    if (!paymentMethod) {
        showAlert('Por favor selecciona un método de pago', 'warning');
        return;
    }

    // Guardar datos de pago
    const checkoutData = getFromStorage(CHECKOUT_KEY) || {};
    checkoutData.paymentMethod = paymentMethod;
    checkoutData.paymentDate = new Date().toISOString();
    checkoutData.orderId = generateOrderId();

    saveToStorage(CHECKOUT_KEY, checkoutData);

    // Ir al paso 3 (Confirmación)
    goToConfirmationStep();
}

// ============================================
// IR AL PASO DE CONFIRMACIÓN
// ============================================

function goToConfirmationStep() {
    // Cambiar tab
    const confirmationTab = document.querySelector('[data-bs-target="#step3"]');
    if (confirmationTab) {
        confirmationTab.click();
    }

    // Mostrar resumen del pedido
    displayOrderSummary();
}

// ============================================
// MOSTRAR RESUMEN DEL PEDIDO
// ============================================

function displayOrderSummary() {
    const cart = getFromStorage('cart') || [];
    const checkoutData = getFromStorage(CHECKOUT_KEY) || {};
    const total = calculateCartTotal();

    // Resumen de items
    const orderItemsHtml = cart.map(item => `
        <div class="d-flex justify-content-between mb-2">
            <span>${item.name} x${item.quantity}</span>
            <span>${formatCurrency(item.price * item.quantity)}</span>
        </div>
    `).join('');

    const orderItems = document.getElementById('order-items');
    if (orderItems) {
        orderItems.innerHTML = orderItemsHtml;
    }

    // Total
    const orderTotal = document.getElementById('order-total');
    if (orderTotal) {
        orderTotal.textContent = formatCurrency(total);
    }

    // Número de pedido
    const orderNumber = document.getElementById('order-number');
    if (orderNumber) {
        orderNumber.textContent = checkoutData.orderId || '#000000';
    }

    // Datos de entrega
    document.getElementById('confirm-name').textContent = checkoutData.fullName || '';
    document.getElementById('confirm-phone').textContent = checkoutData.phone || '';
    document.getElementById('confirm-address').textContent = checkoutData.address || '';
    document.getElementById('confirm-city').textContent = checkoutData.city || '';
}

// ============================================
// ENVIAR POR WHATSAPP
// ============================================

function sendWhatsApp() {
    const cart = getFromStorage('cart') || [];
    const checkoutData = getFromStorage(CHECKOUT_KEY) || {};
    const total = calculateCartTotal();

    // Construir mensaje
    let message = `*Confirmación de Pedido*\n\n`;
    message += `*Número de Pedido:* ${checkoutData.orderId}\n`;
    message += `*Fecha:* ${getCurrentDate()}\n\n`;

    message += `*Productos:*\n`;
    cart.forEach(item => {
        message += `• ${item.name} x${item.quantity} - S/ ${formatCurrency(item.price * item.quantity)}\n`;
    });

    message += `\n*Total:* S/ ${formatCurrency(total)}\n\n`;

    message += `*Datos de Entrega:*\n`;
    message += `Nombre: ${checkoutData.fullName}\n`;
    message += `Celular: ${checkoutData.phone}\n`;
    message += `Dirección: ${checkoutData.address}\n`;
    message += `Ciudad: ${checkoutData.city}\n\n`;

    message += `*Método de Pago:* ${checkoutData.paymentMethod === 'yape' ? 'Yape' : 'Plin'}\n`;
    message += `Gracias por tu compra. Nos pondremos en contacto pronto.`;

    // Codificar mensaje
    const encodedMessage = encodeURIComponent(message);

    // Abrir WhatsApp
    const whatsappUrl = `https://wa.me/51934820460?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');

    showAlert('Abriendo WhatsApp...', 'info');
}

// ============================================
// RESETEAR CHECKOUT
// ============================================

function resetCheckout() {
    // Limpiar datos
    removeFromStorage(CHECKOUT_KEY);
    removeFromStorage('cart');

    // Actualizar UI
    updateCartUI();

    // Cerrar modal
    const checkoutModal = bootstrap.Modal.getInstance(document.getElementById('checkoutModal'));
    if (checkoutModal) {
        checkoutModal.hide();
    }

    // Mostrar mensaje
    showAlert('Carrito vaciado. ¡Listo para una nueva compra!', 'success');

    // Scroll al inicio
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// CAMBIAR CIUDAD Y VALIDAR MÍNIMO
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const citySelect = document.getElementById('city');
    const minOrderWarning = document.getElementById('minOrderWarning');

    if (citySelect) {
        citySelect.addEventListener('change', function() {
            const cart = getFromStorage('cart') || [];
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

            if (this.value !== 'Huancayo' && this.value !== '') {
                if (totalItems < 3) {
                    minOrderWarning.classList.remove('d-none');
                } else {
                    minOrderWarning.classList.add('d-none');
                }
            } else {
                minOrderWarning.classList.add('d-none');
            }
        });
    }
});

// ============================================
// VALIDAR CHECKOUT AL CARGAR
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar validaciones de Bootstrap
    const forms = document.querySelectorAll('.needs-validation');
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });
});

// ============================================
// EXPORTAR DATOS DE CHECKOUT
// ============================================

function exportCheckoutData() {
    const cart = getFromStorage('cart') || [];
    const checkoutData = getFromStorage(CHECKOUT_KEY) || {};

    return {
        orderId: checkoutData.orderId,
        customer: {
            name: checkoutData.fullName,
            phone: checkoutData.phone,
            address: checkoutData.address,
            city: checkoutData.city
        },
        items: cart,
        total: calculateCartTotal(),
        paymentMethod: checkoutData.paymentMethod,
        timestamp: checkoutData.paymentDate || new Date().toISOString()
    };
}

// ============================================
// COPIAR AL PORTAPAPELES
// ============================================

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showAlert('Numero copiado al portapapeles', 'success');
    }).catch(() => {
        showAlert('No se pudo copiar el numero', 'warning');
    });
}
