# Sitio de Eventos Amy — catálogo multipágina

## Estructura del proyecto

```text
catalogo-multipagina/
├── index.html                  # Entrada: abre primero la bienvenida
├── inicio.html                 # Bienvenida, fondo y música de inicio
├── pagina-principal.html       # Menú, contactos y catálogo de eventos
├── recuerdos.html              # Recuerdos con caja fuerte de práctica local
├── bodas.html                  # Galería de bodas
├── bautizos.html               # Galería de bautizos
├── cumpleanos.html             # Galería de cumpleaños
├── promociones.html            # Galería de fiestas de promoción
├── baby-shower.html            # Galería de baby shower
├── revelacion-genero.html      # Galería de revelación de género
├── otros-eventos.html          # Galería de otros eventos
├── styles.css                  # Tema, destellos sutiles y diseño adaptable
├── galeria.js                  # Interacción de galerías y visor de fotos/videos
├── vault.js                    # Apertura y bloqueo de la caja fuerte local
├── vault-config.local.js       # Clave de práctica local (no subir a Git)
├── ui-sounds.js                # Sonido breve de clic y control musical
├── .gitignore                  # Evita añadir la clave local a commits normales
├── images/                     # Portadas, logo, galerías y recuerdos
├── videos/                     # Videos de galerías y recuerdos
├── audio/                      # Música de bienvenida y página principal
├── FUENTES-MEDIOS.md           # Créditos de medios de muestra
└── LEEME.md                    # Esta guía
```

## Cómo abrirlo en Visual Studio Code

1. Descomprime el ZIP y abre la carpeta `catalogo-multipagina` en VS Code.
2. Abre `index.html` para llegar primero a `inicio.html`; desde allí, el botón principal lleva al catálogo.
3. La bienvenida y la página principal usan música separada. El navegador puede bloquear el inicio automático con sonido; si ocurre, toca el control musical.
4. Los controles tienen un sonido corto tipo campanita generado por `ui-sounds.js`; no hace falta agregar un archivo de efecto.
5. El botón de menú abre las opciones de catálogo e historial; «Ver ubicación» abre Google Maps.
6. Al entrar a Recuerdos, escribe la clave de práctica local para abrir el álbum. El botón **Cerrar y bloquear** vuelve a ocultarlo. Al recargar la página, la caja empieza bloqueada nuevamente.

## Dónde cambiar la presentación

- **Nombre y textos:** busca `Eventos Amy` en los archivos HTML; edita los textos de `inicio.html` y `pagina-principal.html`.
- **Descripción de una celebración:** abre su HTML y cambia `descripcion` dentro de `window.EVENTO`.
- **Logo:** reemplaza `images/logo-muestra.svg` o modifica la ruta en `inicio.html`, `pagina-principal.html` y `recuerdos.html`.
- **Fondo de bienvenida:** reemplaza `images/fondo-inicio.jpg` por tu imagen y conserva ese nombre.
- **Fondo del catálogo e historial:** reemplaza `images/fondo-principal.jpg` por otra imagen y conserva ese nombre. Es independiente del fondo de bienvenida.
- **Música:** reemplaza `audio/musica-inicio.mp3` o `audio/musica-principal.mp3`, conservando el nombre correspondiente.
- **Contactos:** WhatsApp, TikTok y Google Maps ya están configurados. Sustituye los enlaces de ejemplo de Instagram y Facebook (`TU_USUARIO` y `TU_PAGINA`) por las cuentas reales.
- **Fotos de las tarjetas del catálogo:** cambia las rutas `images/demo-*.jpg` en `pagina-principal.html`; revisa también `FUENTES-MEDIOS.md`.

Después de reemplazar una imagen, guarda y recarga. Si el navegador conserva la versión anterior, usa **Ctrl+F5**. Los comentarios `GUÍA VERDE` señalan ubicaciones editables.

## Cómo agregar fotos y video a una galería

Cada una de las siete páginas de celebración tiene cinco espacios para fotos y uno para video. Coloca los archivos en estas rutas:

| Celebración | Fotos (cinco por evento) | Video |
|---|---|---|
| Bodas | `images/eventos/bodas/foto-1.jpg` a `foto-5.jpg` | `videos/eventos/bodas/video.mp4` |
| Bautizos | `images/eventos/bautizos/foto-1.jpg` a `foto-5.jpg` | `videos/eventos/bautizos/video.mp4` |
| Cumpleaños | `images/eventos/cumpleanos/foto-1.jpg` a `foto-5.jpg` | `videos/eventos/cumpleanos/video.mp4` |
| Promociones | `images/eventos/promociones/foto-1.jpg` a `foto-5.jpg` | `videos/eventos/promociones/video.mp4` |
| Baby shower | `images/eventos/baby-shower/foto-1.jpg` a `foto-5.jpg` | `videos/eventos/baby-shower/video.mp4` |
| Revelación de género | `images/eventos/revelacion-genero/foto-1.jpg` a `foto-5.jpg` | `videos/eventos/revelacion-genero/video.mp4` |
| Otros eventos | `images/eventos/otros-eventos/foto-1.jpg` a `foto-5.jpg` | `videos/eventos/otros-eventos/video.mp4` |

Este paquete contiene cinco fotos de muestra para cada una de las siete categorías: imágenes generadas para Bodas, Bautizos, Cumpleaños y Promociones, y fotografías de catálogo con licencia comercial para los demás eventos. Todas son imágenes de práctica, no trabajos reales de Eventos Amy. La galería prueba primero `images/eventos/<evento>/foto-1.jpg` a `foto-5.jpg`; si falta una, usa la foto demo incluida. Para video, prueba `videos/eventos/<evento>/video.mp4` y, si no existe, usa el clip compartido `videos/video-muestra-eventos-amy.mp4`. Reemplaza tus medios guardándolos en esas rutas con la extensión correcta, luego guarda y recarga. También puedes cambiar `src` en el HTML si deseas usar otro nombre.

## Cómo agregar recuerdos a la caja fuerte local

El archivo `recuerdos.html` trae cinco tarjetas ficticias con foto y el video compartido de muestra. Para reemplazarlas, copia tus archivos a `images/recuerdos/` y `videos/recuerdos/`, cambia las rutas, el título, la fecha y la descripción en cada tarjeta. Guarda y recarga `recuerdos.html`; abre la caja con la contraseña para ver el álbum.

## Caja fuerte de práctica local: importante

La clave de esta demostración se configura en `vault-config.local.js`; cámbiala editando `window.LOCAL_VAULT_PASSWORD`. El archivo está en `.gitignore` para ayudar a que no se incluya en commits normales, y está dentro de este ZIP para que la práctica funcione al abrirlo.

Este acceso solo oculta y muestra el contenido de la página en tu navegador. **No cifra ni protege de verdad** la clave, las fotos o los videos: una persona con los archivos puede inspeccionar el JavaScript o abrir los medios directamente. Úsalo solo para aprender en tu computadora, con recuerdos de prueba. No publiques esta versión ni subas archivos privados a GitHub Pages. Si algún día se publica la página, elimina esta demostración y conecta autenticación más almacenamiento privado de servidor.

## Publicación y QR

Para compartir la página mediante un enlace o QR, primero publícala en un alojamiento web y crea el QR con la URL pública (no con una ruta `file://`). Antes de publicar, sustituye las fotos de demostración por medios propios o autorizados, revisa `FUENTES-MEDIOS.md` y retira la bóveda local de práctica. GitHub Pages sirve los archivos estáticos como públicos.
