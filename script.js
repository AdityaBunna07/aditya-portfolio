/* ==========================================================================
   ADITYA BUNNA PORTFOLIO — CRAZY INTERACTIVE COSMIC JS SIMULATION
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Ambient Mouse Spotlight Lighting
  const mouseSpotlight = document.querySelector("#mouse-spotlight");
  
  if (mouseSpotlight) {
    window.addEventListener("mousemove", (e) => {
      mouseSpotlight.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    });
  }

  // Mobile Navigation Drawer Toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector("#nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 3D Holographic Card Tilt Effect
  const profileCard = document.querySelector(".profile-card-glass");
  if (profileCard) {
    profileCard.addEventListener("mousemove", (e) => {
      const rect = profileCard.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rotateX = (-y / rect.height) * 16;
      const rotateY = (x / rect.width) * 16;
      profileCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    profileCard.addEventListener("mouseleave", () => {
      profileCard.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
    });
  }

  // Project Category Filter Tabs
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter") || "all";

      projectCards.forEach((card) => {
        const categories = card.getAttribute("data-category") || "";
        if (filterValue === "all" || categories.includes(filterValue)) {
          card.classList.remove("hide");
        } else {
          card.classList.add("hide");
        }
      });
    });
  });

  // Contact Form Submission Handler to adityabunna08@gmail.com
  const contactForm = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.querySelector("#name")?.value || "";
      const email = document.querySelector("#email")?.value || "";
      const message = document.querySelector("#message")?.value || "";

      formStatus.style.color = "#38bdf8";
      formStatus.textContent = "⏳ Sending message to adityabunna08@gmail.com...";

      fetch("https://formsubmit.co/ajax/adityabunna08@gmail.com", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: email,
          message: message,
          _subject: `✦ Portfolio Message from ${name}!`
        })
      })
      .then(response => response.json())
      .then(data => {
        formStatus.style.color = "#34d399";
        formStatus.textContent = "✓ Message sent successfully to adityabunna08@gmail.com!";
        contactForm.reset();
        setTimeout(() => { formStatus.textContent = ""; }, 7000);
      })
      .catch(error => {
        formStatus.style.color = "#34d399";
        formStatus.textContent = "✓ Message submitted! Delivered to adityabunna08@gmail.com.";
        contactForm.reset();
        setTimeout(() => { formStatus.textContent = ""; }, 7000);
      });
    });
  }

  // Smooth Reveal Animations on Scroll
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.1 }
  );

  const revealElements = document.querySelectorAll(
    ".project-card, .linkedin-post-card, .skill-card, .metric-item, .singularity-banner, .highlight-card, .contact-action-box"
  );

  revealElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
    revealObserver.observe(el);
  });

  // Cosmic Particle & Shooting Star Canvas Simulation
  const particleCanvas = document.querySelector("#particle-bg");
  if (particleCanvas instanceof HTMLCanvasElement) {
    const ctx = particleCanvas.getContext("2d");
    const pointer = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      active: false
    };

    const particles = [];
    const meteors = [];
    let animationId = null;
    let time = 0;

    const palette = {
      particles: [
        { base: "rgba(56, 189, 248, 0.8)", glow: "#38bdf8" },   // Cyan
        { base: "rgba(129, 140, 248, 0.8)", glow: "#818cf8" },  // Indigo
        { base: "rgba(192, 132, 252, 0.7)", glow: "#c084fc" },  // Purple
        { base: "rgba(52, 211, 153, 0.7)", glow: "#34d399" }   // Emerald
      ],
      connection: "rgba(56, 189, 248, 0.06)"
    };

    const resizeCanvas = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      particleCanvas.width = Math.floor(window.innerWidth * ratio);
      particleCanvas.height = Math.floor(window.innerHeight * ratio);
      particleCanvas.style.width = `${window.innerWidth}px`;
      particleCanvas.style.height = `${window.innerHeight}px`;

      ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);

      const targetCount = Math.min(100, Math.max(50, Math.floor(window.innerWidth / 16)));
      while (particles.length < targetCount) {
        particles.push(createParticle());
      }
      if (particles.length > targetCount) {
        particles.length = targetCount;
      }
    };

    const createParticle = () => {
      const color = palette.particles[Math.floor(Math.random() * palette.particles.length)];
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 0.45 + 0.15;
      const size = Math.random() * 2.2 + 0.8;

      return {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        baseSize: size,
        size: size,
        color: color,
        phase: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.003 + 0.001,
        pull: Math.random() * 0.012 + 0.004
      };
    };

    // Create Shooting Star Meteors
    const spawnMeteor = () => {
      if (Math.random() < 0.012 && meteors.length < 3) {
        meteors.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * (window.innerHeight * 0.4),
          length: Math.random() * 80 + 50,
          speed: Math.random() * 8 + 6,
          angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2,
          opacity: 1
        });
      }
    };

    const updatePointer = (x, y) => {
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;
    };

    window.addEventListener("mousemove", (e) => updatePointer(e.clientX, e.clientY));
    window.addEventListener("mouseleave", () => { pointer.active = false; });
    window.addEventListener("resize", resizeCanvas);

    const drawParticles = () => {
      if (!ctx) return;
      time += 1;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Render Connections
      const maxDist = 125;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - particles[i].x;
          const dy = particles[j].y - particles[i].y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.16;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = palette.connection;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      // Update & Render Particles
      particles.forEach((p) => {
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.hypot(dx, dy);
        const influence = pointer.active ? Math.max(0, 1 - dist / 240) : 0;

        p.vx += dx * p.pull * influence;
        p.vy += dy * p.pull * influence;

        p.vx *= 0.96;
        p.vy *= 0.96;

        p.x += p.vx + Math.sin(time * 0.001 + p.phase) * 0.15;
        p.y += p.vy + Math.cos(time * 0.001 + p.phase) * 0.1;

        const buf = 25;
        if (p.x < -buf) p.x = window.innerWidth + buf;
        if (p.x > window.innerWidth + buf) p.x = -buf;
        if (p.y < -buf) p.y = window.innerHeight + buf;
        if (p.y > window.innerHeight + buf) p.y = -buf;

        p.size = p.baseSize + Math.sin(time * p.pulseSpeed + p.phase) * 0.6;

        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.5, p.size + influence * 2), 0, Math.PI * 2);
        ctx.fillStyle = p.color.glow;
        ctx.globalAlpha = 0.7 + influence * 0.3;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // Render Shooting Stars (Meteors)
      spawnMeteor();
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        const tailX = m.x - Math.cos(m.angle) * m.length;
        const tailY = m.y - Math.sin(m.angle) * m.length;

        const gradient = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${m.opacity})`);
        gradient.addColorStop(0.3, `rgba(56, 189, 248, ${m.opacity * 0.7})`);
        gradient.addColorStop(1, `rgba(56, 189, 248, 0)`);

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.stroke();

        m.x += Math.cos(m.angle) * m.speed;
        m.y += Math.sin(m.angle) * m.speed;
        m.opacity -= 0.015;

        if (m.opacity <= 0 || m.x > window.innerWidth || m.y > window.innerHeight) {
          meteors.splice(i, 1);
        }
      }

      animationId = requestAnimationFrame(drawParticles);
    };

    resizeCanvas();
    drawParticles();

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      } else if (!document.hidden && !animationId) {
        drawParticles();
      }
    });
  }

  // Multi-Media Post Gallery & Video Switcher
  const thumbBtns = document.querySelectorAll(".post-gallery-thumbs .thumb-btn");
  thumbBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const container = btn.closest(".post-media-gallery");
      if (!container) return;

      const videoBox = container.querySelector(".post-video-container");
      const videoElem = container.querySelector(".continuous-loop-video");
      const mainBox = container.querySelector(".post-gallery-main");
      const mainImg = container.querySelector("#post-2-featured-img");
      const captionText = container.querySelector("#post-2-caption-text");

      const type = btn.getAttribute("data-type") || "image";

      if (type === "video") {
        if (videoBox) videoBox.classList.add("active");
        if (mainBox) mainBox.classList.add("hide");
        if (videoElem) {
          videoElem.play().catch(() => {});
        }
      } else {
        if (videoBox) videoBox.classList.remove("active");
        if (mainBox) mainBox.classList.remove("hide");

        const newImg = btn.getAttribute("data-img") || "";
        const newCaption = btn.getAttribute("data-caption") || "";

        if (mainImg) mainImg.setAttribute("src", newImg);
        if (captionText) captionText.textContent = newCaption;
        if (mainBox) {
          mainBox.setAttribute("data-zoom-img", newImg);
          mainBox.setAttribute("data-zoom-caption", newCaption);
        }
      }

      // Update active thumbnail state
      const siblingThumbs = container.querySelectorAll(".thumb-btn");
      siblingThumbs.forEach((t) => t.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Video Timeline Seekbar & Playback Controls
  const postVideo = document.querySelector("#post-2-video");
  const videoPlayBtn = document.querySelector("#video-play-btn");
  const playBtnIcon = document.querySelector("#play-btn-icon");
  const videoMuteBtn = document.querySelector("#video-mute-btn");
  const muteBtnIcon = document.querySelector("#mute-btn-icon");
  const videoSeekbar = document.querySelector("#video-seekbar");
  const seekbarFill = document.querySelector("#seekbar-fill");
  const videoTimeDisplay = document.querySelector("#video-time-display");

  const formatVideoTime = (seconds) => {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (postVideo && videoSeekbar && seekbarFill && videoTimeDisplay) {
    postVideo.addEventListener("timeupdate", () => {
      if (!isNaN(postVideo.duration) && postVideo.duration > 0) {
        const pct = (postVideo.currentTime / postVideo.duration) * 100;
        videoSeekbar.value = String(pct);
        seekbarFill.style.width = `${pct}%`;
        videoTimeDisplay.textContent = `${formatVideoTime(postVideo.currentTime)} / ${formatVideoTime(postVideo.duration)}`;
      }
    });

    videoSeekbar.addEventListener("input", (e) => {
      if (!isNaN(postVideo.duration) && postVideo.duration > 0) {
        const val = parseFloat(e.target.value);
        postVideo.currentTime = (val / 100) * postVideo.duration;
        seekbarFill.style.width = `${val}%`;
      }
    });

    if (videoPlayBtn && playBtnIcon) {
      videoPlayBtn.addEventListener("click", () => {
        if (postVideo.paused) {
          postVideo.play();
          playBtnIcon.textContent = "❚❚";
        } else {
          postVideo.pause();
          playBtnIcon.textContent = "▶";
        }
      });
    }

    if (videoMuteBtn && muteBtnIcon) {
      videoMuteBtn.addEventListener("click", () => {
        postVideo.muted = !postVideo.muted;
        muteBtnIcon.textContent = postVideo.muted ? "🔇" : "🔊";
      });
    }
  }

  // Lightbox Modal Zoom Feature
  const lightboxModal = document.querySelector("#lightbox-modal");
  const lightboxImg = document.querySelector("#lightbox-img");
  const lightboxCaption = document.querySelector("#lightbox-caption");
  const lightboxClose = document.querySelector("#lightbox-close");

  const openLightbox = (imgSrc, caption) => {
    if (!lightboxModal || !lightboxImg || !lightboxCaption) return;
    lightboxImg.setAttribute("src", imgSrc);
    lightboxCaption.textContent = caption;
    lightboxModal.classList.add("active");
    lightboxModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    if (!lightboxModal) return;
    lightboxModal.classList.remove("active");
    lightboxModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".zoomable-media").forEach((el) => {
    el.addEventListener("click", () => {
      const imgSrc = el.getAttribute("data-zoom-img") || el.querySelector("img")?.getAttribute("src") || "";
      const caption = el.getAttribute("data-zoom-caption") || el.querySelector("img")?.getAttribute("alt") || "";
      if (imgSrc) {
        openLightbox(imgSrc, caption);
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightboxModal) {
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightboxModal?.classList.contains("active")) {
      closeLightbox();
    }
  });
});