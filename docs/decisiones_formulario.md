# Decisiones del formulario · Práctica 4.1

El formulario de soporte de DinoData mantiene su objetivo —recibir sugerencias, consultas y propuestas de especies— y añade los controles pedidos en la práctica. La fecha de nacimiento está presente para demostrar las reglas del ejercicio, aunque no sea un dato necesario para un buzón real. No se envía ni almacena ningún dato.

| Requisito | Atributo HTML | Validación en el navegador | Caso de prueba |
|---|---|---|---|
| Correo obligatorio y válido | `type="email" required` | Comprueba presencia y formato | 1 y 2 |
| Teléfono obligatorio, nacional o internacional | `type="tel" required pattern="\+?[0-9][0-9 .()-]{5,18}[0-9]"` | Acepta números con o sin prefijo internacional y separadores habituales; no exige `+34` | 1 y 3 |
| Fecha obligatoria; persona adulta y fecha no futura | `type="date" required`; `max` calculado en JavaScript | Calcula la fecha límite al cargar y muestra un error específico si la fecha es futura o no alcanza los 18 años | 1, 4 y 5 |
| Sugerencia o consulta obligatoria | `textarea required` | El navegador impide validar si está vacía | 1 |

Las etiquetas están asociadas a sus controles, las ayudas se enlazan mediante `aria-describedby`, los errores se anuncian en una región viva y los campos inválidos reciben `aria-invalid`. El foco se mueve al primer campo inválido y el navegador muestra su mensaje de validación.

El campo «Especie que propones» solo aparece al seleccionar «Propuesta de una especie»; para sugerencias o ayuda de soporte permanece oculto.

Las opciones del tipo de mensaje también muestran un desplegable contextual: «Sugerencia de mejora» permite clasificarla como estética, ortográfica, corrección de datos, navegación/accesibilidad u otra; «Ayuda de soporte» permite indicar un problema técnico, de búsqueda, enlace, contenido u otro motivo. El desplegable de cada categoría es obligatorio mientras está visible y se desactiva al ocultarse.

La práctica solicita distinguir la validación del cliente y la del servidor. Este proyecto es un sitio estático y no tiene servidor ni almacenamiento de formularios; por ello, el botón solo valida localmente y el mensaje de éxito aclara que no se ha enviado nada. Si se conecta un servicio en el futuro, este deberá repetir todas las comprobaciones en el servidor y verificar allí la edad.
