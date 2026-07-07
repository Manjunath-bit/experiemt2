/* GLIDEPATH — shared behaviour across all pages */
(function () {
  "use strict";

  /* ---------- Theme (dark/light) ---------- */
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem("glidepath-theme"); } catch (e) {}
  var prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  var initial = stored || (prefersLight ? "light" : "dark");
  root.setAttribute("data-theme", initial);

  function toggleTheme() {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("glidepath-theme", next); } catch (e) {}
  }

  document.addEventListener("DOMContentLoaded", function () {
    var toggles = document.querySelectorAll("[data-theme-toggle]");
    toggles.forEach(function (btn) { btn.addEventListener("click", toggleTheme); });

    /* ---------- Mobile nav ---------- */
    var navToggle = document.querySelector("[data-nav-toggle]");
    var navLinks = document.querySelector("[data-nav-links]");
    if (navToggle && navLinks) {
      navToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
      });
      navLinks.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () { navLinks.classList.remove("open"); });
      });
    }

    /* ---------- Loader ---------- */
    var loader = document.querySelector("[data-loader]");
    if (loader) {
      window.addEventListener("load", function () {
        setTimeout(function () { loader.classList.add("hidden"); }, 350);
      });
      // Safety net in case 'load' already fired
      setTimeout(function () { loader.classList.add("hidden"); }, 2500);
    }

    /* ---------- Scroll reveal ---------- */
    var revealEls = document.querySelectorAll("[data-reveal]");
    if ("IntersectionObserver" in window && revealEls.length) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }

    /* ---------- Carousels (fleet + testimonials) ---------- */
    document.querySelectorAll("[data-carousel]").forEach(function (wrap) {
      var track = wrap.querySelector("[data-carousel-track]");
      var prev = wrap.querySelector("[data-carousel-prev]");
      var next = wrap.querySelector("[data-carousel-next]");
      if (!track) return;
      function step() {
        var card = track.querySelector(":scope > *");
        return card ? card.getBoundingClientRect().width + 26 : 320;
      }
      if (next) next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
      if (prev) prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
    });

    /* ---------- Floating WhatsApp button (injected once per page) ---------- */
    if (!document.querySelector(".wa-float")) {
      var phone = "15551234567"; // TODO: replace with real WhatsApp Business number
      var wa = document.createElement("a");
      wa.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent("Hi GLIDEPATH, I'd like to book a chauffeur transfer.");
      wa.className = "wa-float";
      wa.target = "_blank";
      wa.rel = "noopener";
      wa.setAttribute("aria-label", "Chat with us on WhatsApp");
      wa.innerHTML = '<svg viewBox="0 0 32 32" fill="#fff"><path d="M16.02 3C9.4 3 4 8.4 4 15.02c0 2.2.6 4.28 1.65 6.08L4 29l8.1-1.6a12.9 12.9 0 0 0 3.92.62c6.62 0 12.02-5.4 12.02-12.02C28.04 8.4 22.64 3 16.02 3zm0 21.86c-1.9 0-3.68-.5-5.24-1.44l-.38-.22-4.8.95.98-4.68-.25-.4a9.8 9.8 0 0 1-1.5-5.15c0-5.42 4.4-9.82 9.82-9.82 2.62 0 5.08 1.02 6.94 2.88a9.75 9.75 0 0 1 2.87 6.94c0 5.42-4.4 9.94-9.44 9.94zm5.4-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.08-.3-.15-1.24-.46-2.37-1.47-.87-.78-1.46-1.74-1.63-2.04-.17-.3-.02-.46.13-.6.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.63-.92-2.23-.24-.58-.48-.5-.67-.5-.17 0-.37-.02-.57-.02s-.52.08-.8.37c-.27.3-1.04 1.02-1.04 2.5s1.07 2.9 1.22 3.1c.15.2 2.1 3.22 5.1 4.5.71.3 1.27.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.4.25-.7.25-1.3.17-1.4-.07-.12-.27-.2-.57-.35z"/></svg>';
      document.body.appendChild(wa);
    }
  });

  /* ---------- Form handling (booking + contact) ---------- */
  window.handleGlidepathForm = function (form, successSelector) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var success = document.querySelector(successSelector);
      // NOTE: This demo submits nowhere. To go live, point the form's
      // action at your Formspree/Basin/EmailJS endpoint (see README.md)
      // and remove this preventDefault-only stub in favour of a real fetch().
      if (success) {
        success.classList.add("show");
        success.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      form.reset();
    });
  };
})();
