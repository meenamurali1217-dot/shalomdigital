import { WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from "../../assets/js/whatsapp.js";

export const SITE = {
  name: "Shalom Digital Solutions",
  shortName: "Shalom Digital",
  basePath: typeof process !== "undefined" && process.env && process.env.SHALOM_BASE_PATH ? process.env.SHALOM_BASE_PATH : "",
  domain: "https://shalomdigitalsolution.in",
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: WHATSAPP_DISPLAY,
  whatsappBaseUrl: `https://wa.me/${WHATSAPP_NUMBER}`,
  locationCity: "Hyderabad",
  locationRegion: "Telangana",
  locationCountry: "India",
  locationCountryCode: "IN",
  locationDisplay: "Hyderabad, Telangana, India",
  email: "",
  socialLinks: [],
  logoPath: "/assets/images/logo-nav.png",
  logoWebpPath: "/assets/images/logo-nav.webp",
  logoOriginalPath: "/logo.png",
  defaultOgImage: "/public/images/hero/homepage-development-team.webp",
  faviconPath: "/favicon.png",
  ga4MeasurementId: "",
  gscVerification: "",
  footerDescription:
    "Shalom Digital Solutions is a Hyderabad-based technology company building custom websites, mobile applications, CRM/ERP software, Google SEO, and digital marketing solutions for growing businesses.",
  year: "2026"
};

export const INTRO_PILLARS = [
  {
    title: "Who We Are",
    icon: "users",
    image: "/public/images/industries/business/general-business-office.webp",
    imageSm: "/public/images/industries/business/general-business-office-sm.webp",
    imageAlt: "Shalom Digital Solutions collaborative office workspace",
    text: "Shalom Digital Solutions is a technology-focused digital solutions provider dedicated to helping businesses adopt reliable, scalable web, mobile, and software systems."
  },
  {
    title: "What We Do",
    icon: "layers",
    image: "/public/images/about/about-what-we-do.webp",
    imageSm: "/public/images/about/about-what-we-do-sm.webp",
    imageAlt: "Software developer laptop displaying clean application code",
    text: "We design, engineer, and support custom websites, Android and iOS mobile apps, CRM/ERP software, business automation workflows, Google SEO, and digital marketing campaigns."
  },
  {
    title: "Our Mission",
    icon: "target",
    image: "/public/images/about/about-mission-target.webp",
    imageSm: "/public/images/about/about-mission-target-sm.webp",
    imageAlt: "Target bullseye representing focused business-aligned technology delivery",
    text: "To make modern, practical, and maintainable digital technology accessible to businesses of all sizes so they can serve customers better and operate efficiently."
  },
  {
    title: "Our Vision",
    icon: "compass",
    image: "/public/images/about/about-vision-horizon.webp",
    imageSm: "/public/images/about/about-vision-horizon-sm.webp",
    imageAlt: "Forward horizon overlooking bright future growth opportunities",
    text: "To be a dependable long-term technology partner recognized for clean engineering, transparent communication, and solutions aligned with real operational needs."
  }
];

export const TRUST_PARTNER_PILLARS = [
  {
    title: "Technical Expertise",
    icon: "award",
    text: "Practical engineering across modern web architectures, Android/iOS mobile applications, CRM/ERP systems, and search-ready digital platforms."
  },
  {
    title: "Consistent Quality",
    icon: "shield",
    text: "Clean semantic code, responsive mobile-first layouts, structured QA testing, and security-conscious form and data handling on every project."
  },
  {
    title: "Modern Innovation",
    icon: "sparkles",
    text: "Forward-looking automation workflows, cloud-ready dashboards, and intuitive UI/UX design tailored to simplify daily business operations."
  },
  {
    title: "Dedicated Support",
    icon: "users",
    text: "Accessible communication from discovery to post-launch maintenance via direct WhatsApp and structured technical support."
  }
];

export const HOME_SOLUTIONS = [
  {
    name: "Website Development",
    icon: "globe",
    image: "/public/images/services/website-development/website-development-showcase.webp",
    imageSm: "/public/images/services/website-development/website-development-showcase-sm.webp",
    imageAlt: "Laptop displaying responsive corporate website design on studio desk",
    description: "Responsive corporate, business, school, hospital, and real estate websites engineered for speed, accessibility, and search visibility.",
    tags: ["Business Websites", "Corporate Portals", "Landing Pages", "SEO-Ready Architecture"],
    url: "/services/website-development/",
    quoteService: "Website Development"
  },
  {
    name: "Mobile App Development",
    icon: "smartphone",
    image: "/public/images/services/mobile-app-development/mobile-app-development.webp",
    imageSm: "/public/images/services/mobile-app-development/mobile-app-development-sm.webp",
    imageAlt: "Smartphone displaying mobile application interface in user hand",
    description: "Android and iOS mobile applications built for booking, delivery, education, healthcare, and internal field operations.",
    tags: ["Android Apps", "iOS Apps", "Booking & Delivery", "Cloud Sync"],
    url: "/services/mobile-app-development/",
    quoteService: "Mobile App Development"
  },
  {
    name: "E-commerce Development",
    icon: "shopping-bag",
    image: "/public/images/services/website-development/ecommerce-development-showcase.webp",
    imageSm: "/public/images/services/website-development/ecommerce-development-showcase-sm.webp",
    imageAlt: "E-commerce storefront builder and product catalogue open on laptop",
    description: "Online storefronts with intuitive product catalogues, mobile checkout flows, inventory sync, and WhatsApp order notifications.",
    tags: ["Product Catalogues", "Cart & Checkout", "Order Tracking", "Store Management"],
    url: "/services/website-development/",
    quoteService: "Website Development"
  },
  {
    name: "Custom Software Development",
    icon: "cpu",
    image: "/public/images/services/software-development/crm-dashboard.webp",
    imageSm: "/public/images/services/software-development/crm-dashboard-sm.webp",
    imageAlt: "Laptop running custom CRM and business software analytics",
    description: "Tailored CRM, ERP, billing, HRM, payroll, inventory, and industry management software designed around your workflow.",
    tags: ["CRM & ERP", "Billing & Payroll", "Inventory Control", "Automation"],
    url: "/services/software-development/",
    quoteService: "Software Development"
  },
  {
    name: "Digital Marketing & Google SEO",
    icon: "megaphone",
    image: "/public/images/services/digital-marketing/digital-marketing-strategy.webp",
    imageSm: "/public/images/services/digital-marketing/digital-marketing-strategy-sm.webp",
    imageAlt: "Digital marketing team planning search and social campaigns at computer",
    description: "Technical SEO, Google Business Profile optimization, Google Ads, and social media campaigns built for qualified enquiries.",
    tags: ["Google SEO", "Google Ads", "Social Media", "Local Visibility"],
    url: "/services/digital-marketing/",
    quoteService: "Digital Marketing"
  },
  {
    name: "UI/UX Design",
    icon: "palette",
    mockupKey: "uiux-design",
    imageAlt: "Interactive UI/UX design system and wireframe component preview",
    description: "Clean wireframes, conversion-focused user journeys, and mobile-first interface systems that make complex tools easy to use.",
    tags: ["Wireframing", "Design Systems", "Responsive UI", "Usability Audits"],
    url: "/services/website-development/",
    quoteService: "Website Development"
  }
];

export const HOME_INDUSTRIES = [
  {
    name: "Hospitals",
    icon: "heart-pulse",
    image: "/public/images/industries/hospitals/hospital-building.webp",
    imageSm: "/public/images/industries/hospitals/hospital-building-sm.webp",
    imageAlt: "Modern hospital building exterior served by digital patient management",
    url: "/industries/hospital-management/"
  },
  {
    name: "Schools",
    icon: "graduation-cap",
    image: "/public/images/industries/schools/school-building.webp",
    imageSm: "/public/images/industries/schools/school-building-sm.webp",
    imageAlt: "Modern school campus building exterior",
    url: "/industries/school-management/"
  },
  {
    name: "Colleges",
    icon: "building-2",
    image: "/public/images/industries/colleges/college-campus-building.webp",
    imageSm: "/public/images/industries/colleges/college-campus-building-sm.webp",
    imageAlt: "University and college campus building exterior",
    url: "/industries/college-management/"
  },
  {
    name: "Real Estate",
    icon: "home",
    image: "/public/images/industries/real-estate/real-estate-solutions.webp",
    imageSm: "/public/images/industries/real-estate/real-estate-solutions-sm.webp",
    imageAlt: "Modern residential and commercial real estate architecture",
    url: "/industries/real-estate/"
  },
  {
    name: "Retail",
    icon: "shopping-bag",
    image: "/public/images/industries/retail/retail-aisle.webp",
    imageSm: "/public/images/industries/retail/retail-aisle-sm.webp",
    imageAlt: "Bright modern retail store and supermarket interior",
    url: "/industries/retail/"
  },
  {
    name: "Restaurants",
    icon: "utensils",
    image: "/public/images/industries/restaurants/restaurant-solutions.webp",
    imageSm: "/public/images/industries/restaurants/restaurant-solutions-sm.webp",
    imageAlt: "Warm modern restaurant dining interior",
    url: "/industries/restaurant-hotel/"
  },
  {
    name: "Manufacturing",
    icon: "factory",
    image: "/public/images/industries/manufacturing/manufacturing-engineers.webp",
    imageSm: "/public/images/industries/manufacturing/manufacturing-engineers-sm.webp",
    imageAlt: "Manufacturing engineers working inside modern industrial plant",
    url: "/industries/manufacturing/"
  },
  {
    name: "Businesses",
    icon: "briefcase",
    image: "/public/images/industries/business/general-business-office.webp",
    imageSm: "/public/images/industries/business/general-business-office-sm.webp",
    imageAlt: "Corporate business team meeting in modern office",
    url: "/industries/business-solutions/"
  }
];

export const ENGINEERING_GOALS = [
  {
    title: "Business Automation",
    icon: "zap",
    image: "/public/images/services/software-development/crm-dashboard.webp",
    imageSm: "/public/images/services/software-development/crm-dashboard-sm.webp",
    imageAlt: "Laptop running automated business workflow dashboards",
    description: "Automate repetitive invoicing, lead routing, attendance summaries, and status notifications to cut manual errors and save staff hours."
  },
  {
    title: "Process Optimization",
    icon: "sliders",
    image: "/public/images/services/google-seo/seo-analytics.webp",
    imageSm: "/public/images/services/google-seo/seo-analytics-sm.webp",
    imageAlt: "Process metrics and operational analytics on laptop",
    description: "Streamline multi-step approvals, department handoffs, and reporting workflows so teams work from one source of truth."
  },
  {
    title: "Custom Business Applications",
    icon: "cpu",
    image: "/public/images/services/website-development/website-development-showcase.webp",
    imageSm: "/public/images/services/website-development/website-development-showcase-sm.webp",
    imageAlt: "Custom multi-device web and business application interface",
    description: "Purpose-built web and mobile applications crafted around your exact business rules instead of rigid off-the-shelf software."
  },
  {
    title: "Cloud Solutions",
    icon: "cloud",
    image: "/public/images/about/cloud-infrastructure.webp",
    imageSm: "/public/images/about/cloud-infrastructure-sm.webp",
    imageAlt: "Modern glowing cloud server infrastructure in data center",
    description: "Accessible multi-branch cloud dashboards, secure APIs, and centralized data storage built for reliable daily operations."
  },
  {
    title: "Technology Consulting",
    icon: "compass",
    image: "/public/images/process/development-qa-team.webp",
    imageSm: "/public/images/process/development-qa-team-sm.webp",
    imageAlt: "Technology consultants reviewing system architecture together",
    description: "Clear guidance on architecture, stack choices, phased roadmaps, and practical build-vs-buy decisions within your budget."
  },
  {
    title: "Digital Transformation",
    icon: "trending-up",
    image: "/public/images/blog/blog-business-automation.webp",
    imageSm: "/public/images/blog/blog-business-automation-sm.webp",
    imageAlt: "Engineer guiding digital transformation on modern platform",
    description: "Transition smoothly from paper registers and scattered spreadsheets to connected digital platforms that grow with your business."
  }
];

export const WHY_CHOOSE_US = ENGINEERING_GOALS;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery",
    description: "Understanding your business model, users, operational bottlenecks, and project objectives."
  },
  {
    step: "02",
    title: "Planning",
    description: "Defining scope, architecture, milestones, technology choices, and delivery timeline."
  },
  {
    step: "03",
    title: "UI/UX Design",
    description: "Crafting clean wireframes, brand-aligned layouts, and intuitive user journeys."
  },
  {
    step: "04",
    title: "Development",
    description: "Building responsive interfaces, backend logic, databases, and required integrations."
  },
  {
    step: "05",
    title: "Testing",
    description: "Verifying functionality, mobile responsiveness, browser compatibility, and security."
  },
  {
    step: "06",
    title: "Deployment",
    description: "Configuring hosting, domain, SSL certificates, and publishing smoothly to production."
  },
  {
    step: "07",
    title: "Support and Maintenance",
    description: "Providing ongoing monitoring, backups, performance checks, and feature enhancements."
  }
];

export const TESTIMONIAL_PLACEHOLDERS = [
  {
    label: "Placeholder 01",
    clientName: "Client Name (Pending Verification)",
    companyRole: "Business / Organization Name",
    quote: "Placeholder for an authorized client testimonial. Genuine customer feedback about website or software delivery will be published here once supplied."
  },
  {
    label: "Placeholder 02",
    clientName: "Client Name (Pending Verification)",
    companyRole: "Industry / Sector Partner",
    quote: "Placeholder for a verified client review. We only display authentic testimonials approved by our customers—no fabricated quotes or ratings."
  },
  {
    label: "Placeholder 03",
    clientName: "Client Name (Pending Verification)",
    companyRole: "Organization Role",
    quote: "Placeholder for an upcoming project review. Contact our team to request live solution walkthroughs and technical demonstrations."
  }
];

export const HOME_FAQS = [
  {
    question: "How much does website development cost?",
    answer: "Website development cost depends on the type of website, number of pages, custom UI requirements, integrations, and features such as e-commerce or booking workflows. After discussing your requirements, we provide a clear, itemized quotation with no hidden surprises."
  },
  {
    question: "How long does it take to develop a website?",
    answer: "A standard corporate or business website typically takes 1 to 3 weeks depending on content readiness and review cycles. Custom web applications, e-commerce platforms, or multi-module software systems are scheduled based on scope and milestone plan."
  },
  {
    question: "Do you develop Android applications?",
    answer: "Yes. We develop native and cross-platform Android applications—as well as iOS apps—for e-commerce, food delivery, appointment booking, school management, hospital operations, and custom business workflows."
  },
  {
    question: "Do you provide custom software?",
    answer: "Yes. We build custom CRM, ERP, billing, HRM, payroll, inventory, employee management, project management, school management, and hospital management software tailored to how your team works."
  },
  {
    question: "Do you offer Google SEO services?",
    answer: "Yes. Our Google SEO services cover technical SEO, on-page optimization, off-page authority building, local SEO, Google Business Profile optimization, keyword research, website SEO audits, and Core Web Vitals performance improvements."
  },
  {
    question: "Can you redesign an existing website?",
    answer: "Yes. We can modernize an existing website with a responsive mobile-first layout, improved speed, updated branding, SEO-friendly structure, and WhatsApp or enquiry form integrations while preserving important existing URLs."
  },
  {
    question: "Do you provide website maintenance?",
    answer: "Yes. We provide ongoing website maintenance including content updates, security checks, backup management, uptime monitoring, and technical support so your site stays dependable."
  },
  {
    question: "How can I request a quotation?",
    answer: `You can request a free quotation by submitting our enquiry form or by messaging us directly on WhatsApp at ${WHATSAPP_DISPLAY}.`
  }
];
