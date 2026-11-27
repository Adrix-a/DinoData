# DinoData

DinoData es un mini sitio educativo para recopilar y consultar información paleontológica de forma organizada. Esta entrega construye la primera versión navegable en HTML semantico a partir de la propuesta del proyecto.

## Contenido

- `index.html`: portada y accesos a las áreas del proyecto.
- `dinosaurios.html`: catálogo de especies agrupado por períodos geológicos.
- `especies/`: fichas de detalle de las doce especies del catálogo, separadas de las páginas principales.
- `eras.html`: cronología de los períodos Triásico, Jurásico y Cretácico.
- `extinciones.html`: ficha de la extinción Cretácico–Paleógeno.
- `soporte.html`: formulario de soporte con validación local de la práctica 4.1; no envía ni almacena datos al no existir un servicio de recepción.
- `js/soporte.js`: validación del formulario de soporte, incluida la mayoría de edad calculada dinámicamente.
- `css/styles.css`: estilos adaptables a móvil y escritorio.
- `images/dinosaurio.svg`: ilustración original local del proyecto.
- `images/especies/`: ilustraciones y exportaciones PNG adaptables insertadas en las fichas de Diplodocus, Spinosaurus y Tyrannosaurus.
- `docs/`: decisiones, procedencia de recursos, casos de prueba y guiones de las prácticas 3.1 y 3.2.
- `drafts/`: borrador de la tabla.
- `evidencias/`: comprobación reproducible de estructura, enlaces, imágenes y recursos locales.

## Abrir el sitio

Abre `index.html` en un navegador para entrar a la página principal del sitio web.

## Publicar en GitHub Pages

El sitio usa únicamente HTML, CSS y JavaScript, por lo que puede publicarse como sitio estático en GitHub Pages sin instalar dependencias ni ejecutar un proceso de compilación. En la configuración del repositorio, activa **Settings → Pages** y selecciona la rama y carpeta donde se encuentran los archivos del sitio.

No hay código PHP ni llamadas a un servidor. El formulario de `soporte.html` valida los datos localmente con `js/soporte.js`; al pulsar **Validar datos** no se envía ni se guarda información. Para recibir mensajes sería necesario conectar un servicio compatible con hosting estático.

## Actividades C1–C7

1. **C1 · Tabla accesible:** `dinosaurios.html` compara período, especie, alimentación, longitud aproximada, distribución fósil y rasgos distintivos. Agrupa filas por período, usa encabezados de columna en dos niveles y relaciones explícitas con `headers`.
2. **C2 · Ficha detallada:** `especies/tyrannosaurus-rex.html` presenta la entidad principal, sus datos y una ilustración.
3. **C3 · Metadatos:** las páginas publicadas incluyen idioma, título, descripción, viewport y metadatos Open Graph en español.
4. **C4 · Recurso multimedia:** las fichas de Diplodocus, Spinosaurus y Tyrannosaurus presentan imágenes adaptables con `<picture>`, textos `alt` y JSON-LD `Article`/`ImageObject`; la procedencia se documenta en `docs/licencias_recursos.md`.
5. **C5 · Revisión de accesibilidad:** se revisaron idioma, títulos, navegación, enlace para saltar al contenido, textos alternativos, tablas y enlaces internos.
6. **C6 · Informe de errores corregidos:**
   - La tabla comparativa se amplió para incluir distribución y rasgos de las fichas, y para asociar explícitamente los datos con encabezados de columna, especie y período.
   - Las páginas no tenían metadatos Open Graph; se añadieron título, descripción, tipo, nombre del sitio e idioma social a las páginas HTML del sitio.
   - Se comprobó que las imágenes informativas tienen texto alternativo, que cada página tiene un único `h1` y que los enlaces locales apuntan a recursos existentes.
7. **C7 · Navegación:** el mismo menú accesible está presente en las páginas; cada página marca su destino actual con `aria-current`.

La documentación de la actividad 3.1 está en `docs/tabla_decisiones.md`, `docs/caso_prueba_teclado.md`, `docs/reflexion_ia.md` y `docs/guion_video_3_1.md`. El borrador previo se conserva en `drafts/tabla_v1.html`. El guion está preparado, pero la grabación, la prueba manual con lector de pantalla y la captura del validador W3C quedan pendientes.

La práctica 3.2 integra las ilustraciones en las fichas de especie correspondientes. Sus decisiones, pruebas, procedencia y guion están en `docs/imagenes_decisiones.md`, `docs/prueba_imagenes.md`, `docs/licencias_recursos.md` y `docs/guion_video_3_2.md`. Las capturas manuales de DevTools y la validación externa de Schema.org quedan pendientes de capturar.

La práctica 4.1 mejora el formulario de soporte con validación accesible en el navegador para correo, teléfono, fecha de nacimiento y mensaje. Las reglas y su correspondencia con los atributos HTML están en `docs/decisiones_formulario.md`; los escenarios de prueba, en `docs/casos_prueba_formulario.md`. La validación de servidor no está implementada: el proyecto es estático y los datos no se envían ni se guardan.

## Decisiones técnicas

1. Se usan páginas HTML independientes para que la portada, el catálogo y la ficha de especie se puedan navegar directamente sin JavaScript.
2. Los nombres de archivos y las rutas locales son estables y relativos; la ilustración SVG también se conserva dentro del proyecto.
3. La estructura usa elementos semánticos, navegación compartida, etiquetas de idioma, enlaces descriptivos, foco visible y texto alternativo para las imágenes.
4. Los tamaños, pesos y fechas se presentan como aproximados porque las estimaciones paleontológicas varían según la evidencia disponible.

## Uso de IA

Se ha utilizado IA para hacer la pagina web ya que mis conocimientos en paginas web no son tan grandes y requiero de su ayuda para poder progresar y hacer una gran cantidad de cosas en este tipo de proyecto
