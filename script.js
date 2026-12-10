
const revealElements = document.querySelectorAll(
  '.section, .final-section, .card'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

revealElements.forEach((element) => {
  element.classList.add('reveal-element');
  observer.observe(element);
});
