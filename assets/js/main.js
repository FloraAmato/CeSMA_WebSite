/* ==========================================================================
   CeSMA — Layout injection, navigation, language toggle, interactions
   ========================================================================== */
(function () {
  "use strict";

  /* ---- Shared SVG logo mark ---- */
  const LOGO = '' +
    '<svg class="brand__mark" viewBox="0 0 48 48" role="img" aria-hidden="true">' +
      '<defs><linearGradient id="cgrad" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#1e88e5"/><stop offset="1" stop-color="#0e4d92"/>' +
      '</linearGradient></defs>' +
      '<rect x="2" y="2" width="44" height="44" rx="12" fill="url(#cgrad)"/>' +
      '<path d="M33 17.5a10 10 0 1 0 0 13" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>' +
      '<circle cx="24" cy="24" r="3.2" fill="#f5a623"/>' +
      '<circle cx="36.5" cy="13" r="2.4" fill="#f5a623"/>' +
      '<circle cx="36.5" cy="35" r="2.4" fill="#f5a623"/>' +
    '</svg>';

  /* ---- Navigation model (page key -> href + i18n key) ---- */
  const NAV = [
    { key: "home",     href: "index.html",        i18n: "nav.home" },
    { key: "about",    href: "chi-siamo.html",    i18n: "nav.about" },
    { key: "labs",     href: "laboratori.html",   i18n: "nav.labs" },
    { key: "services", href: "servizi.html",      i18n: "nav.services" },
    { key: "academy",  href: "academy.html",      i18n: "nav.academy" },
    { key: "projects", href: "progetti.html",     i18n: "nav.projects" },
    { key: "news",     href: "news.html",         i18n: "nav.news" },
    { key: "contact",  href: "contatti.html",     i18n: "nav.contact" }
  ];

  function iconSvg(path) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
  }
  const IC = {
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/>'
  };

  /* ---- Build header ---- */
  function buildHeader(activeKey) {
    const links = NAV.map(function (n) {
      const active = n.key === activeKey ? ' class="active" aria-current="page"' : "";
      return '<li><a href="' + n.href + '"' + active + ' data-i18n="' + n.i18n + '">' + n.i18n + "</a></li>";
    }).join("");

    return '' +
      '<div class="container">' +
        '<a class="brand" href="index.html" aria-label="CeSMA — Home">' +
          LOGO +
          '<span class="brand__text">' +
            '<span class="brand__name">CeSMA</span>' +
            '<span class="brand__sub" data-i18n="brand.sub">brand.sub</span>' +
          '</span>' +
        '</a>' +
        '<nav class="main-nav" id="mainNav" aria-label="Primary">' +
          '<ul>' + links + '</ul>' +
        '</nav>' +
        '<div class="header-tools">' +
          '<div class="lang-switch" role="group" aria-label="Language">' +
            '<button type="button" data-lang-btn="it">IT</button>' +
            '<button type="button" data-lang-btn="en">EN</button>' +
          '</div>' +
          '<button class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="mainNav" aria-label="Menu">' +
            '<span></span>' +
          '</button>' +
        '</div>' +
      '</div>';
  }

  /* ---- Build footer ---- */
  function buildFooter() {
    const exploreLinks = NAV.map(function (n) {
      return '<li><a href="' + n.href + '" data-i18n="' + n.i18n + '">' + n.i18n + "</a></li>";
    }).join("");

    return '' +
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-brand">' +
            '<a class="brand" href="index.html" aria-label="CeSMA — Home">' + LOGO +
              '<span class="brand__text">' +
                '<span class="brand__name">CeSMA</span>' +
                '<span class="brand__sub" data-i18n="footer.credits">footer.credits</span>' +
              '</span>' +
            '</a>' +
            '<p class="footer-about" data-i18n="footer.about">footer.about</p>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4 data-i18n="footer.explore">footer.explore</h4>' +
            '<ul>' + exploreLinks + '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4 data-i18n="footer.activities">footer.activities</h4>' +
            '<ul>' +
              '<li><a href="laboratori.html" data-i18n="nav.labs">nav.labs</a></li>' +
              '<li><a href="servizi.html" data-i18n="nav.services">nav.services</a></li>' +
              '<li><a href="academy.html" data-i18n="nav.academy">nav.academy</a></li>' +
              '<li><a href="progetti.html" data-i18n="nav.projects">nav.projects</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4 data-i18n="footer.contact_title">footer.contact_title</h4>' +
            '<ul class="footer-contact">' +
              '<li>' + iconSvg(IC.pin) + '<span data-i18n="footer.address">footer.address</span></li>' +
              '<li>' + iconSvg(IC.mail) + '<a href="mailto:cesma@unina.it">cesma@unina.it</a></li>' +
              '<li>' + iconSvg(IC.phone) + '<a href="tel:+390812530009">+39 081 2530009</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span data-i18n="footer.rights">footer.rights</span>' +
          '<a href="https://www.unina.it" target="_blank" rel="noopener">www.unina.it</a>' +
        '</div>' +
      '</div>';
  }

  /* ---- Mobile menu ---- */
  function initMenu() {
    const toggle = document.getElementById("navToggle");
    const nav = document.getElementById("mainNav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- Language buttons ---- */
  function initLangButtons() {
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.CeSMAi18n.set(btn.getAttribute("data-lang-btn"));
      });
    });
  }

  /* ---- Scroll reveal ---- */
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || !els.length) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { obs.observe(el); });
  }

  /* ---- Animated number counters ---- */
  function initCounters() {
    const nums = document.querySelectorAll("[data-count]");
    if (!nums.length) return;
    const run = function (el) {
      const target = parseFloat(el.getAttribute("data-count"));
      const suffix = el.getAttribute("data-suffix") || "";
      const dur = 1400; let start = null;
      const step = function (ts) {
        if (!start) start = ts;
        const p = Math.min((ts - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!("IntersectionObserver" in window)) { nums.forEach(run); return; }
    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { run(e.target); obs.unobserve(e.target); } });
    }, { threshold: 0.5 });
    nums.forEach(function (el) { obs.observe(el); });
  }

  /* ---- Contact form -> mailto ---- */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get("name") || "").toString();
      const email = (data.get("email") || "").toString();
      const org = (data.get("org") || "").toString();
      const subject = (data.get("subject") || "CeSMA — Richiesta informazioni").toString();
      const message = (data.get("message") || "").toString();
      const body =
        message + "\n\n—\n" +
        name + (org ? " · " + org : "") + "\n" + email;
      window.location.href = "mailto:cesma@unina.it" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });
  }

  /* ---- Init ---- */
  document.addEventListener("DOMContentLoaded", function () {
    const body = document.body;
    const activeKey = body.getAttribute("data-page") || "";

    const headerEl = document.getElementById("site-header");
    if (headerEl) headerEl.innerHTML = buildHeader(activeKey);
    const footerEl = document.getElementById("site-footer");
    if (footerEl) footerEl.innerHTML = buildFooter();

    initMenu();
    initLangButtons();

    // Apply translations now that header/footer exist
    if (window.CeSMAi18n) window.CeSMAi18n.apply(window.CeSMAi18n.get());

    initReveal();
    initCounters();
    initContactForm();

    // Footer year
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = "2026";
    });
  });
})();
