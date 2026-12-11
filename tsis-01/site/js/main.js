(function () {
  "use strict";

  var LANG_KEY = "lang";
  var DEFAULT_LANG = "ru";
  var currentLang = DEFAULT_LANG;

  var langButtons = Array.prototype.slice.call(document.querySelectorAll(".lang-btn"));
  var menuToggle = document.getElementById("menu-toggle");
  var siteNav = document.getElementById("site-nav");
  var backToTop = document.getElementById("back-to-top");
  var sections = Array.prototype.slice.call(document.querySelectorAll(".section"));

  function t(path) {
    var parts = path.split(".");
    var node = translations[currentLang];
    for (var i = 0; i < parts.length; i++) {
      if (node == null) { return null; }
      node = node[parts[i]];
    }
    return typeof node === "string" ? node : null;
  }

  function applyLanguage(lang, persist) {
    if (!Object.prototype.hasOwnProperty.call(translations, lang)) { return; }
    currentLang = lang;

    document.documentElement.lang = lang;

    var title = t("meta.title");
    if (title) { document.title = title; }

    var metaDesc = document.querySelector('meta[name="description"]');
    var desc = t("meta.description");
    if (metaDesc && desc) { metaDesc.setAttribute("content", desc); }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n"));
      if (value !== null) { el.textContent = value; }
    });

    document.querySelectorAll("[data-i18n-tech]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n-tech"));
      if (value !== null) {
        el.textContent = "";
        value.split(", ").forEach(function (technology) {
          var chip = document.createElement("li");
          chip.textContent = technology;
          el.appendChild(chip);
        });
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n-aria"));
      if (value !== null) { el.setAttribute("aria-label", value); }
    });

    langButtons.forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (persist) {
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* storage unavailable */ }
    }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"), true);
    });
  });

  function menuAriaLabel() {
    return siteNav.classList.contains("open") ? t("aria.menuClose") : t("aria.menuOpen");
  }

  function closeMenu() {
    siteNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    var label = menuAriaLabel();
    if (label) { menuToggle.setAttribute("aria-label", label); }
  }

  menuToggle.addEventListener("click", function () {
    siteNav.classList.toggle("open");
    var expanded = siteNav.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", String(expanded));
    var label = menuAriaLabel();
    if (label) { menuToggle.setAttribute("aria-label", label); }
  });

  siteNav.querySelectorAll(".nav-list a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  function updateBackToTopVisibility() {
    backToTop.hidden = window.scrollY < 320;
  }

  backToTop.addEventListener("click", function () {
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
  updateBackToTopVisibility();

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && siteNav.classList.contains("open")) {
      closeMenu();
      menuToggle.focus();
    }
  });

  function revealAll() {
    sections.forEach(function (section) { section.classList.add("in-view"); });
  }

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    sections.forEach(function (section) { observer.observe(section); });
  } else {
    revealAll();
  }

  var saved = null;
  try { saved = localStorage.getItem(LANG_KEY); } catch (e) { /* storage unavailable */ }
  applyLanguage(saved && Object.prototype.hasOwnProperty.call(translations, saved) ? saved : DEFAULT_LANG, false);
})();
