# Guía de Despliegue - Jabones Artesanales

## Despliegue en GitHub Pages

Esta es la forma más rápida y gratuita de publicar tu landing page en internet.

### Requisitos Previos

- Cuenta de GitHub (crear en https://github.com)
- Git instalado en tu computadora
- Los archivos del proyecto

### Paso 1: Crear Repositorio en GitHub

1. Acceder a https://github.com/new
2. Nombre del repositorio: `jabones-artesanales`
3. Descripción: "Landing page para jabones artesanales naturales"
4. Seleccionar "Public"
5. Hacer clic en "Create repository"

### Paso 2: Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/jabones-artesanales.git
cd jabones-artesanales
```

### Paso 3: Copiar Archivos del Proyecto

Copiar todos los archivos de tu proyecto al directorio clonado:

```bash
# Desde el directorio del proyecto
cp -r * /ruta/al/repositorio/
cd /ruta/al/repositorio/
```

### Paso 4: Configurar Git

```bash
git config user.name "Tu Nombre"
git config user.email "tu-email@example.com"
```

### Paso 5: Hacer Commit y Push

```bash
git add .
git commit -m "Initial commit: Landing page jabones artesanales"
git push -u origin main
```

### Paso 6: Habilitar GitHub Pages

1. Ir a tu repositorio en GitHub
2. Hacer clic en "Settings"
3. En el menú lateral, hacer clic en "Pages"
4. En "Source", seleccionar "main" branch
5. Hacer clic en "Save"

### Paso 7: Acceder a tu Sitio

Tu landing page estará disponible en:

```
https://tu-usuario.github.io/jabones-artesanales
```

**Nota:** Puede tomar 1-2 minutos para que el sitio esté disponible.

---

## Despliegue en Dominio Personalizado

Si tienes un dominio propio, puedes usarlo con GitHub Pages.

### Configurar Dominio Personalizado

1. En GitHub, ir a Settings → Pages
2. En "Custom domain", ingresar tu dominio (ej: jabones.com)
3. Hacer clic en "Save"

### Configurar DNS

Contactar a tu proveedor de dominio y agregar un registro CNAME:

```
CNAME: tu-usuario.github.io
```

O usar direcciones A:

```
A: 185.199.108.153
A: 185.199.109.153
A: 185.199.110.153
A: 185.199.111.153
```

---

## Despliegue en Netlify (Alternativa)

Netlify ofrece despliegue más fácil y características adicionales.

### Pasos

1. Acceder a https://netlify.com
2. Hacer clic en "Sign up"
3. Conectar tu cuenta de GitHub
4. Hacer clic en "New site from Git"
5. Seleccionar tu repositorio
6. Hacer clic en "Deploy site"

Tu sitio estará disponible en una URL de Netlify (ej: `nombre.netlify.app`)

---

## Despliegue en Vercel (Alternativa)

Vercel es otra opción excelente para hosting estático.

### Pasos

1. Acceder a https://vercel.com
2. Hacer clic en "Sign Up"
3. Conectar tu cuenta de GitHub
4. Importar el repositorio
5. Hacer clic en "Deploy"

---

## Actualizar el Sitio

Después de hacer cambios en tu proyecto:

```bash
git add .
git commit -m "Descripción de los cambios"
git push
```

Los cambios se publicarán automáticamente en pocos minutos.

---

## Optimizaciones Post-Despliegue

### 1. Actualizar Información de Contacto

Editar `index.html` y reemplazar:
- `+51XXXXXXXX` con tu número de WhatsApp
- `info@jabones.com` con tu email

### 2. Actualizar Meta Tags

En `index.html`, actualizar:
- `<title>` con tu nombre de negocio
- `og:image` con tu imagen principal
- `og:url` con tu dominio

### 3. Crear Sitemap Dinámico

Actualizar `seo/sitemap.xml` con tu dominio:

```xml
<loc>https://tudominio.com/</loc>
```

### 4. Verificar en Google Search Console

1. Acceder a https://search.google.com/search-console
2. Agregar tu propiedad
3. Subir sitemap
4. Solicitar indexación

---

## Troubleshooting

### El sitio no se carga

- Verificar que GitHub Pages esté habilitado
- Esperar 2-3 minutos después de hacer push
- Limpiar caché del navegador (Ctrl+Shift+Del)

### Los estilos no se ven

- Verificar que los archivos CSS estén en la carpeta correcta
- Revisar la consola del navegador (F12)
- Asegurar que las rutas sean relativas (no absolutas)

### Las imágenes no se cargan

- Verificar que las imágenes estén en `assets/images/`
- Asegurar que los nombres de archivo sean correctos
- Usar rutas relativas: `assets/images/products/avena.png`

### El carrito no funciona

- Verificar que localStorage esté habilitado
- Revisar la consola del navegador para errores
- Probar en navegador diferente

---

## Monitoreo y Mantenimiento

### Analítica

Agregar Google Analytics para monitorear visitantes:

1. Crear cuenta en https://analytics.google.com
2. Crear propiedad para tu sitio
3. Copiar el código de seguimiento
4. Pegarlo en `index.html` antes de `</head>`

### Backups

Hacer backup regular de tu repositorio:

```bash
git clone https://github.com/tu-usuario/jabones-artesanales.git backup/
```

### Actualizaciones

Revisar regularmente:
- Actualizaciones de Bootstrap
- Actualizaciones de librerías CDN
- Cambios en políticas de GitHub Pages

---

## Soporte

Para problemas de despliegue:

- Documentación de GitHub Pages: https://pages.github.com
- Documentación de Netlify: https://docs.netlify.com
- Documentación de Vercel: https://vercel.com/docs

---

**Última actualización:** Julio 2026
