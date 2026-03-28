const heroSlider = new Swiper(".hero-slider", {
  loop: true,
  speed: 1200,
  effect: "fade",

  fadeEffect: {
    crossFade: true,
  },

  slidesPerView: 1,

  navigation: {
    nextEl: ".hero-slider__button--next",
    prevEl: ".hero-slider__button--prev",
  },

  pagination: {
    el: ".hero-slider__pagination",
    clickable: true,
  },
});

document.addEventListener("DOMContentLoaded", function () {
  const header = document.getElementById("siteHeader");
  const megaMenu = document.getElementById("megaMenu");
  const menuToggle = document.getElementById("menuToggle");
  const megaMenuClose = document.getElementById("megaMenuClose");
  const menuTriggers = document.querySelectorAll("[data-menu-trigger]");
  const menuSections = document.querySelectorAll("[data-menu-section]");
  const body = document.body;

  if (!header || !megaMenu || !menuToggle) return;

  let menuOpen = false;
  let activeSection = null;
  let isDesktop = window.matchMedia("(min-width: 992px)").matches;

  function clearActiveStates() {
    menuTriggers.forEach((trigger) => trigger.classList.remove("is-active"));
    menuSections.forEach((section) => section.classList.remove("is-active"));
  }

  function setActiveSection(sectionName) {
    clearActiveStates();

    if (!sectionName) return;

    const activeTrigger = document.querySelector(
      `[data-menu-trigger="${sectionName}"]`,
    );
    const activePanel = document.querySelector(
      `[data-menu-section="${sectionName}"]`,
    );

    if (activeTrigger) activeTrigger.classList.add("is-active");
    if (activePanel) activePanel.classList.add("is-active");

    activeSection = sectionName;
  }

  function openMenu(sectionName = null) {
    megaMenu.classList.add("is-open");
    header.classList.add("menu-is-open");
    menuToggle.classList.add("is-active");
    menuToggle.setAttribute("aria-expanded", "true");
    megaMenu.setAttribute("aria-hidden", "false");
    body.classList.add("menu-open");
    menuOpen = true;

    if (sectionName) {
      setActiveSection(sectionName);
    } else if (!activeSection) {
      setActiveSection("quienes-somos");
    }
  }

  function closeMenu() {
    megaMenu.classList.remove("is-open");
    header.classList.remove("menu-is-open");
    menuToggle.classList.remove("is-active");
    menuToggle.setAttribute("aria-expanded", "false");
    megaMenu.setAttribute("aria-hidden", "true");
    body.classList.remove("menu-open");
    clearActiveStates();
    menuOpen = false;
    activeSection = null;
  }

  function toggleMenu(defaultSection = "quienes-somos") {
    if (menuOpen) {
      closeMenu();
    } else {
      openMenu(defaultSection);
    }
  }

  menuTriggers.forEach((trigger) => {
    trigger.addEventListener("click", function () {
      const sectionName = this.dataset.menuTrigger;

      if (isDesktop) {
        if (menuOpen && activeSection === sectionName) {
          closeMenu();
          return;
        }

        openMenu(sectionName);
      } else {
        openMenu(sectionName);
      }
    });
  });

  menuToggle.addEventListener("click", function () {
    toggleMenu("quienes-somos");
  });

  if (megaMenuClose) {
    megaMenuClose.addEventListener("click", function () {
      closeMenu();
    });
  }

  document.addEventListener("click", function (event) {
    const clickedInsideHeader = header.contains(event.target);

    if (!clickedInsideHeader && menuOpen) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menuOpen) {
      closeMenu();
    }
  });

  window.addEventListener("resize", function () {
    isDesktop = window.matchMedia("(min-width: 992px)").matches;

    if (!isDesktop) {
      clearActiveStates();
      if (menuOpen && !activeSection) {
        setActiveSection("quienes-somos");
      }
    }
  });

  let lastScrollY = window.scrollY;

  function handleStickyHeader() {
    const scrollY = window.scrollY;
    const isDesktopViewport = window.matchMedia("(min-width: 992px)").matches;
    const threshold = isDesktopViewport ? 300 : 40;

    if (scrollY > threshold) {
      header.classList.add("is-sticky");
    } else {
      header.classList.remove("is-sticky");
      header.classList.remove("is-hidden");
    }

    if (
      isDesktopViewport &&
      header.classList.contains("is-sticky") &&
      !megaMenu.classList.contains("is-open")
    ) {
      if (scrollY > lastScrollY && scrollY > threshold + 40) {
        header.classList.add("is-hidden");
      } else {
        header.classList.remove("is-hidden");
      }
    } else {
      header.classList.remove("is-hidden");
    }

    lastScrollY = scrollY <= 0 ? 0 : scrollY;
  }

  window.addEventListener("scroll", handleStickyHeader);
  handleStickyHeader();
});

/* =========================
   TIPOS DE EVENTO
========================= */
document.addEventListener("DOMContentLoaded", function () {
  const eventCards = document.querySelectorAll("[data-event-card]");
  const slider = document.getElementById("eventTypesSlider");

  if (!eventCards.length) return;

  const isDesktop = () => window.matchMedia("(min-width: 992px)").matches;

  function setActiveCard(card) {
    eventCards.forEach((item) => item.classList.remove("is-active"));
    card.classList.add("is-active");

    // En mobile, hacer scroll para que la card activa sea visible
    if (!isDesktop() && slider) {
      card.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "start",
      });
    }
  }

  eventCards.forEach((card) => {
    // Desktop: hover expande
    card.addEventListener("mouseenter", function () {
      if (isDesktop()) {
        setActiveCard(card);
      }
    });

    // Mobile: click expande
    card.addEventListener("click", function (e) {
      if (!isDesktop()) {
        // Solo prevenir navegación si el card no está activo aún
        if (!card.classList.contains("is-active")) {
          e.preventDefault();
          setActiveCard(card);
        }
        // Si ya está activo, dejar que el link funcione normalmente
      }
    });
  });

  // Al salir del slider en desktop, mantener el último activo
  // (no resetear — mejor UX)
});

/* =========================
   EVENTOS BANNER
========================= */
// Sin interacción JS requerida para esta sección.
// El hover del CTA y los estilos se manejan puramente con CSS.

/* =========================
   MATRIMONIOS
========================= */
// Sin interacción JS requerida para esta sección.
// Imagen, overlay y hover del CTA se manejan puramente con CSS.

/* =========================
   NUESTROS NÚMEROS
========================= */
document.addEventListener("DOMContentLoaded", function () {
  const stats = document.querySelectorAll("[data-numeros-stat]");

  if (!stats.length) return;

  function formatNumber(value, target) {
    // Preservar formato con punto de miles si el target >= 1000
    if (target >= 1000) {
      return Math.round(value).toLocaleString("es-CL");
    }
    return Math.round(value).toString();
  }

  function animateCounter(el) {
    const numberEl = el.querySelector(".numeros__stat-number");
    if (!numberEl || numberEl.dataset.animated) return;

    const target = parseFloat(numberEl.dataset.target);
    const prefix = numberEl.dataset.prefix || "";
    const suffix = numberEl.dataset.suffix || "";
    const duration = 1800;
    const startTime = performance.now();

    numberEl.dataset.animated = "true";

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing: ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;

      numberEl.textContent = prefix + formatNumber(current, target) + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        numberEl.textContent = prefix + formatNumber(target, target) + suffix;
      }
    }

    requestAnimationFrame(update);
  }

  // Activar cuando cada stat entra en el viewport
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 },
  );

  stats.forEach(function (stat) {
    observer.observe(stat);
  });
});

/* =========================
   SALONES
========================= */
// Sin interacción JS requerida para esta sección.
// Hover del CTA y link se manejan puramente con CSS.

/* =========================
   GASTRONOMÍA
========================= */
// Las flechas prev/next son solo visuales por ahora.
// Sin interacción JS requerida hasta definir su función.

/* =========================
   CALENDARIO
========================= */
document.addEventListener("DOMContentLoaded", function () {
  const slider = document.getElementById("calendarioSlider");
  const prevBtn = document.querySelector(".calendario__arrow--prev");
  const nextBtn = document.querySelector(".calendario__arrow--next");
  const dotsWrap = document.querySelector(".calendario__dots");

  if (!slider || !prevBtn || !nextBtn) return;

  const cards = Array.from(slider.querySelectorAll("[data-calendario-card]"));
  const total = cards.length;
  const visible = 2;
  let currentIndex = 0;
  let isAnimating = false;

  function getTotalPages() {
    return Math.ceil(total / visible);
  }

  function getCurrentPage() {
    return Math.floor(currentIndex / visible);
  }

  // --- DOTS ---
  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = "";
    const pages = getTotalPages();
    for (let i = 0; i < pages; i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "calendario__dot" + (i === 0 ? " is-active" : "");
      dot.setAttribute("aria-label", "Página " + (i + 1));
      dot.addEventListener("click", function () {
        if (isAnimating || i === getCurrentPage()) return;
        currentIndex = i * visible;
        showCards();
      });
      dotsWrap.appendChild(dot);
    }
  }

  function updateDots() {
    if (!dotsWrap) return;
    dotsWrap.querySelectorAll(".calendario__dot").forEach(function (dot, i) {
      dot.classList.toggle("is-active", i === getCurrentPage());
    });
  }

  function updateArrows() {
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex + visible >= total;
    const mobilePrev = document.getElementById("calendarioPrevMobile");
    const mobileNext = document.getElementById("calendarioNextMobile");
    if (mobilePrev) mobilePrev.disabled = currentIndex === 0;
    if (mobileNext) mobileNext.disabled = currentIndex + visible >= total;
  }

  // Muestra las cards correctas sin animación (init y resize)
  function showCards() {
    cards.forEach(function (card, i) {
      const inView = i >= currentIndex && i < currentIndex + visible;
      card.style.transition = "none";
      card.style.display = inView ? "" : "none";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    });
    updateArrows();
    updateDots();
  }

  // Muestra las cards con animación (navegación)
  function goTo(newIndex) {
    if (isAnimating) return;
    isAnimating = true;

    // Fade out actuales
    cards.forEach(function (card) {
      if (card.style.display !== "none") {
        card.style.transition = "opacity 0.28s ease, transform 0.28s ease";
        card.style.opacity = "0";
        card.style.transform = "translateY(-12px)";
      }
    });

    setTimeout(function () {
      currentIndex = newIndex;

      // Preparar nuevas cards fuera de vista
      cards.forEach(function (card, i) {
        const inView = i >= currentIndex && i < currentIndex + visible;
        card.style.transition = "none";
        card.style.display = inView ? "" : "none";
        if (inView) {
          card.style.opacity = "0";
          card.style.transform = "translateY(12px)";
        }
      });

      // Fade in
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          cards.forEach(function (card, i) {
            const inView = i >= currentIndex && i < currentIndex + visible;
            if (inView) {
              card.style.transition =
                "opacity 0.32s ease, transform 0.32s ease";
              card.style.opacity = "1";
              card.style.transform = "translateY(0)";
            }
          });
          updateArrows();
          updateDots();
          isAnimating = false;
        });
      });
    }, 300);
  }

  prevBtn.addEventListener("click", function () {
    if (isAnimating || currentIndex === 0) return;
    goTo(Math.max(0, currentIndex - visible));
  });

  nextBtn.addEventListener("click", function () {
    if (isAnimating || currentIndex + visible >= total) return;
    goTo(Math.min(total - visible, currentIndex + visible));
  });

  const mobilePrev = document.getElementById("calendarioPrevMobile");
  const mobileNext = document.getElementById("calendarioNextMobile");

  if (mobilePrev) {
    mobilePrev.addEventListener("click", function () {
      if (isAnimating || currentIndex === 0) return;
      goTo(Math.max(0, currentIndex - visible));
    });
  }

  if (mobileNext) {
    mobileNext.addEventListener("click", function () {
      if (isAnimating || currentIndex + visible >= total) return;
      goTo(Math.min(total - visible, currentIndex + visible));
    });
  }

  window.addEventListener("resize", function () {
    currentIndex = 0;
    isAnimating = false;
    showCards();
  });

  // Init
  buildDots();
  showCards();
});

/* =========================
   THIS IS THE PLACE
========================= */
// Sin interacción JS requerida.
// Imagen de fondo y logo centrado manejados puramente con CSS.

/* =========================
   FOOTER
========================= */
// Sin interacción JS requerida.
// El formulario se conectará al backend correspondiente.
