# Sitio web de la Escuela Generosa Ferreira

Sitio de la Escuela Generosa Ferreira (Inicial y Primaria, La Arcilla, Sabana Iglesia, Santiago), publicado con GitHub Pages:
https://omnitime01-hub.github.io/escuela-generosa-ferreira/

## Cómo publicar una noticia

1. Entrar a https://app.pagescms.org e iniciar sesión con la cuenta de GitHub.
2. Abrir el proyecto **escuela-generosa-ferreira** y la sección **Noticias y avisos**.
3. Pulsar **Add an entry** (Agregar) y llenar:
   - **Título**
   - **Fecha de publicación**
   - **Tipo**: Noticia, Aviso o Evento
   - **Resumen**: una o dos frases (aparecen en la portada)
   - **Foto** (opcional) y su **descripción**
   - **Texto**
4. Pulsar **Save** (Guardar). En uno o dos minutos la noticia aparece en el sitio.

Para corregir o borrar una noticia, se abre desde la misma lista.

## Cómo publicar un álbum de fotos

1. En https://app.pagescms.org, abrir la sección **Galería de fotos**.
2. Pulsar **Add an entry** (Agregar) y llenar:
   - **Nombre del álbum**, por ejemplo "Feria de ciencias 2026"
   - **Fecha de la actividad** (los álbumes se ordenan por esta fecha)
   - **Descripción breve**
   - **Fotos**: para cada una, subir la foto y escribir **qué se ve en ella**. El pie de foto es opcional. La primera foto es la portada del álbum.
3. Pulsar **Save** (Guardar). En uno o dos minutos el álbum aparece en la galería y en la portada.

### Reglas para las fotos (noticias y galería)

- Publicar solo fotos de estudiantes con autorización firmada de padres o tutores.
- No poner el nombre completo de un niño junto a su foto.
- No publicar fotos de listas de asistencia, actas u otros papeles con nombres, teléfonos o firmas.
- Escribir siempre la descripción de la foto (para personas ciegas o con baja visión).
- Usar fotos de menos de 1 MB. Se pueden reducir en https://squoosh.app, que además borra la ubicación GPS que guardan algunos celulares.
- En noticias conviene usar fotos horizontales.

## Filtro de noticias

Cuando hay publicaciones de al menos dos tipos (Noticia, Aviso o Evento), la página de Noticias muestra botones para ver solo un tipo. También se puede enlazar directo a un tipo: `/noticias/#avisos`, `/noticias/#eventos` o `/noticias/#noticias`.

## Aviso urgente

Para avisos como "No hay clases el lunes", en Pages CMS abre **Aviso urgente**, escribe el texto, activa **Mostrar el aviso** y guarda. Aparece en una franja roja arriba de todas las páginas. Si pones una fecha en **Mostrar hasta**, el aviso se oculta solo después de ese día; si no, hay que desactivarlo a mano.

## Información para familias

La página `/familias/` muestra el horario, el uniforme, la lista de útiles, el calendario escolar y documentos para descargar. También trae dos bloques fijos tomados del Proyecto Educativo de Centro (PEC): los períodos de evaluación y la escala de calificaciones del MINERD, y lo que la escuela pide a las familias. Esos dos se cambian en `familias/index.html`. Se edita en Pages CMS, en **Información para familias**. Lo que quede vacío no se muestra. El horario general sale de `_config.yml`.

Los documentos se guardan en `assets/documentos/` (PDF o Word). Nunca deben llevar datos personales de estudiantes o familias.

## Nuestro equipo

La página `/equipo/` presenta a la directora, las coordinadoras, las psicólogas y los docentes, agrupados en Equipo de gestión, Nivel Inicial, Nivel Primario y Docentes de área y apoyo. De cada persona se muestra el nombre, el grado o cargo y las asignaturas que imparte, con sus iniciales en un círculo (sin fotos). Se edita en Pages CMS, en **Nuestro equipo**: al empezar cada año escolar, actualiza el año y cambia los grados y asignaturas. Nunca se publican cédulas, teléfonos, correos ni direcciones del personal.

Los datos de 2026-2027 salen del PEC. Primero B y Segundo B no tenían docente asignado, así que no aparecen.



Estos datos se cambian en `_config.yml`, en el bloque `contacto` (se puede editar desde GitHub con el lápiz). Lo que quede entre comillas vacías (`""`) no se muestra en el sitio.

- `telefono`: como se lee, por ejemplo `"809-555-1234"`. Aparece en Contacto y en el pie, y en el celular se puede tocar para llamar.
- `whatsapp`: solo números, por ejemplo `"8095551234"`. Activa el botón verde flotante de WhatsApp.
- `correo` y `horario`.
- `formulario`: dirección de un formulario de [Formspree](https://formspree.io) (tiene un plan gratuito). Si está, las solicitudes de visita llegan por correo.

El formulario "Agenda tu visita" envía por Formspree si hay `formulario`; si no, abre WhatsApp con el mensaje listo; si no hay WhatsApp, abre el correo. Si no hay ninguno de los tres, en su lugar se muestra un bloque que invita a visitar la escuela.

`redes` tiene las direcciones de Facebook, Instagram, YouTube y TikTok de la escuela. Las que tengan dirección aparecen en el pie, bajo "Síguenos". Facebook aparece además junto a las Novedades de la portada ("Síguenos en Facebook") y en Contacto.

`comienzos` es el texto de "Nuestros comienzos" en la Historia, el último hito de la línea (1945). Vacío, no se muestra.

Los cambios en `_config.yml` tardan uno o dos minutos en verse en el sitio.

## Para quien mantiene el sitio

- Sitio estático con Jekyll (el generador incluido en GitHub Pages).
- `index.html`: portada. `noticias/index.html`: lista de noticias. Las noticias están en `_posts/`.
- `galeria/index.html`: lista de álbumes. Cada álbum es un archivo en `_galeria/` con su lista de fotos; las fotos están en `assets/galeria/`. La página de cada álbum y el visor de fotos están en `_layouts/album.html`, y el visor se maneja desde `assets/js/sitio.js`.
- Plantillas en `_layouts/`, piezas reutilizables en `_includes/` (por ejemplo, las tarjetas de noticia y de álbum), estilos en `assets/css/estilos.css`, fotos de noticias en `assets/noticias/`, tipos de letra en `assets/fonts/` (servidos desde el propio sitio, sin Google Fonts).
- `DESIGN.md`: colores, tipografía, espaciado y componentes del sitio. Los valores están como variables CSS al principio de `estilos.css`. Conviene usarlos en lugar de colores o medidas sueltas.
- Al compartir un enlace en WhatsApp o Facebook se ve la foto de la noticia, la portada del álbum o, en las demás páginas, `assets/compartir.jpg` (1200 × 630). Los íconos son `favicon.png` y `apple-touch-icon.png`, sacados de `logo.webp`.
- El escudo de la cabecera, el pie y la foto de la portada usa copias pequeñas (`assets/img/escudo-96.webp` y `escudo-144.webp`, de unos 5 y 9 KB). `logo.webp` (1024 px) es el original y es el que se le indica a Google.
- La portada lleva una ficha de la escuela para Google y otros buscadores (bloque `application/ld+json` en `_layouts/default.html`): nombre, dirección, ubicación, teléfono, correo y redes, tomados de `_config.yml`. El complemento `jekyll-sitemap` crea `sitemap.xml` con todas las páginas. Para que Google lo lea antes, se puede enviar en Google Search Console. El `robots.txt` que también crea solo tendrá efecto si se conecta un dominio propio.
- Cada noticia termina con "Comparte esta noticia": un botón para enviarla por WhatsApp y otro para copiar el enlace (`_layouts/post.html`).
- El botón flotante de WhatsApp se oculta mientras se ve otro botón de WhatsApp (formulario, Contacto, "¿Tienes dudas?", "Comparte esta noticia") o el pie (`assets/js/sitio.js`).
- `familias/index.html`: página para familias. Sus datos están en `_data/familias.yml`, que edita Pages CMS (guarda solo los campos declarados en `.pages.yml`; si se agrega un campo al archivo, hay que declararlo también allí).
- La foto de la portada es `assets/img/entrada.jpg`, la entrada de la escuela, sin personas. La vista aérea de la Historia es `assets/img/vista-aerea.jpg`.
- `equipo/index.html`: página del equipo. Sus datos están en `_data/equipo.yml` (`ano_escolar` y la lista `personas`, cada una con `nombre`, `grupo`, `grado` y `asignaturas`). El `grupo` debe ser exactamente uno de los cuatro de la página; si no, la persona no aparece.
- La portada tiene datos del PEC: en Nosotros, "La escuela en cifras" y "Logros recientes"; en la Historia, los hitos de 1976 a 2026, "¿Quién fue Generosa Ferreira?" y "Nuestro escudo". Se cambian en `index.html`.
- `privacidad/index.html`: qué datos recibe la escuela por el sitio y cómo pedir que se borren. Si se agrega un servicio nuevo (por ejemplo, estadísticas de visitas), hay que nombrarlo ahí.
- `404.html`: la página que se ve cuando un enlace no existe.
- El mapa de Google de Contacto se carga solo al pulsar "Mostrar el mapa" (`assets/js/sitio.js`). Sin JavaScript, el bloque enlaza a Google Maps.
- `.pages.yml`: formularios de Pages CMS (noticias, galería, familias, equipo y aviso urgente) y sus carpetas de archivos.
- Si se conecta un dominio propio: en `_config.yml` cambiar `url` y dejar `baseurl: ""`, y en `.pages.yml` quitar `/escuela-generosa-ferreira` de los dos `output`. Las fotos ya publicadas guardan la ruta antigua, así que también hay que corregirla en `_posts/` y `_galeria/`.
