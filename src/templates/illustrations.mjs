export function iconSvg(name, size = 24) {
  const props = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
  const icons = {
    globe: `<svg ${props}><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    smartphone: `<svg ${props}><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
    cpu: `<svg ${props}><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
    search: `<svg ${props}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    megaphone: `<svg ${props}><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>`,
    "heart-pulse": `<svg ${props}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l1.5-3 2 6 1.5-3h5.27"/></svg>`,
    "graduation-cap": `<svg ${props}><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    "building-2": `<svg ${props}><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>`,
    home: `<svg ${props}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    "shopping-bag": `<svg ${props}><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    utensils: `<svg ${props}><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
    factory: `<svg ${props}><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1"/><path d="M12 18h1"/><path d="M7 18h1"/></svg>`,
    briefcase: `<svg ${props}><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    users: `<svg ${props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    layers: `<svg ${props}><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    target: `<svg ${props}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    compass: `<svg ${props}><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    sliders: `<svg ${props}><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`,
    wallet: `<svg ${props}><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>`,
    shield: `<svg ${props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    "trending-up": `<svg ${props}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
    check: `<svg ${props}><polyline points="20 6 9 17 4 12"/></svg>`,
    arrow: `<svg ${props}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    award: `<svg ${props}><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
    sparkles: `<svg ${props}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
    cloud: `<svg ${props}><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
    zap: `<svg ${props}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    truck: `<svg ${props}><path d="M5 18H3c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1h10c.6 0 1 .4 1 1v11"/><path d="M14 9h4l4 4v4c0 .6-.4 1-1 1h-2"/><circle cx="7" cy="18" r="2"/><path d="M15 18H9"/><circle cx="17" cy="18" r="2"/></svg>`,
    landmark: `<svg ${props}><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`,
    palette: `<svg ${props}><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
    whatsapp: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1-2.41.26-.29.57-.36.76-.36h.55c.18 0 .42-.07.65.49.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.15.2-.3.4-.25.67-.15.27.1 1.73.81 2.03.96.3.15.5.22.57.34.07.12.07.7-.17 1.38z"/></svg>`
  };
  return icons[name] || icons.globe;
}

export function heroTechIllustration() {
  return `
  <svg viewBox="0 0 560 430" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of connected website interface, mobile app, software dashboard, and cloud technology">
    <defs>
      <linearGradient id="bgPanel" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#122449"/>
        <stop offset="100%" stop-color="#081329"/>
      </linearGradient>
      <linearGradient id="greenGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#16C767"/>
        <stop offset="100%" stop-color="#0EA352"/>
      </linearGradient>
    </defs>

    <!-- Connectivity Lines -->
    <path d="M120 120 C 180 60, 350 60, 420 120" stroke="#16C767" stroke-width="2" stroke-dasharray="6 6" opacity="0.55"/>
    <path d="M110 315 C 210 385, 360 385, 455 305" stroke="#38BDF8" stroke-width="2" stroke-dasharray="5 5" opacity="0.45"/>
    <circle cx="280" cy="68" r="18" fill="#0B1935" stroke="#16C767" stroke-width="2"/>
    <path d="M273 68l5 5 9-9" stroke="#16C767" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Desktop Software / Website Window -->
    <rect x="44" y="88" width="356" height="248" rx="14" fill="url(#bgPanel)" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
    <rect x="44" y="88" width="356" height="32" rx="14" fill="#0F2145"/>
    <circle cx="66" cy="104" r="4.5" fill="#F87171"/>
    <circle cx="81" cy="104" r="4.5" fill="#FBBF24"/>
    <circle cx="96" cy="104" r="4.5" fill="#16C767"/>
    <rect x="122" y="97" width="168" height="14" rx="7" fill="rgba(255,255,255,0.08)"/>

    <!-- Sidebar inside Dashboard -->
    <rect x="60" y="136" width="72" height="182" rx="8" fill="rgba(255,255,255,0.04)"/>
    <rect x="70" y="150" width="52" height="10" rx="5" fill="#16C767" opacity="0.85"/>
    <rect x="70" y="172" width="44" height="8" rx="4" fill="rgba(255,255,255,0.2)"/>
    <rect x="70" y="190" width="48" height="8" rx="4" fill="rgba(255,255,255,0.2)"/>
    <rect x="70" y="208" width="38" height="8" rx="4" fill="rgba(255,255,255,0.2)"/>
    <rect x="70" y="226" width="46" height="8" rx="4" fill="rgba(255,255,255,0.2)"/>

    <!-- Dashboard Metric Cards -->
    <rect x="146" y="136" width="112" height="54" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)"/>
    <rect x="158" y="148" width="46" height="7" rx="3.5" fill="#94A3B8"/>
    <rect x="158" y="164" width="74" height="12" rx="6" fill="#16C767"/>

    <rect x="270" y="136" width="112" height="54" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)"/>
    <rect x="282" y="148" width="52" height="7" rx="3.5" fill="#94A3B8"/>
    <rect x="282" y="164" width="66" height="12" rx="6" fill="#38BDF8"/>

    <!-- Analytics Chart Panel -->
    <rect x="146" y="202" width="236" height="116" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)"/>
    <rect x="162" y="286" width="18" height="18" rx="4" fill="#1E3A8A"/>
    <rect x="190" y="272" width="18" height="32" rx="4" fill="#2563EB"/>
    <rect x="218" y="256" width="18" height="48" rx="4" fill="#38BDF8"/>
    <rect x="246" y="264" width="18" height="40" rx="4" fill="#16C767" opacity="0.7"/>
    <rect x="274" y="240" width="18" height="64" rx="4" fill="#16C767"/>
    <rect x="302" y="226" width="18" height="78" rx="4" fill="url(#greenGrad)"/>
    <rect x="330" y="218" width="18" height="86" rx="4" fill="#16C767"/>
    <path d="M168 274 L199 258 L227 244 L255 250 L283 228 L311 214 L339 208" stroke="#E9FFF1" stroke-width="2.2" stroke-linecap="round"/>

    <!-- Mobile App Mockup Overlapping Right -->
    <rect x="372" y="138" width="144" height="248" rx="20" fill="#081329" stroke="#16C767" stroke-width="2"/>
    <rect x="422" y="150" width="44" height="5" rx="2.5" fill="rgba(255,255,255,0.25)"/>
    <rect x="386" y="168" width="116" height="52" rx="10" fill="url(#greenGrad)"/>
    <rect x="396" y="180" width="64" height="8" rx="4" fill="#081329"/>
    <rect x="396" y="196" width="88" height="8" rx="4" fill="rgba(8,19,41,0.65)"/>
    <rect x="386" y="232" width="54" height="54" rx="10" fill="rgba(255,255,255,0.07)"/>
    <circle cx="413" cy="252" r="10" fill="#16C767" opacity="0.85"/>
    <rect x="398" y="270" width="30" height="6" rx="3" fill="#CBD5E1"/>
    <rect x="448" y="232" width="54" height="54" rx="10" fill="rgba(255,255,255,0.07)"/>
    <circle cx="475" cy="252" r="10" fill="#38BDF8" opacity="0.85"/>
    <rect x="460" y="270" width="30" height="6" rx="3" fill="#CBD5E1"/>
    <rect x="386" y="298" width="116" height="44" rx="10" fill="rgba(255,255,255,0.06)"/>
    <rect x="398" y="310" width="76" height="7" rx="3.5" fill="#FFFFFF"/>
    <rect x="398" y="324" width="52" height="6" rx="3" fill="#16C767"/>
    <rect x="404" y="356" width="80" height="16" rx="8" fill="#16C767"/>

    <!-- Floating Code / Connectivity Badge Left -->
    <rect x="20" y="256" width="110" height="52" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
    <circle cx="42" cy="282" r="12" fill="#E9FFF1"/>
    <path d="M38 278l-4 4 4 4M46 278l4 4-4 4" stroke="#0D8A46" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="60" y="273" width="54" height="7" rx="3.5" fill="#0B1935"/>
    <rect x="60" y="286" width="38" height="6" rx="3" fill="#64748B"/>
  </svg>`;
}

export function serviceHeroGraphic(slug) {
  const badges = {
    "website-development": { top: "Responsive Web UI", mid: "Fast Core Web Vitals", bottom: "SEO & Enquiry Ready" },
    "mobile-app-development": { top: "Android & iOS Apps", mid: "Push & Cloud Sync", bottom: "Smooth Mobile UX" },
    "software-development": { top: "CRM & ERP Modules", mid: "Billing & Payroll", bottom: "Workflow Automation" },
    "google-seo": { top: "Technical & On-Page", mid: "Local Business SEO", bottom: "Schema & Speed Audits" },
    "digital-marketing": { top: "Google & Meta Ads", mid: "UTM Lead Attribution", bottom: "Brand & Content Growth" }
  };
  const b = badges[slug] || badges["website-development"];
  return `
  <svg viewBox="0 0 380 260" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="16" y="16" width="348" height="228" rx="16" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)"/>
    <rect x="38" y="42" width="304" height="48" rx="10" fill="rgba(22,199,103,0.15)" stroke="rgba(22,199,103,0.45)"/>
    <circle cx="66" cy="66" r="11" fill="#16C767"/>
    <path d="M61 66l3.5 3.5 6.5-6.5" stroke="#081329" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="90" y="71" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700">${b.top}</text>

    <rect x="38" y="106" width="304" height="48" rx="10" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)"/>
    <circle cx="66" cy="130" r="11" fill="#38BDF8"/>
    <circle cx="66" cy="130" r="4" fill="#081329"/>
    <text x="90" y="135" fill="#E2E8F0" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="600">${b.mid}</text>

    <rect x="38" y="170" width="304" height="48" rx="10" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)"/>
    <circle cx="66" cy="194" r="11" fill="#16C767"/>
    <rect x="61" y="189" width="10" height="10" rx="2" fill="#081329"/>
    <text x="90" y="199" fill="#E2E8F0" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="600">${b.bottom}</text>
  </svg>`;
}

export function renderResponsiveImage({
  src,
  srcSm,
  alt,
  width = 1200,
  height = 750,
  eager = false,
  sizes = "(max-width: 768px) 100vw, 600px",
  className = ""
}) {
  const safeAlt = String(alt || "").replace(/"/g, "&quot;");
  const loadingAttr = eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
  const srcsetAttr = srcSm ? `srcset="${srcSm} 640w, ${src} ${width}w" sizes="${sizes}"` : "";
  const clsAttr = className ? ` class="${className}"` : "";
  return `<img src="${src}" ${srcsetAttr} alt="${safeAlt}" width="${width}" height="${height}" ${loadingAttr} decoding="async"${clsAttr}>`;
}

export function renderUiMockup(key, title = "Software Preview") {
  const configs = {
    "uiux-design": {
      bar: "UI/UX Design System",
      kpis: [["Components", "48+", ""], ["Accessibility", "AA/AAA", "green"], ["Breakpoints", "360–1920", ""]],
      rows: [["Design Tokens", "Active"], ["Mobile Prototype", "Verified"], ["Usability Audit", "Passed"]],
      bars: [42, 65, 58, 84, 92, 76]
    },
    "corporate-web": {
      bar: "Corporate Web Portal",
      kpis: [["Pages", "12+", ""], ["Speed Score", "98/100", "green"], ["Mobile Ready", "100%", "green"]],
      rows: [["Home & Services", "Published"], ["SEO Schema", "Indexed"], ["WhatsApp Lead CTA", "Live"]],
      bars: [45, 62, 74, 80, 91, 96]
    },
    "ecommerce-web": {
      bar: "E-Commerce Storefront",
      kpis: [["Catalog SKUs", "420+", ""], ["Cart Flow", "2-Step", "green"], ["Orders Sync", "Live", "green"]],
      rows: [["Product Filter UI", "Active"], ["Checkout Validation", "Enabled"], ["WhatsApp Alerts", "Active"]],
      bars: [38, 52, 68, 79, 88, 95]
    },
    "school-web": {
      bar: "School Management Portal",
      kpis: [["Admissions", "Online", "green"], ["Attendance", "Daily", ""], ["Parent Portal", "24/7", "green"]],
      rows: [["Fee Ledger", "Synced"], ["Exam Schedules", "Published"], ["Notice Board", "Active"]],
      bars: [50, 60, 72, 78, 86, 92]
    },
    "realestate-web": {
      bar: "Real Estate Listings & CRM",
      kpis: [["Properties", "Active", ""], ["Lead Capture", "CRM", "green"], ["Site Visits", "Booked", "green"]],
      rows: [["Floor Plan Gallery", "Live"], ["Agent Routing", "Enabled"], ["Location Map", "Active"]],
      bars: [40, 58, 66, 82, 87, 94]
    },
    "restaurant-web": {
      bar: "Restaurant Menu & Booking",
      kpis: [["Digital Menu", "Live", "green"], ["Table Slots", "Synced", ""], ["Direct Orders", "0% Fee", "green"]],
      rows: [["Category Menu", "Active"], ["Table Reservation", "Confirmed"], ["Takeaway Checkout", "Live"]],
      bars: [46, 61, 70, 84, 89, 93]
    },
    "hospital-app": {
      bar: "Hospital OPD & Billing",
      kpis: [["OPD Queue", "Live", "green"], ["Doctors", "Rostered", ""], ["EMR Notes", "Synced", "green"]],
      rows: [["Patient Check-In", "Active"], ["Slot Booking", "Verified"], ["Itemized Billing", "Ready"]],
      bars: [54, 67, 73, 81, 88, 95]
    },
    "crm-dashboard": {
      bar: "CRM Lead Pipeline",
      kpis: [["New Leads", "Track", "green"], ["Follow-Ups", "Daily", ""], ["Proposals", "Stage 3", "green"]],
      rows: [["Website Enquiries", "Assigned"], ["WhatsApp Leads", "Synced"], ["Quote Status", "Sent"]],
      bars: [36, 54, 63, 76, 89, 97]
    },
    "erp-dashboard": {
      bar: "Enterprise ERP Suite",
      kpis: [["Finance", "Synced", "green"], ["Inventory", "Live", ""], ["Operations", "Multi-Unit", "green"]],
      rows: [["Purchase Orders", "Approved"], ["Stock Valuation", "Updated"], ["Tax Reports", "Ready"]],
      bars: [48, 62, 71, 77, 85, 92]
    },
    "billing-software": {
      bar: "Billing & Invoicing",
      kpis: [["Invoices", "GST Ready", "green"], ["Payments", "Tracked", ""], ["Ledger", "Balanced", "green"]],
      rows: [["Tax Invoice #104", "Issued"], ["Due Reminders", "Queued"], ["Sales Summary", "Exported"]],
      bars: [44, 59, 73, 81, 90, 94]
    },
    "hrm-software": {
      bar: "HRM Operations Portal",
      kpis: [["Staff Profiles", "Central", ""], ["Attendance", "Daily", "green"], ["Leave Queue", "Managed", "green"]],
      rows: [["Onboarding Checklist", "Active"], ["Shift Roster", "Updated"], ["Leave Approvals", "Synced"]],
      bars: [52, 64, 70, 76, 84, 90]
    },
    "payroll-software": {
      bar: "Payroll & Payslips",
      kpis: [["Pay Cycle", "Monthly", "green"], ["Deductions", "Auto", ""], ["Payslips", "PDF", "green"]],
      rows: [["Salary Register", "Verified"], ["Attendance Sync", "Matched"], ["Bank Sheet", "Ready"]],
      bars: [46, 58, 68, 75, 86, 93]
    },
    "inventory-software": {
      bar: "Inventory & Stock Control",
      kpis: [["SKU Catalog", "Indexed", ""], ["Low Stock", "Alerts", "green"], ["Warehouses", "Synced", "green"]],
      rows: [["Stock Inward", "Logged"], ["Reorder Threshold", "Active"], ["Supplier Batch", "Verified"]],
      bars: [60, 74, 65, 82, 78, 91]
    },
    "employee-software": {
      bar: "Employee Management",
      kpis: [["Check-In", "Tracked", "green"], ["Departments", "Mapped", ""], ["Tasks", "Assigned", "green"]],
      rows: [["Daily Timesheet", "Logged"], ["Role Permissions", "Set"], ["Performance Notes", "Saved"]],
      bars: [49, 63, 72, 80, 88, 92]
    },
    "project-software": {
      bar: "Project Management",
      kpis: [["Milestones", "On Track", "green"], ["Active Tasks", "Board", ""], ["Deliverables", "QA Ready", "green"]],
      rows: [["Sprint Planning", "Done"], ["UI Development", "Active"], ["Client Review", "Scheduled"]],
      bars: [42, 57, 69, 81, 89, 96]
    }
  };

  if (key === "mobile-ecommerce" || key === "mobile-food" || key === "mobile-booking" || key === "mobile-school") {
    const phoneTitle =
      key === "mobile-food"
        ? "Food Delivery App"
        : key === "mobile-booking"
        ? "Booking & Service App"
        : key === "mobile-school"
        ? "School & College App"
        : "E-Commerce App";
    const cards =
      key === "mobile-food"
        ? ["Live Menu & Combos", "Cart • 2 Items Ready", "Order Status: On the Way"]
        : key === "mobile-booking"
        ? ["Select Service & Date", "Available Slot: 11:30 AM", "Instant Booking Confirmed"]
        : key === "mobile-school"
        ? ["Attendance & Timetable", "Fee Receipts & Notices", "Parent Portal Synced"]
        : ["Featured Catalog", "Quick Cart & Checkout", "Track Your Order Live"];
    return `
    <div class="ui-phone-stage" role="img" aria-label="${String(title).replace(/"/g, "&quot;")} mobile interface mockup">
      <div class="ui-phone">
        <div class="ui-phone-top"><span>${phoneTitle}</span><span style="color:#16C767;">&bull;</span></div>
        <div class="ui-phone-body">
          ${cards.map((c) => `<div class="ui-phone-card">${c}</div>`).join("")}
          <div class="ui-phone-cta">Continue</div>
        </div>
      </div>
      <div class="ui-phone" style="transform:scale(0.92);opacity:0.9;">
        <div class="ui-phone-top"><span>Android &amp; iOS</span><span style="color:#16C767;">UI</span></div>
        <div class="ui-phone-body">
          <div class="ui-phone-card">Push Notifications</div>
          <div class="ui-phone-card">Cloud Data Sync</div>
          <div class="ui-phone-cta">Verified Flow</div>
        </div>
      </div>
    </div>`;
  }

  const c = configs[key] || configs["crm-dashboard"];
  return `
  <div class="ui-mockup" role="img" aria-label="${String(title).replace(/"/g, "&quot;")} interface mockup">
    <div class="ui-mockup-bar">
      <span class="ui-dots" aria-hidden="true"><span></span><span></span><span></span></span>
      <span class="ui-bar-title">${c.bar}</span>
    </div>
    <div class="ui-mockup-body">
      <div class="ui-sidebar" aria-hidden="true">
        <span class="ui-nav-pill active"></span>
        <span class="ui-nav-pill"></span>
        <span class="ui-nav-pill"></span>
        <span class="ui-nav-pill"></span>
        <span class="ui-nav-pill"></span>
      </div>
      <div class="ui-main">
        <div class="ui-kpi-row">
          ${c.kpis
            .map(
              ([lbl, val, cls]) =>
                `<div class="ui-kpi"><div class="ui-kpi-label">${lbl}</div><div class="ui-kpi-val ${cls}">${val}</div></div>`
            )
            .join("")}
        </div>
        <div class="ui-panel-grid">
          <div class="ui-panel">
            <div class="ui-kpi-label">Module Activity</div>
            <div class="ui-bars" aria-hidden="true">
              ${c.bars.map((h, i) => `<span class="${i >= 3 ? "g" : ""}" style="height:${h}%;"></span>`).join("")}
            </div>
          </div>
          <div class="ui-panel">
            ${c.rows
              .map(([k, tag]) => `<div class="ui-row-line"><span>${k}</span><span class="ui-tag">${tag}</span></div>`)
              .join("")}
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

export function renderPortfolioDeviceMockup(item) {
  if (item.category === "mobile-apps") {
    return renderUiMockup(item.mockupKey, item.name);
  }
  const safeAlt = String(item.name || "").replace(/"/g, "&quot;");
  const safeHeadline = String(item.previewHeadline || item.categoryLabel || "").replace(/</g, "&lt;");
  const safeCategory = String(item.categoryLabel || "").replace(/</g, "&lt;");
  return `
  <div class="laptop-frame" role="img" aria-label="Concept laptop preview for ${safeAlt}">
    <div class="laptop-lid">
      <div class="laptop-screen">
        <div class="laptop-nav">
          <span>Shalom Digital</span>
          <span style="color:#16C767;">${safeCategory}</span>
        </div>
        <div class="laptop-screen-body">
          <img src="${item.previewImg}" alt="${safeAlt} preview screen" width="640" height="400" loading="lazy" decoding="async">
          <div class="laptop-screen-caption">
            <span>${safeHeadline}</span>
            <span class="laptop-screen-pill">Concept UI</span>
          </div>
        </div>
      </div>
    </div>
    <div class="laptop-base" aria-hidden="true"></div>
  </div>`;
}

export function portfolioMockupSvg(theme, title) {
  return renderUiMockup(theme, title);
}

export function blogCoverSvg(category, index) {
  return renderUiMockup("corporate-web", `${category} ${index}`);
}
