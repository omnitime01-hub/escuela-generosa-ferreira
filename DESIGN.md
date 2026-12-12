# Sistema de diseño de la Escuela Generosa Ferreira

Este documento reúne las decisiones visuales del sitio. Los valores están como variables CSS en el bloque `:root` de `assets/css/estilos.css`. Las páginas usan esos nombres, nunca valores sueltos.

**Dirección.** El sitio busca verse moderno, ordenado y cálido. Usa bloques de distintos tamaños (al estilo *bento*), tipografía grande y los colores del escudo. Lo llamativo se concentra en la portada. El resto del sitio es sereno y fácil de leer.

**De dónde sale.** La dirección parte de tres fuentes:

- el escudo;
- los colores y tipografías que el sitio ya tenía;
- las pautas de accesibilidad.

No se comparó con sitios reales de otras escuelas, porque UXKIN no está conectado.

## Color

| Variable | Valor | Uso |
|---|---|---|
| `--n-900` | `#121A33` | Texto principal |
| `--n-700` | `#3A4360` | Texto secundario y metadatos |
| `--n-500` | `#6B7194` | Bordes de los campos del formulario. No se usa para texto. |
| `--n-200` | `#DCE1EE` | Bordes y divisores |
| `--n-100` | `#EEF1F8` | Fondos hundidos y fondo del menú al pasar el ratón |
| `--n-50` | `#F7F8FC` | Fondo de página |
| `--white` | `#FFFFFF` | Tarjetas y superficies |
| `--azul-900` | `#0F2D57` | Bloque principal de la portada, banda de inclusión, pie y etiquetas de los álbumes |
| `--azul-800` | `#163C70` | Superficies sobre fondo azul oscuro |
| `--azul-700` | `#1B4B8A` | **Primario**: botones, enlaces y títulos |
| `--azul-500` | `#4E7DBE` | Solo decorativo, para el ajedrezado del escudo |
| `--azul-200` | `#C9D6EA` | Texto secundario sobre azul oscuro |
| `--azul-100` | `#E3ECF8` | Banda de admisiones, chips y estado activo |
| `--oro-600` | `#D4A02A` | Botón de acento al pasar el ratón |
| `--oro-500` | `#E3B032` | **Acento**: cifras, acción principal sobre fondo oscuro y foco sobre fondo oscuro |
| `--oro-100` | `#FBF1D6` | Superficie cálida (Inicial y Visión) |
| `--verde-700` | `#2F7A3B` | Inclusión, eventos y mensajes de éxito |
| `--verde-100` | `#E3F1E5` | Fondo de los eventos |
| `--vino-600` | `#B03A3A` | Anillo de foco y avisos |
| `--vino-100` | `#F8E5E3` | Fondo de los avisos |
| `--error` | `#B3261E` | Errores del formulario |
| `--pergamino` | `#E0D7C4` | Fondo del escudo |

**Contraste comprobado (WCAG 2.1 AA).**

| Combinación | Contraste |
|---|---|
| `--n-900` sobre `--n-50` | 16:1 |
| `--n-700` sobre blanco | 9,8:1 |
| `--azul-700` sobre blanco | 8,7:1 |
| Blanco sobre `--azul-900` | 13,7:1 |
| `--azul-200` sobre `--azul-900` | 9,3:1 |
| `--oro-500` sobre `--azul-900` | 6,9:1 |
| `--n-900` sobre `--oro-500` | 8,6:1 |
| Blanco sobre `--verde-700` | 5,3:1 |
| Blanco sobre `--vino-600` | 6:1 |

**Combinaciones que no se usan:**

- `--azul-700` sobre `--oro-500` en texto normal (4,3:1);
- `--n-500` como color de texto.

El sitio no tiene modo oscuro.

## Tipografía

- **Títulos:** Bricolage Grotesque, pesos 700 y 800, con interletrado algo cerrado en los tamaños grandes.
- **Texto:** Atkinson Hyperlegible, pesos 400 y 700. Se diseñó para personas con baja visión, lo que encaja con una escuela inclusiva.
- **Archivos:** las dos se sirven desde el propio sitio (`assets/fonts/`, formato WOFF2, juegos latino y latino extendido), no desde Google Fonts. Bricolage es un solo archivo variable para los pesos 500 a 800. Las licencias (OFL) están en la misma carpeta. Se precargan Bricolage y Atkinson normal.

| Variable | Tamaño | Interlineado | Uso |
|---|---|---|---|
| `--fs-display` | 36 a 72 px | 1,02 | Título de la portada |
| `--fs-h1` | 36 a 56 px | 1,05 | Título de las páginas internas |
| `--fs-h2` | 32 a 48 px | 1,05 | Títulos de sección |
| `--fs-h3` | 24 px | 1,15 | Títulos de bloque |
| `--fs-h4` | 20 px | 1,2 | Nombres de valores, servicios y datos |
| `--fs-lead` | 20 px | 1,55 | Entradillas |
| `--fs-body` | 17 px | 1,65 | Texto |
| `--fs-small` | 15 px | 1,5 | Metadatos y notas |
| `--fs-stat` | 44 a 64 px | 1 | Cifras destacadas |

Las líneas de texto no pasan de unos 62 caracteres.

## Espaciado

- **Escala:** múltiplos de 4 px, de `--s-1` (4 px) a `--s-24` (96 px).
- **Secciones:** el relleno vertical (`--section`) va de 64 px en celular a 96 px en escritorio.
- **Contenido:** ancho máximo `--wrap` de 1200 px y márgenes laterales `--gutter` de 20 a 32 px.
- **Bloques de un mismo grupo:** 16 px de separación.

## Forma y profundidad

- **Radios:** dos tamaños para que todo se vea parejo.
  - `--r-box` 28 px: todo recuadro, de cualquier tamaño (bloques, tarjetas, formulario, mapa, fotos sueltas, menú).
  - `--r-in` 14 px: lo que va dentro de un recuadro (cuadros de íconos, campos del formulario, fotos de la cuadrícula).
  - `--r-sm` 8 px solo para etiquetas pequeñas sobre el mapa, y `--r-pill` 999 px para botones y etiquetas.
- **Borde y sombra de los recuadros:** todos llevan la misma sombra suave, `--shadow-soft`. Los blancos además tienen un contorno casi invisible de 1 px, `--edge` (azul al 7 %). No se usa la línea gris `--border` alrededor de recuadros, solo como divisor.
- **Al pasar el ratón:** lo que se puede pulsar (tarjetas de noticias y álbumes, enlaces de la página 404) sube 3 px y cambia a `--shadow-lift`. Con movimiento reducido, solo cambia la sombra.
- **`--shadow-pop`:** solo para lo que flota encima de todo: menú desplegable, botón de WhatsApp, marcador del mapa y etiquetas sobre las fotos.
- **Íconos en cuadro:** 44 px (40 px en el celular), con radio `--r-in`.
- **Relleno:** los bloques grandes usan `--tile-pad` (24 a 48 px); las tarjetas pequeñas, 24 px (16 px en el celular cuando van en dos columnas).

## Componentes

**Botones.** Tienen forma de píldora y una altura mínima de 48 px (44 px en la cabecera).

- **Primario:** azul.
- **Secundario:** borde azul.
- **Acento:** oro, para la acción principal sobre fondo oscuro.
- **Claro y fantasma:** para fondos oscuros.

Al pasar el ratón el fondo se oscurece. Con el foco aparece un anillo de 3 px. Desactivados, quedan al 50 % de opacidad.

**Enlaces.** Van subrayados dentro del texto, en `--azul-700`.

**Campos del formulario:**

- borde de 2 px en `--n-500` y radio de 16 px;
- etiqueta visible encima;
- "(obligatorio)" escrito en el texto de la etiqueta;
- en caso de error, borde `--error` y un mensaje escrito.

**Bloques.** Tienen radio de 28 px, un relleno de 24 a 48 px y un fondo de color plano según su función. Dos bloques vecinos nunca tienen el mismo fondo y el mismo tamaño.

**Cabecera.** Es blanca y queda fija arriba. Lleva el escudo, el nombre y un subtítulo. Por debajo de 1100 px, la navegación pasa a un menú desplegable.

**Encabezado de sección.** El título va a la izquierda y la entradilla a la derecha. No se usan antetítulos en mayúsculas.

**Tarjetas de noticia.** Muestran la foto. Si no hay foto, muestran un panel con el ajedrezado del escudo, teñido según la categoría:

- Noticia: azul.
- Aviso: vino.
- Evento: verde.

**Tarjetas de álbum.** Son la misma tarjeta de noticia. La portada es un collage: la primera foto grande y dos más a la derecha (si el álbum tiene al menos tres). Debajo van el número de fotos, el mes y el año, el nombre y la descripción.

**Mosaico de la portada.** Muestra la portada de hasta cinco álbumes, del más reciente al más antiguo; si hay menos de cinco álbumes, se completa con otras fotos de esos álbumes. El primero ocupa un bloque grande. Cada portada lleva el nombre del álbum en una etiqueta `--azul-900` con texto blanco. Las fotos de relleno no tienen etiqueta y los lectores de pantalla las saltan.

**Cuadrícula de fotos.** Es la página de cada álbum. Las fotos van recortadas en cuadrado, con radio de 14 px y 12 px de separación: dos columnas en celular, tres en tableta y cuatro en escritorio. La primera foto ocupa el doble.

**Visor de fotos.** Abre la foto completa sobre un fondo casi negro, con el nombre del álbum, la posición ("3 de 7"), el pie de foto y botones redondos de 48 px para cerrar, ir a la anterior y a la siguiente. Funciona con las flechas del teclado, con Inicio y Fin, con Escape y deslizando el dedo. Al cerrarlo, el foco vuelve a la miniatura de la última foto vista. Sin JavaScript, cada miniatura abre la foto sola. El fondo usa un valor propio (`rgba(12,18,38,.96)`), porque `::backdrop` no recibe las variables en algunos navegadores.

**Formulario de visita.** Debajo del botón van una línea que explica qué pasa al enviar y otra sobre el uso de los datos. Si envía por WhatsApp, el botón es verde (`--verde-700`) con el ícono de WhatsApp. Mientras envía, el botón queda desactivado y el aviso dice "Enviando…".

**Botón flotante de WhatsApp.** Es una píldora verde (`--verde-700`, `--verde-800` al pasar el ratón) fija abajo a la derecha, con ícono y la palabra "WhatsApp". Solo aparece si hay número en `_config.yml`, y no se imprime. Se desvanece (baja 16 px y se vuelve transparente) mientras en pantalla hay otro botón de WhatsApp o el pie, para no tapar nada.

**Datos de contacto.** Solo se muestran los que existen; nunca "por confirmar". El teléfono y el correo son enlaces para llamar y escribir. Van en un bloque blanco a todo el ancho: una columna en celular, dos desde 700 px y tres desde 1040 px. Debajo, separados por una línea, los botones Llamar, WhatsApp y Google Maps. El mapa va después, a todo el ancho (320 px de alto en celular, 380 px desde 760 px). El correo solo se corta después de la arroba.

**Foto de la portada.** Ocupa el bloque a la derecha del título: la entrada de la escuela recortada para llenar el bloque, con una etiqueta blanca abajo a la izquierda con el escudo en un círculo y el texto "Te damos la bienvenida". En la portada solo van fotos sin niños. En la Historia, una vista aérea de la escuela va en la columna izquierda, debajo del título (4:3 en escritorio y 16:9 en celular y tableta), con la etiqueta blanca "Vista aérea de la escuela".

**Página para familias.** Una cuadrícula de bloques blancos con sombra suave, uno por tema, cada uno con su ícono en un cuadro `--azul-100`. El bloque "¿Tienes dudas?" va en `--azul-100` con el ícono en blanco. Los temas sin datos no se muestran.

**Página del equipo.** Bajo el título, píldoras para saltar a cada grupo. Cada grupo tiene su color: gestión en azul, Inicial en verde, Primaria en vino y docentes de área en oro (con texto `--n-900` para que se lea). El color aparece en el ícono del grupo, en el círculo con las iniciales, en la píldora del grado y en los puntos de las asignaturas. Las tarjetas son blancas, con `--r-box`, borde `--edge` y sombra suave, en una cuadrícula de 300 px mínimo. No llevan fotos.

**Cifras, logros, Generosa Ferreira y escudo.** Tarjetas blancas de dos en dos desde 860 px, con un ícono en cuadro `--azul-100` junto al título. Las cifras van en cuadros `--azul-100` de 2 × 2 con el número grande en Bricolage. Las listas llevan un punto de color (oro en logros, azul en el escudo). La cita de Doña Generosa usa la misma cita con borde dorado de Inclusión, pero en azul oscuro sobre blanco.

**Orden de la portada.** Presentación, Novedades, Niveles, Nosotros (misión, visión, valores, cifras, logros y enlace al equipo), Inclusión, Historia, Galería, Cómo inscribirse y Contacto. Contacto va al final, justo antes del pie.

**Portada en el celular (menos de 720 px).** Para que no sea tan larga:
- el bloque de ubicación de la presentación no se muestra (los datos están en Contacto);
- las noticias se deslizan de lado, cada tarjeta al 84 % del ancho para que la siguiente se asome, con la foto de 140 px de alto y el resumen en tres líneas;
- en Inclusión, los servicios y las cifras son más compactos, y las cifras van en dos columnas;
- la Historia muestra los cuatro hitos más recientes y el botón "Ver toda nuestra historia" abre los demás (sin JavaScript se ven todos);
- "¿Quién fue Generosa Ferreira?" y "Nuestro escudo" se deslizan de lado, cada tarjeta al 86 % del ancho.

**Valores.** Ocho tarjetas blancas sueltas, separadas 12 px, con la sombra suave: dos columnas desde el celular y cuatro desde 980 px. En el celular el ícono es de 40 px y el texto más pequeño.

**Menú.** Siete enlaces: Nosotros, Equipo, Niveles, Familias, Noticias, Galería y Contacto, más el botón "Agendar visita". Historia e Inclusión siguen en la portada, debajo de Nosotros.

**Aviso urgente.** Franja `--vino-600` con texto blanco, arriba de la cabecera y en todas las páginas. Lleva una campana en `--oro-500`, la palabra "Aviso:" en negrita y, si hay, el enlace "Ver más".

**Nombre en el celular.** Por debajo de 480 px, "Escuela" va pequeño en gris encima y "Generosa Ferreira" en una sola línea. Por debajo de 360 px, el botón del menú queda solo con el ícono.

**Redes sociales.** En el pie, debajo del contacto, con el título "Síguenos" y cada red con su ícono en oro y su nombre. Facebook aparece también como botón secundario "Síguenos en Facebook" al lado de "Ver todas las noticias" y como un dato más en Contacto. En el celular, los botones del encabezado de Novedades ocupan todo el ancho.

**Filtro de noticias.** En la página de Noticias, una fila de botones en forma de píldora ("Todas", "Noticias", "Avisos", "Eventos") con el número de publicaciones de cada tipo. El elegido se rellena con el color de su tipo: azul, vino o verde. Solo aparece si hay al menos dos tipos publicados.

**Compartir una noticia.** Al final de cada noticia, un bloque `--azul-100` con radio `--r-box` (28 px), el título "Comparte esta noticia", una línea de explicación y dos botones: "Compartir por WhatsApp" (verde, con ícono) y "Copiar enlace" (secundario, con ícono de enlace). Al copiar, el botón dice "¡Enlace copiado!" por 2,5 segundos. Sin JavaScript solo aparece el de WhatsApp. En el celular, los dos botones ocupan todo el ancho.

**Escudo.** En la cabecera y el pie se ve a 48 px y en la etiqueta de la portada a 40 px. Se usan copias de 96 y 144 px, nunca el original de 1024 px.

**Foto principal de una noticia.** Siempre en proporción 3:2, recortada para llenar el espacio, así el texto no se mueve mientras carga.

**Mapa.** Antes de cargarse es un bloque `--azul-100` con calles dibujadas en blanco, un marcador `--vino-600`, la dirección y el botón "Mostrar el mapa". Al pulsarlo se cambia por el mapa de Google.

**Página 404.** El bloque azul de encabezado con "Error 404" en oro, dos botones (inicio y contacto) y cuatro enlaces en tarjetas con ícono.

**Pie.** Es azul oscuro, con la greca del escudo en oro y tres columnas: escudo, secciones y contacto.

**Foco.** Es un anillo de 3 px, en `--vino-600` por defecto. Cambia según el fondo:

- sobre azul oscuro: `--oro-500`;
- sobre verde: blanco;
- sobre oro: `--azul-900`.

## Imágenes e iconos

- **Iconos:** un solo juego propio, dibujado con trazo (24 px, trazo de 2 y puntas redondeadas). Está en un sprite SVG dentro de la plantilla. Siempre acompañan a un texto y se ocultan a los lectores de pantalla.
- **Motivos del escudo:**
  - el ajedrezado azul, como textura de la portada y de las tarjetas sin foto;
  - la greca, en el pie.
- **Imagen para compartir:** `assets/compartir.jpg`, 1200 × 630, fondo `--azul-900`, el escudo con marco oro, el nombre en blanco y una franja oro abajo.
- **Fotos:** sin filtros. En noticias, horizontales en proporción 3:2 y con radio de 28 px. En la galería, recortadas en cuadrado en la cuadrícula y completas en el visor. Necesitan texto alternativo cuando aportan información; en la galería es obligatorio.
- **Fotos de la galería:** JPG de 1600 px como máximo por el lado mayor, de menos de 1 MB y sin datos de ubicación. Solo con autorización firmada de las familias.
- **Lo que no se usa:**
  - degradados en los textos;
  - efectos de vidrio;
  - emojis como iconos;
  - sombras fuertes en las tarjetas (solo la suave, `--shadow-soft`).

## Movimiento

Hay un solo movimiento orquestado: las marcas de la regla de "Nuestra historia" se dibujan al llegar a la sección. Fuera de eso, hay transiciones de 0,2 s al pasar el ratón, un acercamiento leve (4 %, 0,5 s) al pasar sobre una foto y un fundido de 0,2 s al abrir el visor. Con `prefers-reduced-motion` activado, nada se mueve.
