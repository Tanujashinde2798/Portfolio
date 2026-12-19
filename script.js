(() => {
  "use strict";

  document.documentElement.classList.add("js");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector("#nav-menu");
  const navLinks = document.querySelectorAll(".nav-menu a[href^='#']");
  const scrollTopButton = document.querySelector("#scrollTop");
  const typingTarget = document.querySelector("#typing");

  // Role text animation: keep the complete role visible when motion is reduced.
  if (typingTarget && !reducedMotion) {
    const role = "Cloud & DevOps Engineer";
    typingTarget.textContent = "";
    let character = 0;
    const typeNext = () => {
      if (character >= role.length) return;
      typingTarget.textContent += role.charAt(character);
      character += 1;
      window.setTimeout(typeNext, 62);
    };
    window.setTimeout(typeNext, 220);
  }

  // Reveal elements only when the browser supports the observer API.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const closeMenu = () => {
    if (!menuToggle || !navMenu) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navMenu.classList.remove("is-open");
  };

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navMenu.classList.toggle("is-open", !isOpen);
    });

    navLinks.forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
    document.addEventListener("click", (event) => {
      if (navMenu.classList.contains("is-open") && !navMenu.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
    });
  }

  const updateScrollControls = () => {
    const scrolled = window.scrollY > 20;
    if (header) header.classList.toggle("is-scrolled", scrolled);
    if (scrollTopButton) scrollTopButton.classList.toggle("is-visible", window.scrollY > 420);
  };
  window.addEventListener("scroll", updateScrollControls, { passive: true });
  updateScrollControls();

  if (scrollTopButton) {
    scrollTopButton.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  }

  // Highlight the current section in the desktop navigation.
  const observedSections = [...navLinks]
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  // The static portfolio has no server-side form endpoint. Compose the visitor's
  // message in their email client so the existing form has a useful submit action.
  const contactForm = document.querySelector("#contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const fields = new FormData(contactForm);
      const subject = `${fields.get("subject")} — ${fields.get("name")}`;
      const body = `From: ${fields.get("name")} (${fields.get("email")})\n\n${fields.get("message")}`;
      window.location.href = `mailto:tanujashinde127@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }
})();
