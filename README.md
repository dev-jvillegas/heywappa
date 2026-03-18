# Hey Wappa! — Landing Page

Sitio web estático para **Hey Wappa!**, tienda de bolsas, cosméticos y accesorios ubicada en Puruarán, Michoacán.

---

## 🚀 Cómo subir el sitio a GitHub Pages (paso a paso)

### 1. Crea una cuenta en GitHub
Si aún no tienes una, regístrate en [github.com](https://github.com).

---

### 2. Crea un repositorio nuevo

1. Haz clic en el botón verde **"New"** (o ve a `github.com/new`)
2. En **Repository name** escribe exactamente:
   ```
   heywappa
   ```
3. Asegúrate de que esté en **Public**
4. **No** marques ninguna casilla de inicialización (sin README, sin .gitignore)
5. Haz clic en **"Create repository"**

---

### 3. Sube los archivos

#### Opción A — Desde el navegador (sin instalar nada)

1. Dentro de tu repositorio vacío, haz clic en **"uploading an existing file"**
2. Descomprime el archivo `heywappa.zip` en tu computadora
3. Arrastra **todo el contenido** de la carpeta `heywappa/` al área de carga
   > ⚠️ Sube el **contenido** de la carpeta, no la carpeta en sí.
   > El `index.html` debe quedar en la raíz del repositorio.
4. En la parte de abajo escribe un mensaje como `"Subida inicial"` y haz clic en **"Commit changes"**

#### Opción B — Con Git desde la terminal

```bash
# Descomprime el zip y entra a la carpeta
unzip heywappa.zip
cd heywappa

# Inicia el repositorio y sube
git init
git add .
git commit -m "Subida inicial Hey Wappa!"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/heywappa.git
git push -u origin main
```
> Reemplaza `TU_USUARIO` con tu nombre de usuario de GitHub.

---

### 4. Activa GitHub Pages

1. Ve a tu repositorio en GitHub
2. Haz clic en **Settings** (pestaña con engrane)
3. En el menú izquierdo busca **Pages**
4. En **"Branch"** selecciona `main` y la carpeta `/ (root)`
5. Haz clic en **Save**
6. Espera 1-2 minutos y tu sitio estará en:
   ```
   https://TU_USUARIO.github.io/heywappa/
   ```

---

## 📁 Estructura del proyecto

```
heywappa/
├── index.html          ← Página principal
├── css/
│   ├── base.css        ← Variables, reset, tipografía, botones
│   ├── navbar.css      ← Barra de navegación
│   ├── hero.css        ← Sección hero / banner
│   ├── productos.css   ← Catálogo de productos
│   ├── nosotros.css    ← Sección "Sobre nosotros"
│   ├── testimonios.css ← Reseñas de clientes
│   └── contacto.css    ← Contacto, redes y footer
├── js/
│   └── main.js         ← Interacciones (navbar, filtros, animaciones)
└── img/
    ├── logo.png
    ├── bolsa-azul-cafe.jpeg
    ├── bolsa-blanca.jpeg
    └── ... (resto de imágenes)
```

---

## ✏️ Cómo actualizar el sitio

### Cambiar una imagen
1. Agrega la nueva imagen a la carpeta `img/`
2. En `index.html` busca el `<img src="img/nombre-viejo.jpeg">` y cambia el nombre
3. Guarda y vuelve a subir el archivo modificado a GitHub

### Cambiar un precio o texto
1. Abre `index.html` con cualquier editor de texto (Notepad, VS Code, etc.)
2. Usa `Ctrl + F` para buscar el texto que quieres cambiar
3. Edítalo, guarda y sube el archivo a GitHub

### Agregar un producto nuevo
Copia uno de los bloques `<article class="producto-card">` en `index.html`, cambia la imagen, nombre, descripción y precio.

---

## 🔗 Redes y contacto del sitio

| Canal | Enlace |
|---|---|
| Instagram | [@heywappa](https://www.instagram.com/heywappa/) |
| Facebook | [facebook.com/heywappa](https://www.facebook.com/heywappa) |
| Teléfono | 438 112 7005 |
| Ubicación | Puruarán, Michoacán |

---

## 🛠️ Tecnologías utilizadas

- HTML5 / CSS3 / JavaScript vanilla
- [Google Fonts — Kreon & Nunito](https://fonts.google.com/)
- [Font Awesome Free 6](https://fontawesome.com/)
- [Google Maps Embed](https://developers.google.com/maps/documentation/embed)

---

> Sitio desarrollado con fines informativos para Hey Wappa! — Puruarán, Michoacán © 2025
