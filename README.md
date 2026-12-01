# El Rincón del Saber — edición Premium

Rediseño independiente de alta gama, adaptable a móviles, tabletas y escritorio.

## Abrir
Descomprime el archivo y abre `index.html` en un navegador. Para desarrollo local, sirve la carpeta con Live Server o cualquier servidor estático.

## Tecnologías
- HTML5 semántico
- CSS3 responsive (Grid, Flexbox, variables, media queries)
- JavaScript vanilla (menú móvil, filtros y buscador)
- Fotografía principal ultrarrealista generada para este diseño
- Fotografías secundarias remotas desde Unsplash

## Personalización antes de publicar
1. Sustituir las rutas de ejemplo por los enlaces reales a cursos, biblioteca, redes y contacto.
2. Confirmar los contenidos, disponibilidad y condiciones de los cursos.
3. Cambiar `hola@elrincondelsaber.com` si no es el correo oficial.
4. Configurar dominio, hosting y HTTPS.
5. Si se necesita inicio de sesión, registro, cursos privados o descargas protegidas, implementar backend y base de datos; esta entrega es un frontend estático.

El archivo `assets/hero-premium.png` es la fotografía principal generada para el rediseño. Las imágenes de las tarjetas y biblioteca requieren conexión a internet.


## Edición visual integral
Esta versión amplía el tratamiento fotográfico a todas las secciones: portada, cursos, biblioteca, recursos para el aula, ideas docentes e inspiración. Las tarjetas incluyen imágenes de apoyo con recortes adaptables a móvil. Las fotografías remotas se cargan desde Unsplash y requieren conexión a internet.


## Contenido original integrado
Se han incorporado cursos y proveedores listados en la página original, enlaces externos de acceso, la carpeta original de Google Drive, tutoriales enlazados desde la sección Recursos, redes sociales y teléfono de contacto. Los destinos externos se abren en pestaña nueva. Verifica en cada proveedor las condiciones, disponibilidad y certificación vigentes.


## Vista previa al compartir por WhatsApp y redes
Se añadieron etiquetas Open Graph y Twitter Card en el encabezado de index.html y la imagen `og-el-rincon-del-saber.jpg` (1200 × 630 px). Al publicar el sitio, coloca ambos archivos en la raíz pública del dominio: `index.html` y `og-el-rincon-del-saber.jpg`. La URL absoluta de la imagen debe ser accesible públicamente por HTTPS. Los servicios de mensajería pueden guardar en caché la vista previa; si no aparece de inmediato, vuelve a compartir el enlace después de que el sitio esté publicado y actualizado.


# Publicar en GitHub Pages y activar la vista previa de WhatsApp

## Contenido del paquete
- `index.html`: página principal y etiquetas Open Graph/Twitter.
- `og-el-rincon-del-saber.jpg`: imagen de vista previa 1200 × 630 px. Debe permanecer en la raíz del sitio.
- `styles.css` y `script.js`: estilos y comportamiento.
- `assets/hero-premium.png`: imagen principal.
- `CNAME`: dominio personalizado `xn--elrincndelsaber-0rb.com`.
- `.nojekyll`: evita el procesamiento Jekyll de GitHub Pages.

## Instalación
1. Descarga y descomprime este ZIP en tu computadora.
2. Abre el repositorio de GitHub que publica el sitio.
3. En la rama y carpeta que GitHub Pages utiliza como origen (normalmente `main` y `/ (root)`), reemplaza los archivos del sitio con TODO el contenido descomprimido. No subas solo el ZIP ni una carpeta contenedora.
4. Conserva otros archivos propios del repositorio que sean necesarios para tu despliegue. El archivo `CNAME` debe quedar en la raíz publicada.
5. En GitHub abre **Settings → Pages** y verifica que el origen de publicación sea la rama/carpeta que acabas de actualizar. En **Custom domain** debe figurar `xn--elrincndelsaber-0rb.com`; guarda si GitHub lo solicita.
6. Espera a que termine la publicación de GitHub Pages.

## Comprobación obligatoria de la imagen
Abre esta URL en una ventana privada:
`https://xn--elrincndelsaber-0rb.com/og-el-rincon-del-saber.jpg`

Debe mostrar directamente la imagen JPG, no una página 404 ni una descarga bloqueada. Luego abre:
`https://xn--elrincndelsaber-0rb.com/`

En el código fuente publicado, confirma que `og:image` apunta exactamente a la URL anterior. Si la imagen da 404, el archivo no se subió a la raíz que realmente publica GitHub Pages.

## Caché de WhatsApp
WhatsApp puede conservar una vista previa anterior. Después de publicar y comprobar la imagen, comparte el enlace con un parámetro temporal, por ejemplo:
`https://xn--elrincndelsaber-0rb.com/?v=2`
Esto puede ayudar a solicitar una nueva vista previa, pero no garantiza que WhatsApp actualice inmediatamente su caché. También puedes validar la URL con el depurador de compartir de Meta.

## Importante
El ZIP prepara los archivos, pero no puede publicarlos en tu cuenta de GitHub ni cambiar la configuración DNS del dominio por sí solo. Si el dominio personalizado ya funciona con GitHub Pages, no cambies sus registros DNS sin verificar la configuración actual.
