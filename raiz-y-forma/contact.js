"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  if (!form || !status) {
    return;
  }

  const requiredFields = Array.from(form.querySelectorAll("[required]"));

  function getErrorMessage(field) {
    if (field.validity.valueMissing) {
      if (field.name === "name") return "Escribe tu nombre.";
      if (field.name === "email") return "Escribe tu correo electrónico.";
      if (field.name === "message") return "Escribe tu mensaje.";
      if (field.name === "consent") return "Confirma que podemos responderte.";
    }

    if (field.validity.typeMismatch) {
      return "Ingresa un correo válido, por ejemplo nombre@dominio.com.";
    }

    if (field.validity.tooShort) {
      return "Escribe al menos " + field.minLength + " caracteres.";
    }

    if (field.validity.tooLong) {
      return "No superes " + field.maxLength + " caracteres.";
    }

    return "Revisa el formato de este campo.";
  }

  function updateErrorSummary() {
    const firstInvalidField = requiredFields.find(function (field) {
      return field.getAttribute("aria-invalid") === "true";
    });

    if (firstInvalidField) {
      status.textContent = getErrorMessage(firstInvalidField);
      status.classList.add("is-error");
    } else {
      status.textContent = "";
      status.classList.remove("is-error");
    }
  }

  form.addEventListener("invalid", function (event) {
    const field = event.target;
    if (!requiredFields.includes(field)) {
      return;
    }

    const hasEarlierError = requiredFields.some(function (requiredField) {
      return requiredField.getAttribute("aria-invalid") === "true";
    });
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", "form-status");

    if (!hasEarlierError) {
      updateErrorSummary();
    }
  }, true);

  requiredFields.forEach(function (field) {
    function updateFieldError() {
      if (field.getAttribute("aria-invalid") !== "true") {
        return;
      }

      if (field.validity.valid) {
        field.removeAttribute("aria-invalid");
        field.removeAttribute("aria-describedby");
      }
      updateErrorSummary();
    }

    field.addEventListener("input", updateFieldError);
    field.addEventListener("change", updateFieldError);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.textContent = "";

    status.classList.remove("is-error");
    status.textContent = "¡Gracias! El formulario se validó correctamente. En esta demostración no se envían ni almacenan tus datos.";
    form.reset();
  });
});
