# Raíz & Forma

Sitio académico de cuatro páginas para una marca ficticia de objetos de diseño. Incluye HTML semántico, estilos responsive, formulario validado en el navegador y catálogo generado desde XML con XSLT.

## Archivos principales

- `index.html`, `about.html`, `catalog.html`, `contact.html`: páginas enlazadas del sitio.
- `styles.css`: hoja externa, variables CSS, Grid/Flexbox, animaciones y breakpoints.
- `datos.xml`: seis registros del catálogo, vinculados a `datos.dtd`.
- `catalogo.xsl`: transforma los datos XML en tarjetas y una tabla accesible.
- `catalog.js`: carga los datos XML, aplica XSLT cuando el navegador lo admite y ofrece una alternativa compatible si no.

## Probar localmente

La carga de XML/XSLT usa `fetch`, por lo que hay que servir la carpeta por HTTP en vez de abrir `catalog.html` directamente como archivo:

```bash
python -m http.server 8000
```

Luego abre `http://localhost:8000`.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub y agrega todos los archivos de esta carpeta en la raíz. Los enlaces entre páginas y recursos son relativos para funcionar también en repositorios de proyecto (`usuario.github.io/nombre-repositorio/`).
2. En el repositorio, ve a **Settings → Pages**.
3. En **Build and deployment**, elige **Deploy from a branch**, selecciona la rama principal y la carpeta **/(root)**, y guarda.
4. Espera a que termine el despliegue. GitHub mostrará el enlace público en esa misma sección.
5. Abre el enlace y prueba las cuatro páginas y el catálogo. Pages sirve los archivos por HTTPS y el catálogo carga el XML desde la misma ruta del sitio.

El catálogo usa `catalogo.xsl` en navegadores que soportan XSLT en el cliente y genera las mismas tarjetas y tabla desde `datos.xml` si esa API no está disponible.

El formulario es una demostración front-end: valida los campos, pero no entrega ni almacena mensajes. Para recibirlos hace falta conectar un backend o un servicio de formularios.
