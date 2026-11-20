/* ==========================================================================
   Main Application Controller
   ========================================================================== */

(function (global) {
  "use strict";

  const {
    DRIVE_PORTFOLIO_URL,
    heroSlides,
    services,
    pricingPlans,
    portfolioCategories,
    portfolioItems,
    testimonials,
    blogPosts
  } = global.PortfolioData;

  const { getIcon, escapeHtml, showToast, openModal, closeModal } =
    global.PortfolioUI;

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderAndNav();
    initHeroSlider();
    initServicesSection();
    initPricingSection();
    initPortfolioSection();
    initTestimonialsSection();
    initBlogSection();
    initContactSection();
    initModalEvents();
    setFooterYear();
  });

  /* 1. Sticky Header, Mobile Drawer & Active Link Highlighting */
  function initHeaderAndNav() {
    const header = document.getElementById("site-header");
    const navToggle = document.getElementById("nav-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    const allNavLinks = document.querySelectorAll(".nav-link, .mobile-nav__link");

    const onScroll = () => {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const setMobileOpen = (open) => {
      if (!navToggle || !mobileNav) return;
      navToggle.setAttribute("aria-expanded", String(open));
      mobileNav.classList.toggle("is-open", open);
      mobileNav.setAttribute("aria-hidden", String(!open));
    };

    if (navToggle && mobileNav) {
      navToggle.addEventListener("click", () => {
        const isOpen = navToggle.getAttribute("aria-expanded") === "true";
        setMobileOpen(!isOpen);
      });

      mobileNav.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
          setMobileOpen(false);
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && mobileNav.classList.contains("is-open")) {
          setMobileOpen(false);
          navToggle.focus();
        }
      });
    }

    const sections = document.querySelectorAll("main section[id]");
    if ("IntersectionObserver" in window && sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            allNavLinks.forEach((link) => {
              const matches = link.getAttribute("href") === `#${id}`;
              link.classList.toggle("is-active", matches);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((section) => observer.observe(section));
    }
  }

  /* 2. Hero Focus Slider */
  function initHeroSlider() {
    const labelEl = document.getElementById("hero-slide-label");
    const titleEl = document.getElementById("hero-slide-title");
    const descEl = document.getElementById("hero-slide-desc");
    const dotsEl = document.getElementById("hero-slider-dots");
    const prevBtn = document.getElementById("hero-prev");
    const nextBtn = document.getElementById("hero-next");

    if (!labelEl || !titleEl || !descEl || !dotsEl) return;

    let current = 0;

    const renderSlide = (index) => {
      current = (index + heroSlides.length) % heroSlides.length;
      const slide = heroSlides[current];
      labelEl.textContent = slide.label;
      titleEl.textContent = slide.title;
      descEl.textContent = slide.description;

      dotsEl.innerHTML = heroSlides
        .map(
          (_, idx) =>
            `<button type="button" class="slider-dot ${
              idx === current ? "is-active" : ""
            }" aria-label="Go to highlight ${idx + 1}" data-slide="${idx}"></button>`
        )
        .join("");
    };

    dotsEl.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-slide]");
      if (!btn) return;
      renderSlide(Number(btn.dataset.slide));
    });

    if (prevBtn) prevBtn.addEventListener("click", () => renderSlide(current - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => renderSlide(current + 1));

    renderSlide(0);
  }

  /* 4. Services Grid & Category Tabs */
  function initServicesSection() {
    const grid = document.getElementById("services-grid");
    const tabs = document.getElementById("service-tabs");
    if (!grid) return;

    let activeFilter = "all";

    const renderServices = () => {
      const list =
        activeFilter === "all"
          ? services
          : services.filter((item) => item.category === activeFilter);

      grid.innerHTML = list
        .map(
          (service) => `
          <article class="service-card">
            <div class="service-card__icon" aria-hidden="true">
              ${getIcon(service.icon)}
            </div>
            <h3 class="service-card__title">${escapeHtml(service.title)}</h3>
            <p class="service-card__desc">${escapeHtml(service.description)}</p>
          </article>
        `
        )
        .join("");
    };

    if (tabs) {
      tabs.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-service-filter]");
        if (!btn) return;
        activeFilter = btn.dataset.serviceFilter;
        tabs.querySelectorAll(".filter-tab").forEach((tab) => {
          tab.classList.toggle("is-active", tab === btn);
        });
        renderServices();
      });
    }

    renderServices();
  }

  /* 5. Pricing Section */
  function initPricingSection() {
    const grid = document.getElementById("pricing-grid");
    const serviceSelect = document.getElementById("contact-service");
    if (!grid) return;

    grid.innerHTML = pricingPlans
      .map(
        (plan) => `
        <article class="pricing-card ${
          plan.featured ? "pricing-card--featured" : ""
        }">
          ${
            plan.badge
              ? `<span class="pricing-card__badge">${escapeHtml(plan.badge)}</span>`
              : ""
          }
          <h3 class="pricing-card__title">${escapeHtml(plan.name)}</h3>
          <div>
            <span class="pricing-card__price">${escapeHtml(plan.price)}</span>
            <span class="pricing-card__period">${escapeHtml(plan.period)}</span>
          </div>
          <p class="pricing-card__desc">${escapeHtml(plan.description)}</p>
          <ul class="pricing-card__features">
            ${plan.features
              .map(
                (feat) => `
                <li>
                  ${getIcon("check")}
                  <span>${escapeHtml(feat)}</span>
                </li>
              `
              )
              .join("")}
          </ul>
          <a
            href="#contact"
            class="btn ${plan.featured ? "btn--primary" : "btn--secondary"}"
            data-select-plan="${escapeHtml(plan.name)}"
          >
            Choose ${escapeHtml(plan.name)}
          </a>
        </article>
      `
      )
      .join("");

    grid.addEventListener("click", (event) => {
      const link = event.target.closest("[data-select-plan]");
      if (!link || !serviceSelect) return;
      const planName = link.dataset.selectPlan;
      const matchingOption = Array.from(serviceSelect.options).find(
        (opt) => opt.value === planName
      );
      if (matchingOption) {
        serviceSelect.value = planName;
      }
      showToast(`Selected "${planName}" — complete the form below.`);
    });
  }

  /* 6. Portfolio Filter & Case Study Modal */
  function initPortfolioSection() {
    const filtersEl = document.getElementById("portfolio-filters");
    const gridEl = document.getElementById("portfolio-grid");
    const driveLinkEl = document.getElementById("portfolio-drive-link");
    if (!filtersEl || !gridEl) return;

    if (driveLinkEl) {
      driveLinkEl.href = DRIVE_PORTFOLIO_URL;
    }

    let activeCategory = "All";

    const renderFilters = () => {
      filtersEl.innerHTML = portfolioCategories
        .map(
          (cat) => `
          <button
            type="button"
            class="filter-tab ${cat === activeCategory ? "is-active" : ""}"
            data-portfolio-cat="${escapeHtml(cat)}"
          >
            ${escapeHtml(cat)}
          </button>
        `
        )
        .join("");
    };

    const renderCards = () => {
      const filtered =
        activeCategory === "All"
          ? portfolioItems
          : portfolioItems.filter((item) => item.category === activeCategory);

      gridEl.innerHTML = filtered
        .map(
          (item) => `
          <article class="portfolio-card">
            <div class="portfolio-card__meta">
              <span class="portfolio-card__tag">${escapeHtml(item.category)}</span>
              <span class="portfolio-card__metric">${escapeHtml(item.metric)}</span>
            </div>
            <h3 class="portfolio-card__title">${escapeHtml(item.title)}</h3>
            <p class="portfolio-card__summary">${escapeHtml(item.summary)}</p>
            <button
              type="button"
              class="btn btn--ghost portfolio-card__btn"
              data-case-id="${escapeHtml(item.id)}"
            >
              View Case Study
            </button>
          </article>
        `
        )
        .join("");
    };

    filtersEl.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-portfolio-cat]");
      if (!btn) return;
      activeCategory = btn.dataset.portfolioCat;
      renderFilters();
      renderCards();
    });

    gridEl.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-case-id]");
      if (!btn) return;
      const item = portfolioItems.find((p) => p.id === btn.dataset.caseId);
      if (!item) return;

      const bodyHtml = `
        <div class="modal-detail-list">
          <div class="modal-detail-block">
            <h4>Key Result</h4>
            <p><strong>${escapeHtml(item.metric)}</strong> — ${escapeHtml(item.results)}</p>
          </div>
          <div class="modal-detail-block">
            <h4>Challenge</h4>
            <p>${escapeHtml(item.challenge)}</p>
          </div>
          <div class="modal-detail-block">
            <h4>Strategy &amp; Execution</h4>
            <p>${escapeHtml(item.strategy)}</p>
          </div>
          <div>
            <a
              href="${escapeHtml(DRIVE_PORTFOLIO_URL)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--primary"
            >
              Open Proof Documents in Google Drive
            </a>
          </div>
        </div>
      `;
      openModal(item.title, item.category, bodyHtml);
    });

    renderFilters();
    renderCards();
  }

  /* 7. Testimonials Carousel */
  function initTestimonialsSection() {
    const cardEl = document.getElementById("testimonial-card");
    const dotsEl = document.getElementById("testimonial-dots");
    const prevBtn = document.getElementById("testimonial-prev");
    const nextBtn = document.getElementById("testimonial-next");
    if (!cardEl || !dotsEl) return;

    let current = 0;

    const renderTestimonial = (index) => {
      current = (index + testimonials.length) % testimonials.length;
      const item = testimonials[current];

      cardEl.innerHTML = `
        <div class="testimonial-card__stars" aria-label="5 out of 5 stars">
          ★★★★★
        </div>
        <blockquote class="testimonial-card__quote">
          “${escapeHtml(item.quote)}”
        </blockquote>
        <div class="testimonial-card__footer">
          <div>
            <div class="testimonial-card__author">${escapeHtml(item.author)}</div>
            <div class="testimonial-card__role">${escapeHtml(item.role)}</div>
          </div>
          <span class="portfolio-card__tag">${escapeHtml(item.platform)}</span>
        </div>
      `;

      dotsEl.innerHTML = testimonials
        .map(
          (_, idx) => `
          <button
            type="button"
            class="slider-dot ${idx === current ? "is-active" : ""}"
            aria-label="Go to testimonial ${idx + 1}"
            data-testimonial-idx="${idx}"
          ></button>
        `
        )
        .join("");
    };

    dotsEl.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-testimonial-idx]");
      if (!btn) return;
      renderTestimonial(Number(btn.dataset.testimonialIdx));
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => renderTestimonial(current - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => renderTestimonial(current + 1));
    }

    renderTestimonial(0);
  }

  /* 8. Blog Grid & Reader Modal */
  function initBlogSection() {
    const gridEl = document.getElementById("blog-grid");
    if (!gridEl) return;

    gridEl.innerHTML = blogPosts
      .map(
        (post) => `
        <article class="blog-card">
          <div class="blog-card__top">
            <span class="blog-card__tag">${escapeHtml(post.category)}</span>
            <span class="blog-card__readtime">${escapeHtml(post.readTime)}</span>
          </div>
          <h3 class="blog-card__title">${escapeHtml(post.title)}</h3>
          <p class="blog-card__excerpt">${escapeHtml(post.excerpt)}</p>
          <button
            type="button"
            class="btn btn--ghost portfolio-card__btn"
            data-blog-id="${escapeHtml(post.id)}"
          >
            Read Article
          </button>
        </article>
      `
      )
      .join("");

    gridEl.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-blog-id]");
      if (!btn) return;
      const post = blogPosts.find((p) => p.id === btn.dataset.blogId);
      if (!post) return;

      const bodyHtml = post.content
        .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
        .join("");
      openModal(post.title, `${post.category} • ${post.readTime}`, bodyHtml);
    });
  }

  /* 9. Contact Form Validation, Copy Actions & WhatsApp/Mailto */
  function initContactSection() {
    const serviceSelect = document.getElementById("contact-service");
    const form = document.getElementById("contact-form");
    const whatsappSendBtn = document.getElementById("send-whatsapp-btn");

    if (serviceSelect) {
      const planOptions = pricingPlans.map(
        (p) => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)}</option>`
      );
      const serviceOptions = services.map(
        (s) => `<option value="${escapeHtml(s.title)}">${escapeHtml(s.title)}</option>`
      );
      serviceSelect.innerHTML =
        `<option value="">Select a service or package...</option>` +
        `<optgroup label="Packages">${planOptions.join("")}</optgroup>` +
        `<optgroup label="Individual Services">${serviceOptions.join("")}</optgroup>`;
    }

    document.querySelectorAll("[data-copy-text]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const text = btn.dataset.copyText;
        try {
          await navigator.clipboard.writeText(text);
          showToast(`Copied: ${text}`);
        } catch {
          showToast(`Copy value: ${text}`);
        }
      });
    });

    const validateForm = () => {
      if (!form) return null;
      const nameInput = document.getElementById("contact-name");
      const emailInput = document.getElementById("contact-email");
      const messageInput = document.getElementById("contact-message");

      const nameErr = document.getElementById("error-name");
      const emailErr = document.getElementById("error-email");
      const messageErr = document.getElementById("error-message");

      let valid = true;

      if (!nameInput.value.trim()) {
        nameErr.textContent = "Please enter your name.";
        valid = false;
      } else {
        nameErr.textContent = "";
      }

      const emailVal = emailInput.value.trim();
      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        emailErr.textContent = "Please enter a valid email address.";
        valid = false;
      } else {
        emailErr.textContent = "";
      }

      if (messageInput.value.trim().length < 10) {
        messageErr.textContent = "Please share a brief message (at least 10 characters).";
        valid = false;
      } else {
        messageErr.textContent = "";
      }

      if (!valid) return null;

      return {
        name: nameInput.value.trim(),
        email: emailVal,
        service: serviceSelect ? serviceSelect.value : "",
        message: messageInput.value.trim()
      };
    };

    if (form) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const data = validateForm();
        if (!data) return;

        const subject = encodeURIComponent(
          `Portfolio Inquiry${data.service ? `: ${data.service}` : ""} — ${data.name}`
        );
        const body = encodeURIComponent(
          `Name: ${data.name}\nEmail: ${data.email}\nService/Package: ${
            data.service || "General Inquiry"
          }\n\nMessage:\n${data.message}`
        );

        window.location.href = `mailto:munnajpi24@gmail.com?subject=${subject}&body=${body}`;
        showToast("Opening your email client with your inquiry...");
        form.reset();
      });
    }

    if (whatsappSendBtn) {
      whatsappSendBtn.addEventListener("click", () => {
        const data = validateForm();
        if (!data) return;

        const text = encodeURIComponent(
          `Hello Maniruzzaman, I'm ${data.name} (${data.email}).\nInterested in: ${
            data.service || "Digital Marketing Services"
          }\n\n${data.message}`
        );
        window.open(`https://wa.me/8801993722582?text=${text}`, "_blank", "noopener,noreferrer");
        showToast("Opening WhatsApp with your message...");
      });
    }
  }

  /* Modal Close Events */
  function initModalEvents() {
    const dialog = document.getElementById("app-modal");
    const closeBtn = document.getElementById("app-modal-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }
    if (dialog) {
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
          closeModal();
        }
      });
    }
  }

  function setFooterYear() {
    const yearEl = document.getElementById("footer-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }
})(window);

