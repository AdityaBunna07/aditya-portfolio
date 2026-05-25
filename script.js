const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const particleCanvas = document.querySelector("#particle-bg");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    navLinks.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".project-card, .skill-item, .club-panel, .github-panel, .personal-panel, .about-section, .contact-section")
  .forEach((element) => observer.observe(element));

if (particleCanvas instanceof HTMLCanvasElement) {
  const ctx = particleCanvas.getContext("2d");
  const pointer = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    active: false
  };
  const particles = [];
  const colors = ["#2f7d5b", "#3267a8", "#df7258", "#d89b35", "#18191f"];

  const resizeCanvas = () => {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    particleCanvas.width = Math.floor(window.innerWidth * pixelRatio);
    particleCanvas.height = Math.floor(window.innerHeight * pixelRatio);
    particleCanvas.style.width = `${window.innerWidth}px`;
    particleCanvas.style.height = `${window.innerHeight}px`;
    ctx?.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const particleCount = Math.min(92, Math.max(44, Math.floor(window.innerWidth / 18)));
    particles.length = 0;

    for (let index = 0; index < particleCount; index++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        size: Math.random() * 2.4 + 1.2,
        color: colors[index % colors.length],
        pull: Math.random() * 0.014 + 0.006
      });
    }
  };

  const updatePointer = (x, y) => {
    pointer.x = x;
    pointer.y = y;
    pointer.active = true;
  };

  window.addEventListener("mousemove", (event) => updatePointer(event.clientX, event.clientY));
  window.addEventListener("touchmove", (event) => {
    const touch = event.touches[0];
    if (touch) updatePointer(touch.clientX, touch.clientY);
  }, { passive: true });
  window.addEventListener("mouseleave", () => {
    pointer.active = false;
  });
  window.addEventListener("resize", resizeCanvas);

  const drawParticles = () => {
    if (!ctx) return;

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((particle, index) => {
      const dx = pointer.x - particle.x;
      const dy = pointer.y - particle.y;
      const distance = Math.hypot(dx, dy);
      const influence = pointer.active ? Math.max(0, 1 - distance / 260) : 0;

      particle.vx += dx * particle.pull * influence;
      particle.vy += dy * particle.pull * influence;
      particle.vx *= 0.94;
      particle.vy *= 0.94;
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < -20) particle.x = window.innerWidth + 20;
      if (particle.x > window.innerWidth + 20) particle.x = -20;
      if (particle.y < -20) particle.y = window.innerHeight + 20;
      if (particle.y > window.innerHeight + 20) particle.y = -20;

      for (let nextIndex = index + 1; nextIndex < particles.length; nextIndex++) {
        const next = particles[nextIndex];
        const lineDistance = Math.hypot(next.x - particle.x, next.y - particle.y);

        if (lineDistance < 105) {
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(next.x, next.y);
          ctx.strokeStyle = `rgba(24, 25, 31, ${0.08 * (1 - lineDistance / 105)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size + influence * 1.6, 0, Math.PI * 2);
      ctx.fillStyle = particle.color;
      ctx.globalAlpha = 0.35 + influence * 0.45;
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    requestAnimationFrame(drawParticles);
  };

  resizeCanvas();
  drawParticles();
}
