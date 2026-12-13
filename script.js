// Small progressive enhancement: current year and a subtle reveal for link cards.
document.getElementById("year").textContent = new Date().getFullYear();

const cards = document.querySelectorAll(".link-card");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  cards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 55}ms`;
    observer.observe(card);
  });
} else {
  cards.forEach(card => card.classList.add("is-visible"));
}
