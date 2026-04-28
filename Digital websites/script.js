/* ===============================
   STICKY NAVBAR
================================ */
const nav = document.querySelector(".nav");

if (nav) {
  window.addEventListener("scroll", () => {
    nav.classList.toggle("sticky", window.scrollY > 80);
  });
}

/* ===============================
   MOBILE NAV TOGGLE
================================ */
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });
}

document.querySelectorAll(".nav__link").forEach(link => {
  link.addEventListener("click", () => {
    navMenu?.classList.remove("show");
  });
});

/* ===============================
   DARK MODE TOGGLE
================================ */
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

if (themeToggle && themeIcon) {
  const savedTheme = localStorage.getItem("theme");

  if (
    savedTheme === "dark" ||
    (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)
  ) {
    document.body.classList.add("dark-theme");
    themeIcon.classList.replace("ri-moon-line", "ri-sun-line");
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    const isDark = document.body.classList.contains("dark-theme");
    themeIcon.classList.replace(
      isDark ? "ri-moon-line" : "ri-sun-line",
      isDark ? "ri-sun-line" : "ri-moon-line"
    );

    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}

/* ===============================
   SCROLL REVEAL (SAFE)
================================ */
/* =====================================================
   SCROLL REVEAL — FINAL CLEAN VERSION (RESPONSIVE)
===================================================== */

const sr = ScrollReveal({
  distance: "60px",
  duration: 900,
  easing: "ease-out",
  reset: true,          // animate again when scrolling up
  mobile: true,         // enable on phones
  viewFactor: 0.2       // smooth trigger on all screens
});

/* ================= HOME ================= */
sr.reveal(".home__data > *", {
  origin: "left",
  interval: 150
});

sr.reveal(".home__image img", {
  origin: "right",
  delay: 200,
  scale: 0.95,
  opacity: 0
});

/* ================= ABOUT ================= */
sr.reveal(".about__img img", {
  origin: "left",
  scale: 0.95,
  opacity: 0
});

sr.reveal(".about__data > *", {
  origin: "right",
  interval: 120
});

/* ============== WHY CHOOSE US ============== */
sr.reveal(".whychooseus__card", {
  origin: "bottom",
  interval: 150,
  distance: "70px",
  scale: 0.97,
  opacity: 0
});

/* ================= SERVICES ================= */
sr.reveal(".offer-col", {
  origin: "bottom",
  interval: 150,
  distance: "80px",
  scale: 0.96,
  opacity: 0
});

/* ================= PRICING ================= */
sr.reveal(".pricing__card", {
  origin: "bottom",
  interval: 180,
  distance: "60px",
  scale: 0.97,
  opacity: 0
});

/* ================= CSR ================= */
sr.reveal(".csr .about__img img", {
  origin: "left",
  scale: 0.95,
  opacity: 0
});

sr.reveal(".csr .about__data > *", {
  origin: "right",
  interval: 120
});

/* ================= CONTACT ================= */
sr.reveal(".contact__form > *", {
  origin: "bottom",
  interval: 120,
  distance: "50px",
  scale: 0.98
});

/* ================= FOOTER ================= */
sr.reveal(".footer__container > div", {
  origin: "bottom",
  interval: 100,
  distance: "40px",
  scale: 0.98
});

/* ================= IMPORTANT FIX ================= */
/* Prevent navbar & menu from animating */
ScrollReveal().clean(".nav, .nav *");




if (window.location.hash.includes("contact")) {
  const params = new URLSearchParams(window.location.hash.split("?")[1]);
}
