import {
  SITE,
  INTRO_PILLARS,
  TRUST_PARTNER_PILLARS,
  HOME_SOLUTIONS,
  HOME_INDUSTRIES,
  ENGINEERING_GOALS,
  WHY_CHOOSE_US,
  PROCESS_STEPS,
  TESTIMONIAL_PLACEHOLDERS,
  HOME_FAQS
} from "../data/site.mjs";
import { SERVICES } from "../data/services.mjs";
import { INDUSTRIES } from "../data/industries.mjs";
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from "../data/portfolio.mjs";
import { BLOG_POSTS } from "../data/blog.mjs";
import { escapeHtml, waLink, renderBreadcrumbs, breadcrumbSchema, renderCtaBanner, renderPage } from "./layout.mjs";
import { iconSvg, renderResponsiveImage, renderUiMockup, renderPortfolioDeviceMockup } from "./illustrations.mjs";

function renderFaqAccordion(items, prefix = "faq") {
  return `
  <div class="faq-list">
    ${items
      .map(
        (item, idx) => `
      <div class="faq-item${idx === 0 ? " open" : ""}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? "true" : "false"}" aria-controls="${prefix}-panel-${idx}" id="${prefix}-btn-${idx}">
          <span>${escapeHtml(item.question || item.q)}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-panel" id="${prefix}-panel-${idx}" role="region" aria-labelledby="${prefix}-btn-${idx}"${idx === 0 ? "" : " hidden"}>
          <p>${escapeHtml(item.answer || item.a)}</p>
        </div>
      </div>`
      )
      .join("")}
  </div>`;
}

function renderContactFormBlock(prefix = "page") {
  return `
  <form class="js-contact-form" id="${prefix}ContactForm" data-endpoint="/api/contact.php" novalidate>
    <div class="hp-field" aria-hidden="true">
      <label for="${prefix}-websiteField">Leave this empty</label>
      <input type="text" id="${prefix}-websiteField" name="websiteField" tabindex="-1" autocomplete="off">
    </div>

    <div class="form-row">
      <div class="form-group">
        <label for="${prefix}-fullName" class="form-label">Full Name <span class="required-star">*</span></label>
        <input type="text" id="${prefix}-fullName" name="fullName" class="form-control" placeholder="Your full name" required autocomplete="name">
        <div class="field-error" data-error-for="fullName" role="alert"></div>
      </div>

      <div class="form-group">
        <label for="${prefix}-emailAddress" class="form-label">Email Address <span class="required-star">*</span></label>
        <input type="email" id="${prefix}-emailAddress" name="emailAddress" class="form-control" placeholder="you@company.com" required autocomplete="email">
        <div class="field-error" data-error-for="emailAddress" role="alert"></div>
      </div>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label for="${prefix}-phoneNumber" class="form-label">Phone / WhatsApp Number <span class="required-star">*</span></label>
        <input type="tel" id="${prefix}-phoneNumber" name="phoneNumber" class="form-control" placeholder="+91 98XXXXXXXX" required autocomplete="tel">
        <div class="field-error" data-error-for="phoneNumber" role="alert"></div>
      </div>

      <div class="form-group">
        <label for="${prefix}-companyName" class="form-label">Company Name (Optional)</label>
        <input type="text" id="${prefix}-companyName" name="companyName" class="form-control" placeholder="Your organization name" autocomplete="organization">
      </div>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label for="${prefix}-serviceRequired" class="form-label">Service Required <span class="required-star">*</span></label>
        <select id="${prefix}-serviceRequired" name="serviceRequired" class="form-control" required>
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
        <div class="field-error" data-error-for="serviceRequired" role="alert"></div>
      </div>

      <div class="form-group">
        <label for="${prefix}-projectBudget" class="form-label">Project Budget (Optional)</label>
        <select id="${prefix}-projectBudget" name="projectBudget" class="form-control">
          <option value="">Prefer to discuss</option>
          <option value="Under ₹25,000">Under ₹25,000</option>
          <option value="₹25,000 – ₹75,000">₹25,000 – ₹75,000</option>
          <option value="₹75,000 – ₹2,00,000">₹75,000 – ₹2,00,000</option>
          <option value="₹2,00,000+">₹2,00,000+</option>
        </select>
      </div>
    </div>

    <div class="form-group">
      <label for="${prefix}-projectDescription" class="form-label">Project Description <span class="required-star">*</span></label>
      <textarea id="${prefix}-projectDescription" name="projectDescription" rows="4" class="form-control" placeholder="Briefly describe your business, required features, or timeline..." required></textarea>
      <div class="field-error" data-error-for="projectDescription" role="alert"></div>
    </div>

    <div class="btn-group">
      <button type="submit" class="btn btn-primary btn-lg js-submit-btn">Send Enquiry</button>
      <a href="${waLink("Hi Shalom Digital Solutions, I would like a free quote.")}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-lg js-wa-direct-btn">
        ${iconSvg("whatsapp", 18)} Chat on WhatsApp
      </a>
    </div>

    <div class="form-status js-form-status" role="status" aria-live="polite"></div>
  </form>`;
}

export function buildHomePage() {
  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.domain,
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.domain }
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer }
    }))
  };

  const content = `
  <!-- SECTION 2 - HERO (Full-bleed photographic blend matching reference) -->
  <section class="hero hero-blended">
    <div class="hero-bg-media" aria-hidden="true">
      ${renderResponsiveImage({
        src: "/public/images/hero/homepage-development-team.webp",
        srcSm: "/public/images/hero/homepage-development-team-sm.webp",
        alt: "Software engineers collaborating at a modern desk with website, dashboard, and mobile app screens",
        width: 1280,
        height: 720,
        eager: true,
        sizes: "(max-width: 959px) 100vw, 960px"
      })}
    </div>
    <div class="container">
      <div class="hero-blended-inner">
        <span class="eyebrow">Technology Partner &bull; Hyderabad, India</span>
        <h1 class="hero-title" id="heroTitle">We Build Digital Solutions That <span class="highlight-green">Grow Your Business</span></h1>
        <p class="hero-desc" id="heroSubtitle">From responsive websites and mobile applications to custom CRM/ERP software, Google SEO, and digital marketing in Hyderabad, we help businesses grow through dependable technology.</p>
        <div class="btn-group">
          <a href="#start-project" class="btn btn-primary btn-lg">Get a Free Consultation</a>
          <a href="#solutions" class="btn btn-secondary-dark btn-lg">Explore Our Services</a>
        </div>
        <div class="hero-mobile-photo">
          <div class="hero-photo-frame">
            ${renderResponsiveImage({
              src: "/public/images/hero/homepage-development-team.webp",
              srcSm: "/public/images/hero/homepage-development-team-sm.webp",
              alt: "Software engineers collaborating at a modern desk with a corporate website on monitor, analytics dashboard on laptop, and mobile app on smartphone",
              width: 1280,
              height: 720,
              eager: true,
              sizes: "(max-width: 959px) 100vw, 560px"
            })}
          </div>
        </div>
      </div>
    </div>
    <div class="hero-strip">
      <div class="container hero-strip-grid">
        <span class="hero-highlight-item">${iconSvg("globe", 16)} Website Development</span>
        <span class="hero-highlight-item">${iconSvg("smartphone", 16)} Mobile Apps</span>
        <span class="hero-highlight-item">${iconSvg("cpu", 16)} Custom Software</span>
        <span class="hero-highlight-item">${iconSvg("search", 16)} Google SEO</span>
        <span class="hero-highlight-item">${iconSvg("megaphone", 16)} Digital Marketing</span>
      </div>
    </div>
  </section>

  <!-- SECTION 3 - WHY CHOOSE US -->
  <section class="section section-white" id="why-choose-us">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">About Us</span>
        <h2 class="section-title">Your Trusted Technology Partner</h2>
        <p class="section-subtitle">Combining technical expertise, consistent quality, modern innovation, and responsive customer support for growing organizations.</p>
      </div>
      <div class="grid grid-4">
        ${TRUST_PARTNER_PILLARS.map(
          (p) => `
          <article class="card">
            <div class="icon-box">${iconSvg(p.icon, 24)}</div>
            <h3 class="card-title" style="font-size:18.5px;">${escapeHtml(p.title)}</h3>
            <p class="card-desc" style="margin-bottom:0;font-size:14.5px;">${escapeHtml(p.text)}</p>
          </article>`
        ).join("")}
      </div>

      <div class="split-spotlight">
        <div class="split-spotlight-media">
          ${renderResponsiveImage({
            src: "/public/images/about/about-software-team.webp",
            srcSm: "/public/images/about/about-software-team-sm.webp",
            alt: "Software engineering team collaborating on laptops in modern technology office",
            width: 1200,
            height: 750,
            sizes: "(max-width: 859px) 100vw, 560px"
          })}
        </div>
        <div>
          <span class="eyebrow">Our Team</span>
          <h3 style="font-size:26px;margin-bottom:12px;">A Passionate Team for Your Digital Success</h3>
          <p style="color:var(--text-muted);font-size:15.5px;margin-bottom:18px;">We combine clean engineering, practical design, and business understanding to build websites, mobile applications, and operational software that work reliably for your team.</p>
          <a href="/about/" class="btn btn-navy btn-sm">Learn More ${iconSvg("arrow", 15)}</a>
        </div>
      </div>
    </div>
  </section>

  <!-- SECTION 4 - COMPREHENSIVE DIGITAL & SOFTWARE SOLUTIONS -->
  <section class="section section-bg" id="solutions">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Our Services</span>
        <h2 class="section-title">Comprehensive Digital &amp; Software Solutions</h2>
        <p class="section-subtitle">End-to-end digital capabilities across web, mobile, e-commerce, custom software, SEO, and digital marketing.</p>
      </div>
      <div class="services-grid">
        ${HOME_SOLUTIONS.map(
          (s) => `
          <article class="service-card">
            <div class="card-media">
              ${
                s.image
                  ? renderResponsiveImage({
                      src: s.image,
                      srcSm: s.imageSm,
                      alt: s.imageAlt,
                      width: 1200,
                      height: 750,
                      sizes: "(max-width: 767px) 100vw, 380px"
                    })
                  : renderUiMockup(s.mockupKey, s.name)
              }
            </div>
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
              <div class="icon-box" style="width:42px;height:42px;margin-bottom:0;">${iconSvg(s.icon, 20)}</div>
              <h3 class="card-title" style="margin-bottom:0;">${escapeHtml(s.name)}</h3>
            </div>
            <p class="card-desc">${escapeHtml(s.description)}</p>
            <ul class="service-tag-list" aria-label="${escapeHtml(s.name)} capabilities">
              ${s.tags.map((item) => `<li class="service-tag">${escapeHtml(item)}</li>`).join("")}
            </ul>
            <div class="service-card-actions">
              <a href="${s.url}" class="btn btn-navy btn-sm">Learn More</a>
              <a href="/contact/?service=${encodeURIComponent(s.quoteService)}" class="btn btn-primary btn-sm">Get Quote</a>
            </div>
          </article>`
        ).join("")}
      </div>
    </div>
  </section>

  <!-- SECTION 5 - INDUSTRY-SPECIFIC SOLUTIONS (4x2 Visual Photo Tiles) -->
  <section class="section section-white" id="industries">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Industries We Serve</span>
        <h2 class="section-title">Industry-Specific Digital Solutions</h2>
        <p class="section-subtitle">Tailored software and web solutions built for real operational workflows across eight key sectors.</p>
      </div>
      <div class="grid grid-4">
        ${HOME_INDUSTRIES.map(
          (ind) => `
          <a href="${ind.url}" class="industry-tile">
            ${renderResponsiveImage({
              src: ind.image,
              srcSm: ind.imageSm,
              alt: ind.imageAlt,
              width: 960,
              height: 600,
              sizes: "(max-width: 639px) 100vw, 290px"
            })}
            <div class="industry-tile-overlay">
              <span class="industry-tile-badge">${iconSvg(ind.icon, 18)}</span>
              <span class="industry-tile-title">${escapeHtml(ind.name)}</span>
            </div>
          </a>`
        ).join("")}
      </div>
      <div class="text-center mt-32">
        <a href="/industries/" class="btn btn-outline">Explore All Industry Solutions</a>
      </div>
    </div>
  </section>

  <!-- SECTION 6 - ENGINEERING PRACTICAL SOLUTIONS AROUND YOUR GOALS -->
  <section class="section section-bg" id="engineering-goals">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Why Choose Us</span>
        <h2 class="section-title">Engineering Practical Solutions Around Your Goals</h2>
        <p class="section-subtitle">Automation, custom applications, cloud solutions, and reliable consulting aligned with your business workflows.</p>
      </div>
      <div class="goals-split">
        <div class="grid grid-2">
          ${ENGINEERING_GOALS.map(
            (g) => `
            <article class="card" style="padding:22px;">
              <div class="icon-box" style="width:42px;height:42px;margin-bottom:12px;">${iconSvg(g.icon, 20)}</div>
              <h3 class="card-title" style="font-size:17px;">${escapeHtml(g.title)}</h3>
              <p class="card-desc" style="margin-bottom:0;font-size:14px;">${escapeHtml(g.description)}</p>
            </article>`
          ).join("")}
        </div>
        <div class="goals-photo-card">
          ${renderResponsiveImage({
            src: "/public/images/process/developer-laptop-plant.webp",
            srcSm: "/public/images/process/developer-laptop-plant-sm.webp",
            alt: "Software engineer smiling while working on laptop at bright office desk",
            width: 960,
            height: 720,
            sizes: "(max-width: 979px) 100vw, 440px"
          })}
        </div>
      </div>
    </div>
  </section>

  <!-- SECTION 7 - OUR DEVELOPMENT PROCESS -->
  <section class="section section-navy" id="process">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">How We Work</span>
        <h2 class="section-title">Our Development Process</h2>
        <p class="section-subtitle">A structured seven-step workflow from discovery and planning through launch and ongoing support.</p>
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

  <!-- SECTION 8 - SOLUTION BLUEPRINTS & SAMPLE CONCEPTS -->
  <section class="section section-white" id="portfolio">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Our Portfolio</span>
        <h2 class="section-title">Solution Blueprints &amp; Sample Concepts</h2>
        <p class="section-subtitle">Explore sample dashboard previews and architectural concepts across websites, mobile apps, software, e-commerce, and digital marketing.</p>
      </div>
      <div class="notice-banner" role="note">
        <span style="color:var(--green-dark);flex-shrink:0;">${iconSvg("layers", 20)}</span>
        <div><strong>Sample Concept Notice:</strong> The projects below are clearly identified <strong>Sample / Demo Concepts</strong> built to demonstrate layout and technology capabilities until client-approved portfolio items are published.</div>
      </div>
      <div class="filter-bar" role="group" aria-label="Filter portfolio by category">
        ${PORTFOLIO_CATEGORIES.map(
          (cat, i) => `<button type="button" class="filter-btn${i === 0 ? " active" : ""}" data-filter="${cat.id}" aria-pressed="${i === 0 ? "true" : "false"}">${escapeHtml(cat.label)}</button>`
        ).join("")}
      </div>
      <div class="grid grid-3">
        ${PORTFOLIO_ITEMS.map(
          (item) => `
          <article class="portfolio-card" data-category="${item.category}">
            <div class="portfolio-thumb portfolio-thumb-device">
              ${renderPortfolioDeviceMockup(item)}
            </div>
            <div class="portfolio-body">
              <span class="portfolio-badge-inline">${escapeHtml(item.badge)}</span>
              <div class="portfolio-category">${escapeHtml(item.categoryLabel)}</div>
              <h3 class="card-title" style="font-size:18px;">${escapeHtml(item.name)}</h3>
              <p style="font-size:14.5px;color:var(--text-muted);">${escapeHtml(item.description)}</p>
              <div class="tech-stack">
                ${item.technologies.map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
              </div>
              <div style="margin-top:auto;">
                <a href="/contact/?service=${encodeURIComponent(item.categoryLabel)}" class="btn btn-primary btn-sm">Request Demo Walkthrough ${iconSvg("arrow", 15)}</a>
              </div>
            </div>
          </article>`
        ).join("")}
      </div>
    </div>
  </section>

  <!-- SECTION 9 - CLIENT TESTIMONIALS -->
  <section class="section section-bg" id="testimonials">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Client Feedback</span>
        <h2 class="section-title">Client Testimonials</h2>
        <p class="section-subtitle">Clearly labeled placeholders until verified customer testimonials are supplied and approved for publication.</p>
      </div>
      <div class="grid grid-3">
        ${TESTIMONIAL_PLACEHOLDERS.map(
          (t) => `
          <article class="card">
            <span style="display:inline-block;align-self:flex-start;font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:var(--green-dark);background:var(--green-light);padding:4px 10px;border-radius:9999px;margin-bottom:14px;">${escapeHtml(t.label)}</span>
            <p style="color:var(--text-muted);font-size:15px;font-style:italic;margin-bottom:20px;">&ldquo;${escapeHtml(t.quote)}&rdquo;</p>
            <div style="margin-top:auto;padding-top:14px;border-top:1px solid var(--border);">
              <div style="font-family:var(--font-heading);font-weight:700;font-size:15px;color:var(--navy-dark);">${escapeHtml(t.clientName)}</div>
              <div style="font-size:13px;color:var(--text-soft);">${escapeHtml(t.companyRole)}</div>
            </div>
          </article>`
        ).join("")}
      </div>
    </div>
  </section>

  <!-- SECTION 10 - TECHNOLOGY & DIGITAL GROWTH GUIDES -->
  <section class="section section-white" id="blog">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Blog &amp; Insights</span>
        <h2 class="section-title">Technology &amp; Digital Growth Guides</h2>
        <p class="section-subtitle">Practical guides covering websites, mobile apps, Google SEO, CRM vs ERP, business automation, and software planning.</p>
      </div>
      <div class="grid grid-3">
        ${BLOG_POSTS.slice(0, 3).map(
          (post, idx) => `
          <article class="blog-card">
            <div class="blog-cover">
              ${renderResponsiveImage({
                src: post.image,
                srcSm: post.imageSm,
                alt: post.imageAlt,
                width: 1200,
                height: 675,
                sizes: "(max-width: 767px) 100vw, 380px"
              })}
            </div>
            <div class="blog-body">
              <div class="blog-meta">
                <span style="color:var(--green-dark);font-weight:700;">${escapeHtml(post.category)}</span>
                <span>&bull;</span>
                <span>${escapeHtml(post.readTime)}</span>
              </div>
              <h3 class="card-title" style="font-size:18px;">
                <a href="${post.url}">${escapeHtml(post.title)}</a>
              </h3>
              <p class="card-desc">${escapeHtml(post.excerpt)}</p>
              <a href="${post.url}" class="card-link-arrow">Read More ${iconSvg("arrow", 16)}</a>
            </div>
          </article>`
        ).join("")}
      </div>
      <div class="text-center mt-32">
        <a href="/blog/" class="btn btn-primary btn-sm">View All Blogs ${iconSvg("arrow", 15)}</a>
      </div>
    </div>
  </section>

  <!-- SECTION 11 - FREQUENTLY ASKED QUESTIONS -->
  <section class="section section-bg" id="faq">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">FAQ</span>
        <h2 class="section-title">Frequently Asked Questions</h2>
        <p class="section-subtitle">Clear answers to common questions about websites, mobile applications, custom software, SEO, and quotations.</p>
      </div>
      <div class="faq-split">
        <div class="faq-photo-card">
          ${renderResponsiveImage({
            src: "/public/images/process/faq-consultant-laptop.webp",
            srcSm: "/public/images/process/faq-consultant-laptop-sm.webp",
            alt: "Technology consultant answering project questions at office desk",
            width: 960,
            height: 720,
            sizes: "(max-width: 959px) 100vw, 420px"
          })}
          <div style="padding:20px;">
            <h3 style="font-size:18px;margin-bottom:6px;">Have a Specific Requirement?</h3>
            <p style="font-size:14px;color:var(--text-muted);margin-bottom:14px;">Discuss timelines, modules, or custom integrations directly with our team.</p>
            <a href="${waLink("Hi Shalom Digital Solutions, I have a question about your services.")}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
              ${iconSvg("whatsapp", 16)} Ask on WhatsApp
            </a>
          </div>
        </div>
        <div>
          ${renderFaqAccordion(HOME_FAQS, "home-faq")}
        </div>
      </div>
    </div>
  </section>

  <!-- SECTION 12 - FINAL CTA & PROJECT ENQUIRY -->
  <section class="section section-white" id="start-project">
    <div class="container">
      <div class="cta-split-banner">
        <div class="cta-split-media">
          ${renderResponsiveImage({
            src: "/public/images/hero/cta-minimal-laptop.webp",
            srcSm: "/public/images/hero/cta-minimal-laptop-sm.webp",
            alt: "Minimalist laptop ready to start your digital project",
            width: 960,
            height: 600,
            sizes: "(max-width: 859px) 100vw, 380px"
          })}
        </div>
        <div>
          <span class="eyebrow">Get Started</span>
          <h2 style="color:var(--white);font-size:clamp(26px,3.2vw,34px);margin-bottom:10px;">Ready to Take Your Business Digital?</h2>
          <p style="color:#CBD5E1;font-size:16px;margin-bottom:22px;">Let's discuss your requirements and create the right digital solution for your business.</p>
          <div class="btn-group">
            <a href="#home-enquiry-card" class="btn btn-primary btn-lg">Start Your Project</a>
            <a href="${waLink("Hi Shalom Digital Solutions, I want to start a digital project for my business.")}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary-dark btn-lg">
              ${iconSvg("whatsapp", 18)} Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div class="bottom-contact-split" id="home-enquiry-card">
        <div class="faq-photo-card">
          ${renderResponsiveImage({
            src: "/public/images/process/support-specialist.webp",
            srcSm: "/public/images/process/support-specialist-sm.webp",
            alt: "Project coordinator ready to discuss your digital requirements",
            width: 960,
            height: 720,
            sizes: "(max-width: 959px) 100vw, 420px"
          })}
          <div style="padding:22px;">
            <h3 style="font-size:21px;margin-bottom:8px;">Have a Project in Mind? We'd Love to Hear From You!</h3>
            <p style="color:var(--text-muted);font-size:14.5px;margin-bottom:14px;">Share your requirements in the form or connect immediately on WhatsApp.</p>
            <a href="${waLink("Hi Shalom Digital Solutions, I want to discuss a project.")}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:8px;color:var(--green-dark);font-weight:700;font-size:15px;">
              ${iconSvg("whatsapp", 18)} WhatsApp: ${SITE.whatsappDisplay}
            </a>
          </div>
        </div>
        <div class="form-card">
          <div style="margin-bottom:18px;">
            <h3 style="font-size:23px;margin-bottom:6px;">Start Your Project Enquiry</h3>
            <p style="color:var(--text-muted);font-size:14.5px;">Fill out your details below and our team will respond promptly.</p>
          </div>
          ${renderContactFormBlock("home")}
        </div>
      </div>
    </div>
  </section>
  `;

  return renderPage({
    title: "Shalom Digital Solutions | Website, App & Software Development in Hyderabad",
    description: "Shalom Digital Solutions offers professional website development, mobile app development, custom software, CRM, ERP, Google SEO and digital marketing services in Hyderabad.",
    canonicalPath: "/",
    ogImagePath: "/public/images/hero/homepage-development-team.webp",
    ogImageAlt: "Shalom Digital Solutions engineering workspace showcasing website, mobile app, and CRM dashboard development in Hyderabad",
    schemas: [webSiteSchema, faqSchema],
    activePath: "/",
    content,
    loadCampaigns: true
  });
}

export function buildAboutPage() {
  const crumbs = [{ label: "Home", url: "/" }, { label: "About Us", url: "/about/" }];
  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Shalom Digital Solutions",
    description: "Technology company in Hyderabad building custom websites, Android & iOS mobile apps, CRM/ERP software, and Google SEO solutions.",
    url: `${SITE.domain}/about/`
  };
  const content = `
  <section class="hero hero-blended">
    <div class="hero-bg-media" aria-hidden="true">
      ${renderResponsiveImage({
        src: "/public/images/about/about-software-team.webp",
        srcSm: "/public/images/about/about-software-team-sm.webp",
        alt: "Software developers collaborating in modern office environment",
        width: 1200,
        height: 750,
        eager: true,
        sizes: "(max-width: 959px) 100vw, 960px"
      })}
    </div>
    <div class="container">
      <div class="hero-blended-inner">
        ${renderBreadcrumbs(crumbs)}
        <span class="eyebrow">About Us &bull; Shalom Digital Solutions</span>
        <h1 class="hero-title" style="font-size:clamp(30px,4.2vw,46px);">About Shalom Digital Solutions</h1>
        <p class="hero-desc">Your trusted technology partner in Hyderabad for custom websites, mobile applications, business software, Google SEO, and digital marketing.</p>
        <div class="btn-group">
          <a href="/contact/" class="btn btn-primary btn-lg">Get a Free Quote</a>
          <a href="${waLink("Hi Shalom Digital Solutions, I would like to learn more about your company and services.")}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary-dark btn-lg">
            ${iconSvg("whatsapp", 18)} Chat on WhatsApp
          </a>
        </div>
        <div class="hero-mobile-photo">
          <div class="page-hero-media">
            ${renderResponsiveImage({
              src: "/public/images/about/about-software-team.webp",
              srcSm: "/public/images/about/about-software-team-sm.webp",
              alt: "Software developers collaborating in modern office environment",
              width: 1200,
              height: 750,
              eager: true,
              sizes: "(max-width: 959px) 100vw, 560px"
            })}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-white">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Who We Are</span>
        <h2 class="section-title">Your Trusted Technology Partner</h2>
        <p class="section-subtitle">Shalom Digital Solutions provides innovative digital solutions that help businesses establish their online presence, streamline operations and reach more customers.</p>
      </div>
      <div class="grid grid-2">
        ${INTRO_PILLARS.map(
          (p) => `
          <article class="pillar-photo-card">
            <div>
              <h3 style="display:flex;align-items:center;gap:10px;font-size:19px;margin-bottom:10px;">
                <span class="icon-box" style="width:38px;height:38px;margin-bottom:0;">${iconSvg(p.icon, 19)}</span>
                ${escapeHtml(p.title)}
              </h3>
              <p style="color:var(--text-muted);font-size:14.5px;margin-bottom:0;">${escapeHtml(p.text)}</p>
            </div>
            <div class="pillar-photo-thumb">
              ${renderResponsiveImage({
                src: p.image,
                srcSm: p.imageSm,
                alt: p.imageAlt,
                width: 960,
                height: 600,
                sizes: "(max-width: 559px) 100vw, 200px"
              })}
            </div>
          </article>`
        ).join("")}
      </div>
    </div>
  </section>

  <section class="section section-bg">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Our Approach</span>
        <h2 class="section-title">Why Businesses Work With Us</h2>
      </div>
      <div class="grid grid-3">
        ${WHY_CHOOSE_US.map(
          (w) => `
          <article class="card">
            <div class="card-media">
              ${renderResponsiveImage({
                src: w.image,
                srcSm: w.imageSm,
                alt: w.imageAlt,
                width: 1200,
                height: 750,
                sizes: "(max-width: 767px) 100vw, 380px"
              })}
            </div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
              <div class="icon-box" style="width:38px;height:38px;margin-bottom:0;">${iconSvg(w.icon, 19)}</div>
              <h3 class="card-title" style="font-size:18px;margin-bottom:0;">${escapeHtml(w.title)}</h3>
            </div>
            <p class="card-desc" style="margin-bottom:0;font-size:14.5px;">${escapeHtml(w.description)}</p>
          </article>`
        ).join("")}
      </div>
    </div>
  </section>

  <section class="section section-navy">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Workflow</span>
        <h2 class="section-title">Our 7-Step Development Process</h2>
      </div>
      <div class="timeline">
        ${PROCESS_STEPS.map(
          (st) => `
          <div class="timeline-step">
            <div class="timeline-num">${st.step}</div>
            <div><h3>${escapeHtml(st.title)}</h3><p>${escapeHtml(st.description)}</p></div>
          </div>`
        ).join("")}
      </div>
    </div>
  </section>
  ${renderCtaBanner()}`;

  return renderPage({
    title: "About Shalom Digital Solutions | Technology Partner in Hyderabad",
    description: "Learn about Shalom Digital Solutions in Hyderabad—our mission, 7-step engineering workflow, custom websites, mobile apps, CRM/ERP software, and Google SEO.",
    canonicalPath: "/about/",
    ogImagePath: "/public/images/about/about-software-team.webp",
    ogImageAlt: "Shalom Digital Solutions engineering team collaborating in Hyderabad",
    schemas: [breadcrumbSchema(crumbs), aboutPageSchema],
    activePath: "/about/",
    content
  });
}

export function buildServicesOverviewPage() {
  const crumbs = [{ label: "Home", url: "/" }, { label: "Services", url: "/services/" }];
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Digital & Software Development Services in Hyderabad",
    description: "Website development, mobile app development, custom CRM/ERP software, Google SEO, and digital marketing services in Hyderabad.",
    url: `${SITE.domain}/services/`
  };
  const content = `
  <section class="page-hero">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <h1>Our Digital &amp; Software Services</h1>
      <p>End-to-end website development, mobile apps, custom CRM/ERP software, Google SEO, and digital marketing built around measurable business needs.</p>
    </div>
  </section>
  <section class="section section-bg">
    <div class="container">
      <div class="services-grid">
        ${SERVICES.map(
          (s) => `
          <article class="service-card">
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
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
              <div class="icon-box" style="width:42px;height:42px;margin-bottom:0;">${iconSvg(s.icon, 20)}</div>
              <h2 class="card-title" style="margin-bottom:0;">${escapeHtml(s.name)}</h2>
            </div>
            <p class="card-desc">${escapeHtml(s.shortDescription)}</p>
            <ul class="service-tag-list">
              ${s.items.map((item) => `<li class="service-tag">${escapeHtml(item)}</li>`).join("")}
            </ul>
            <div class="service-card-actions">
              <a href="${s.url}" class="btn btn-navy btn-sm">View Full Details</a>
              <a href="/contact/?service=${encodeURIComponent(s.name)}" class="btn btn-primary btn-sm">Get a Quote</a>
            </div>
          </article>`
        ).join("")}
      </div>
    </div>
  </section>
  ${renderCtaBanner()}`;

  return renderPage({
    title: "Web, App, Software & SEO Services in Hyderabad | Shalom Digital Solutions",
    description: "Explore website development, Android & iOS mobile app development, custom CRM/ERP software, Google SEO, and digital marketing services in Hyderabad.",
    canonicalPath: "/services/",
    ogImagePath: "/public/images/services/website-development/website-development-showcase.webp",
    ogImageAlt: "Website, mobile app, software, and SEO services in Hyderabad by Shalom Digital Solutions",
    schemas: [breadcrumbSchema(crumbs), collectionSchema],
    activePath: "/services/",
    content
  });
}

export function buildServiceDetailPage(service) {
  const crumbs = [
    { label: "Home", url: "/" },
    { label: "Services", url: "/services/" },
    { label: service.name, url: service.url }
  ];
  const relatedServices = SERVICES.filter((s) => s.slug !== service.slug);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.name} in ${SITE.locationCity}`,
    serviceType: service.serviceType || service.name,
    description: service.metaDescription,
    areaServed: [
      { "@type": "City", name: SITE.locationCity },
      { "@type": "State", name: SITE.locationRegion },
      { "@type": "Country", name: SITE.locationCountry }
    ],
    provider: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.domain
    },
    url: `${SITE.domain}${service.url}`
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
    }))
  };

  const content = `
  <!-- 1. Service-specific blended hero -->
  <section class="hero hero-blended">
    <div class="hero-bg-media" aria-hidden="true">
      ${renderResponsiveImage({
        src: service.image,
        srcSm: service.imageSm,
        alt: service.imageAlt,
        width: 1200,
        height: 750,
        eager: true,
        sizes: "(max-width: 959px) 100vw, 960px"
      })}
    </div>
    <div class="container">
      <div class="hero-blended-inner">
        ${renderBreadcrumbs(crumbs)}
        <span class="eyebrow">Service ${service.code} &bull; ${escapeHtml(service.name)}</span>
        <h1 class="hero-title" style="font-size:clamp(30px,4.2vw,46px);">${escapeHtml(service.heroHeadline)}</h1>
        <p class="hero-desc">${escapeHtml(service.shortDescription)}</p>
        <div class="btn-group">
          <a href="/contact/?service=${encodeURIComponent(service.name)}" class="btn btn-primary btn-lg">Get a Free Quote</a>
          <a href="${waLink(`Hi Shalom Digital Solutions, I am interested in ${service.name}.`)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary-dark btn-lg">
            ${iconSvg("whatsapp", 18)} Chat on WhatsApp
          </a>
        </div>
        <div class="hero-mobile-photo">
          <div class="page-hero-media">
            ${renderResponsiveImage({
              src: service.image,
              srcSm: service.imageSm,
              alt: service.imageAlt,
              width: 1200,
              height: 750,
              eager: true,
              sizes: "(max-width: 959px) 100vw, 560px"
            })}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 2. Introduction & 3. Problems we solve -->
  <section class="section section-white">
    <div class="container grid grid-2" style="align-items:start;">
      <div>
        <span class="eyebrow">Overview</span>
        <h2 class="section-title" style="font-size:30px;">${escapeHtml(service.name)} Overview</h2>
        <p style="color:var(--text-muted);font-size:16px;margin-bottom:20px;">${escapeHtml(service.intro)}</p>
        <h3 style="font-size:18px;margin-bottom:12px;">Solutions Included</h3>
        <ul class="service-tag-list">
          ${service.items.map((item) => `<li class="service-tag">${escapeHtml(item)}</li>`).join("")}
        </ul>
      </div>
      <div class="pillar-card">
        <span class="eyebrow">Challenges Addressed</span>
        <h2 style="font-size:24px;margin-bottom:16px;">Problems We Solve</h2>
        <ul class="check-list">
          ${service.problemsSolved.map((prob) => `<li>${iconSvg("check", 18)}<span>${escapeHtml(prob)}</span></li>`).join("")}
        </ul>
      </div>
    </div>
  </section>

  <!-- 4. Detailed Features & 5. Benefits -->
  <section class="section section-bg">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Capabilities</span>
        <h2 class="section-title">Detailed Features &amp; Business Benefits</h2>
      </div>
      <div class="grid grid-2" style="margin-bottom:32px;">
        ${service.features
          .map(
            (feat) => `
          <article class="feature-photo-card">
            ${
              feat.image
                ? `<div class="feature-photo-thumb">
                     ${renderResponsiveImage({
                       src: feat.image,
                       alt: feat.imageAlt || feat.title,
                       width: 640,
                       height: 400,
                       sizes: "(max-width: 559px) 100vw, 180px"
                     })}
                   </div>`
                : `<div class="icon-box" style="margin:0 auto;">${iconSvg(service.icon, 24)}</div>`
            }
            <div>
              <h3 class="card-title" style="font-size:18px;margin-bottom:6px;">${escapeHtml(feat.title)}</h3>
              <p class="card-desc" style="margin-bottom:0;font-size:14.5px;">${escapeHtml(feat.detail)}</p>
            </div>
          </article>`
          )
          .join("")}
      </div>
      <div class="card" style="background:var(--green-light);border-color:rgba(22,199,103,0.35);">
        <h3 style="font-size:21px;margin-bottom:14px;">Key Business Benefits</h3>
        <ul class="check-list" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px 24px;">
          ${service.benefits.map((b) => `<li>${iconSvg("check", 18)}<span>${escapeHtml(b)}</span></li>`).join("")}
        </ul>
      </div>
    </div>
  </section>

  <!-- 6. Realistic UI Previews -->
  ${
    service.mockups && service.mockups.length
      ? `
  <section class="section section-white" id="interface-previews">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Realistic UI Previews</span>
        <h2 class="section-title">${escapeHtml(service.mockupTitle || `${service.name} Previews`)}</h2>
        <p class="section-subtitle">Clean interface previews tailored to each functional category.</p>
      </div>
      <div class="grid ${service.mockups.length === 4 ? "grid-4" : "grid-3"}">
        ${service.mockups
          .map(
            (m) => `
          <article class="card" style="padding:20px;">
            <div style="margin-bottom:14px;aspect-ratio:16/10;overflow:hidden;border-radius:10px;">
              ${renderUiMockup(m.key, m.label)}
            </div>
            <h3 class="card-title" style="font-size:17px;">${escapeHtml(m.label)}</h3>
            <p class="card-desc" style="margin-bottom:0;font-size:14px;">${escapeHtml(m.caption)}</p>
          </article>`
          )
          .join("")}
      </div>
    </div>
  </section>`
      : ""
  }

  <!-- 7. Technologies & Industries Served -->
  <section class="section section-white">
    <div class="container grid grid-2">
      <div class="card">
        <span class="eyebrow">Stack &amp; Methods</span>
        <h2 style="font-size:24px;margin-bottom:16px;">Technologies &amp; Methods Used</h2>
        <div class="tech-badge-grid">
          ${service.technologies
            .map(
              (tech) => `
            <div class="tech-badge-tile">
              <span class="tech-badge-dot">${iconSvg("cpu", 16)}</span>
              <span>${escapeHtml(tech)}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>
      <div class="card">
        <span class="eyebrow">Sectors</span>
        <h2 style="font-size:24px;margin-bottom:16px;">Industries Served</h2>
        <div class="industries-split-box">
          <div>
            <ul class="check-list">
              ${service.industriesServed.map((ind) => `<li>${iconSvg("briefcase", 17)}<span>${escapeHtml(ind)}</span></li>`).join("")}
            </ul>
            <div class="mt-24">
              <a href="/industries/" class="card-link-arrow">Explore All Industry Solutions ${iconSvg("arrow", 16)}</a>
            </div>
          </div>
          <div class="feature-photo-thumb" style="aspect-ratio:4/5;">
            ${renderResponsiveImage({
              src: service.industriesImage || "/public/images/blog/blog-business-website-sm.webp",
              alt: service.industriesImageAlt || `Industries served by ${service.name}`,
              width: 640,
              height: 400,
              sizes: "(max-width: 599px) 100vw, 220px"
            })}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 8. Development Process -->
  <section class="section section-navy">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Execution</span>
        <h2 class="section-title">How We Deliver ${escapeHtml(service.name)}</h2>
      </div>
      <div class="process-split">
        <div class="timeline">
          ${PROCESS_STEPS.map(
            (st) => `
            <div class="timeline-step">
              <div class="timeline-num">${st.step}</div>
              <div><h3>${escapeHtml(st.title)}</h3><p>${escapeHtml(st.description)}</p></div>
            </div>`
          ).join("")}
        </div>
        <div class="process-side-photo">
          ${renderResponsiveImage({
            src: "/public/images/process/faq-consultant-laptop.webp",
            srcSm: "/public/images/process/faq-consultant-laptop-sm.webp",
            alt: "Software engineer reviewing project implementation on laptop",
            width: 960,
            height: 720,
            sizes: "(max-width: 1099px) 100vw, 380px"
          })}
        </div>
      </div>
    </div>
  </section>

  <!-- 9. Service FAQs -->
  <section class="section section-bg">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Questions</span>
        <h2 class="section-title">${escapeHtml(service.name)} FAQs</h2>
      </div>
      <div class="faq-split">
        <div class="faq-photo-card">
          ${renderResponsiveImage({
            src: "/public/images/process/developer-laptop-plant.webp",
            srcSm: "/public/images/process/developer-laptop-plant-sm.webp",
            alt: "Technology specialist answering service questions",
            width: 960,
            height: 720,
            sizes: "(max-width: 959px) 100vw, 420px"
          })}
          <div style="padding:18px;">
            <h3 style="font-size:17.5px;margin-bottom:6px;">Need a Custom Scope?</h3>
            <p style="font-size:14px;color:var(--text-muted);margin-bottom:12px;">Talk to our team about ${escapeHtml(service.name)} pricing and delivery timeline.</p>
            <a href="${waLink(`Hi Shalom Digital Solutions, I have a question about ${service.name}.`)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
              ${iconSvg("whatsapp", 16)} Chat on WhatsApp
            </a>
          </div>
        </div>
        <div>
          ${renderFaqAccordion(service.faqs, `svc-${service.slug}`)}
        </div>
      </div>
    </div>
  </section>

  <!-- 10. Related Services -->
  <section class="section section-white">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Explore More</span>
        <h2 class="section-title">Related Services</h2>
      </div>
      <div class="grid grid-4">
        ${relatedServices
          .map(
            (rel) => `
          <article class="card">
            <div class="card-media">
              ${renderResponsiveImage({
                src: rel.image,
                srcSm: rel.imageSm,
                alt: rel.imageAlt,
                width: 1200,
                height: 750,
                sizes: "(max-width: 639px) 100vw, 290px"
              })}
            </div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
              <div class="icon-box" style="width:36px;height:36px;margin-bottom:0;">${iconSvg(rel.icon, 18)}</div>
              <h3 class="card-title" style="font-size:17px;margin-bottom:0;">${escapeHtml(rel.name)}</h3>
            </div>
            <p class="card-desc" style="font-size:14px;">${escapeHtml(rel.shortDescription)}</p>
            <a href="${rel.url}" class="card-link-arrow">Explore ${iconSvg("arrow", 15)}</a>
          </article>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- 11. Get a Free Quote CTA -->
  ${renderCtaBanner(service.name, service.ctaImage, service.ctaImageSm)}
  `;

  return renderPage({
    title: service.metaTitle,
    description: service.metaDescription,
    canonicalPath: service.url,
    ogImagePath: service.image,
    ogImageAlt: service.imageAlt,
    schemas: [breadcrumbSchema(crumbs), serviceSchema, faqSchema],
    activePath: service.url,
    content
  });
}

export function buildIndustriesOverviewPage() {
  const crumbs = [{ label: "Home", url: "/" }, { label: "Industries", url: "/industries/" }];
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Industry Software & Digital Solutions in Hyderabad",
    description: "Industry-specific software, websites, and mobile apps for hospitals, schools, colleges, real estate, retail, restaurants, and manufacturing.",
    url: `${SITE.domain}/industries/`
  };
  const content = `
  <section class="page-hero">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <h1>Industries We Serve</h1>
      <p>Tailored software modules, websites, and mobile applications designed around real operational requirements across eight major sectors.</p>
    </div>
  </section>
  <section class="section section-bg">
    <div class="container">
      <div class="grid grid-4">
        ${INDUSTRIES.map(
          (ind) => `
          <article class="card">
            <div class="card-media">
              ${renderResponsiveImage({
                src: ind.image,
                srcSm: ind.imageSm,
                alt: ind.imageAlt,
                width: 1200,
                height: 750,
                sizes: "(max-width: 639px) 100vw, 300px"
              })}
            </div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
              <div class="icon-box" style="width:38px;height:38px;margin-bottom:0;">${iconSvg(ind.icon, 19)}</div>
              <h2 class="card-title" style="font-size:19px;margin-bottom:0;">${escapeHtml(ind.name)}</h2>
            </div>
            <p class="card-desc" style="font-size:14px;">${escapeHtml(ind.shortDescription)}</p>
            <ul class="module-list">
              ${ind.modules.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}
            </ul>
            <a href="${ind.url}" class="card-link-arrow">View Solution Details ${iconSvg("arrow", 16)}</a>
          </article>`
        ).join("")}
      </div>
    </div>
  </section>
  ${renderCtaBanner()}`;

  return renderPage({
    title: "Industry Software & Digital Solutions in Hyderabad | Shalom Digital Solutions",
    description: "Discover industry-specific websites, mobile apps, and CRM/ERP management software in Hyderabad for hospitals, schools, colleges, real estate, retail, restaurants, and manufacturing.",
    canonicalPath: "/industries/",
    ogImagePath: "/public/images/industries/business/general-business-office.webp",
    ogImageAlt: "Industry-specific software and digital solutions in Hyderabad",
    schemas: [breadcrumbSchema(crumbs), collectionSchema],
    activePath: "/industries/",
    content
  });
}

export function buildIndustryDetailPage(ind) {
  const crumbs = [
    { label: "Home", url: "/" },
    { label: "Industries", url: "/industries/" },
    { label: ind.name, url: ind.url }
  ];
  const otherIndustries = INDUSTRIES.filter((i) => i.slug !== ind.slug).slice(0, 4);
  const industryServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: ind.serviceType || ind.fullName,
    serviceType: ind.serviceType || ind.fullName,
    description: ind.metaDescription,
    areaServed: [
      { "@type": "City", name: SITE.locationCity },
      { "@type": "State", name: SITE.locationRegion },
      { "@type": "Country", name: SITE.locationCountry }
    ],
    provider: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.domain
    },
    url: `${SITE.domain}${ind.url}`
  };

  const content = `
  <section class="hero hero-blended">
    <div class="hero-bg-media" aria-hidden="true">
      ${renderResponsiveImage({
        src: ind.image,
        srcSm: ind.imageSm,
        alt: ind.imageAlt,
        width: 1200,
        height: 750,
        eager: true,
        sizes: "(max-width: 959px) 100vw, 960px"
      })}
    </div>
    <div class="container">
      <div class="hero-blended-inner">
        ${renderBreadcrumbs(crumbs)}
        <span class="eyebrow">Industry Solution &bull; ${escapeHtml(ind.name)}</span>
        <h1 class="hero-title" style="font-size:clamp(30px,4.2vw,46px);">${escapeHtml(ind.fullName)}</h1>
        <p class="hero-desc">${escapeHtml(ind.shortDescription)}</p>
        <div class="btn-group">
          <a href="/contact/?service=${encodeURIComponent("Software Development")}" class="btn btn-primary btn-lg">Request a Custom Demo</a>
          <a href="${waLink(`Hi Shalom Digital Solutions, I am interested in digital solutions for ${ind.name}.`)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary-dark btn-lg">
            ${iconSvg("whatsapp", 18)} Chat on WhatsApp
          </a>
        </div>
        <div class="hero-mobile-photo">
          <div class="page-hero-media">
            ${renderResponsiveImage({
              src: ind.image,
              srcSm: ind.imageSm,
              alt: ind.imageAlt,
              width: 1200,
              height: 750,
              eager: true,
              sizes: "(max-width: 959px) 100vw, 560px"
            })}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-white">
    <div class="container grid grid-2">
      <div class="pillar-card">
        <span class="eyebrow">Pain Points</span>
        <h2 style="font-size:26px;margin-bottom:16px;">Industry Challenges</h2>
        <div class="challenges-split">
          <ul class="check-list">
            ${ind.challenges.map((c) => `<li>${iconSvg("sliders", 18)}<span>${escapeHtml(c)}</span></li>`).join("")}
          </ul>
          <div class="challenges-photo">
            ${renderResponsiveImage({
              src: ind.challengeImage,
              alt: ind.challengeImageAlt,
              width: 640,
              height: 400,
              sizes: "(max-width: 599px) 100vw, 200px"
            })}
          </div>
        </div>
      </div>
      <div class="card">
        <span class="eyebrow">Proposed Digital Solution</span>
        <h2 style="font-size:26px;margin-bottom:14px;">How Shalom Digital Solutions Helps</h2>
        <p style="color:var(--text-muted);font-size:15.5px;margin-bottom:20px;">${escapeHtml(ind.solutionOverview)}</p>
        <h3 style="font-size:16.5px;margin-bottom:12px;">Core Software Modules</h3>
        <div class="module-pill-grid">
          ${ind.modules
            .map(
              (m) => `
            <div class="module-pill-item">
              <span class="module-pill-icon">${iconSvg(ind.icon, 15)}</span>
              <span>${escapeHtml(m)}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>
    </div>
  </section>

  <section class="section section-bg">
    <div class="container grid grid-2">
      <div class="card">
        <span class="eyebrow">Capabilities</span>
        <h2 style="font-size:24px;margin-bottom:16px;">Detailed Features</h2>
        <ul class="check-list">
          ${ind.features.map((f) => `<li>${iconSvg("check", 18)}<span>${escapeHtml(f)}</span></li>`).join("")}
        </ul>
        <div class="industry-media-box">
          ${renderUiMockup(ind.mockupKey, ind.fullName)}
        </div>
      </div>
      <div class="card" style="background:var(--navy);color:var(--white);border-color:transparent;">
        <span class="eyebrow">Outcomes</span>
        <h2 style="font-size:24px;margin-bottom:16px;color:var(--white);">Business Benefits</h2>
        <ul class="check-list" style="color:#E2E8F0;">
          ${ind.benefits.map((b) => `<li>${iconSvg("check", 18)}<span>${escapeHtml(b)}</span></li>`).join("")}
        </ul>
        <div class="industry-media-box">
          ${renderResponsiveImage({
            src: ind.benefitImage,
            alt: ind.benefitImageAlt,
            width: 640,
            height: 400,
            sizes: "(max-width: 767px) 100vw, 520px"
          })}
        </div>
      </div>
    </div>
  </section>

  <section class="section section-white">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">More Sectors</span>
        <h2 class="section-title">Explore Other Industry Solutions</h2>
      </div>
      <div class="grid grid-4">
        ${otherIndustries
          .map(
            (o) => `
          <article class="card">
            <div class="card-media">
              ${renderResponsiveImage({
                src: o.cardImage || o.image,
                srcSm: o.cardImageSm || o.imageSm,
                alt: o.imageAlt,
                width: 960,
                height: 600,
                sizes: "(max-width: 639px) 100vw, 290px"
              })}
            </div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
              <div class="icon-box" style="width:36px;height:36px;margin-bottom:0;">${iconSvg(o.icon, 18)}</div>
              <h3 class="card-title" style="font-size:17px;margin-bottom:0;">${escapeHtml(o.name)}</h3>
            </div>
            <p class="card-desc" style="font-size:14px;">${escapeHtml(o.shortDescription)}</p>
            <a href="${o.url}" class="card-link-arrow">Explore ${iconSvg("arrow", 15)}</a>
          </article>`
          )
          .join("")}
      </div>
    </div>
  </section>

  ${renderCtaBanner(`${ind.name} Digital Solution`, ind.ctaImage, ind.ctaImageSm)}`;

  return renderPage({
    title: ind.metaTitle,
    description: ind.metaDescription,
    canonicalPath: ind.url,
    ogImagePath: ind.image,
    ogImageAlt: ind.imageAlt,
    schemas: [breadcrumbSchema(crumbs), industryServiceSchema],
    activePath: ind.url,
    content
  });
}

export function buildPortfolioPage() {
  const crumbs = [{ label: "Home", url: "/" }, { label: "Portfolio", url: "/portfolio/" }];
  const portfolioCollectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Portfolio & Solution Showcase",
    description: "Interactive architectural concept projects by Shalom Digital Solutions in Hyderabad.",
    url: `${SITE.domain}/portfolio/`
  };
  const content = `
  <section class="hero hero-blended">
    <div class="hero-bg-media" aria-hidden="true">
      ${renderResponsiveImage({
        src: "/public/images/about/about-software-team.webp",
        srcSm: "/public/images/about/about-software-team-sm.webp",
        alt: "Developers showcasing digital solutions on laptop",
        width: 1200,
        height: 750,
        eager: true,
        sizes: "(max-width: 959px) 100vw, 960px"
      })}
    </div>
    <div class="container">
      <div class="hero-blended-inner">
        ${renderBreadcrumbs(crumbs)}
        <span class="eyebrow">Portfolio &amp; Blueprints</span>
        <h1 class="hero-title" style="font-size:clamp(30px,4.2vw,46px);">Portfolio &amp; Solution Showcase</h1>
        <p class="hero-desc">Sample architectural concepts across websites, mobile applications, CRM/ERP software, e-commerce, and digital marketing.</p>
        <div class="btn-group">
          <a href="/contact/?service=${encodeURIComponent("Website Development")}" class="btn btn-primary btn-lg">Request a Custom Demo</a>
          <a href="${waLink("Hi Shalom Digital Solutions, I would like a live demo walkthrough of your solutions.")}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary-dark btn-lg">
            ${iconSvg("whatsapp", 18)} Chat on WhatsApp
          </a>
        </div>
        <div class="hero-mobile-photo">
          <div class="page-hero-media">
            ${renderResponsiveImage({
              src: "/public/images/about/about-software-team.webp",
              srcSm: "/public/images/about/about-software-team-sm.webp",
              alt: "Developers showcasing digital solutions on laptop",
              width: 1200,
              height: 750,
              eager: true,
              sizes: "(max-width: 959px) 100vw, 560px"
            })}
          </div>
        </div>
      </div>
    </div>
  </section>
  <section class="section section-white">
    <div class="container">
      <div class="notice-banner" role="note">
        <span style="color:var(--green-dark);flex-shrink:0;">${iconSvg("layers", 20)}</span>
        <div><strong>Sample / Demo Showcase Notice:</strong> Each card below represents an interactive architecture concept created to illustrate capabilities. No demo item is presented as a completed customer project. Contact us to schedule a live walkthrough tailored to your business.</div>
      </div>
      <div class="filter-bar" role="group" aria-label="Filter portfolio by category">
        ${PORTFOLIO_CATEGORIES.map(
          (cat, i) => `<button type="button" class="filter-btn${i === 0 ? " active" : ""}" data-filter="${cat.id}" aria-pressed="${i === 0 ? "true" : "false"}">${escapeHtml(cat.label)}</button>`
        ).join("")}
      </div>
      <div class="grid grid-3">
        ${PORTFOLIO_ITEMS.map(
          (item) => `
          <article class="portfolio-card" data-category="${item.category}">
            <div class="portfolio-thumb portfolio-thumb-device">
              ${renderPortfolioDeviceMockup(item)}
            </div>
            <div class="portfolio-body">
              <span class="portfolio-badge-inline">${escapeHtml(item.badge)}</span>
              <div class="portfolio-category">${escapeHtml(item.categoryLabel)}</div>
              <h2 class="card-title" style="font-size:19px;">${escapeHtml(item.name)}</h2>
              <p style="font-size:14.5px;color:var(--text-muted);">${escapeHtml(item.description)}</p>
              <div class="tech-stack">
                ${item.technologies.map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
              </div>
              <div style="margin-top:auto;">
                <a href="/contact/?service=${encodeURIComponent(item.categoryLabel)}" class="btn btn-primary btn-sm">Request Demo Walkthrough ${iconSvg("arrow", 15)}</a>
              </div>
            </div>
          </article>`
        ).join("")}
      </div>
    </div>
  </section>
  ${renderCtaBanner()}`;

  return renderPage({
    title: "Portfolio & Solution Showcase | Websites, Apps & Software | Shalom Digital Solutions",
    description: "Explore interactive concept projects by Shalom Digital Solutions in Hyderabad across corporate websites, e-commerce, Android/iOS mobile apps, CRM, ERP, and industry portals.",
    canonicalPath: "/portfolio/",
    ogImagePath: "/public/images/about/about-software-team.webp",
    ogImageAlt: "Shalom Digital Solutions portfolio concept showcase",
    schemas: [breadcrumbSchema(crumbs), portfolioCollectionSchema],
    activePath: "/portfolio/",
    content
  });
}

export function buildBlogIndexPage() {
  const crumbs = [{ label: "Home", url: "/" }, { label: "Blog", url: "/blog/" }];
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Shalom Digital Solutions Blog & Digital Insights",
    description: "Practical articles from Hyderabad on websites, mobile apps, Google SEO, CRM vs ERP, and business automation.",
    url: `${SITE.domain}/blog/`
  };
  const content = `
  <section class="page-hero">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <h1>Blog &amp; Digital Insights</h1>
      <p>Practical articles covering website strategy, mobile applications, Google SEO, CRM vs ERP, business automation, and software selection.</p>
    </div>
  </section>
  <section class="section section-bg">
    <div class="container">
      <div class="grid grid-3">
        ${BLOG_POSTS.map(
          (post, idx) => `
          <article class="blog-card">
            <div class="blog-cover">
              ${renderResponsiveImage({
                src: post.image,
                srcSm: post.imageSm,
                alt: post.imageAlt,
                width: 1200,
                height: 675,
                sizes: "(max-width: 767px) 100vw, 380px"
              })}
            </div>
            <div class="blog-body">
              <div class="blog-meta">
                <span>${escapeHtml(post.dateDisplay)}</span>
                <span>&bull;</span>
                <span>${escapeHtml(post.author)}</span>
              </div>
              <h2 class="card-title" style="font-size:19px;"><a href="${post.url}">${escapeHtml(post.title)}</a></h2>
              <p class="card-desc">${escapeHtml(post.excerpt)}</p>
              <a href="${post.url}" class="card-link-arrow">Read Full Article ${iconSvg("arrow", 16)}</a>
            </div>
          </article>`
        ).join("")}
      </div>
    </div>
  </section>
  ${renderCtaBanner()}`;

  return renderPage({
    title: "Technology & Google SEO Blog | Shalom Digital Solutions Hyderabad",
    description: "Practical guides from Shalom Digital Solutions in Hyderabad on business websites, Android & iOS apps, Google SEO, CRM vs ERP, business automation, and choosing software.",
    canonicalPath: "/blog/",
    ogImagePath: "/public/images/blog/blog-google-seo.webp",
    ogImageAlt: "Shalom Digital Solutions technology and Google SEO blog",
    schemas: [breadcrumbSchema(crumbs), blogSchema],
    activePath: "/blog/",
    content
  });
}

export function buildBlogArticlePage(post, index) {
  const crumbs = [
    { label: "Home", url: "/" },
    { label: "Blog", url: "/blog/" },
    { label: post.title, url: post.url }
  ];
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: [`${SITE.domain}${post.image}`],
    datePublished: post.date,
    dateModified: post.dateModified || post.date,
    articleSection: post.category,
    keywords: Array.isArray(post.keywords) ? post.keywords.join(", ") : post.category,
    author: { "@type": "Organization", name: post.author, url: SITE.domain },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: { "@type": "ImageObject", url: `${SITE.domain}${SITE.logoOriginalPath}` }
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE.domain}${post.url}`
    }
  };

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  const content = `
  <section class="page-hero">
    <div class="container article-container">
      ${renderBreadcrumbs(crumbs)}
      <span class="eyebrow">${escapeHtml(post.category)} &bull; ${escapeHtml(post.readTime)}</span>
      <h1>${escapeHtml(post.title)}</h1>
      <p style="font-size:15px;color:#CBD5E1;">Published ${escapeHtml(post.dateDisplay)} &bull; By ${escapeHtml(post.author)}</p>
    </div>
  </section>

  <section class="section section-bg">
    <div class="container article-container">
      <article class="article-content">
        <div style="border-radius:12px;overflow:hidden;margin-bottom:28px;background:var(--navy-dark);aspect-ratio:16/9;">
          ${renderResponsiveImage({
            src: post.image,
            srcSm: post.imageSm,
            alt: post.imageAlt,
            width: 1200,
            height: 675,
            eager: true,
            sizes: "(max-width: 820px) 100vw, 760px"
          })}
        </div>
        <p style="font-size:18px;font-weight:500;color:var(--navy);">${escapeHtml(post.excerpt)}</p>
        ${post.sections
          .map(
            (sec) => `
          <h2>${escapeHtml(sec.heading)}</h2>
          ${(sec.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
          ${sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
        `
          )
          .join("")}
        ${
          Array.isArray(post.relatedLinks) && post.relatedLinks.length
            ? `
        <div style="margin-top:28px;padding:18px 20px;border-radius:10px;background:var(--bg-soft);border:1px solid var(--border);">
          <div style="font-family:var(--font-heading);font-weight:700;font-size:15px;color:var(--navy);margin-bottom:10px;">Related Shalom Digital Solutions Services</div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            ${post.relatedLinks.map((lnk) => `<a href="${lnk.url}" class="btn btn-outline btn-sm">${escapeHtml(lnk.label)}</a>`).join("")}
          </div>
        </div>`
            : ""
        }
        <div style="margin-top:34px;padding-top:24px;border-top:1px solid var(--border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">
          <a href="/blog/" class="btn btn-outline btn-sm">&larr; Back to All Articles</a>
          <a href="/contact/" class="btn btn-primary btn-sm">Discuss Your Project</a>
        </div>
      </article>

      <div class="mt-32">
        <h2 style="font-size:24px;margin-bottom:18px;">More Insights</h2>
        <div class="grid grid-3">
          ${related
            .map(
              (r) => `
            <article class="card">
              <div class="blog-meta"><span>${escapeHtml(r.category)}</span></div>
              <h3 style="font-size:16.5px;margin-bottom:10px;"><a href="${r.url}">${escapeHtml(r.title)}</a></h3>
              <a href="${r.url}" class="card-link-arrow">Read More ${iconSvg("arrow", 15)}</a>
            </article>`
            )
            .join("")}
        </div>
      </div>
    </div>
  </section>
  ${renderCtaBanner()}`;

  return renderPage({
    title: post.metaTitle,
    description: post.metaDescription,
    canonicalPath: post.url,
    ogType: "article",
    ogImagePath: post.image,
    ogImageAlt: post.imageAlt,
    schemas: [breadcrumbSchema(crumbs), articleSchema],
    activePath: "/blog/",
    content
  });
}

export function buildContactPage() {
  const crumbs = [{ label: "Home", url: "/" }, { label: "Contact Us", url: "/contact/" }];
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Shalom Digital Solutions Hyderabad",
    description: "Request a free quote for website development, mobile apps, CRM/ERP software, or Google SEO in Hyderabad.",
    url: `${SITE.domain}/contact/`
  };
  const content = `
  <section class="page-hero">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <h1>Contact Shalom Digital Solutions</h1>
      <p>Tell us about your website, mobile app, custom software, or digital marketing goals to receive a clear quotation.</p>
    </div>
  </section>

  <section class="section section-bg">
    <div class="container contact-grid">
      <div class="form-card">
        <h2 style="font-size:26px;margin-bottom:8px;">Request a Free Quote</h2>
        <p style="color:var(--text-muted);margin-bottom:24px;">Fill out the form below and our team will respond promptly.</p>
        ${renderContactFormBlock("contact")}
      </div>

      <aside style="display:flex;flex-direction:column;gap:20px;">
        <div class="card" style="background:var(--navy);color:var(--white);border-color:transparent;">
          <span class="eyebrow">Direct Support</span>
          <h3 style="color:var(--white);font-size:22px;margin-bottom:12px;">Connect Directly on WhatsApp</h3>
          <p style="color:#CBD5E1;font-size:15px;margin-bottom:14px;">Serving businesses across ${escapeHtml(SITE.locationDisplay)}. Reach our verified business WhatsApp or phone line directly.</p>
          <p style="font-size:17px;font-weight:700;color:var(--green);margin-bottom:6px;">WhatsApp: ${SITE.whatsappDisplay}</p>
          <p style="font-size:15px;margin-bottom:18px;"><a href="tel:+${SITE.whatsappNumber}" style="color:#E2E8F0;text-decoration:underline;">Call: ${SITE.whatsappDisplay}</a></p>
          <a href="${waLink("Hi Shalom Digital Solutions, I want to discuss a project for my business.")}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            ${iconSvg("whatsapp", 18)} Chat on WhatsApp Now
          </a>
        </div>

        <div class="card">
          <h3 style="font-size:19px;margin-bottom:12px;">What Happens Next?</h3>
          <ul class="check-list" style="font-size:14.5px;color:var(--text-muted);">
            <li>${iconSvg("check", 17)}<span>We review your requirements and clarify key workflows.</span></li>
            <li>${iconSvg("check", 17)}<span>We recommend an appropriate technical scope and timeline.</span></li>
            <li>${iconSvg("check", 17)}<span>You receive an itemized quotation with no obligation.</span></li>
          </ul>
        </div>
      </aside>
    </div>
  </section>`;

  return renderPage({
    title: "Contact Shalom Digital Solutions Hyderabad | Request a Free Quote",
    description: "Contact Shalom Digital Solutions in Hyderabad for website development, mobile apps, CRM/ERP software, or Google SEO. Call, WhatsApp +91 9177299362, or request a quote.",
    canonicalPath: "/contact/",
    ogImagePath: "/public/images/process/support-specialist.webp",
    ogImageAlt: "Contact Shalom Digital Solutions in Hyderabad for project enquiries",
    schemas: [breadcrumbSchema(crumbs), contactPageSchema],
    activePath: "/contact/",
    content
  });
}

export function build404Page() {
  const content = `
  <section class="page-hero">
    <div class="container">
      <span class="eyebrow">Error 404</span>
      <h1>Page Not Found</h1>
      <p>The page you are looking for may have moved or no longer exists. Explore our core services below or contact our team on WhatsApp.</p>
      <div class="btn-group" style="margin-top:24px;">
        <a href="/" class="btn btn-primary btn-lg">Back to Homepage</a>
        <a href="/services/" class="btn btn-secondary-dark btn-lg">Explore Services</a>
      </div>
    </div>
  </section>
  <section class="section section-white">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Helpful Destinations</span>
        <h2 class="section-title">Popular Pages on Shalom Digital Solutions</h2>
      </div>
      <div class="grid grid-3">
        <article class="card">
          <h3 class="card-title">Website &amp; App Development</h3>
          <p class="card-desc">Corporate websites, e-commerce platforms, Android &amp; iOS apps, and custom CRM/ERP software.</p>
          <a href="/services/" class="card-link-arrow">All Services ${iconSvg("arrow", 15)}</a>
        </article>
        <article class="card">
          <h3 class="card-title">Industry Software Solutions</h3>
          <p class="card-desc">Software for hospitals, schools, colleges, real estate, retail billing, restaurants, and manufacturing.</p>
          <a href="/industries/" class="card-link-arrow">All Industries ${iconSvg("arrow", 15)}</a>
        </article>
        <article class="card">
          <h3 class="card-title">Contact Our Team</h3>
          <p class="card-desc">Discuss your project requirements directly via WhatsApp (${SITE.whatsappDisplay}) or request a free quote.</p>
          <a href="/contact/" class="card-link-arrow">Get a Free Quote ${iconSvg("arrow", 15)}</a>
        </article>
      </div>
    </div>
  </section>`;

  return renderPage({
    title: "Page Not Found (404) | Shalom Digital Solutions",
    description: "The requested page could not be found on Shalom Digital Solutions. Browse our website, mobile app, software, and SEO services or contact us.",
    canonicalPath: "",
    robotsContent: "noindex, follow",
    activePath: "/404.html",
    content
  });
}

export function buildLegalPage({ title, path, description, sections }) {
  const crumbs = [{ label: "Home", url: "/" }, { label: title, url: path }];
  const content = `
  <section class="page-hero">
    <div class="container article-container">
      ${renderBreadcrumbs(crumbs)}
      <h1>${escapeHtml(title)}</h1>
      <p>${escapeHtml(description)}</p>
    </div>
  </section>
  <section class="section section-bg">
    <div class="container article-container">
      <div class="article-content">
        <p><strong>Effective Date:</strong> ${SITE.year}</p>
        ${sections
          .map(
            (sec) => `
          <h2>${escapeHtml(sec.heading)}</h2>
          <p>${escapeHtml(sec.body)}</p>`
          )
          .join("")}
      </div>
    </div>
  </section>`;

  return renderPage({
    title: `${title} | Shalom Digital Solutions`,
    description,
    canonicalPath: path,
    schemas: [breadcrumbSchema(crumbs)],
    activePath: path,
    content
  });
}
