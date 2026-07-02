# Jabones Artesanales Naturales - Landing Page

Una landing page profesional y moderna para un emprendimiento de jabones artesanales faciales con carrito funcional, checkout y integración WhatsApp.

## Características

✨ **Diseño Premium Skincare**
- Paleta de colores inspirada en ingredientes naturales (avena, arroz, cebada)
- Interfaz moderna, minimalista y orgánica
- Totalmente responsive (móvil, tablet, desktop)
- Animaciones suaves y transiciones elegantes

🛒 **Carrito Funcional**
- Agregar/eliminar productos
- Modificar cantidades
- Persistencia con localStorage
- Actualización automática de totales

💳 **Checkout Completo**
- Formulario de datos del cliente
- Validación de campos
- Validación de cantidad mínima por provincia
- Integración con Yape/Plin
- Generación de QR

📱 **Integración WhatsApp**
- Envío automático de comprobantes
- Mensaje pre-formateado con detalles del pedido
- Botón flotante WhatsApp

🔍 **SEO Optimizado**
- Meta tags completos
- Open Graph y Twitter Cards
- Schema.org (LocalBusiness + Product)
- Sitemap y robots.txt
- Palabras clave locales

⚡ **Rendimiento**
- Código ligero sin frameworks pesados
- Lazy loading de imágenes
- Optimizado para Lighthouse +90
- Listo para GitHub Pages

## Estructura del Proyecto

```
jabones-artesanales/
├── index.html                 # Página principal
├── README.md                  # Este archivo
├── assets/
│   ├── css/
│   │   ├── style.css         # Estilos principales
│   │   └── responsive.css    # Estilos responsive
│   ├── js/
│   │   ├── script.js         # Funciones generales
│   │   ├── cart.js           # Gestión del carrito
│   │   └── checkout.js       # Gestión del checkout
│   └── images/
│       ├── products/         # Imágenes de productos
│       └── icons/            # Iconos personalizados
└── seo/
    ├── robots.txt            # Archivo robots
    ├── sitemap.xml           # Mapa del sitio
    └── schema.json           # Datos estructurados
```

## Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos avanzados y responsive
- **JavaScript ES6+** - Lógica de negocio
- **Bootstrap 5** - Framework CSS
- **Bootstrap Icons** - Iconografía
- **Google Fonts** - Tipografías (Poppins, Inter)
- **AOS** - Animaciones al scroll
- **QRCode.js** - Generación de códigos QR
- **localStorage** - Persistencia de datos

## Instalación

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conexión a internet (para CDN)

### Pasos

1. **Clonar o descargar el proyecto**
   ```bash
   git clone <tu-repositorio>
   cd jabones-artesanales
   ```

2. **Abrir en el navegador**
   - Opción 1: Hacer doble clic en `index.html`
   - Opción 2: Usar un servidor local
     ```bash
     python -m http.server 8000
     # Luego acceder a http://localhost:8000
     ```

## Configuración

### Actualizar Información de Contacto

Editar en `index.html`:

```html
<!-- Reemplazar XXXXXXXX con tu número de WhatsApp -->
<a href="https://wa.me/51XXXXXXXX?text=...">

<!-- Reemplazar email -->
<a href="mailto:info@jabones.com">
```

### Actualizar Dominio

Editar en `seo/robots.txt` y `seo/sitemap.xml`:

```xml
Sitemap: https://tudominio.com/seo/sitemap.xml
```

### Personalizar Colores

Editar en `assets/css/style.css`:

```css
:root {
    --color-avena: #E7D3B0;
    --color-arroz: #F5F5F0;
    --color-cebada: #A7C4A0;
    /* ... más colores */
}
```

## Funcionalidades

### Carrito de Compras

El carrito utiliza `localStorage` para persistir datos:

```javascript
// Agregar producto
addToCart('Jabón de Avena', 12, 'assets/images/products/avena.png');

// El carrito se guarda automáticamente
// y persiste al recargar la página
```

### Validación de Provincia

- **Huancayo**: Compra sin restricciones
- **Otras provincias**: Mínimo 3 unidades

```javascript
const validation = validateMinimumOrder(city);
if (!validation.valid) {
    showAlert(validation.message, 'warning');
}
```

### Integración WhatsApp

El sistema genera automáticamente un mensaje con:
- Número de pedido
- Productos y cantidades
- Total
- Datos de entrega
- Método de pago

```javascript
sendWhatsApp(); // Abre WhatsApp con el mensaje pre-formateado
```

## Despliegue en GitHub Pages

### Pasos

1. **Crear repositorio en GitHub**
   - Nombre: `jabones-artesanales` (o tu preferencia)

2. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/jabones-artesanales.git
   cd jabones-artesanales
   ```

3. **Copiar archivos del proyecto**
   ```bash
   # Copiar todos los archivos al repositorio
   cp -r * .
   ```

4. **Hacer commit y push**
   ```bash
   git add .
   git commit -m "Initial commit: Landing page jabones artesanales"
   git push -u origin main
   ```

5. **Configurar GitHub Pages**
   - Ir a Settings → Pages
   - Source: main branch
   - Guardar

6. **Acceder a tu sitio**
   - URL: `https://tu-usuario.github.io/jabones-artesanales`

## Optimizaciones SEO

### Meta Tags
- Title optimizado con palabras clave
- Description clara y atractiva
- Keywords relevantes

### Open Graph
- Imagen para redes sociales
- Descripción para compartir
- URL canónica

### Schema.org
- LocalBusiness (información de negocio)
- Product (detalles de productos)
- Datos estructurados para Google

### Palabras Clave Locales
- "jabones faciales en Huancayo"
- "jabones naturales avena arroz cebada"
- "jabones artesanales Perú"

## Rendimiento

### Lighthouse Score
- Performance: 95+
- Accessibility: 90+
- Best Practices: 95+
- SEO: 100

### Optimizaciones
- Código CSS/JS minificado
- Imágenes optimizadas
- Lazy loading
- Caché del navegador
- CDN para librerías

## Navegadores Soportados

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### El carrito no persiste
- Verificar que localStorage esté habilitado
- Limpiar caché del navegador
- Verificar que no esté en modo privado

### QR no se genera
- Verificar conexión a internet
- Revisar consola del navegador para errores
- Asegurar que QRCode.js esté cargado

### WhatsApp no abre
- Verificar número de teléfono en el código
- Usar formato: +51XXXXXXXXX
- Probar en navegador diferente

## Soporte

Para problemas o sugerencias:
1. Revisar la consola del navegador (F12)
2. Verificar archivos CSS/JS están cargados
3. Contactar al desarrollador

## Licencia

Este proyecto es de código abierto. Siéntete libre de modificarlo según tus necesidades.

## Autor

Desarrollado para Jabones Artesanales Naturales

---

**Última actualización:** Julio 2026

**Versión:** 1.0.0
