# Casos de prueba · Formulario y validación

Ejecutar en `soporte.html` y comprobar tanto el mensaje accesible como la respuesta nativa del navegador.

| Caso | Datos | Resultado esperado |
|---|---|---|
| 1 · Entrada válida | Correo `ana@example.es`, teléfono `+1 (212) 555-0123`, nacimiento `2000-06-15` y sugerencia no vacía | El formulario informa de que la validación es correcta y confirma que no se envían ni guardan los datos. |
| 2 · Correo vacío | Dejar el correo vacío y completar los demás campos correctamente | Se impide la validación, se marca el correo y se indica que es obligatorio. |
| 3 · Teléfono incorrecto | Introducir `abc123` | Se impide la validación y se indica que el número puede ser nacional o internacional, con o sin prefijo. |
| 4 · Fecha futura | Introducir una fecha posterior a hoy | Se impide la validación y se informa de que la fecha no puede ser futura. |
| 5 · Menor de 18 años | Introducir una fecha posterior al límite calculado (hoy menos 18 años) | Se impide la validación y se informa de que hay que tener al menos 18 años. |
| 6 · Campos por tipo | Cambiar entre «Sugerencia de mejora», «Ayuda de soporte» y «Propuesta de una especie» | Se muestra el desplegable correspondiente a mejora o soporte, o el campo de especie para la propuesta; los otros campos quedan ocultos y desactivados. |
| 7 · Categoría de mejora | Elegir «Sugerencia de mejora» y dejar su desplegable en «Selecciona una opción» | La validación señala que falta elegir una categoría; se puede seleccionar estética, ortografía, corrección de datos u otra opción. |
| 8 · Categoría de soporte | Elegir «Ayuda de soporte» y seleccionar «Enlace o recurso que no funciona» | La categoría queda seleccionada y el formulario permite continuar la validación. |

La fecha límite cambia cada día, así que los casos 4 y 5 deben prepararse respecto a la fecha en que se ejecuten. El teléfono acepta números nacionales e internacionales, no solo el prefijo español. La comprobación de servidor queda pendiente de implementar porque el proyecto no cuenta con backend.
