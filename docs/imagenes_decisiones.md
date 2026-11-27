# Decisiones de diseño · Imágenes en las fichas DinoData

## Alcance y estructura

Las ilustraciones se muestran en las fichas de especie correspondientes: `especies/diplodocus-carnegii.html`, `especies/spinosaurus-aegyptiacus.html` y `especies/tyrannosaurus-rex.html`. Cada una acompaña los datos principales de su dinosaurio dentro de un `<figure>`.

## Imágenes adaptables

Diplodocus y Spinosaurus tienen una fuente SVG original conservada en `images/especies/` y exportaciones PNG de 480 × 360, 768 × 576 y 1920 × 1440. La ilustración existente del T. rex se exporta a los mismos tres tamaños. En cada `<picture>`, `media` elige la versión pequeña por debajo de 768 px, la intermedia desde 768 px y la grande desde 1200 px. La imagen de 480 × 360 es el fallback del elemento `<img>`.

SVG se conserva como fuente vectorial editable; PNG se usa en los tamaños responsivos para que el navegador descargue el recurso adecuado al punto de corte. El texto alternativo describe lo relevante de cada escena y el texto de la ficha aporta el contexto científico, que no depende de la imagen.

## Metadatos estructurados

Cada ficha incluye JSON-LD de tipo `Article` con su título, descripción, autor e imagen correspondiente como `ImageObject`. El `contentUrl` es relativo al HTML porque el proyecto todavía no tiene dominio publicado. Los avisos de derechos coinciden con la procedencia documentada en `docs/licencias_recursos.md`; no se declara una licencia abierta.

## Teclado, accesibilidad y límites

El enlace para saltar al contenido, la navegación global, el texto alternativo y el orden semántico permiten recorrer las fichas con teclado y tecnologías de asistencia. Las imágenes de cabecera se cargan de forma prioritaria y con decodificación asíncrona.

El HTML incluye dimensiones declaradas para el fallback. La comprobación de selección por ancho, lector de pantalla y Schema.org requiere ejecución en navegador/validador. Las evidencias no deben marcarse como realizadas hasta capturarlas.
