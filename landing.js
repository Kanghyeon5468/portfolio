if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (isIntersecting) {
        target.classList.remove("is-waiting");
        reveal.unobserve(target);
      }
    });
  }, { rootMargin: "0px 0px -36px", threshold: 0 });

  const targets = document.querySelectorAll([
    ".section-header",
    ".map-type-filters",
    ".map-workspace",
    ".ongoing-card",
    ".project-card",
    ".timeline-item",
    ".education-grid",
    ".contact-section > :not(.section-header)",
  ].join(", "));

  targets.forEach((target) => {
    if (target.getBoundingClientRect().top < window.innerHeight) return;
    target.classList.add("reveal-on-scroll", "is-waiting");
    reveal.observe(target);
  });
}
