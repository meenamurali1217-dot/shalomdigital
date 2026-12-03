import { SITE, PROCESS_STEPS } from "../data/site.mjs";
import { SERVICES } from "../data/services.mjs";
import {
  WHATSAPP_DISPLAY,
  getGeneralWhatsAppUrl
} from "../../assets/js/whatsapp.js";
import {
  escapeHtml,
  renderBreadcrumbs,
  breadcrumbSchema,
  organizationSchema,
  renderHeader,
  renderSeoVerificationAndAnalyticsHead
} from "./layout.mjs";
import { iconSvg, renderResponsiveImage } from "./illustrations.mjs";

export function buildGetStartedPage() {
  const canonicalPath = "/get-started/";
  const canonicalUrl = `${SITE.domain}${canonicalPath}`;
  const generalWaUrl = getGeneralWhatsAppUrl();
  const crumbs = [
    { label: "Home", url: "/" },
    { label: "Get Started", url: canonicalPath }
  ];

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Start Your Digital Project on WhatsApp",
    description: "Request a free consultation and WhatsApp quotation from Shalom Digital Solutions in Hyderabad.",
    url: canonicalUrl
  };
  const schemas = [organizationSchema(), breadcrumbSchema(crumbs), contactPageSchema];
  const ogImage = `${SITE.domain}${SITE.defaultOgImage}`;
  const ogImageAlt = `${SITE.name} — Request a Free Project Quote in ${SITE.locationCity}`;
  const extraHead = renderSeoVerificationAndAnalyticsHead();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Start Your Digital Project | Free WhatsApp Quote | ${SITE.name}</title>
  <meta name="description" content="Request a free project consultation and WhatsApp quotation from Shalom Digital Solutions in Hyderabad for websites, mobile apps, custom software, or Google SEO.">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="icon" type="image/png" href="${SITE.faviconPath}">
  <meta name="theme-color" content="#0B1935">
  ${extraHead}

  <meta property="og:locale" content="en_IN">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${SITE.name}">
  <meta property="og:title" content="Start Your Digital Project | Free WhatsApp Quote | ${SITE.name}">
  <meta property="og:description" content="Share your project requirements and connect directly with Shalom Digital Solutions in Hyderabad on WhatsApp for a free consultation and quotation.">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Start Your Digital Project | Free WhatsApp Quote | ${SITE.name}">
  <meta name="twitter:description" content="Request a website, mobile app, CRM/ERP software, or Google SEO quotation from Shalom Digital Solutions in Hyderabad.">
  <meta name="twitter:image" content="${ogImage}">
  <meta name="twitter:image:alt" content="${escapeHtml(ogImageAlt)}">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/css/styles.min.css">

  ${schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join("\n  ")}
</head>
<body class="has-mobile-sticky-wa">
  ${renderHeader("/get-started/")}

  <main id="main-content">
    <!-- Hero + Lead Capture Section -->
    <section class="hero" style="padding:56px 0 72px;">
      <div class="container">
        ${renderBreadcrumbs(crumbs)}
        <div class="lead-hero-grid">
          <div>
            <span class="eyebrow">Free Consultation &amp; Quotation</span>
            <h1 class="hero-title" style="font-size:clamp(30px,4.2vw,46px);">Launch Your Digital Solution With <span class="highlight-green">Shalom Digital Solutions</span></h1>
            <p class="hero-desc">Tell us what you are planning—whether a corporate website, mobile application, CRM/ERP software, or Google SEO campaign—and send your brief directly to our team on WhatsApp.</p>

            <div class="btn-group">
              <a href="${generalWaUrl}" id="heroWaBtn" data-wa-general target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg">
                ${iconSvg("whatsapp", 20)} Chat on WhatsApp
              </a>
              <a href="#project-inquiry-form" class="btn btn-secondary-dark btn-lg">Fill Project Brief</a>
            </div>

            <ul class="lead-trust-list">
              <li>${iconSvg("check", 18)}<span>Direct WhatsApp consultation on <strong data-wa-display>${WHATSAPP_DISPLAY}</strong></span></li>
              <li>${iconSvg("check", 18)}<span>Websites, Android &amp; iOS Apps, CRM/ERP &amp; Automation</span></li>
              <li>${iconSvg("check", 18)}<span>Clear scope breakdown and itemized quotation before starting</span></li>
              <li>${iconSvg("check", 18)}<span>Responsive mobile-first design and SEO-ready architecture</span></li>
            </ul>
          </div>

          <div class="lead-form-card" id="project-inquiry-form">
            <h2 style="font-size:24px;margin-bottom:6px;color:var(--navy-dark);">Start Your Project Inquiry</h2>
            <p style="font-size:14.5px;color:var(--text-muted);margin-bottom:20px;">Complete the form below to open WhatsApp with your formatted project details ready to send.</p>

            <form id="projectInquiryForm" novalidate>
              <div class="form-row">
                <div class="form-group">
                  <label for="leadName" class="form-label">Full Name <span class="required-star">*</span></label>
                  <input type="text" id="leadName" name="name" class="form-control" placeholder="Your full name" required autocomplete="name">
                  <div class="field-error" data-error-for="name" role="alert"></div>
                </div>

                <div class="form-group">
                  <label for="leadPhone" class="form-label">Phone / WhatsApp <span class="required-star">*</span></label>
                  <input type="tel" id="leadPhone" name="phone" class="form-control" placeholder="+91 98XXXXXXXX" required autocomplete="tel">
                  <div class="field-error" data-error-for="phone" role="alert"></div>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="leadEmail" class="form-label">Email Address <span class="required-star">*</span></label>
                  <input type="email" id="leadEmail" name="email" class="form-control" placeholder="you@company.com" required autocomplete="email">
                  <div class="field-error" data-error-for="email" role="alert"></div>
                </div>

                <div class="form-group">
                  <label for="leadCompany" class="form-label">Company Name (Optional)</label>
                  <input type="text" id="leadCompany" name="company" class="form-control" placeholder="Your business name" autocomplete="organization">
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="leadService" class="form-label">Service Required <span class="required-star">*</span></label>
                  <select id="leadService" name="service" class="form-control" required>
                    <option value="Website Development">Website Development</option>
                    <option value="Mobile App Development">Mobile App Development</option>
                    <option value="E-commerce Development">E-commerce Development</option>
                    <option value="Software Development">Software Development</option>
                    <option value="CRM / ERP">CRM / ERP</option>
                    <option value="Google SEO">Google SEO</option>
                    <option value="Digital Marketing">Digital Marketing</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="Other">Other</option>
                  </select>
                  <div class="field-error" data-error-for="service" role="alert"></div>
                </div>

                <div class="form-group">
                  <label for="leadBudget" class="form-label">Project Budget</label>
                  <select id="leadBudget" name="budget" class="form-control">
                    <option value="Prefer to discuss">Prefer to discuss</option>
                    <option value="Under ₹25,000">Under ₹25,000</option>
                    <option value="₹25,000 – ₹75,000">₹25,000 – ₹75,000</option>
                    <option value="₹75,000 – ₹2,00,000">₹75,000 – ₹2,00,000</option>
                    <option value="₹2,00,000+">₹2,00,000+</option>
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label for="leadTimeline" class="form-label">Expected Timeline</label>
                <select id="leadTimeline" name="timeline" class="form-control">
                  <option value="Immediate / As soon as possible">Immediate / As soon as possible</option>
                  <option value="2 – 4 Weeks">2 – 4 Weeks</option>
                  <option value="1 – 3 Months">1 – 3 Months</option>
                  <option value="Flexible">Flexible</option>
                </select>
              </div>

              <div class="form-group">
                <label for="leadDescription" class="form-label">Project Description <span class="required-star">*</span></label>
                <textarea id="leadDescription" name="description" rows="4" class="form-control" placeholder="Describe what you want to build, key features, or goals..." required></textarea>
                <div class="field-error" data-error-for="description" role="alert"></div>
              </div>

              <button type="submit" id="sendWaInquiryBtn" class="btn btn-primary btn-lg" style="width:100%;">
                ${iconSvg("whatsapp", 20)} Send Project Inquiry on WhatsApp
              </button>

              <p style="font-size:12.5px;color:var(--text-soft);margin-top:10px;text-align:center;">
                Opens WhatsApp Web or the WhatsApp app with your message pre-filled—nothing is sent automatically until you press Send.
              </p>

              <div class="form-status" id="leadFormStatus" role="status" aria-live="polite"></div>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Summary -->
    <section class="section section-white">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">What We Build</span>
          <h2 class="section-title">Solutions Available for Your Business</h2>
          <p class="section-subtitle">Explore any service in detail or share your custom requirements in the form above.</p>
        </div>
        <div class="grid grid-3">
          ${SERVICES.map(
            (s) => `
            <article class="card">
              <div class="card-media">
                ${renderResponsiveImage({
                  src: s.image,
                  srcSm: s.imageSm,
                  alt: s.imageAlt,
                  width: 1200,
                  height: 750,
                  sizes: "(max-width: 767px) 100vw, 380px"
                })}
              </div>
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
                <div class="icon-box" style="width:38px;height:38px;margin-bottom:0;">${iconSvg(s.icon, 19)}</div>
                <h3 class="card-title" style="font-size:18.5px;margin-bottom:0;">${escapeHtml(s.name)}</h3>
              </div>
              <p class="card-desc" style="font-size:14.5px;">${escapeHtml(s.shortDescription)}</p>
              <a href="${s.url}" class="card-link-arrow">View Service Details ${iconSvg("arrow", 15)}</a>
            </article>`
          ).join("")}
        </div>
      </div>
    </section>

    <!-- Quick Process -->
    <section class="section section-navy">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">How It Works</span>
          <h2 class="section-title">From First WhatsApp Chat to Launch</h2>
        </div>
        <div class="timeline">
          ${PROCESS_STEPS.map(
            (st) => `
            <div class="timeline-step">
              <div class="timeline-num" aria-hidden="true">${st.step}</div>
              <div>
                <h3>${escapeHtml(st.title)}</h3>
                <p>${escapeHtml(st.description)}</p>
              </div>
            </div>`
          ).join("")}
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="section section-bg">
      <div class="container">
        <div class="cta-banner">
          <span class="eyebrow">Direct Consultation</span>
          <h2>Ready to Discuss Your Project?</h2>
          <p>Connect directly with Shalom Digital Solutions on WhatsApp or review your project brief above.</p>
          <div class="btn-group" style="justify-content:center;">
            <a href="${generalWaUrl}" id="finalCtaWaBtn" data-wa-general target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg">
              ${iconSvg("whatsapp", 18)} Chat on WhatsApp
            </a>
            <a href="#project-inquiry-form" class="btn btn-secondary-dark btn-lg">Complete Inquiry Form</a>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="/" class="brand-link" style="margin-bottom:16px;">
            <img src="${SITE.logoPath}" alt="${SITE.name} Logo" class="brand-logo" width="44" height="44" loading="lazy">
            <div class="brand-text-wrap">
              <span class="brand-name" style="color:#FFFFFF;">Shalom Digital Solutions</span>
              <span class="brand-sub" style="color:#16C767;">Grow &bull; Connect &bull; Automate</span>
            </div>
          </a>
          <p style="font-size:14px;line-height:1.7;color:#94A3B8;max-width:300px;">${SITE.footerDescription}</p>
        </div>
        <div>
          <h3 class="footer-heading">Quick Links</h3>
          <ul class="footer-links">
            <li><a href="/">Home</a></li>
            <li><a href="/about/">About</a></li>
            <li><a href="/portfolio/">Portfolio</a></li>
            <li><a href="/blog/">Blog</a></li>
            <li><a href="/contact/">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3 class="footer-heading">Services</h3>
          <ul class="footer-links">
            ${SERVICES.map((s) => `<li><a href="${s.url}">${escapeHtml(s.name)}</a></li>`).join("")}
          </ul>
        </div>
        <div>
          <h3 class="footer-heading">Direct WhatsApp</h3>
          <ul class="footer-links">
            <li>
              <a href="${generalWaUrl}" data-wa-general target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:8px;color:#16C767;font-weight:600;">
                ${iconSvg("whatsapp", 16)} <span data-wa-display>${WHATSAPP_DISPLAY}</span>
              </a>
            </li>
            <li>
              <a href="tel:+${SITE.whatsappNumber}" style="color:#E2E8F0;font-weight:500;">Call: <span data-wa-display>${WHATSAPP_DISPLAY}</span></a>
            </li>
            <li><a href="/contact/">Full Contact Page</a></li>
            <li style="font-size:13px;color:#94A3B8;">Service Region: ${escapeHtml(SITE.locationDisplay)}</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; ${SITE.year} ${SITE.name}. All rights reserved.</p>
        <div class="footer-legal">
          <a href="/privacy-policy/">Privacy Policy</a>
          <a href="/terms-and-conditions/">Terms and Conditions</a>
          <a href="/sitemap.xml">Sitemap</a>
        </div>
      </div>
    </div>
  </footer>

  <!-- Floating WhatsApp Button (Desktop & Tablet) -->
  <div class="wa-float-wrap">
    <a href="${generalWaUrl}" id="waFloatGeneralBtn" data-wa-general target="_blank" rel="noopener noreferrer" class="wa-float-btn" aria-label="Chat on WhatsApp">
      ${iconSvg("whatsapp", 20)}
      <span>WhatsApp Us</span>
    </a>
  </div>

  <!-- Mobile Sticky WhatsApp Button -->
  <div class="mobile-sticky-wa-bar">
    <a href="${generalWaUrl}" id="mobileStickyWaBtn" data-wa-general target="_blank" rel="noopener noreferrer" class="mobile-sticky-wa-btn">
      ${iconSvg("whatsapp", 18)}
      <span>Chat on WhatsApp Now</span>
    </a>
  </div>

  <script src="/assets/js/main.min.js" defer></script>
  <script type="module" src="/assets/js/get-started.js"></script>
</body>
</html>`;
}
