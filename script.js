document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Hamburger Menu
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  const links = document.querySelectorAll(".nav-link");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
  });

  // Close menu when a link is clicked
  links.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navLinks.classList.remove("active");
    });
  });

  // 2. Sticky Navbar Background on Scroll
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.style.background = "rgba(10, 10, 12, 0.95)";
      navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.3)";
      navbar.style.borderBottom = "1px solid rgba(139, 92, 246, 0.2)";
    } else {
      navbar.style.background = "rgba(10, 10, 12, 0.8)";
      navbar.style.boxShadow = "none";
      navbar.style.borderBottom = "1px solid var(--border-color)";
    }
  });

  // 3. Fluid Scroll Interpolation (Intersection Observer)
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15, // Trigger when 15% visible
  };

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("scrolled");
        // Optional: Stop observing once revealed if you don't need it to re-trigger on scroll up
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Get all major elements to animate
  const animateElements = document.querySelectorAll(
    ".card-shell, .timeline-item, .contact-card, .about-text, .hero-desc, .hero-cta, .section-title",
  );

  animateElements.forEach((el) => {
    el.classList.add("js-scroll");
    scrollObserver.observe(el);
  });

  // Remove old reveal classes from HTML (clean up)
  const legacyElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-up, .slide-up, .slide-up-delay-1, .slide-up-delay-2, .slide-up-delay-3, .slide-up-delay-4",
  );
  legacyElements.forEach((el) => {
    el.classList.remove(
      "reveal",
      "reveal-left",
      "reveal-right",
      "reveal-up",
      "slide-up",
      "slide-up-delay-1",
      "slide-up-delay-2",
      "slide-up-delay-3",
      "slide-up-delay-4",
    );
  });
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");

      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        // Adjust for fixed navbar height
        const navbarHeight = document.querySelector(".navbar").offsetHeight;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - navbarHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });
});
