# Guion de vídeo · Práctica 3.2

**Duración prevista:** 10–12 minutos. Antes de grabar, servir el sitio localmente, abrir DevTools y preparar Schema.org Validator. Mostrar resultados reales; las validaciones aún pendientes no deben narrarse como aprobadas.

## 1. Introducción · 1 minuto

«Hola, soy Adria Alfosea Ribera y presento la práctica 3.2 de DinoData. He integrado ilustraciones educativas directamente en las fichas de Diplodocus, Spinosaurus y Tyrannosaurus rex. Voy a enseñar cómo selecciona imágenes según el ancho de pantalla, cómo se entienden con tecnologías de asistencia y cómo documento la procedencia de los recursos».

## 2. Fichas e imágenes adaptables · 3 minutos

Mostrar las fichas de Diplodocus, Spinosaurus y Tyrannosaurus rex en el editor. En cada `<picture>`, explicar los `<source>` de 1920w y 768w y el `<img>` fallback de 480w con `alt`, `width`, `height` y `decoding="async"`.

En DevTools con caché desactivada, probar una ventana móvil menor de 768 px, una tableta de 768–1199 px y escritorio desde 1200 px. En Network, señalar el archivo PNG solicitado para cada imagen. Mostrar las dimensiones de 480 × 360, 768 × 576 y 1920 × 1440. Si la selección real difiere de lo esperado, corregirla antes de grabar.

## 3. Alt, contexto y procedencia · 2 minutos

Describir cómo cada texto alternativo comunica la especie y los rasgos visuales importantes. Señalar que el texto de la ficha explica el contexto; el `alt` no sustituye al contenido científico.

Mostrar la prueba con imágenes desactivadas o una herramienta de accesibilidad y verificar que permanecen los textos y enlaces. Abrir `docs/licencias_recursos.md`: diferenciar la ilustración del T. rex que ya estaba en el proyecto de las nuevas ilustraciones preparadas con asistencia de IA. Explicar que no se descargaron recursos externos ni se inventó una licencia CC.

## 4. JSON-LD · 2 minutos

Mostrar el JSON-LD de una ficha. Explicar que cada página usa `Article` e identifica su ilustración mediante `ImageObject`. El `alt` describe la imagen para personas; JSON-LD describe el contenido y la procedencia para máquinas. Validar cada bloque con Schema.org Validator y mostrar el resultado auténtico.

## 5. Cambio simulado · 1–2 minutos

«Si añadiera una ilustración de una especie más, la incorporaría en la ficha de esa especie con un `<picture>` y sus variantes, un `alt` basado en lo visible y una descripción. Actualizaría también la procedencia; antes, comprobaría los datos de la especie y la licencia de la ilustración. No copiaría una licencia de otra imagen».

## 6. Cierre · 1 minuto

«La entrega incluye los PNG de tres resoluciones insertados en las fichas de cada dinosaurio, las fuentes SVG nuevas, decisiones técnicas, procedencia de recursos, pruebas y este guion. Quedan como evidencia final las capturas reales de DevTools y las pruebas manuales. La prioridad es que imágenes y texto alternativo describan contenido verdadero y respeten la procedencia».
