/**
 * main.js - المنطق الرئيسي للواجهة والتفاعل
 * Etezaz Alhaidari Portfolio - Junior Laravel Backend Developer
 */

import { getInitialLanguage, setLanguage, toggleLanguage, translations } from "./i18n.js?v=6";
import { projects } from "./data/projects.js?v=6";

/**
 * تحديث السنة الحالية تلقائياً في الفوتر
 */
function updateDynamicYear() {
  const yearElement = document.getElementById("current-year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

/**
 * تحديث رسالة الواتساب الجاهزة بحسب لغة الصفحة الحالية
 */
function updateContactLinks(lang) {
  const currentLang = lang === "en" ? "en" : "ar";
  const whatsappBtn = document.getElementById("contact-whatsapp-btn");
  if (whatsappBtn) {
    const rawMsg = translations[currentLang].contactUI.whatsappMessage;
    whatsappBtn.href = `https://wa.me/967778119982?text=${encodeURIComponent(rawMsg)}`;
  }
}

/**
 * توليد بطاقات المشاريع ديناميكياً بناءً على مصفوفة البيانات واللغة المختارة
 */
function renderProjects(lang) {
  const container = document.getElementById("projects-container");
  if (!container) return;

  const currentLang = lang === "en" ? "en" : "ar";
  const ui = translations[currentLang].projectUI;

  container.innerHTML = "";

  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = `project-card ${project.isFeatured ? "featured" : ""}`;
    card.id = `project-${project.id}`;

    // النصوص والبيانات المترجمة للمشروع مع حماية من القيم غير المعرفة
    const title = (project.title && project.title[currentLang]) ? project.title[currentLang] : "";
    const problemSolution = (project.problemSolution && project.problemSolution[currentLang]) ? project.problemSolution[currentLang] : "";
    const badgeText = (project.badge && project.badge[currentLang]) ? project.badge[currentLang] : "";
    const imageAlt = (project.imageAlt && project.imageAlt[currentLang]) ? project.imageAlt[currentLang] : "";
    const highlights = (project.highlights && project.highlights[currentLang]) ? project.highlights[currentLang] : [];

    // تحديد عنوان زر التجربة (زيارة المنصة للمشاريع المنشورة / التجربة للنماذج غير المنشورة)
    const btnLiveText =
      project.liveUrl && project.liveUrl !== "[placeholder]"
        ? ui.btnVisit
        : ui.btnLive;

    // شارة نوع المشروع (تظهر فقط لمشروع التخرج الجماعي إن وُجدت)
    let badgeHtml = "";
    if (project.badgeType === "graduation" && badgeText) {
      badgeHtml = `
        <span class="project-type-badge badge-graduation">
          <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
            <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
          </svg>
          <span>${badgeText}</span>
        </span>
      `;
    }

    // قائمة الخصائص التقنية المعمارية
    let highlightsHtml = "";
    if (highlights.length > 0) {
      highlightsHtml = `
        <div class="project-highlights-box">
          <h4 class="highlights-title">${ui.highlightsLabel}</h4>
          <ul class="project-highlights-list">
            ${highlights
          .map(
            (item) => `
              <li>
                <span class="highlight-bullet" aria-hidden="true">▹</span>
                <span>${item}</span>
              </li>
            `
          )
          .join("")}
          </ul>
        </div>
      `;
    }

    // وسوم التقنيات بلون #EFE9FA المخصص
    const tagsHtml = `
      <div class="project-tags">
        ${project.tags
        .map((tag) => `<span class="project-tag">${tag}</span>`)
        .join("")}
      </div>
    `;

    // زر التجربة
    let liveActionHtml = "";
    if (project.liveUrl && project.liveUrl !== "[placeholder]") {
      liveActionHtml = `
        <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          <span>${btnLiveText}</span>
          <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            <polyline points="15 3 21 3 21 9"></polyline>
            <line x1="10" y1="14" x2="21" y2="3"></line>
          </svg>
        </a>
      `;
    } else {
      const placeholderAlert =
        currentLang === "ar"
          ? "رابط التجربة [placeholder]: هذا المشروع نموذج تجريبي معروض لأغراض الاستعراض."
          : "Live demo link [placeholder]: This project is an architectural demonstration model.";
      liveActionHtml = `
        <a href="#" class="btn btn-secondary btn-disabled-placeholder" onclick="alert('${placeholderAlert}'); return false;">
          <span>${btnLiveText} [placeholder]</span>
          <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            <polyline points="15 3 21 3 21 9"></polyline>
            <line x1="10" y1="14" x2="21" y2="3"></line>
          </svg>
        </a>
      `;
    }

    // زر الكود المصدري GitHub
    const codeActionHtml = `
      <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
        <span>${ui.btnCode}</span>
        <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
          <path d="M9 18c-4.51 2-5-2-7-2"></path>
        </svg>
      </a>
    `;

    card.innerHTML = `
      <div class="project-media">
        <img src="${project.image}" alt="${imageAlt}" loading="lazy" decoding="async" width="600" height="340" class="project-image">
      </div>

      <div class="project-content">
        ${badgeHtml}
        <h3 class="project-title">${title}</h3>

        <p class="project-problem-solution">${problemSolution}</p>

        ${highlightsHtml}

        ${tagsHtml}

        <div class="project-actions">
          ${liveActionHtml}
          ${codeActionHtml}
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // ------------------------------------------------------------------------
  // 1. تهيئة نظام اللغتين وعرض المشاريع وتحديث الفوتر
  // ------------------------------------------------------------------------
  const initialLang = getInitialLanguage();
  setLanguage(initialLang);
  renderProjects(initialLang);
  updateDynamicYear();
  updateContactLinks(initialLang);

  // إعادة بناء وتوليد العناصر التفاعلية فور تغيير اللغة
  window.addEventListener("languageChange", (e) => {
    const lang = e.detail.lang;
    renderProjects(lang);
    updateContactLinks(lang);
  });

  const langToggleBtn = document.getElementById("lang-toggle");
  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      toggleLanguage();
    });
  }

  // ------------------------------------------------------------------------
  // 2. قائمة الجوال (Mobile Menu Toggle & Behavior)
  // ------------------------------------------------------------------------
  const menuToggleBtn = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  function openMenu() {
    if (!navMenu || !menuToggleBtn) return;
    navMenu.classList.add("is-open");
    menuToggleBtn.classList.add("is-active");
    menuToggleBtn.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    if (!navMenu || !menuToggleBtn) return;
    navMenu.classList.remove("is-open");
    menuToggleBtn.classList.remove("is-active");
    menuToggleBtn.setAttribute("aria-expanded", "false");
  }

  function toggleMenu() {
    if (!navMenu) return;
    const isOpen = navMenu.classList.contains("is-open");
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  if (menuToggleBtn) {
    menuToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMenu();
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  document.addEventListener("click", (e) => {
    if (!navMenu || !menuToggleBtn) return;
    if (navMenu.classList.contains("is-open")) {
      const isClickInside =
        navMenu.contains(e.target) || menuToggleBtn.contains(e.target);
      if (!isClickInside) {
        closeMenu();
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu && navMenu.classList.contains("is-open")) {
      closeMenu();
    }
  });

  // ------------------------------------------------------------------------
  // 3. تظليل الرابط النشط تلقائياً حسب القسم الظاهر (Scroll Spy)
  // ------------------------------------------------------------------------
  const sections = document.querySelectorAll("section[id]");

  function setActiveNavLink(sectionId) {
    navLinks.forEach((link) => {
      const targetNav = link.getAttribute("data-nav");
      if (targetNav === sectionId) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      } else {
        link.classList.remove("active");
        link.removeAttribute("aria-current");
      }
    });
  }

  const observerOptions = {
    root: null,
    rootMargin: "-25% 0px -65% 0px",
    threshold: 0,
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveNavLink(entry.target.id);
      }
    });
  }, observerOptions);

  sections.forEach((sec) => sectionObserver.observe(sec));

  window.addEventListener(
    "scroll",
    () => {
      const scrollPos = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollPos < 120) {
        setActiveNavLink("hero");
        return;
      }

      if (scrollPos + windowHeight >= docHeight - 40) {
        const lastSection = sections[sections.length - 1];
        if (lastSection) {
          setActiveNavLink(lastSection.id);
        }
      }
    },
    { passive: true }
  );
});
