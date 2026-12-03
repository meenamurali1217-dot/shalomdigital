/**
 * Lead Generation Landing Page (/get-started) Controller
 * Uses centralized WHATSAPP_NUMBER and sendProjectInquiry() from whatsapp.js
 */
import {
  WHATSAPP_DISPLAY,
  getGeneralWhatsAppUrl,
  sendProjectInquiry
} from "./whatsapp.js";

function initGeneralWhatsAppButtons() {
  const generalUrl = getGeneralWhatsAppUrl();
  document.querySelectorAll("[data-wa-general]").forEach((el) => {
    el.setAttribute("href", generalUrl);
  });

  document.querySelectorAll("[data-wa-display]").forEach((el) => {
    el.textContent = WHATSAPP_DISPLAY;
  });
}

function initProjectInquiryForm() {
  const form = document.getElementById("projectInquiryForm");
  if (!form) return;

  const fields = {
    name: form.querySelector('[name="name"]'),
    phone: form.querySelector('[name="phone"]'),
    email: form.querySelector('[name="email"]'),
    company: form.querySelector('[name="company"]'),
    service: form.querySelector('[name="service"]'),
    budget: form.querySelector('[name="budget"]'),
    timeline: form.querySelector('[name="timeline"]'),
    description: form.querySelector('[name="description"]')
  };

  const statusBox = document.getElementById("leadFormStatus");

  // Support optional ?service= preselection
  const params = new URLSearchParams(window.location.search);
  const preselected = params.get("service");
  if (preselected && fields.service) {
    Array.from(fields.service.options).forEach((opt) => {
      if (opt.value.toLowerCase() === preselected.toLowerCase()) {
        fields.service.value = opt.value;
      }
    });
  }

  function setError(key, msg) {
    const input = fields[key];
    const errEl = form.querySelector(`[data-error-for="${key}"]`);
    if (input) input.classList.toggle("invalid", Boolean(msg));
    if (errEl) errEl.textContent = msg || "";
  }

  function setStatus(type, html) {
    if (!statusBox) return;
    statusBox.className = `form-status visible ${type}`;
    statusBox.innerHTML = html;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = {
      name: fields.name ? fields.name.value.trim() : "",
      phone: fields.phone ? fields.phone.value.trim() : "",
      email: fields.email ? fields.email.value.trim() : "",
      company: fields.company ? fields.company.value.trim() : "",
      service: fields.service ? fields.service.value.trim() : "",
      budget: fields.budget ? fields.budget.value.trim() : "",
      timeline: fields.timeline ? fields.timeline.value.trim() : "",
      description: fields.description ? fields.description.value.trim() : ""
    };

    let valid = true;
    ["name", "phone", "email", "service", "description"].forEach((k) => setError(k, ""));

    if (formData.name.length < 2) {
      setError("name", "Please enter your full name.");
      valid = false;
    }

    const phoneDigits = formData.phone.replace(/[^\d]/g, "");
    if (phoneDigits.length < 8 || phoneDigits.length > 15) {
      setError("phone", "Please enter a valid phone or WhatsApp number.");
      valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email)) {
      setError("email", "Please enter a valid email address.");
      valid = false;
    }

    if (!formData.service) {
      setError("service", "Please select a service required.");
      valid = false;
    }

    if (formData.description.length < 10) {
      setError("description", "Please describe your project (at least 10 characters).");
      valid = false;
    }

    if (!valid) {
      setStatus("error", "Please complete the highlighted required fields before continuing to WhatsApp.");
      return;
    }

    const whatsappURL = sendProjectInquiry(formData);
    if (window.ShalomAnalytics && typeof window.ShalomAnalytics.track === "function") {
      window.ShalomAnalytics.track("generate_lead", {
        method: "whatsapp_project_brief",
        service_category: formData.service
      });
      window.ShalomAnalytics.track("contact_form_submit", {
        status: "whatsapp_opened",
        service_category: formData.service
      });
    }
    setStatus(
      "success",
      `<strong>WhatsApp chat ready!</strong> Your formatted project details have been opened in WhatsApp. Please review the pre-filled message and press <strong>Send</strong>. If a popup was blocked, <a href="${whatsappURL}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">click here to open WhatsApp</a>.`
    );
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initGeneralWhatsAppButtons();
  initProjectInquiryForm();
});
