# Guía Rápida: Despliegue en GitHub Pages

## ¿Qué es GitHub Pages?

GitHub Pages es un servicio **gratuito** de GitHub que te permite publicar tu sitio web directamente desde un repositorio. Tu landing page estará disponible en internet en pocos minutos.

---

## Paso 1: Crear una Cuenta de GitHub

1. Accede a https://github.com
2. Haz clic en "Sign up"
3. Completa el formulario con:
   - Email
   - Contraseña
   - Nombre de usuario (este será parte de tu URL)
4. Verifica tu email

---

## Paso 2: Crear un Repositorio

1. Accede a https://github.com/new
2. Completa los datos:
   - **Repository name:** `jabones-mari` (o el nombre que prefieras)
   - **Description:** "Landing page para jabones artesanales MARI"
   - **Visibility:** Public (debe ser público para GitHub Pages)
3. Haz clic en "Create repository"

---

## Paso 3: Subir los Archivos

### Opción A: Usando Git (Recomendado)

**En Windows:**

1. Descarga e instala Git desde https://git-scm.com
2. Abre "Git Bash" (clic derecho en carpeta vacía)
3. Ejecuta estos comandos:

```bash
# Clonar el repositorio
git clone https://github.com/TU_USUARIO/jabones-mari.git
cd jabones-mari

# Copiar los archivos del proyecto aquí
# (Copia todos los archivos de tu proyecto a esta carpeta)

# Subir los archivos
git add .
git commit -m "Agregar landing page MARI"
git push -u origin main
```

**En Mac/Linux:**

```bash
# Lo mismo que arriba, pero abre Terminal en lugar de Git Bash
```

### Opción B: Usando la Web (Más Fácil)

1. Accede a tu repositorio en GitHub
2. Haz clic en "Add file" → "Upload files"
3. Arrastra y suelta todos los archivos del proyecto
4. Haz clic en "Commit changes"

---

## Paso 4: Habilitar GitHub Pages

1. Accede a tu repositorio en GitHub
2. Haz clic en **Settings** (engranaje en la esquina superior derecha)
3. En el menú izquierdo, haz clic en **Pages**
4. En "Source", selecciona:
   - **Branch:** main
   - **Folder:** / (root)
5. Haz clic en **Save**

GitHub te mostrará un mensaje como:
> "Your site is published at https://tu-usuario.github.io/jabones-mari"

---

## Paso 5: Acceder a tu Sitio

Tu landing page estará disponible en:

```
https://tu-usuario.github.io/jabones-mari
```

**Nota:** Puede tomar 1-2 minutos para que el sitio esté disponible.

---

## Actualizar tu Sitio

Cada vez que hagas cambios:

**Con Git:**
```bash
git add .
git commit -m "Descripción del cambio"
git push
```

**Con la Web:**
1. Accede a tu repositorio
2. Haz clic en "Add file" → "Upload files"
3. Selecciona los archivos modificados
4. Haz clic en "Commit changes"

Los cambios se publicarán automáticamente en pocos minutos.

---

## Configuración Importante

### Actualizar tu Número de WhatsApp

Antes de publicar, edita `index.html` y reemplaza:

```html
+51XXXXXXXX
```

Con tu número real de WhatsApp (ej: +51987654321)

**Cómo hacerlo:**

1. En tu repositorio, abre `index.html`
2. Haz clic en el lápiz (Edit)
3. Busca `+51XXXXXXXX`
4. Reemplaza con tu número
5. Haz clic en "Commit changes"

---

## Usar un Dominio Personalizado (Opcional)

Si tienes un dominio propio (ej: www.jabones-mari.com):

1. En GitHub, ve a Settings → Pages
2. En "Custom domain", ingresa tu dominio
3. En tu proveedor de dominio, configura un registro CNAME apuntando a `tu-usuario.github.io`

---

## Troubleshooting

### El sitio no aparece

- Espera 2-3 minutos después de hacer cambios
- Verifica que GitHub Pages esté habilitado en Settings
- Asegúrate de que el repositorio sea **Public**

### Los estilos no se ven

- Limpiar caché del navegador (Ctrl+Shift+Del)
- Verificar que los archivos CSS estén en la carpeta correcta

### Las imágenes no cargan

- Verificar que estén en `assets/images/`
- Usar rutas relativas: `assets/images/logo_mari.png`

---

## Próximos Pasos

Después de publicar:

1. **Compartir en redes sociales** - Copia el enlace y comparte
2. **Agregar a Google Search Console** - Para que aparezca en Google
3. **Monitorear visitantes** - Agregar Google Analytics
4. **Actualizar contenido** - Mantén la página fresca con nuevos productos

---

## Preguntas Frecuentes

**¿Es gratis?**
Sí, GitHub Pages es completamente gratuito.

**¿Necesito conocimientos técnicos?**
No, solo necesitas seguir estos pasos.

**¿Puedo usar un dominio personalizado?**
Sí, pero necesitas comprar el dominio en un proveedor como GoDaddy, Namecheap, etc.

**¿Puedo cambiar el sitio después?**
Sí, puedes hacer cambios en cualquier momento y se publicarán automáticamente.

---

## Soporte

- Documentación oficial: https://pages.github.com
- Ayuda de GitHub: https://docs.github.com/es/pages

---

**¡Listo! Tu landing page MARI estará en línea en minutos.**
