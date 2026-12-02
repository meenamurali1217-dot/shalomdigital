/**
 * Shalom Digital Solutions - Multi-Campaign Google Ads & Service WhatsApp Integration
 * Preserves window.ShalomSystem API and verified business WhatsApp number.
 */

const CONFIG = {
  brandName: "Shalom Digital Solutions",
  whatsappNumber: "919177299362",
  displayPhone: "+91 9177299362",
  rawPhone: "919177299362",
  defaultCampaign: "general"
};

const CAMPAIGNS = {
  general: {
    id: "general",
    title: `We Build Digital Solutions That <span class="highlight-green">Grow Your Business.</span>`,
    subtitle: "From professional websites and mobile applications to custom business software and digital marketing, we help businesses grow through innovative technology.",
    message: "Hi Shalom Digital Solutions, I want to discuss Website, Mobile App, Software, or Digital Marketing services for my business."
  },
  website: {
    id: "website",
    title: `High-Converting <span class="highlight-green">Business Websites</span>`,
    subtitle: "Custom responsive websites, fast-loading architecture, modern UI/UX, and search engine ready.",
    message: "Hi Shalom Digital Solutions, I am looking for Website Development services."
  },
  app: {
    id: "app",
    title: `Custom <span class="highlight-green">Mobile App Development</span>`,
    subtitle: "Scalable Android & iOS apps built for rapid business growth and exceptional user experience.",
    message: "Hi Shalom Digital Solutions, I am interested in Mobile App Development (Android/iOS)."
  },
  ecommerce: {
    id: "ecommerce",
    title: `Launch Your <span class="highlight-green">E-Commerce Store</span>`,
    subtitle: "Online stores with streamlined checkout, order notifications, and scalable product management.",
    message: "Hi Shalom Digital Solutions, I want to build an E-Commerce Online Store."
  },
  software: {
    id: "software",
    title: `Custom <span class="highlight-green">Software & CRM Systems</span>`,
    subtitle: "Bespoke web applications, ERPs, billing systems, and internal automation tools tailored to your operational workflow.",
    message: "Hi Shalom Digital Solutions, I need a Custom Software / CRM / ERP solution."
  },
  seo: {
    id: "seo",
    title: `Strategic <span class="highlight-green">Google SEO Services</span>`,
    subtitle: "Technical SEO, On-Page optimization, Local SEO, and Google Business Profile optimization to improve organic visibility.",
    message: "Hi Shalom Digital Solutions, I want to improve my website visibility with Google SEO services."
  },
  marketing: {
    id: "marketing",
    title: `Targeted <span class="highlight-green">Google Ads & Digital Marketing</span>`,
    subtitle: "Reach high-intent audiences across Google Ads and social media platforms with measurable campaign reporting.",
    message: "Hi Shalom Digital Solutions, I want to scale my business with Google Ads & Digital Marketing."
  }
};

function getActiveCampaign() {
  const urlParams = new URLSearchParams(window.location.search);
  const campaignKey = (urlParams.get("campaign") || "").toLowerCase().trim();
  if (campaignKey && CAMPAIGNS[campaignKey]) {
    return CAMPAIGNS[campaignKey];
  }
  return CAMPAIGNS.general;
}

function getWhatsAppUrl(customMessage, serviceName) {
  const urlParams = new URLSearchParams(window.location.search);
  const utmCampaign = urlParams.get("utm_campaign") || "";

  let msg = customMessage || (serviceName
    ? `Hi Shalom Digital Solutions, I would like to request a quote for ${serviceName}.`
    : "Hi Shalom Digital Solutions, I would like to inquire about your services.");

  if (utmCampaign) {
    msg += ` [Campaign: ${utmCampaign}]`;
  }
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

window.ShalomSystem = {
  CONFIG,
  CAMPAIGNS,
  getActiveCampaign,
  getWhatsAppUrl
};
