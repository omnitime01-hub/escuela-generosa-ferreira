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

### Reglas para las fotos

- Publicar solo fotos de estudiantes con autorización firmada de padres o tutores.
- No poner el nombre completo de un niño junto a su foto.
- Escribir siempre la descripción de la foto (para personas ciegas o con baja visión).
- Usar fotos horizontales y de tamaño moderado (menos de 1 MB). Se pueden comprimir en https://squoosh.app

## Para quien mantiene el sitio

- Sitio estático con Jekyll (el generador incluido en GitHub Pages).
- `index.html`: portada. `noticias/index.html`: lista de noticias. Las noticias están en `_posts/`.
- Plantillas en `_layouts/`, piezas reutilizables en `_includes/` (por ejemplo, la tarjeta de noticia), estilos en `assets/css/estilos.css`, fotos de noticias en `assets/noticias/`.
- `DESIGN.md`: colores, tipografía, espaciado y componentes del sitio. Los valores están como variables CSS al principio de `estilos.css`. Conviene usarlos en lugar de colores o medidas sueltas.
- `.pages.yml`: formulario de Pages CMS.
- Si se conecta un dominio propio: en `_config.yml` cambiar `url` y dejar `baseurl: ""`, y en `.pages.yml` cambiar `output` a `/assets/noticias`.
