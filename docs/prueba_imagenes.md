# Pruebas de imágenes en las fichas · Práctica 3.2

## Comprobaciones locales

- Los PNG se generan desde las fuentes de ilustración locales a 480 × 360, 768 × 576 y 1920 × 1440. Las dimensiones y tamaños se verificaron tras exportar.
- La sintaxis JSON-LD, los textos alternativos y los enlaces locales se verificaron en una revisión automatizada local.
- En Chrome, las fichas de Diplodocus, Spinosaurus y T. rex seleccionaron la variante 480w en el rango móvil, 768w en el rango tablet y 1920w en el rango escritorio. Se comprobaron los textos `alt`, la sintaxis JSON-LD y las rutas locales de sus `ImageObject`.

## Comprobación manual pendiente

Abrir las fichas de Diplodocus, Spinosaurus y T. rex con emulación de dispositivo a 375 px y confirmar en Network, con caché desactivada, que se carga la variante 480w.

Recorrer la página con Tab y comprobar el foco visible, los enlaces a las fichas y la región principal. Con un lector de pantalla, desactivar las imágenes no elimina el contexto porque cada ilustración tiene `alt` y texto explicativo visible.

Cada ficha con una imagen incluye JSON-LD de tipo `Article` con un `ImageObject` correspondiente a esa especie. Validar los tres documentos en Schema.org Validator y guardar las capturas en `evidencias/schema_validacion.png`. La validación no se marca como realizada hasta ejecutar el validador y conservar el resultado.

## Resultado pendiente

La captura de selección a 375 px en DevTools, la prueba manual asistida y la validación externa de Schema.org quedan pendientes hasta realizarse y guardarse en `evidencias/`.
