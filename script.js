/* ==========================================================
   Cultural Fest 2026 - script.js
   1. Form validation (registration + contact pages)
   2. Events category filter (events page)
   Rules follow Table 6 of the project report.
   ========================================================== */

(function () {
  "use strict";

  /* ---------- 1. Validation rules (Table 6) ---------- */
  var rules = {
    name: {
      ok: function (v) { return /^[A-Za-z ]{2,}$/.test(v.trim()); },
      msg: "Please enter your full name."
    },
    email: {
      ok: function (v) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim()); },
      msg: "Enter a valid email address."
    },
    phone: {
      ok: function (v) { return /^\d{10}$/.test(v.trim()); },
      msg: "Enter a 10-digit phone number."
    },
    select: {
      ok: function (v) { return v !== ""; },
      msg: "Please select your year."
    },
    "select-event": {
      ok: function (v) { return v !== ""; },
      msg: "Choose a preferred event type."
    },
    message: {
      ok: function (v) { return v.trim().length >= 10; },
      msg: "Please type at least 10 characters."
    }
  };

  /* Check one field, show/clear its message, return true if valid. */
  function checkField(field) {
    var rule = rules[field.getAttribute("data-rule")];
    if (!rule) { return true; }

    var bad = !rule.ok(field.value);
    var errorBox = document.getElementById(field.id + "-error");

    if (errorBox) {
      errorBox.textContent = bad ? rule.msg : "";
      field.setAttribute("aria-describedby", errorBox.id);
    }
    field.classList.toggle("invalid", bad);
    field.setAttribute("aria-invalid", bad ? "true" : "false");
    return !bad;
  }

  /* Check every field in the form; focus the first invalid one. */
  function validateForm(form) {
    var fields = form.querySelectorAll("[data-rule]");
    var firstBad = null;

    fields.forEach(function (field) {
      var good = checkField(field);
      if (!good && !firstBad) { firstBad = field; }
    });

    if (firstBad) { firstBad.focus(); }
    return !firstBad;
  }

  function setupForm(formId, successText) {
    var form = document.getElementById(formId);
    if (!form) { return; }

    var success = form.querySelector("#form-success");

    form.addEventListener("submit", function (event) {
      event.preventDefault();           // no server in this prototype
      if (success) { success.hidden = true; }

      if (validateForm(form)) {
        if (success) {
          success.textContent = successText;
          success.hidden = false;
        }
        form.reset();
        form.querySelectorAll("[data-rule]").forEach(function (f) {
          f.classList.remove("invalid");
          f.removeAttribute("aria-invalid");
        });
      }
    });

    /* Re-check a field when the user leaves it (only after typing or an error). */
    form.querySelectorAll("[data-rule]").forEach(function (field) {
      field.addEventListener("blur", function () {
        if (field.value !== "" || field.classList.contains("invalid")) {
          checkField(field);
        }
      });
    });
  }

  setupForm("register-form", "Thank you! Your registration has been received. (Demo: no data is stored.)");
  setupForm("contact-form", "Thank you! Your message has been sent to the organisers. (Demo: no data is stored.)");

  /* ---------- 2. Events category filter ---------- */
  var buttons = document.querySelectorAll(".filter-btn");
  var rows = document.querySelectorAll(".events-table tbody tr");
  var status = document.getElementById("filter-status");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var category = btn.getAttribute("data-filter");
      var shown = 0;

      buttons.forEach(function (b) {
        var isActive = (b === btn);
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-pressed", isActive ? "true" : "false");
      });

      rows.forEach(function (row) {
        var match = (category === "all" || row.getAttribute("data-category") === category);
        row.classList.toggle("hidden", !match);
        if (match) { shown++; }
      });

      if (status) {
        status.textContent = category === "all"
          ? "Showing all " + shown + " events."
          : "Showing " + shown + " " + category + " events.";
      }
    });
  });
})();
