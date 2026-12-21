// Current year
document.getElementById("year").textContent = new Date().getFullYear();

// Link card reveal animation
const cards = document.querySelectorAll(".link-card");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  cards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 55}ms`;
    observer.observe(card);
  });
} else {
  cards.forEach((card) => card.classList.add("is-visible"));
}

// Animated Graph / Tree Network
const canvas = document.getElementById("network-bg");
const ctx = canvas.getContext("2d");

let nodes = [];
let width = 0;
let height = 0;
let animationFrame;

const isMobile = window.matchMedia("(max-width: 600px)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function createNodes() {
  const count = isMobile.matches ? 28 : 55;

  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    radius: Math.random() * 2 + 1,
  }));
}

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  width = window.innerWidth;
  height = window.innerHeight;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  createNodes();
}

function drawNetwork() {
  ctx.clearRect(0, 0, width, height);

  // Move nodes
  nodes.forEach((node) => {
    node.x += node.vx;
    node.y += node.vy;

    // Bounce at screen boundaries
    if (node.x < 0 || node.x > width) node.vx *= -1;
    if (node.y < 0 || node.y > height) node.vy *= -1;
  });

  // Draw connecting graph edges
  nodes.forEach((node, i) => {
    nodes.slice(i + 1).forEach((other) => {
      const dx = node.x - other.x;
      const dy = node.y - other.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 145) {
        const opacity = (1 - distance / 145) * 0.22;

        ctx.beginPath();
        ctx.moveTo(node.x, node.y);
        ctx.lineTo(other.x, other.y);

        ctx.strokeStyle = `rgba(102, 88, 211, ${opacity})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    });
  });

  // Draw nodes
  nodes.forEach((node) => {
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);

    ctx.fillStyle = "rgba(102, 88, 211, 0.48)";
    ctx.fill();

    // Subtle glow
    ctx.shadowBlur = 7;
    ctx.shadowColor = "rgba(102, 88, 211, 0.25)";
  });

  ctx.shadowBlur = 0;
}

function animateNetwork() {
  drawNetwork();
  animationFrame = requestAnimationFrame(animateNetwork);
}

function startNetwork() {
  cancelAnimationFrame(animationFrame);
  resizeCanvas();

  if (!reducedMotion.matches) {
    animateNetwork();
  } else {
    drawNetwork();
  }
}

window.addEventListener("resize", startNetwork);

startNetwork();
