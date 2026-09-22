(function () {
  "use strict";

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Contact channels
  var CONTACTS = {
    frank: { name: "Frank Mora", whatsapp: "50684689207", email: "frankmorasanchez@gmail.com" },
    kevin: { name: "Kevin Picado", whatsapp: "50688682368", email: "kpicari@gmail.com" }
  };

  // Scroll reveal animations
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  var form = document.getElementById("quote-form");
  var noteEl = document.getElementById("form-note");

  // "Cotizar este proyecto" buttons on project cards
  document.querySelectorAll(".card-cta").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var project = btn.getAttribute("data-project");
      var select = document.getElementById("f-proyecto");
      if (select && project) select.value = project;

      var contacto = document.getElementById("contacto");
      if (contacto) contacto.scrollIntoView({ behavior: "smooth", block: "start" });

      window.setTimeout(function () {
        var nombre = document.getElementById("f-nombre");
        if (nombre) nombre.focus();
        if (form) {
          form.classList.add("form-highlight");
          window.setTimeout(function () { form.classList.remove("form-highlight"); }, 900);
        }
      }, 450);
    });
  });

  function getFormData() {
    return {
      nombre: document.getElementById("f-nombre").value.trim(),
      correo: document.getElementById("f-correo").value.trim(),
      telefono: document.getElementById("f-telefono").value.trim(),
      proyecto: document.getElementById("f-proyecto").value,
      mensaje: document.getElementById("f-mensaje").value.trim(),
      destinatario: document.getElementById("f-destinatario").value
    };
  }

  function validate(data) {
    if (!data.nombre) return "Por favor indique su nombre.";
    if (!data.mensaje) return "Por favor escriba un breve mensaje.";
    return null;
  }

  function buildMessage(data) {
    var lines = [
      "Solicitud de cotización - " + data.proyecto,
      "Nombre: " + data.nombre
    ];
    if (data.correo) lines.push("Correo: " + data.correo);
    if (data.telefono) lines.push("Teléfono: " + data.telefono);
    lines.push("", data.mensaje);
    return lines.join("\n");
  }

  function showNote(message) {
    if (noteEl) noteEl.textContent = message;
  }

  if (form) {
    document.getElementById("send-whatsapp").addEventListener("click", function () {
      var data = getFormData();
      var error = validate(data);
      if (error) { showNote(error); return; }

      var contact = CONTACTS[data.destinatario] || CONTACTS.frank;
      var text = encodeURIComponent(buildMessage(data));
      var url = "https://wa.me/" + contact.whatsapp + "?text=" + text;
      showNote("Abriendo WhatsApp con " + contact.name + "...");
      window.open(url, "_blank", "noopener");
    });

    document.getElementById("send-email").addEventListener("click", function () {
      var data = getFormData();
      var error = validate(data);
      if (error) { showNote(error); return; }

      var contact = CONTACTS[data.destinatario] || CONTACTS.frank;
      var subject = encodeURIComponent("Solicitud de cotización - " + data.proyecto);
      var body = encodeURIComponent(buildMessage(data));
      showNote("Abriendo su cliente de correo para " + contact.name + "...");
      window.location.href = "mailto:" + contact.email + "?subject=" + subject + "&body=" + body;
    });
  }
})();
