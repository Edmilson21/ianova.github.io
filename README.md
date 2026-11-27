# IANOVA · Prototipo web

Prototipo estático (HTML + CSS + JS, sin librerías) de la web de IANOVA: idiomas, interpretación, traducción, extranjería y desarrollo web/software.

## Estructura

```
ianova/
├── index.html      → toda la página (una sola página con secciones)
├── css/styles.css  → estilos y responsive
├── js/i18n.js      → textos en ES / EN / KA
├── js/main.js      → menú móvil, idioma, animaciones y formulario
└── img/            → fotos opcionales (ver abajo)
```

## Idiomas

- Los textos están en `js/i18n.js`. Cada elemento del HTML con `data-i18n="clave"` toma su texto de ahí.
- **Georgiano (`ka`)**: el objeto está vacío y, mientras tanto, se muestra el español. Para traducir, copia las claves de `es` dentro de `ka` y cambia los textos.
- Se puede forzar un idioma por URL: `index.html?lang=en`, `?lang=ka`.
- El idioma elegido se recuerda en el navegador.

## Fotos

Las tarjetas y el hero funcionan sin fotos (se ven con degradados). Si pones imágenes en `img/` con estos nombres, aparecen solas:

| Archivo | Dónde sale |
|---|---|
| `globo.svg` | Globo del hero (ya incluido). Para cambiarlo, ver abajo |
| `hero.jpg` | Fondo del hero (ciudad), mezclado con el degradado |
| `idiomas.jpg` | Tarjeta Idiomas |
| `interpretacion.jpg` | Tarjeta Interpretación |
| `traduccion.jpg` | Tarjeta Traducción |
| `extranjeria.jpg` | Tarjeta Extranjería |
| `tech.jpg` | Tarjeta Desarrollo web y software |
| `colaboracion.jpg` | Tarjeta Servicios profesionales |

### Cambiar el globo

El globo es la imagen `img/globo.svg`. Para usar otra:

1. Mete tu imagen en `img/` (por ejemplo, `globo.png`). Lo ideal es que sea **cuadrada y con fondo transparente** (PNG o WebP).
2. En `index.html`, busca `img/globo.svg` y cambia la ruta por la tuya.

La animación de flotar y la sombra se aplican a cualquier imagen. Si no te convence la nueva, vuelve a poner `globo.svg`.

Usa fotos horizontales de ~1200 px de ancho y comprimidas (por ejemplo, con squoosh.app).

## Formulario

En el prototipo solo valida los campos y muestra un mensaje de "gracias", pero no envía nada. Para que llegue a un correo sin backend puedes usar Formspree o similar; en la versión Django lo haremos con una vista propia.

## Publicar en GitHub Pages

1. Crea un repositorio, por ejemplo `ianova`.
2. Sube el contenido de esta carpeta, con `index.html` en la raíz:
   ```bash
   git init
   git add .
   git commit -m "Prototipo IANOVA"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/ianova.git
   git push -u origin main
   ```
3. En GitHub ve a **Settings → Pages → Build and deployment**, elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`, y guarda.
4. En uno o dos minutos estará en `https://TU_USUARIO.github.io/ianova/`.
