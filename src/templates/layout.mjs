import { SITE } from "../data/site.mjs";
import { SERVICES } from "../data/services.mjs";
import { INDUSTRIES } from "../data/industries.mjs";
import { iconSvg } from "./illustrations.mjs";

export function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function waLink(message) {
  return `${SITE.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function renderBreadcrumbs(items) {
  const lis = items
    .map((item, idx) => {
      const isLast = idx === items.length - 1;
      if (isLast) {
        return `<li><span aria-current="page">${escapeHtml(item.label)}</span></li>`;
      }
      return `<li><a href="${item.url}">${escapeHtml(item.label)}</a> <span aria-hidden="true">/</span></li>`;
    })
    .join("");
  return `<nav aria-label="Breadcrumb"><ol class="breadcrumbs">${lis}</ol></nav>`;
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `${SITE.domain}${item.url}`
    }))
  };
}

export function organizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.domain,
    logo: `${SITE.domain}${SITE.logoOriginalPath}`,
    description: SITE.footerDescription,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.locationCity,
      addressRegion: SITE.locationRegion,
      addressCountry: SITE.locationCountryCode
    },
    areaServed: [
      { "@type": "City", name: SITE.locationCity },
      { "@type": "State", name: SITE.locationRegion },
      { "@type": "Country", name: SITE.locationCountry }
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${SITE.whatsappNumber}`,
      contactType: "customer service",
      areaServed: SITE.locationCountryCode,
      availableLanguage: ["English", "Telugu", "Hindi"]
    }
  };
  if (SITE.email) {
    schema.email = SITE.email;
  }
  if (Array.isArray(SITE.socialLinks) && SITE.socialLinks.length > 0) {
    schema.sameAs = SITE.socialLinks;
  }
  return schema;
}

export function renderSeoVerificationAndAnalyticsHead() {
  const parts = [];
  if (SITE.gscVerification) {
    parts.push(`<meta name="google-site-verification" content="${escapeHtml(SITE.gscVerification)}">`);
  }
  if (SITE.ga4MeasurementId) {
    const id = escapeHtml(SITE.ga4MeasurementId);
    parts.push(
      `<!-- Google Analytics 4 -->`,
      `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>`,
      `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});</script>`
    );
  }
  return parts.join("\n  ");
}

export function renderHeader(activePath = "/") {
  const isCurrent = (path) => (activePath === path ? ' aria-current="page"' : "");
  const isServicesActive = activePath.startsWith("/services");
  const isIndustriesActive = activePath.startsWith("/industries");

  return `
  <a href="#main-content" class="skip-link">Skip to main content</a>
  <div class="top-utility-bar">
    <div class="container top-utility-inner">
      <div class="top-utility-links">
        <a href="${waLink("Hi Shalom Digital Solutions, I would like to discuss a project.")}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:6px;color:#16C767;font-weight:600;">
          ${iconSvg("whatsapp", 14)} ${SITE.whatsappDisplay}
        </a>
        <span>Websites &bull; Mobile Apps &bull; Custom Software &bull; SEO</span>
      </div>
      <div class="top-utility-links">
        <a href="/get-started/">Quick WhatsApp Quote</a>
        <a href="/contact/">Contact Support</a>
      </div>
    </div>
  </div>
  <header class="site-header" id="siteHeader">
    <div class="container nav-bar">
      <a href="/" class="brand-link" aria-label="${SITE.name} Home">
        <picture>
          <source srcset="${SITE.logoWebpPath}" type="image/webp">
          <img src="${SITE.logoPath}" alt="${SITE.name} Logo" class="brand-logo" width="44" height="44">
        </picture>
        <div class="brand-text-wrap">
          <span class="brand-name">Shalom Digital Solutions</span>
          <span class="brand-sub">Grow &bull; Connect &bull; Automate</span>
        </div>
      </a>

      <nav class="desktop-nav" aria-label="Primary Navigation">
        <ul class="nav-list">
          <li class="nav-item"><a href="/" class="nav-link"${isCurrent("/")}>Home</a></li>
          <li class="nav-item has-dropdown">
            <a href="/services/" class="nav-link dropdown-toggle" aria-expanded="false"${isServicesActive ? ' aria-current="page"' : ""}>
              Services
              <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
            </a>
            <div class="dropdown-menu" role="menu">
              <a href="/services/" class="dropdown-link" role="menuitem"><span class="dropdown-dot"></span>All Services Overview</a>
              ${SERVICES.map(
                (s) => `<a href="${s.url}" class="dropdown-link" role="menuitem"><span class="dropdown-dot"></span>${escapeHtml(s.name)}</a>`
              ).join("")}
            </div>
          </li>
          <li class="nav-item"><a href="/about/" class="nav-link"${isCurrent("/about/")}>About</a></li>
          <li class="nav-item has-dropdown">
            <a href="/industries/" class="nav-link dropdown-toggle" aria-expanded="false"${isIndustriesActive ? ' aria-current="page"' : ""}>
              Industries
              <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
            </a>
            <div class="dropdown-menu dropdown-grid" role="menu">
              ${INDUSTRIES.map(
                (ind) =>
                  `<a href="${ind.url}" class="dropdown-link" role="menuitem"><span class="dropdown-dot"></span>${escapeHtml(
                    ind.slug === "business-solutions" ? "Other Businesses" : ind.slug === "restaurant-hotel" ? "Restaurants" : ind.slug === "retail" ? "Retail" : ind.name
                  )}</a>`
              ).join("")}
            </div>
          </li>
          <li class="nav-item"><a href="/portfolio/" class="nav-link"${isCurrent("/portfolio/")}>Portfolio</a></li>
          <li class="nav-item"><a href="/blog/" class="nav-link"${activePath.startsWith("/blog") ? ' aria-current="page"' : ""}>Blog</a></li>
          <li class="nav-item"><a href="/contact/" class="nav-link"${isCurrent("/contact/")}>Contact</a></li>
        </ul>
      </nav>

      <div class="header-actions">
        <a href="${activePath === "/" ? "#start-project" : "/contact/"}" class="btn btn-primary header-cta">Get Started</a>
        <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="mobileDrawer">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
    </div>
  </header>

  <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Mobile navigation menu">
    <div class="mobile-backdrop" id="mobileBackdrop"></div>
    <div class="mobile-panel">
      <div class="mobile-panel-head">
        <span class="brand-name">Shalom Digital Solutions</span>
        <button type="button" class="mobile-menu-btn" id="mobileCloseBtn" aria-label="Close menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <ul class="mobile-nav-list">
        <li><a href="/" class="mobile-nav-link">Home</a></li>
        <li>
          <button type="button" class="mobile-nav-link mobile-accordion-btn" aria-expanded="false" aria-controls="mobileServicesSub">
            Services
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <ul class="mobile-sublist" id="mobileServicesSub">
            <li><a href="/services/" class="mobile-sublink">All Services</a></li>
            ${SERVICES.map((s) => `<li><a href="${s.url}" class="mobile-sublink">${escapeHtml(s.name)}</a></li>`).join("")}
          </ul>
        </li>
        <li><a href="/about/" class="mobile-nav-link">About</a></li>
        <li>
          <button type="button" class="mobile-nav-link mobile-accordion-btn" aria-expanded="false" aria-controls="mobileIndustriesSub">
            Industries
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <ul class="mobile-sublist" id="mobileIndustriesSub">
            <li><a href="/industries/" class="mobile-sublink">All Industries</a></li>
            ${INDUSTRIES.map((ind) => `<li><a href="${ind.url}" class="mobile-sublink">${escapeHtml(ind.name)}</a></li>`).join("")}
          </ul>
        </li>
        <li><a href="/portfolio/" class="mobile-nav-link">Portfolio</a></li>
        <li><a href="/blog/" class="mobile-nav-link">Blog</a></li>
        <li><a href="/contact/" class="mobile-nav-link">Contact</a></li>
      </ul>
      <div class="mobile-panel-foot">
        <a href="/contact/" class="btn btn-primary">Get Started</a>
        <a href="${waLink("Hi Shalom Digital Solutions, I would like a free consultation.")}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
          ${iconSvg("whatsapp", 18)} Chat on WhatsApp
        </a>
      </div>
    </div>
  </div>`;
}

export function renderCtaBanner(
  serviceLabel = "",
  ctaImg = "/public/images/hero/cta-minimal-laptop.webp",
  ctaImgSm = "/public/images/hero/cta-minimal-laptop-sm.webp"
) {
  const msg = serviceLabel
    ? `Hi Shalom Digital Solutions, I want to discuss ${serviceLabel} for my business.`
    : "Hi Shalom Digital Solutions, I want to discuss a digital solution for my business.";
  return `
  <section class="section section-bg">
    <div class="container">
      <div class="cta-split-banner">
        <div class="cta-split-media">
          <img src="${ctaImg}" srcset="${ctaImgSm} 640w, ${ctaImg} 960w" sizes="(max-width: 859px) 100vw, 380px" alt="${escapeHtml(serviceLabel || "Digital solution")} workspace ready to start your project" width="960" height="600" loading="lazy" decoding="async">
        </div>
        <div>
          <span class="eyebrow">Start Your Project</span>
          <h2 style="color:var(--white);font-size:clamp(26px,3.2vw,34px);margin-bottom:10px;">Ready to Take Your Business Digital?</h2>
          <p style="color:#CBD5E1;font-size:16px;margin-bottom:22px;">Let's discuss your requirements and create the right digital solution for your business.</p>
          <div class="btn-group">
            <a href="/contact/${serviceLabel ? `?service=${encodeURIComponent(serviceLabel)}` : ""}" class="btn btn-primary btn-lg">Start Your Project</a>
            <a href="${waLink(msg)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary-dark btn-lg">
              ${iconSvg("whatsapp", 18)} Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

export function renderFooter() {
  return `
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
            <li><a href="/about/">About Us</a></li>
            <li><a href="/portfolio/">Portfolio</a></li>
            <li><a href="/blog/">Blog &amp; Insights</a></li>
            <li><a href="/contact/">Contact Us</a></li>
            <li><a href="/websites.html">Service Directory</a></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-heading">Services</h3>
          <ul class="footer-links">
            ${SERVICES.map((s) => `<li><a href="${s.url}">${escapeHtml(s.name)}</a></li>`).join("")}
          </ul>
        </div>

        <div>
          <h3 class="footer-heading">Industries</h3>
          <ul class="footer-links">
            ${INDUSTRIES.map((i) => `<li><a href="${i.url}">${escapeHtml(i.name)}</a></li>`).join("")}
          </ul>
        </div>

        <div>
          <h3 class="footer-heading">Connect With Us</h3>
          <ul class="footer-links">
            <li>
              <a href="${waLink("Hi Shalom Digital Solutions, I would like to discuss a project.")}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:8px;color:#16C767;font-weight:600;">
                ${iconSvg("whatsapp", 16)} WhatsApp: ${SITE.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href="tel:+${SITE.whatsappNumber}" style="color:#E2E8F0;font-weight:500;">Call: ${SITE.whatsappDisplay}</a>
            </li>
            <li><a href="/contact/">Request a Free Quote</a></li>
            ${SITE.email ? `<li><a href="mailto:${escapeHtml(SITE.email)}">${escapeHtml(SITE.email)}</a></li>` : ""}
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

  <!-- Floating WhatsApp Widget -->
  <div class="wa-float-wrap">
    <div class="wa-widget-card" id="waWidgetCard" role="region" aria-label="WhatsApp Quick Chat">
      <div class="wa-widget-head">
        <div>
          <div style="font-weight:700;font-size:14px;">Shalom Digital Solutions</div>
          <div style="font-size:12px;color:#16C767;">WhatsApp Business &bull; ${SITE.whatsappDisplay}</div>
        </div>
        <button type="button" id="waCloseBtn" aria-label="Close WhatsApp widget" style="background:none;border:none;color:#CBD5E1;cursor:pointer;font-size:18px;padding:4px 8px;">&times;</button>
      </div>
      <div class="wa-widget-body">
        <label for="waServiceSelect" style="font-size:13px;font-weight:600;color:#081329;">Select a service for your message:</label>
        <select id="waServiceSelect" class="form-control" style="padding:9px 10px;font-size:13.5px;">
          <option value="Website Development">Website Development</option>
          <option value="Mobile App Development">Mobile App Development</option>
          <option value="Custom Software / CRM / ERP">Custom Software / CRM / ERP</option>
          <option value="Google SEO Services">Google SEO Services</option>
          <option value="Digital Marketing & Google Ads">Digital Marketing &amp; Google Ads</option>
          <option value="Industry Software Solution">Industry Software Solution</option>
        </select>
        <a id="waStartChatBtn" href="${waLink("Hi Shalom Digital Solutions, I would like to discuss Website Development.")}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          ${iconSvg("whatsapp", 16)} Start WhatsApp Chat
        </a>
      </div>
    </div>
    <button type="button" class="wa-float-btn" id="waToggleBtn" aria-expanded="false" aria-controls="waWidgetCard" aria-label="Chat with us on WhatsApp">
      ${iconSvg("whatsapp", 20)}
      <span>WhatsApp Us</span>
    </button>
  </div>`;
}

export function renderPage({
  title,
  description,
  canonicalPath,
  ogType = "website",
  ogImagePath = SITE.defaultOgImage,
  ogImageAlt = `${SITE.name} — Website, Mobile App & Software Development in ${SITE.locationCity}`,
  robotsContent = "",
  schemas = [],
  activePath = "/",
  content,
  loadCampaigns = false
}) {
  const canonicalUrl = canonicalPath ? `${SITE.domain}${canonicalPath}` : "";
  const resolvedOgPath = ogImagePath || SITE.defaultOgImage;
  const ogImage = resolvedOgPath.startsWith("http") ? resolvedOgPath : `${SITE.domain}${resolvedOgPath}`;
  const allSchemas = [organizationSchema(), ...schemas];
  const extraHead = renderSeoVerificationAndAnalyticsHead();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  ${robotsContent ? `<meta name="robots" content="${escapeHtml(robotsContent)}">` : ""}
  ${canonicalUrl ? `<link rel="canonical" href="${escapeHtml(canonicalUrl)}">` : ""}
  <link rel="icon" type="image/png" href="${SITE.faviconPath}">
  <meta name="theme-color" content="#0B1935">
  ${extraHead}

  <!-- Open Graph / Twitter Card -->
  <meta property="og:locale" content="en_IN">
  <meta property="og:type" content="${escapeHtml(ogType)}">
  <meta property="og:site_name" content="${SITE.name}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  ${canonicalUrl ? `<meta property="og:url" content="${escapeHtml(canonicalUrl)}">` : ""}
  <meta property="og:image" content="${escapeHtml(ogImage)}">
  <meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${escapeHtml(ogImage)}">
  <meta name="twitter:image:alt" content="${escapeHtml(ogImageAlt)}">

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">

  <!-- Stylesheet -->
  <link rel="stylesheet" href="/assets/css/styles.min.css">

  <!-- Structured Data -->
  ${allSchemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join("\n  ")}
</head>
<body>
  ${renderHeader(activePath)}
  <main id="main-content">
    ${content}
  </main>
  ${renderFooter()}
  ${loadCampaigns ? `<script src="/campaigns.js"></script>` : `<script src="/campaigns.js" defer></script>`}
  <script src="/assets/js/main.min.js" defer></script>
</body>
</html>`;
}
