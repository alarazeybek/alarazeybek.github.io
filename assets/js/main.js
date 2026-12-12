/* ----- NAVIGATION BAR (mobile menu) ----- */
const navHeader = document.getElementById("header");
const navMenu = document.getElementById("myNavMenu");
const navMenuBtn = document.getElementById("navMenuBtn");

function setMenu(open) {
  navMenu.classList.toggle("responsive", open);
  document.body.classList.toggle("menu-open", open);
  navMenuBtn.setAttribute("aria-expanded", String(open));
  navMenuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  const icon = navMenuBtn.querySelector("i");
  icon.className = open ? "uil uil-times" : "uil uil-bars";
}

// kept for backwards compatibility with any old inline handler
function myMenuFunction() {
  setMenu(!navMenu.classList.contains("responsive"));
}

navMenuBtn.addEventListener("click", myMenuFunction);

// close the menu after choosing a section, or with Escape
navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => setMenu(false));
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") setMenu(false);
});
// close it if the screen grows back to desktop size
window.matchMedia("(min-width: 901px)").addEventListener("change", e => {
  if (e.matches) setMenu(false);
});


/* ----- SHADOW + SMALLER HEADER WHILE SCROLLING ----- */
function headerShadow() {
  navHeader.classList.toggle("scrolled", window.scrollY > 50);
}


/* ----- TYPING EFFECT ----- */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (window.Typed && !prefersReducedMotion) {
  document.querySelector(".typedText").textContent = "";
  new Typed(".typedText", {
    strings: ["Alara", "an AI Engineer", "a Developer", "a Photographer"],
    loop: true,
    typeSpeed: 100,
    backSpeed: 80,
    backDelay: 2000
  });
}


/* ----- SCROLL REVEAL ANIMATION ----- */
// Runs once per element (reset: false) so content never disappears while
// reading on a phone, uses a shorter distance on small screens, and is
// skipped entirely for people who ask for reduced motion.
if (window.ScrollReveal && !prefersReducedMotion) {
  const isSmall = window.matchMedia("(max-width: 900px)").matches;
  const distance = isSmall ? "30px" : "60px";
  const base = { distance, duration: isSmall ? 900 : 1400, reset: false, mobile: true };

  const sr = ScrollReveal({ ...base, origin: "top" });
  sr.reveal(".featured-text-card", {});
  sr.reveal(".featured-name", { delay: 100 });
  sr.reveal(".featured-text-info", { delay: 200 });
  sr.reveal(".featured-text-btn", { delay: 200 });
  sr.reveal(".social_icons", { delay: 200 });
  sr.reveal(".featured-image", { delay: 300 });
  sr.reveal(".top-header", {});
  sr.reveal(".project-box", { interval: 120, origin: "bottom" });
  sr.reveal(".exp-info", { origin: "bottom", interval: 100 });

  // side slides only on wide screens; on phones everything rises from below
  const srLeft = ScrollReveal({ ...base, origin: isSmall ? "bottom" : "left" });
  srLeft.reveal(".about-info", { delay: 100 });
  srLeft.reveal(".contact-info", { delay: 100 });
  srLeft.reveal(".col-70", { delay: 100 });

  const srRight = ScrollReveal({ ...base, origin: isSmall ? "bottom" : "right" });
  srRight.reveal(".skills-box", { delay: 100 });
  srRight.reveal(".quote-box", { delay: 100 });
  srRight.reveal(".col-30", { delay: 100 });
}


/* ----- PROJECT CARDS: tap to open on touch screens ----- */
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");

document.querySelectorAll(".project-box").forEach(box => {
  box.setAttribute("tabindex", "0");
  box.setAttribute("role", "button");
  box.setAttribute("aria-label", (box.querySelector("h3")?.textContent || "Project") + ": show details");

  box.addEventListener("click", e => {
    if (canHover.matches) return;           // desktop uses hover
    if (e.target.closest("a")) return;      // let links inside work
    const willOpen = !box.classList.contains("open");
    document.querySelectorAll(".project-box.open").forEach(b => b.classList.remove("open"));
    box.classList.toggle("open", willOpen);
  });

  box.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target === box) {
      e.preventDefault();
      box.classList.toggle("open");
    }
  });
});


/* ----- CHANGE ACTIVE LINK ----- */
const sections = document.querySelectorAll("section[id]");

function scrollActive() {
  const scrollY = window.scrollY;
  const offset = navHeader.offsetHeight + 20;

  sections.forEach(current => {
    const sectionTop = current.offsetTop - offset;
    const sectionHeight = current.offsetHeight;
    const link = document.querySelector('.nav-menu a[href="#' + current.id + '"]');
    if (!link) return;
    link.classList.toggle("active-link", scrollY >= sectionTop && scrollY < sectionTop + sectionHeight);
  });
}

let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    headerShadow();
    scrollActive();
    ticking = false;
  });
}, { passive: true });

headerShadow();
scrollActive();

/* ----- FOOTER YEAR ----- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
