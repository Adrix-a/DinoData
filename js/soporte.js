"use strict";

const form = document.querySelector(".support-form");

if (form) {
  const status = document.getElementById("estado-envio");
  const birthDate = document.getElementById("nacimiento");
  const phone = document.getElementById("telefono");
  const messageType = document.getElementById("tipo-mensaje");
  const conditionalFields = {
    mejora: document.getElementById("campo-tipo-mejora"),
    especie: document.getElementById("campo-especie"),
    consulta: document.getElementById("campo-tipo-soporte"),
  };
  const submitButton = form.querySelector('button[type="submit"]');
  const fields = Array.from(form.querySelectorAll("input, select, textarea"));
  let hasAttemptedSubmit = false;

  function toLocalDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  const today = new Date();
  const ageLimit = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
  const todayString = toLocalDateString(today);
  const ageLimitString = toLocalDateString(ageLimit);
  birthDate.max = ageLimitString;

  function updateConditionalFields() {
    Object.entries(conditionalFields).forEach(([type, container]) => {
      const isVisible = messageType.value === type;
      container.hidden = !isVisible;
      container.querySelector("input, select").disabled = !isVisible;
    });
  }

  function updatePhoneValidity() {
    if (phone.validity.patternMismatch) {
      phone.setCustomValidity("Introduce un número válido, nacional o internacional, con o sin prefijo.");
    } else {
      phone.setCustomValidity("");
    }
  }

  function updateBirthDateValidity() {
    if (!birthDate.value) {
      birthDate.setCustomValidity("");
      return;
    }

    if (birthDate.value > todayString) {
      birthDate.setCustomValidity("La fecha de nacimiento no puede ser futura.");
    } else if (birthDate.value > ageLimitString) {
      birthDate.setCustomValidity("Debes tener al menos 18 años.");
    } else {
      birthDate.setCustomValidity("");
    }
  }

  function updateFieldStates() {
    updatePhoneValidity();
    updateBirthDateValidity();

    if (!hasAttemptedSubmit) return;

    fields.forEach((field) => {
      if (field.validity.valid) {
        field.removeAttribute("aria-invalid");
      } else {
        field.setAttribute("aria-invalid", "true");
      }
    });

    if (form.checkValidity()) {
      status.textContent = "Los campos cumplen las reglas. Pulsa «Validar datos» para comprobarlos; no se enviarán ni guardarán.";
    }
  }

  form.addEventListener("input", updateFieldStates);
  form.addEventListener("change", updateFieldStates);
  messageType.addEventListener("change", updateConditionalFields);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    hasAttemptedSubmit = true;
    updatePhoneValidity();
    updateBirthDateValidity();
    updateConditionalFields();

    const invalidFields = fields.filter((field) => !field.validity.valid);
    if (invalidFields.length > 0) {
      invalidFields.forEach((field) => field.setAttribute("aria-invalid", "true"));
      status.textContent = "No se puede validar todavía. Revisa los campos marcados y sus indicaciones.";
      invalidFields[0].focus();
      form.reportValidity();
      return;
    }

    fields.forEach((field) => field.removeAttribute("aria-invalid"));
    status.textContent = "Validación correcta. No se ha enviado ni guardado ningún dato porque DinoData no tiene un servicio de recepción conectado.";
  });

  form.addEventListener("reset", () => {
    hasAttemptedSubmit = false;
    window.requestAnimationFrame(() => {
      fields.forEach((field) => field.removeAttribute("aria-invalid"));
      updatePhoneValidity();
      updateBirthDateValidity();
      updateConditionalFields();
      status.textContent = "La validación se realiza en este dispositivo. El formulario no envía ni guarda datos.";
    });
  });

  updateConditionalFields();
  submitButton.disabled = false;
}
