/**
 * Shalom Digital Solutions - Interactive UI, WhatsApp Integration & Contact Validation
 */
(function () {
  "use strict";

  var WA_NUMBER = (window.ShalomSystem && window.ShalomSystem.CONFIG && window.ShalomSystem.CONFIG.whatsappNumber) || "919177299362";
  var WA_DISPLAY = (window.ShalomSystem && window.ShalomSystem.CONFIG && window.ShalomSystem.CONFIG.displayPhone) || "+91 9177299362";

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll Shadow
     ------------------------------------------------------------------------ */
  var header = document.getElementById("siteHeader");
  if (header) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 12) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. Desktop Dropdown Keyboard & Click Accessibility
     ------------------------------------------------------------------------ */
  var dropdownItems = document.querySelectorAll(".has-dropdown");
  dropdownItems.forEach(function (item) {
    var toggle = item.querySelector(".dropdown-toggle");
    if (!toggle) return;

    toggle.addEventListener("click", function (e) {
      if (window.innerWidth >= 1080) {
        e.preventDefault();
        var isOpen = item.classList.contains("open");
        dropdownItems.forEach(function (other) {
          other.classList.remove("open");
          var otherBtn = other.querySelector(".dropdown-toggle");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("open");
          toggle.setAttribute("aria-expanded", "true");
        }
      }
    });
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-dropdown")) {
      dropdownItems.forEach(function (item) {
        item.classList.remove("open");
        var btn = item.querySelector(".dropdown-toggle");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      dropdownItems.forEach(function (item) {
        item.classList.remove("open");
        var btn = item.querySelector(".dropdown-toggle");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
      closeMobileDrawer();
      closeWaWidget();
    }
  });

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  var mobileMenuBtn = document.getElementById("mobileMenuBtn");
  var mobileDrawer = document.getElementById("mobileDrawer");
  var mobileCloseBtn = document.getElementById("mobileCloseBtn");
  var mobileBackdrop = document.getElementById("mobileBackdrop");

  function openMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add("open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    if (mobileCloseBtn) mobileCloseBtn.focus();
  }

  function closeMobileDrawer() {
    if (!mobileDrawer || !mobileDrawer.classList.contains("open")) return;
    mobileDrawer.classList.remove("open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    if (mobileMenuBtn) {
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileMenuBtn.focus();
    }
    document.body.style.overflow = "";
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", openMobileDrawer);
  if (mobileCloseBtn) mobileCloseBtn.addEventListener("click", closeMobileDrawer);
  if (mobileBackdrop) mobileBackdrop.addEventListener("click", closeMobileDrawer);

  document.querySelectorAll(".mobile-accordion-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetId = btn.getAttribute("aria-controls");
      var list = document.getElementById(targetId);
      if (!list) return;
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      list.classList.toggle("open", !expanded);
    });
  });

  /* ------------------------------------------------------------------------
     4. Accessible FAQ Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".faq-trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq-item");
      var panelId = btn.getAttribute("aria-controls");
      var panel = document.getElementById(panelId);
      if (!item || !panel) return;

      var isExpanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", isExpanded ? "false" : "true");
      item.classList.toggle("open", !isExpanded);
      panel.hidden = isExpanded;
    });
  });

  /* ------------------------------------------------------------------------
     5. Portfolio Category Filter
     ------------------------------------------------------------------------ */
  var filterButtons = document.querySelectorAll(".filter-btn");
  var portfolioCards = document.querySelectorAll(".portfolio-card[data-category]");
  if (filterButtons.length && portfolioCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");
        filterButtons.forEach(function (b) {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");

        portfolioCards.forEach(function (card) {
          var cat = card.getAttribute("data-category");
          card.hidden = !(filter === "all" || cat === filter);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Campaign Hero Integration (Preserves Existing campaigns.js Behavior)
     ------------------------------------------------------------------------ */
  if (window.ShalomSystem) {
    var params = new URLSearchParams(window.location.search);
    if (params.has("campaign")) {
      var active = window.ShalomSystem.getActiveCampaign();
      var heroTitle = document.getElementById("heroTitle");
      var heroSubtitle = document.getElementById("heroSubtitle");
      if (active && heroTitle && active.title) heroTitle.innerHTML = active.title;
      if (active && heroSubtitle && active.subtitle) heroSubtitle.textContent = active.subtitle;
    }
  }

  /* ------------------------------------------------------------------------
     7. Floating WhatsApp Widget (Service-Aware Prefilled Message)
     ------------------------------------------------------------------------ */
  var waToggleBtn = document.getElementById("waToggleBtn");
  var waWidgetCard = document.getElementById("waWidgetCard");
  var waCloseBtn = document.getElementById("waCloseBtn");
  var waServiceSelect = document.getElementById("waServiceSelect");
  var waStartChatBtn = document.getElementById("waStartChatBtn");

  function closeWaWidget() {
    if (!waWidgetCard) return;
    waWidgetCard.classList.remove("open");
    if (waToggleBtn) waToggleBtn.setAttribute("aria-expanded", "false");
  }

  function updateWaHref() {
    if (!waStartChatBtn) return;
    var service = waServiceSelect ? waServiceSelect.value : "Website Development";
    var url = window.ShalomSystem
      ? window.ShalomSystem.getWhatsAppUrl("", service)
      : "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent("Hi Shalom Digital Solutions, I would like to discuss " + service + ".");
    waStartChatBtn.href = url;
  }

  if (waToggleBtn && waWidgetCard) {
    waToggleBtn.addEventListener("click", function () {
      var open = waWidgetCard.classList.contains("open");
      waWidgetCard.classList.toggle("open", !open);
      waToggleBtn.setAttribute("aria-expanded", open ? "false" : "true");
      updateWaHref();
    });
  }

  if (waCloseBtn) waCloseBtn.addEventListener("click", closeWaWidget);
  if (waServiceSelect) waServiceSelect.addEventListener("change", updateWaHref);
  updateWaHref();

  /* ------------------------------------------------------------------------
     8. Contact Form Validation, Anti-Spam & Submission (All Pages)
     ------------------------------------------------------------------------ */
  var urlParams = new URLSearchParams(window.location.search);
  var requestedService = urlParams.get("service");

  document.querySelectorAll(".js-contact-form").forEach(function (contactForm) {
    var formLoadedAt = Date.now();
    var isSubmitting = false;

    var fullNameInput = contactForm.querySelector('[name="fullName"]');
    var emailInput = contactForm.querySelector('[name="emailAddress"]');
    var phoneInput = contactForm.querySelector('[name="phoneNumber"]');
    var companyInput = contactForm.querySelector('[name="companyName"]');
    var serviceSelect = contactForm.querySelector('[name="serviceRequired"]');
    var budgetSelect = contactForm.querySelector('[name="projectBudget"]');
    var descInput = contactForm.querySelector('[name="projectDescription"]');
    var hpInput = contactForm.querySelector('[name="websiteField"]');
    var submitBtn = contactForm.querySelector(".js-submit-btn");
    var waDirectBtn = contactForm.querySelector(".js-wa-direct-btn");
    var statusBox = contactForm.querySelector(".js-form-status");

    if (requestedService && serviceSelect) {
      Array.from(serviceSelect.options).forEach(function (opt) {
        if (opt.value.toLowerCase() === requestedService.toLowerCase()) {
          serviceSelect.value = opt.value;
        }
      });
    }

    function syncContactWaLink() {
      if (!waDirectBtn || !serviceSelect) return;
      var svc = serviceSelect.value || "Digital Solutions";
      var nameVal = (fullNameInput && fullNameInput.value.trim()) || "";
      var msg = "Hi Shalom Digital Solutions" + (nameVal ? ", I am " + nameVal : "") + ". I would like a free quote for " + svc + ".";
      waDirectBtn.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
    }
    if (serviceSelect) serviceSelect.addEventListener("change", syncContactWaLink);
    if (fullNameInput) fullNameInput.addEventListener("input", syncContactWaLink);
    syncContactWaLink();

    function setFieldError(name, msg) {
      var input = contactForm.querySelector('[name="' + name + '"]');
      var err = contactForm.querySelector('[data-error-for="' + name + '"]');
      if (input) input.classList.toggle("invalid", Boolean(msg));
      if (err) err.textContent = msg || "";
    }

    function showFormStatus(type, html) {
      if (!statusBox) return;
      statusBox.className = "form-status visible " + type;
      statusBox.innerHTML = html;
    }

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (isSubmitting) return;

      var fullName = fullNameInput ? fullNameInput.value.trim() : "";
      var email = emailInput ? emailInput.value.trim() : "";
      var phone = phoneInput ? phoneInput.value.trim() : "";
      var company = companyInput ? companyInput.value.trim() : "";
      var service = serviceSelect ? serviceSelect.value.trim() : "";
      var budget = budgetSelect ? budgetSelect.value.trim() : "";
      var description = descInput ? descInput.value.trim() : "";
      var honeypot = hpInput ? hpInput.value.trim() : "";

      var valid = true;
      setFieldError("fullName", "");
      setFieldError("emailAddress", "");
      setFieldError("phoneNumber", "");
      setFieldError("serviceRequired", "");
      setFieldError("projectDescription", "");

      if (fullName.length < 2) {
        setFieldError("fullName", "Please enter your full name.");
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        setFieldError("emailAddress", "Please enter a valid email address.");
        valid = false;
      }
      var digitsOnly = phone.replace(/[^\d]/g, "");
      if (digitsOnly.length < 8 || digitsOnly.length > 15) {
        setFieldError("phoneNumber", "Please enter a valid phone or WhatsApp number.");
        valid = false;
      }
      if (!service) {
        setFieldError("serviceRequired", "Please select a service.");
        valid = false;
      }
      if (description.length < 15) {
        setFieldError("projectDescription", "Please describe your project requirements (at least 15 characters).");
        valid = false;
      }

      if (!valid) {
        showFormStatus("error", "Please correct the highlighted fields before submitting.");
        return;
      }

      if (honeypot !== "" || (Date.now() - formLoadedAt) < 1500) {
        showFormStatus("error", "Submission could not be verified. Please try again.");
        return;
      }

      isSubmitting = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending Enquiry...";
      }

      var endpoint = contactForm.getAttribute("data-endpoint") || "/api/contact.php";
      var payload = {
        fullName: fullName,
        email: email,
        phone: phone,
        company: company,
        service: service,
        budget: budget,
        description: description,
        websiteField: honeypot,
        elapsedMs: Date.now() - formLoadedAt
      };

      var waFallbackText = [
        "Hi Shalom Digital Solutions, I submitted an enquiry:",
        "Name: " + fullName,
        "Email: " + email,
        "Phone: " + phone,
        company ? "Company: " + company : "",
        "Service: " + service,
        budget ? "Budget: " + budget : "",
        "Requirement: " + description
      ].filter(Boolean).join("\n");
      var waFallbackUrl = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(waFallbackText);

      fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          return res.json().then(function (data) {
            return { ok: res.ok, status: res.status, data: data };
          });
        })
        .then(function (result) {
          if (result.ok && result.data && result.data.success) {
            trackAnalyticsEvent("generate_lead", {
              method: "contact_form",
              service_category: service,
              page_path: window.location.pathname
            });
            trackAnalyticsEvent("contact_form_submit", {
              status: "submitted",
              service_category: service
            });
            contactForm.reset();
            showFormStatus(
              "success",
              "<strong>Thank you!</strong> Your enquiry has been received. You can also connect immediately on <a href=\"" + waFallbackUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration:underline;font-weight:700;\">WhatsApp</a> for a faster response."
            );
          } else {
            trackAnalyticsEvent("contact_form_submit", {
              status: "whatsapp_fallback",
              service_category: service
            });
            var errMsg = (result.data && result.data.message) || "Email delivery is not configured on this server yet.";
            showFormStatus(
              "error",
              errMsg + " You can send your exact enquiry directly via <a href=\"" + waFallbackUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration:underline;font-weight:700;\">WhatsApp (" + WA_DISPLAY + ")</a>."
            );
          }
        })
        .catch(function () {
          trackAnalyticsEvent("contact_form_submit", {
            status: "whatsapp_fallback",
            service_category: service
          });
          showFormStatus(
            "error",
            "Email endpoint is not active in this static hosting preview. Send your enquiry directly on <a href=\"" + waFallbackUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration:underline;font-weight:700;\">WhatsApp (" + WA_DISPLAY + ")</a>."
          );
        })
        .finally(function () {
          isSubmitting = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "Send Enquiry";
          }
        });
    });
  });

  /* ------------------------------------------------------------------------
     9. Google Analytics 4 Event Tracking Helper & Conversion Listeners
     ------------------------------------------------------------------------ */
  function trackAnalyticsEvent(eventName, params) {
    var payload = Object.assign({ page_path: window.location.pathname }, params || {});
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, payload);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(Object.assign({ event: eventName }, payload));
    }
  }

  window.ShalomAnalytics = { track: trackAnalyticsEvent };

  document.addEventListener("click", function (e) {
    var link = e.target.closest("a");
    if (!link) return;
    var href = link.getAttribute("href") || "";

    if (href.indexOf("wa.me/") !== -1) {
      trackAnalyticsEvent("whatsapp_click", {
        link_text: (link.textContent || "").trim().slice(0, 60),
        link_url: href.split("?")[0]
      });
    } else if (href.indexOf("tel:") === 0) {
      trackAnalyticsEvent("phone_click", {
        phone_number: href.replace("tel:", "")
      });
    } else if (href.indexOf("mailto:") === 0) {
      trackAnalyticsEvent("email_click", {
        email_link: href.replace("mailto:", "")
      });
    } else if (
      link.classList.contains("btn") &&
      (href.indexOf("/contact/") !== -1 || href.indexOf("/get-started/") !== -1 || href === "#start-project" || href === "#home-enquiry-card")
    ) {
      trackAnalyticsEvent("quote_enquiry_click", {
        link_text: (link.textContent || "").trim().slice(0, 60),
        destination: href
      });
    }
  });
})();
