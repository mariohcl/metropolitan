// Hero slider — desactiva loop y navegación si solo hay 1 slide
document.querySelectorAll(".hero-slider").forEach(function (sliderEl) {
  var slides = sliderEl.querySelectorAll(".swiper-slide");
  var hasMultiple = slides.length > 1;

  new Swiper(sliderEl, {
    loop: hasMultiple,
    speed: 1200,
    effect: "fade",
    watchOverflow: true,

    fadeEffect: {
      crossFade: true,
    },

    slidesPerView: 1,

    navigation: hasMultiple
      ? {
          nextEl: sliderEl.querySelector(".hero-slider__button--next"),
          prevEl: sliderEl.querySelector(".hero-slider__button--prev"),
        }
      : false,

    pagination: hasMultiple
      ? {
          el: sliderEl.querySelector(".hero-slider__pagination"),
          clickable: true,
        }
      : false,
  });

  // Ocultar controles si hay 1 solo slide
  if (!hasMultiple) {
    var controls = sliderEl.querySelector(".hero-slide__controls");
    var pagination = sliderEl.querySelector(".hero-slider__pagination");
    if (controls) controls.style.display = "none";
    if (pagination) pagination.style.display = "none";
  }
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

    // Pausar smooth scroll del sitio
    if (window.lenisInstance) {
      window.lenisInstance.stop();
    }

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

    // Reanudar smooth scroll
    if (window.lenisInstance) {
      window.lenisInstance.start();
    }
  }

  // Permitir scroll dentro del mega menú
  // Desktop: wheel
  // Mobile: drag táctil vertical
  const megaMenuInner = document.querySelector(".mega-menu__inner");

  if (megaMenuInner) {
    // ----- DESKTOP / TRACKPAD -----
    megaMenuInner.addEventListener(
      "wheel",
      function (e) {
        if (!menuOpen) return;

        e.stopPropagation();

        const scrollable = megaMenuInner;
        const delta = e.deltaY;
        const top = scrollable.scrollTop;
        const maxScroll = scrollable.scrollHeight - scrollable.clientHeight;

        if ((delta > 0 && top < maxScroll) || (delta < 0 && top > 0)) {
          e.preventDefault();
          scrollable.scrollTop = top + delta;
        }
      },
      { passive: false },
    );

    // ----- MOBILE TOUCH -----
    let touchStartY = 0;
    let startScrollTop = 0;

    megaMenuInner.addEventListener(
      "touchstart",
      function (e) {
        if (!menuOpen) return;

        const touch = e.touches[0];
        touchStartY = touch.clientY;
        startScrollTop = megaMenuInner.scrollTop;
      },
      { passive: true },
    );

    megaMenuInner.addEventListener(
      "touchmove",
      function (e) {
        if (!menuOpen) return;

        const touch = e.touches[0];
        const deltaY = touchStartY - touch.clientY;

        megaMenuInner.scrollTop = startScrollTop + deltaY;
        e.stopPropagation();
      },
      { passive: true },
    );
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
   GASTRONOMÍA — Slider de imágenes
========================= */
document.addEventListener("DOMContentLoaded", function () {
  var slider = document.getElementById("gastronomiaSlider");
  var prevBtn = document.getElementById("gastronomiaSliderPrev");
  var nextBtn = document.getElementById("gastronomiaSliderNext");
  if (!slider || !prevBtn || !nextBtn) return;

  var slides = Array.from(slider.querySelectorAll(".gastronomia__slide"));
  var current = 0;

  function goTo(idx) {
    slides[current].classList.remove("is-active");
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add("is-active");
  }

  // Inicializar primer slide
  slides[0].classList.add("is-active");

  prevBtn.addEventListener("click", function () {
    goTo(current - 1);
  });
  nextBtn.addEventListener("click", function () {
    goTo(current + 1);
  });
});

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

/* =========================
   SMOOTH SCROLL — Lenis
   Desplazamiento suave nativo con inercia
========================= */
document.addEventListener("DOMContentLoaded", function () {
  // Lenis se carga desde CDN en el HTML
  if (typeof Lenis === "undefined") return;

  const lenis = new Lenis({
    duration: 1.2,
    easing: function (t) {
      return Math.min(1, 1.001 - Math.pow(2, -10 * t));
    },
    smooth: true,
    smoothTouch: false,
    wrapper: window,
    content: document.documentElement,
  });

  // Integrar con requestAnimationFrame
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Exponer globalmente para otros módulos
  window.lenisInstance = lenis;

  // Recalcular alto cuando todo (imágenes incluidas) haya cargado
  window.addEventListener("load", function () {
    lenis.resize();
  });

  // Las imágenes lazy cargan después de DOMContentLoaded y empujan el contenido.
  // Cada vez que una carga, recalculamos para que Lenis sepa el nuevo alto.
  document.querySelectorAll("img[loading='lazy']").forEach(function (img) {
    if (img.complete) return; // ya estaba en caché
    img.addEventListener(
      "load",
      function () {
        lenis.resize();
      },
      { once: true },
    );
  });

  // Safety net: si Lenis se queda detenido sin que haya menú abierto, lo reactiva
  document.addEventListener("keydown", function (e) {
    if (!window.lenisInstance) return;
    var menuOpen = document.body.classList.contains("menu-open");
    if (!menuOpen) window.lenisInstance.start();
  });

  // Al hacer click fuera de zonas especiales, asegurar que Lenis corre
  document.addEventListener("click", function () {
    if (!window.lenisInstance) return;
    var menuOpen = document.body.classList.contains("menu-open");
    if (!menuOpen) {
      setTimeout(function () {
        window.lenisInstance.start();
      }, 100);
    }
  });
});

/* =========================
   SCROLL TO TOP
   Botón con progreso circular que aparece al bajar
========================= */
document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("scrollToTop");
  if (!btn) return;

  const circle = btn.querySelector(".scroll-top__circle");
  const circumference = circle
    ? parseFloat(circle.getAttribute("stroke-dasharray") || 0)
    : 0;

  function updateScrollProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const progress = docHeight > 0 ? scrollTop / docHeight : 0;

    // Mostrar/ocultar botón
    if (scrollTop > 400) {
      btn.classList.add("is-visible");
    } else {
      btn.classList.remove("is-visible");
    }

    // Actualizar progreso del círculo
    if (circle && circumference) {
      const offset = circumference - progress * circumference;
      circle.style.strokeDashoffset = offset;
    }
  }

  window.addEventListener("scroll", updateScrollProgress, { passive: true });

  btn.addEventListener("click", function () {
    if (window.lenisInstance) {
      window.lenisInstance.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  updateScrollProgress();
});

/* =========================
   ANIMACIONES AL APARECER — Intersection Observer
   Los elementos con [data-animate] aparecen al entrar al viewport
========================= */
document.addEventListener("DOMContentLoaded", function () {
  const elements = document.querySelectorAll("[data-animate]");
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Delay base de 200ms + delay personalizado del elemento
          const extraDelay = parseInt(entry.target.dataset.delay || 0);
          const baseDelay = 200;
          setTimeout(function () {
            entry.target.classList.add("is-animated");
          }, baseDelay + extraDelay);
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.25, // El elemento debe ser 25% visible antes de activarse
      rootMargin: "0px 0px -60px 0px", // Margen negativo — se activa un poco más tarde
    },
  );

  elements.forEach(function (el) {
    observer.observe(el);
  });
});

/* =========================
   CUSTOM CURSOR
   Anillo grande sigue exacto al mouse (llega primero)
   Punto pequeño sigue con retraso usando lerp (llega después)
   Cursor nativo del sistema permanece visible
   Solo en desktop — no activa en touch devices
========================= */
document.addEventListener("DOMContentLoaded", function () {
  // No activar en dispositivos táctiles
  if (window.matchMedia("(hover: none)").matches) return;

  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  if (!dot || !ring) return;

  let mouseX = 0,
    mouseY = 0; // Posición real del mouse
  let dotX = 0,
    dotY = 0; // Posición del punto (lerp lento)
  let ringX = 0,
    ringY = 0; // Posición del anillo (lerp rápido)
  let visible = false;

  const LERP_RING = 0.08; // Anillo — llega primero pero con inercia
  const LERP_DOT = 0.03; // Punto  — llega después, más lento

  // Actualizar posición del mouse
  document.addEventListener("mousemove", function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!visible) {
      visible = true;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
      // Inicializar posiciones para evitar salto desde 0,0
      dotX = ringX = mouseX;
      dotY = ringY = mouseY;
    }
  });

  // Ocultar al salir de la ventana
  document.addEventListener("mouseleave", function () {
    dot.style.opacity = "0";
    ring.style.opacity = "0";
    visible = false;
  });

  // Agrandar anillo sobre elementos interactivos
  const interactiveSelector =
    "a, button, [data-event-card], .calendario__card-link, input, select, textarea, label";

  document.addEventListener("mouseover", function (e) {
    if (e.target.closest(interactiveSelector)) {
      ring.classList.add("is-hovering");
    }
  });

  document.addEventListener("mouseout", function (e) {
    if (e.target.closest(interactiveSelector)) {
      ring.classList.remove("is-hovering");
    }
  });

  // Animación de ambos con lerp — anillo más rápido, punto más lento
  function animate() {
    ringX += (mouseX - ringX) * LERP_RING;
    ringY += (mouseY - ringY) * LERP_RING;
    ring.style.transform =
      "translate(" + ringX + "px, " + ringY + "px) translate(-50%, -50%)";

    dotX += (mouseX - dotX) * LERP_DOT;
    dotY += (mouseY - dotY) * LERP_DOT;
    dot.style.transform =
      "translate(" + dotX + "px, " + dotY + "px) translate(-50%, -50%)";

    requestAnimationFrame(animate);
  }

  animate();
});

/* =========================
   SALON DETAIL — Slider de imágenes
   Swiper con flechas circulares y dots en mobile
========================= */
document.addEventListener("DOMContentLoaded", function () {
  const sliderEl = document.querySelector(".salon-detail__slider");
  if (!sliderEl) return;

  new Swiper(".salon-detail__slider", {
    loop: true,
    speed: 700,
    effect: "fade",
    fadeEffect: { crossFade: true },
    navigation: {
      prevEl: ".salon-detail__btn--prev",
      nextEl: ".salon-detail__btn--next",
    },
    pagination: {
      el: ".salon-detail__pagination",
      clickable: true,
    },
  });
});

/* =========================
   PLANTA ALTA — Plano General mobile + Dropdown salones
========================= */
document.addEventListener("DOMContentLoaded", function () {
  // Botón VER PLANTA ALTA — mobile con visor zoom + pan
  const verPlanoBtn = document.getElementById("verPlanoBtn");
  const planoMobileImg = document.getElementById("planoMobileImg");
  const planoViewer = document.getElementById("planoViewer");
  const planoImg = document.getElementById("planoViewerImg");
  const zoomInBtn = document.getElementById("planoZoomIn");
  const zoomOutBtn = document.getElementById("planoZoomOut");

  if (verPlanoBtn && planoMobileImg) {
    verPlanoBtn.addEventListener("click", function () {
      const isOpen = planoMobileImg.classList.toggle("is-open");
      planoMobileImg.setAttribute("aria-hidden", !isOpen);
      verPlanoBtn.textContent = isOpen
        ? "OCULTAR PLANTA ALTA"
        : "VER PLANTA ALTA";
      if (isOpen) initViewer();
    });
  }

  function initViewer() {
    if (!planoViewer || !planoImg) return;

    let scale = 1;
    let originX = 0;
    let originY = 0;
    const MIN_SCALE = 1;
    const MAX_SCALE = 4;
    const ZOOM_STEP = 0.4;

    function clamp(val, min, max) {
      return Math.max(min, Math.min(max, val));
    }

    function applyTransform() {
      // Limitar pan para que la imagen no salga del contenedor
      const viewerW = planoViewer.offsetWidth;
      const viewerH = planoViewer.offsetHeight;
      const imgW = planoImg.naturalWidth || planoImg.offsetWidth;
      const imgH = planoImg.naturalHeight || planoImg.offsetHeight;
      const scaledW = imgW * scale;
      const scaledH = imgH * scale;

      const maxX = 0;
      const minX = Math.min(0, viewerW - scaledW);
      const maxY = 0;
      const minY = Math.min(0, viewerH - scaledH);

      originX = clamp(originX, minX, maxX);
      originY = clamp(originY, minY, maxY);

      planoImg.style.transform =
        "translate(" + originX + "px, " + originY + "px) scale(" + scale + ")";
    }

    function zoomTo(newScale, focalX, focalY) {
      // Zoom hacia el punto focal
      const prevScale = scale;
      scale = clamp(newScale, MIN_SCALE, MAX_SCALE);
      const ratio = scale / prevScale;
      originX = focalX - ratio * (focalX - originX);
      originY = focalY - ratio * (focalY - originY);
      applyTransform();
    }

    // --- Botones + / - ---
    if (zoomInBtn) {
      zoomInBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        const cx = planoViewer.offsetWidth / 2;
        const cy = planoViewer.offsetHeight / 2;
        zoomTo(scale + ZOOM_STEP, cx, cy);
      });
    }
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        const cx = planoViewer.offsetWidth / 2;
        const cy = planoViewer.offsetHeight / 2;
        zoomTo(scale - ZOOM_STEP, cx, cy);
        if (scale <= MIN_SCALE) {
          originX = 0;
          originY = 0;
          applyTransform();
        }
      });
    }

    // --- Doble tap para zoom ---
    let lastTap = 0;
    planoViewer.addEventListener("touchend", function (e) {
      const now = Date.now();
      if (now - lastTap < 300 && e.changedTouches.length === 1) {
        const rect = planoViewer.getBoundingClientRect();
        const fx = e.changedTouches[0].clientX - rect.left;
        const fy = e.changedTouches[0].clientY - rect.top;
        zoomTo(scale > MIN_SCALE ? MIN_SCALE : 2.2, fx, fy);
        if (scale <= MIN_SCALE) {
          originX = 0;
          originY = 0;
          applyTransform();
        }
      }
      lastTap = now;
    });

    // --- Pan con 1 dedo ---
    let isDragging = false;
    let dragStartX = 0,
      dragStartY = 0;
    let startOriginX = 0,
      startOriginY = 0;

    planoViewer.addEventListener(
      "touchstart",
      function (e) {
        if (e.touches.length === 1) {
          isDragging = true;
          dragStartX = e.touches[0].clientX;
          dragStartY = e.touches[0].clientY;
          startOriginX = originX;
          startOriginY = originY;
          lastPinchDist = null;
        }
      },
      { passive: true },
    );

    planoViewer.addEventListener(
      "touchmove",
      function (e) {
        if (e.touches.length === 2) {
          // --- Pinch zoom ---
          isDragging = false;
          const t1 = e.touches[0],
            t2 = e.touches[1];
          const dist = Math.hypot(
            t2.clientX - t1.clientX,
            t2.clientY - t1.clientY,
          );
          if (lastPinchDist !== null) {
            const rect = planoViewer.getBoundingClientRect();
            const fx = (t1.clientX + t2.clientX) / 2 - rect.left;
            const fy = (t1.clientY + t2.clientY) / 2 - rect.top;
            const newScale = scale * (dist / lastPinchDist);
            zoomTo(newScale, fx, fy);
          }
          lastPinchDist = dist;
          e.preventDefault();
        } else if (e.touches.length === 1 && isDragging) {
          const dx = e.touches[0].clientX - dragStartX;
          const dy = e.touches[0].clientY - dragStartY;
          originX = startOriginX + dx;
          originY = startOriginY + dy;
          applyTransform();
          e.preventDefault();
        }
      },
      { passive: false },
    );

    planoViewer.addEventListener("touchend", function () {
      if (e.touches && e.touches.length < 2) lastPinchDist = null;
      isDragging = false;
    });

    // --- Pan con mouse (desktop) ---
    planoViewer.addEventListener("mousedown", function (e) {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      startOriginX = originX;
      startOriginY = originY;
      planoViewer.style.cursor = "grabbing";
    });
    window.addEventListener("mousemove", function (e) {
      if (!isDragging) return;
      originX = startOriginX + (e.clientX - dragStartX);
      originY = startOriginY + (e.clientY - dragStartY);
      applyTransform();
    });
    window.addEventListener("mouseup", function () {
      isDragging = false;
      planoViewer.style.cursor = "grab";
    });

    // Wheel zoom en desktop
    planoViewer.addEventListener(
      "wheel",
      function (e) {
        e.preventDefault();
        const rect = planoViewer.getBoundingClientRect();
        const fx = e.clientX - rect.left;
        const fy = e.clientY - rect.top;
        const delta = e.deltaY > 0 ? -ZOOM_STEP : ZOOM_STEP;
        zoomTo(scale + delta, fx, fy);
      },
      { passive: false },
    );

    var lastPinchDist = null;

    // Init: esperar a que cargue la imagen para centrar
    function resetView() {
      scale = 1.6; // zoom inicial para que se vea grande
      originX = -(planoImg.offsetWidth * 0.6) / 2;
      originY = 0;
      applyTransform();
    }

    if (planoImg.complete) {
      resetView();
    } else {
      planoImg.addEventListener("load", resetView, { once: true });
    }
  }

  // Dropdown mobile — mostrar salon seleccionado
  const salonSelect = document.getElementById("salonSelect");
  const fichas = document.querySelectorAll(".salon-ficha");
  if (!salonSelect || !fichas.length) return;

  function showSalon(id) {
    fichas.forEach(function (ficha) {
      if (!id) {
        ficha.classList.remove("is-visible");
      } else {
        ficha.classList.toggle("is-visible", ficha.dataset.salonId === id);
      }
    });
  }

  salonSelect.addEventListener("change", function () {
    var selected = this.value;
    showSalon(selected);
    // Siempre volver al placeholder para que el select invite a seguir eligiendo
    this.value = "";
  });

  // En desktop mostrar todas; en mobile pre-seleccionar el primero
  function handleResize() {
    const isDesktop = window.matchMedia("(min-width: 992px)").matches;
    if (isDesktop) {
      fichas.forEach(function (ficha) {
        ficha.style.display = "";
      });
      salonSelect.value = "";
    } else {
      // Mostrar el primer salón automáticamente, select siempre en placeholder
      const firstOption = salonSelect.querySelector(
        "option[value]:not([value=''])",
      );
      if (firstOption) {
        showSalon(firstOption.value);
      }
      salonSelect.value = "";
    }
  }

  window.addEventListener("resize", handleResize);
  handleResize();
});

/* =========================
   MODAL FOTOS — Galería por salón
========================= */
document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("fotosModal");
  const overlay = document.getElementById("fotosModalOverlay");
  const closeBtn = document.getElementById("fotosModalClose");
  const wrapper = document.getElementById("fotosModalWrapper");
  if (!modal || !wrapper) return;

  let modalSwiper = null;

  function openModal(fotos) {
    // Insertar imágenes
    wrapper.innerHTML = fotos
      .map(function (src) {
        return (
          '<div class="swiper-slide"><img src="' +
          src +
          '" alt="Foto salón Metropolitan Santiago" loading="lazy" /></div>'
        );
      })
      .join("");

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open"); // bloquea scroll

    // Inicializar Swiper del modal
    if (modalSwiper) modalSwiper.destroy(true, true);
    modalSwiper = new Swiper(".fotos-modal__slider", {
      loop: fotos.length > 1,
      speed: 600,
      navigation: {
        prevEl: ".fotos-modal__btn--prev",
        nextEl: ".fotos-modal__btn--next",
      },
      pagination: {
        el: ".fotos-modal__pagination",
        clickable: true,
      },
    });
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
    if (modalSwiper) {
      modalSwiper.destroy(true, true);
      modalSwiper = null;
    }
    wrapper.innerHTML = "";
  }

  // Abrir al click en VER FOTOS
  document.addEventListener("click", function (e) {
    const btn = e.target.closest(".ver-fotos-btn");
    if (!btn) return;
    e.preventDefault();
    const fotos = btn.dataset.fotos.split(",").map(function (s) {
      return s.trim();
    });
    openModal(fotos);
  });

  // Cerrar
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (overlay) overlay.addEventListener("click", closeModal);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });
});

/* =========================
   CALENDARIO — Filtros, búsqueda en vivo y paginación
   - Búsqueda en vivo mientras se escribe
   - Filtro por tipo de evento (select)
   - Filtro por mes (select)
   - Botón APLICAR FILTROS
   - Paginación de 6 en 6 con botón "Ver más"
   - Título dinámico según filtro activo
   WP: reemplazar por AJAX + WP_Query
========================= */
document.addEventListener("DOMContentLoaded", function () {
  var buscarInput = document.getElementById("calBuscar");
  var tipoSelect = document.getElementById("calTipo");
  var mesSelect = document.getElementById("calMes");
  var aplicarBtn = document.getElementById("calAplicar");
  var verMasBtn = document.getElementById("calVerMas");
  var verMasWrap = document.getElementById("calVerMasWrap");
  var emptyMsg = document.getElementById("calEmpty");
  var tituloEl = document.getElementById("calTituloSeccion");

  if (!document.getElementById("calGrid")) return;

  var mesLabels = {
    "2026-03": "MARZO 2026",
    "2026-04": "ABRIL 2026",
    "2026-05": "MAYO 2026",
    "2026-06": "JUNIO 2026",
  };

  var PAGE_SIZE = 6;
  var visibleCards = [];
  var shown = 0;

  var allCards = Array.from(document.querySelectorAll(".cal-card"));

  function actualizarTitulo() {
    if (!tituloEl) return;
    var mes = mesSelect ? mesSelect.value : "";
    var tipo = tipoSelect ? tipoSelect.value : "";
    var buscar = buscarInput ? buscarInput.value.trim() : "";

    // Solo mostrar el titulo si hay un filtro activo
    var hayFiltro = mes || tipo || buscar;

    if (!hayFiltro) {
      tituloEl.classList.remove("is-visible");
      tituloEl.textContent = "";
      return;
    }

    tituloEl.classList.add("is-visible");

    if (mes && mesLabels[mes]) {
      tituloEl.textContent = mesLabels[mes];
    } else if (tipo) {
      tituloEl.textContent = tipo.charAt(0).toUpperCase() + tipo.slice(1);
    } else if (buscar) {
      tituloEl.textContent = "Búsqueda: " + buscar;
    }
  }

  function filtrarCards() {
    var buscar = buscarInput ? buscarInput.value.toLowerCase().trim() : "";
    var tipo = tipoSelect ? tipoSelect.value.toLowerCase() : "";
    var mes = mesSelect ? mesSelect.value : "";

    visibleCards = allCards.filter(function (card) {
      var tituloCard = (card.dataset.titulo || "").toLowerCase();
      var tipoCard = (card.dataset.tipo || "").toLowerCase();
      var fechaCard = card.dataset.fecha || "";

      var okBuscar = !buscar || tituloCard.includes(buscar);
      var okTipo = !tipo || tipoCard === tipo;
      var okMes = !mes || fechaCard === mes;

      return okBuscar && okTipo && okMes;
    });
  }

  function renderCards() {
    allCards.forEach(function (card) {
      card.style.display = "none";
    });

    visibleCards.slice(0, shown).forEach(function (card) {
      card.style.display = "";
    });

    if (emptyMsg) {
      emptyMsg.hidden = visibleCards.length > 0;
    }

    if (verMasWrap) {
      verMasWrap.style.display = shown < visibleCards.length ? "" : "none";
    }

    // Notificar a Lenis que el DOM cambió para que recalcule la altura
    setTimeout(function () {
      if (window.lenisInstance) {
        window.lenisInstance.resize();
      }
    }, 50);
  }

  function aplicar() {
    filtrarCards();
    shown = Math.min(PAGE_SIZE, visibleCards.length);
    actualizarTitulo();
    renderCards();
  }

  // Inicializar
  aplicar();

  // Búsqueda en vivo mientras escribe
  if (buscarInput) {
    buscarInput.addEventListener("input", function () {
      aplicar();
    });
  }

  // Botón APLICAR FILTROS
  if (aplicarBtn) {
    aplicarBtn.addEventListener("click", function () {
      aplicar();
    });
  }

  // Cambio en select tipo — aplica inmediato
  if (tipoSelect) {
    tipoSelect.addEventListener("change", function () {
      aplicar();
    });
  }

  // Cambio en select mes — aplica inmediato
  if (mesSelect) {
    mesSelect.addEventListener("change", function () {
      aplicar();
    });
  }

  // Ver más — carga 6 más
  if (verMasBtn) {
    verMasBtn.addEventListener("click", function () {
      shown = Math.min(shown + PAGE_SIZE, visibleCards.length);
      renderCards();
    });
  }
});

/* =========================
   EVENTO — TE PUEDE INTERESAR
   Dots de paginación para el slider mobile horizontal
========================= */
document.addEventListener("DOMContentLoaded", function () {
  var slider = document.getElementById("evRelacionadosSlider");
  var dotsWrap = document.getElementById("evRelacionadosDots");
  if (!slider || !dotsWrap) return;

  var cards = Array.from(slider.querySelectorAll(".ev-relacionados__card"));
  if (!cards.length) return;

  // Generar dots
  var dots = cards.map(function (_, i) {
    var btn = document.createElement("button");
    btn.className = "ev-relacionados__dot" + (i === 0 ? " is-active" : "");
    btn.setAttribute("aria-label", "Evento " + (i + 1));
    btn.addEventListener("click", function () {
      cards[i].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "start",
      });
    });
    dotsWrap.appendChild(btn);
    return btn;
  });

  // Actualizar dot activo al hacer scroll
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var idx = cards.indexOf(entry.target);
          dots.forEach(function (d) {
            d.classList.remove("is-active");
          });
          if (dots[idx]) dots[idx].classList.add("is-active");
        }
      });
    },
    { root: slider, threshold: 0.6 },
  );

  cards.forEach(function (card) {
    observer.observe(card);
  });
});

/* =========================
   PILARES — Slider mobile con dots
   Scroll snap nativo + dots de paginación
========================= */
document.addEventListener("DOMContentLoaded", function () {
  var slider = document.getElementById("qsPilaresSlider");
  var dotsWrap = document.getElementById("qsPilaresDots");
  if (!slider || !dotsWrap) return;

  var pilares = Array.from(slider.querySelectorAll(".qs-pilar"));
  if (!pilares.length) return;

  var dots = [];
  var currentIdx = 0;

  function isMobile() {
    return window.matchMedia("(max-width: 640px)").matches;
  }

  function buildDots() {
    dotsWrap.innerHTML = "";
    dots = [];
    pilares.forEach(function (_, i) {
      var btn = document.createElement("button");
      btn.className = "qs-pilares__dot" + (i === 0 ? " is-active" : "");
      btn.setAttribute("aria-label", "Pilar " + (i + 1));
      btn.addEventListener("click", function () {
        slider.scrollTo({ left: slider.clientWidth * i, behavior: "smooth" });
      });
      dotsWrap.appendChild(btn);
      dots.push(btn);
    });
  }

  function updateDots(idx) {
    currentIdx = idx;
    dots.forEach(function (d, i) {
      d.classList.toggle("is-active", i === idx);
    });
  }

  // Actualizar dot activo al scroll
  var scrollTimer;
  slider.addEventListener(
    "scroll",
    function () {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () {
        if (!isMobile()) return;
        var idx = Math.round(slider.scrollLeft / slider.clientWidth);
        updateDots(idx);
      }, 60);
    },
    { passive: true },
  );

  // Init
  if (isMobile()) buildDots();

  window.addEventListener("resize", function () {
    if (isMobile()) {
      buildDots();
    } else {
      dotsWrap.innerHTML = "";
      dots = [];
    }
  });
});

/* =========================
   ¿POR QUÉ SANTIAGO? — Sliders mobile con dots
   Mismo patrón que pilares de quienes-somos
========================= */
document.addEventListener("DOMContentLoaded", function () {
  var sliderConfigs = [
    { sliderId: "psReconocimientosSlider", dotsId: "psReconocimientosDots" },
    { sliderId: "psPorqueSlider", dotsId: "psPorqueDots" },
    { sliderId: "psExperienciasSlider", dotsId: "psExperienciasDots" },
    { sliderId: "psInfoSlider", dotsId: "psInfoDots" },
  ];

  function isMobile() {
    return window.matchMedia("(max-width: 640px)").matches;
  }

  function initSlider(sliderId, dotsId) {
    var slider = document.getElementById(sliderId);
    var dotsWrap = document.getElementById(dotsId);
    if (!slider || !dotsWrap) return;

    var items = Array.from(slider.querySelectorAll(".qs-pilar"));
    if (!items.length) return;

    var dots = [];

    function buildDots() {
      dotsWrap.innerHTML = "";
      dots = [];
      items.forEach(function (_, i) {
        var btn = document.createElement("button");
        btn.className = "qs-pilares__dot" + (i === 0 ? " is-active" : "");
        btn.setAttribute("aria-label", "Item " + (i + 1));
        btn.addEventListener("click", function () {
          slider.scrollTo({ left: slider.clientWidth * i, behavior: "smooth" });
        });
        dotsWrap.appendChild(btn);
        dots.push(btn);
      });
    }

    var scrollTimer;
    slider.addEventListener(
      "scroll",
      function () {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(function () {
          if (!isMobile()) return;
          var idx = Math.round(slider.scrollLeft / slider.clientWidth);
          dots.forEach(function (d, i) {
            d.classList.toggle("is-active", i === idx);
          });
        }, 60);
      },
      { passive: true },
    );

    if (isMobile()) buildDots();

    window.addEventListener("resize", function () {
      if (isMobile()) {
        buildDots();
      } else {
        dotsWrap.innerHTML = "";
        dots = [];
      }
    });
  }

  sliderConfigs.forEach(function (cfg) {
    initSlider(cfg.sliderId, cfg.dotsId);
  });
});

/* =========================
   VALOR — EQUIPO slider mobile
   2 personas por pantalla, dots de paginación
========================= */
document.addEventListener("DOMContentLoaded", function () {
  var slider = document.getElementById("vlEquipoSlider");
  var dotsWrap = document.getElementById("vlEquipoDots");
  if (!slider || !dotsWrap) return;

  var miembros = Array.from(slider.querySelectorAll(".vl-miembro"));
  if (!miembros.length) return;

  var dots = [];
  var perPage = 2; // 2 personas por pantalla

  function isMobile() {
    return window.matchMedia("(max-width: 640px)").matches;
  }

  function totalPages() {
    return Math.ceil(miembros.length / perPage);
  }

  function buildDots() {
    dotsWrap.innerHTML = "";
    dots = [];
    var pages = totalPages();
    for (var i = 0; i < pages; i++) {
      (function (page) {
        var btn = document.createElement("button");
        btn.className = "vl-equipo__dot" + (page === 0 ? " is-active" : "");
        btn.setAttribute("aria-label", "Página " + (page + 1));
        btn.addEventListener("click", function () {
          /* Scroll al primer miembro de esa página */
          var target = miembros[page * perPage];
          if (target) {
            slider.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
          }
        });
        dotsWrap.appendChild(btn);
        dots.push(btn);
      })(i);
    }
  }

  function updateDots() {
    var scrollLeft = slider.scrollLeft;
    var pageWidth = slider.clientWidth;
    var page = Math.round(scrollLeft / pageWidth);
    dots.forEach(function (d, i) {
      d.classList.toggle("is-active", i === page);
    });
  }

  var scrollTimer;
  slider.addEventListener(
    "scroll",
    function () {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(updateDots, 60);
    },
    { passive: true },
  );

  if (isMobile()) buildDots();

  window.addEventListener("resize", function () {
    if (isMobile()) {
      buildDots();
    } else {
      dotsWrap.innerHTML = "";
      dots = [];
    }
  });
});

/* =========================
   VALOR — PILARES slider mobile
   1 pilar por pantalla, dots de paginación
========================= */
document.addEventListener("DOMContentLoaded", function () {
  var slider = document.getElementById("vlPilaresSlider");
  var dotsWrap = document.getElementById("vlPilaresDots");
  if (!slider || !dotsWrap) return;

  var items = Array.from(slider.querySelectorAll(".vl-pilar"));
  if (!items.length) return;

  var dots = [];

  function isMobile() {
    return window.matchMedia("(max-width: 640px)").matches;
  }

  function buildDots() {
    dotsWrap.innerHTML = "";
    dots = [];
    items.forEach(function (_, i) {
      var btn = document.createElement("button");
      btn.className = "vl-pilares__dot" + (i === 0 ? " is-active" : "");
      btn.setAttribute("aria-label", "Pilar " + (i + 1));
      btn.addEventListener("click", function () {
        slider.scrollTo({ left: slider.clientWidth * i, behavior: "smooth" });
      });
      dotsWrap.appendChild(btn);
      dots.push(btn);
    });
  }

  var scrollTimer;
  slider.addEventListener(
    "scroll",
    function () {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () {
        if (!isMobile()) return;
        var idx = Math.round(slider.scrollLeft / slider.clientWidth);
        dots.forEach(function (d, i) {
          d.classList.toggle("is-active", i === idx);
        });
      }, 60);
    },
    { passive: true },
  );

  if (isMobile()) buildDots();

  window.addEventListener("resize", function () {
    if (isMobile()) {
      buildDots();
    } else {
      dotsWrap.innerHTML = "";
      dots = [];
    }
  });
});

/* =========================
   VALOR — CIFRAS
   Desktop: slider prev/next con contador animado
   Mobile: slider con dots
========================= */
document.addEventListener("DOMContentLoaded", function () {
  /* ── DESKTOP SLIDER ── */
  var track = document.getElementById("vlCifrasTrack");
  var prevBtn = document.getElementById("vlCifrasPrev");
  var nextBtn = document.getElementById("vlCifrasNext");
  var dotsWrap = document.getElementById("vlCifrasDots");

  if (track) {
    var cifras = Array.from(track.querySelectorAll(".vl-cifra"));
    var current = 0;
    var total = cifras.length;
    var dots = [];

    // Construir dots
    cifras.forEach(function (_, i) {
      var btn = document.createElement("button");
      btn.className = "vl-cifras__dot" + (i === 0 ? " is-active" : "");
      btn.setAttribute("aria-label", "Cifra " + (i + 1));
      btn.addEventListener("click", function () {
        goTo(i);
      });
      dotsWrap.appendChild(btn);
      dots.push(btn);
    });

    function goTo(idx) {
      current = idx;
      track.style.transform = "translateX(-" + 100 * current + "%)";
      dots.forEach(function (d, i) {
        d.classList.toggle("is-active", i === current);
      });
      if (prevBtn) prevBtn.disabled = current === 0;
      if (nextBtn) nextBtn.disabled = current === total - 1;
    }

    if (prevBtn)
      prevBtn.addEventListener("click", function () {
        if (current > 0) goTo(current - 1);
      });
    if (nextBtn)
      nextBtn.addEventListener("click", function () {
        if (current < total - 1) goTo(current + 1);
      });

    // Activar primer slide cuando entra al viewport
    var io = new IntersectionObserver(
      function (entries) {
        if (entries[0].isIntersecting) {
          goTo(0);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    if (track.parentElement) io.observe(track.parentElement);
  }

  /* ── MOBILE SLIDER ── */
  var mTrack = document.getElementById("vlCifrasMobileTrack");
  var mDotsWrap = document.getElementById("vlCifrasMobileDots");

  if (mTrack && mDotsWrap) {
    var mItems = Array.from(mTrack.querySelectorAll(".vl-cifra-mobile"));
    var mDots = [];

    mItems.forEach(function (_, i) {
      var btn = document.createElement("button");
      btn.className = "vl-cifras__mobile-dot" + (i === 0 ? " is-active" : "");
      btn.setAttribute("aria-label", "Cifra " + (i + 1));
      btn.addEventListener("click", function () {
        mTrack.scrollTo({ left: mTrack.clientWidth * i, behavior: "smooth" });
      });
      mDotsWrap.appendChild(btn);
      mDots.push(btn);
    });

    var mTimer;
    mTrack.addEventListener(
      "scroll",
      function () {
        clearTimeout(mTimer);
        mTimer = setTimeout(function () {
          var idx = Math.round(mTrack.scrollLeft / mTrack.clientWidth);
          mDots.forEach(function (d, i) {
            d.classList.toggle("is-active", i === idx);
          });
        }, 80);
      },
      { passive: true },
    );
  }
});

/* =========================
   PRESENCIA INTERNACIONAL
   Mobile: zoom pinch + pan drag
========================= */
document.addEventListener("DOMContentLoaded", function () {
  var wrap = document.getElementById("qsImgWrap");
  var img = document.getElementById("qsMapaImg");
  if (!wrap || !img) return;

  /* Solo activa en dispositivos touch — en desktop la imagen es estática */
  if (!("ontouchstart" in window) && !navigator.maxTouchPoints) return;

  var scale = 1;
  var tx = 0,
    ty = 0;
  var MIN_SCALE = 1;
  var MAX_SCALE = 4;

  var isDragging = false;
  var startX = 0,
    startY = 0;
  var startTx = 0,
    startTy = 0;
  var lastPinchDist = null;
  var lastTap = 0;

  function applyTransform() {
    img.style.transform =
      "translate3d(" + tx + "px," + ty + "px,0) scale(" + scale + ")";
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function clampTranslate() {
    var wrapW = wrap.clientWidth;
    var wrapH = wrap.clientHeight;
    var scaledW = wrapW * scale;
    var scaledH = (img.naturalHeight / img.naturalWidth) * wrapW * scale;
    tx = clamp(tx, Math.min(wrapW - scaledW, 0), 0);
    ty = clamp(ty, Math.min(wrapH - scaledH, 0), 0);
  }

  function zoomAround(focalX, focalY, newScale) {
    newScale = clamp(newScale, MIN_SCALE, MAX_SCALE);
    var ratio = newScale / scale;
    tx = focalX - ratio * (focalX - tx);
    ty = focalY - ratio * (focalY - ty);
    scale = newScale;
    clampTranslate();
    applyTransform();
  }

  function resetView() {
    scale = 1;
    tx = 0;
    ty = 0;
    applyTransform();
  }

  function getPinchDist(t) {
    return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  }

  function stopLenis() {
    if (window.lenisInstance) window.lenisInstance.stop();
  }
  function startLenis() {
    if (window.lenisInstance) window.lenisInstance.start();
  }

  /* ── Capturar en la fase de CAPTURE para llegar antes que Lenis ── */
  wrap.addEventListener(
    "touchstart",
    function (e) {
      stopLenis();

      if (e.touches.length === 1) {
        isDragging = true;
        lastPinchDist = null;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        startTx = tx;
        startTy = ty;
      } else if (e.touches.length === 2) {
        isDragging = false;
        lastPinchDist = getPinchDist(e.touches);
      }
    },
    { passive: true, capture: true },
  );

  wrap.addEventListener(
    "touchmove",
    function (e) {
      /* Solo bloquear el scroll de página si hay zoom activo o es un gesto pinch.
         Con scale === 1 y 1 dedo, dejamos pasar el evento para que Lenis
         pueda seguir scrolleando la página normalmente. */
      if (scale > 1 || e.touches.length === 2) {
        e.preventDefault();
        e.stopPropagation();
      }

      if (e.touches.length === 1 && isDragging) {
        tx = startTx + (e.touches[0].clientX - startX);
        ty = startTy + (e.touches[0].clientY - startY);
        clampTranslate();
        applyTransform();
      } else if (e.touches.length === 2) {
        var dist = getPinchDist(e.touches);
        if (lastPinchDist !== null) {
          var rect = wrap.getBoundingClientRect();
          var fx =
            (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left;
          var fy = (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top;
          zoomAround(fx, fy, scale * (dist / lastPinchDist));
        }
        lastPinchDist = dist;
      }
    },
    { passive: false, capture: true },
  );

  wrap.addEventListener(
    "touchend",
    function (e) {
      /* Siempre resetear estado y reactivar Lenis al soltar cualquier dedo.
         Antes sólo se llamaba cuando touches.length === 0, lo que fallaba
         en gestos multitáctiles donde los dedos se sueltan desfasados. */
      isDragging = false;
      lastPinchDist = null;
      startLenis();

      /* Doble tap — solo cuando ya no quedan toques */
      if (e.touches.length === 0) {
        var now = Date.now();
        if (now - lastTap < 300 && e.changedTouches.length === 1) {
          var rect = wrap.getBoundingClientRect();
          var fx = e.changedTouches[0].clientX - rect.left;
          var fy = e.changedTouches[0].clientY - rect.top;
          if (scale > 1) {
            resetView();
          } else {
            zoomAround(fx, fy, 2.5);
          }
        }
        lastTap = now;
      }
    },
    { passive: true, capture: true },
  );

  /* Touchcancel — siempre reactivar Lenis */
  wrap.addEventListener(
    "touchcancel",
    function () {
      isDragging = false;
      lastPinchDist = null;
      startLenis();
    },
    { passive: true },
  );

  /* ── Botones ── */
  function zoomCenter(f) {
    zoomAround(wrap.clientWidth / 2, wrap.clientHeight / 2, scale * f);
  }

  var btnIn = document.getElementById("qsZoomIn");
  var btnOut = document.getElementById("qsZoomOut");
  var btnReset = document.getElementById("qsZoomReset");

  if (btnIn)
    btnIn.addEventListener("click", function () {
      zoomCenter(1.4);
    });
  if (btnOut)
    btnOut.addEventListener("click", function () {
      zoomCenter(0.71);
    });
  if (btnReset) btnReset.addEventListener("click", resetView);
});

/* =========================
   SECCIÓN ACTIVA EN NAV
   Lee data-current-section del body y marca el ítem correcto
   Compatible con WordPress: reemplazar data-current-section
   por body_class() en la migración
========================= */
document.addEventListener("DOMContentLoaded", function () {
  var currentSection = document.body.dataset.currentSection;
  if (!currentSection) return;

  // Marcar el ítem del nav con underline
  var trigger = document.querySelector(
    '[data-menu-trigger="' + currentSection + '"]'
  );
  if (trigger) trigger.classList.add("is-current-section");

  // Al abrir el megamenú, destacar el panel correspondiente automáticamente
  var panel = document.querySelector(
    '[data-menu-section="' + currentSection + '"]'
  );
  if (panel) panel.classList.add("is-active");
});
document.addEventListener("DOMContentLoaded", function () {
  function isMobile() {
    return window.matchMedia("(max-width: 640px)").matches;
  }

  var slider = document.getElementById("sustInclusionSlider");
  var dotsWrap = document.getElementById("sustInclusionDots");
  if (!slider || !dotsWrap) return;

  var items = Array.from(slider.querySelectorAll(".sust-inclusion__item"));
  if (!items.length) return;

  var dots = [];

  function buildDots() {
    dotsWrap.innerHTML = "";
    dots = [];
    items.forEach(function (_, i) {
      var btn = document.createElement("button");
      btn.className = "qs-pilares__dot" + (i === 0 ? " is-active" : "");
      btn.setAttribute("aria-label", "Item " + (i + 1));
      btn.addEventListener("click", function () {
        slider.scrollTo({ left: slider.clientWidth * i, behavior: "smooth" });
      });
      dotsWrap.appendChild(btn);
      dots.push(btn);
    });
  }

  var scrollTimer;
  slider.addEventListener(
    "scroll",
    function () {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () {
        if (!isMobile()) return;
        var idx = Math.round(slider.scrollLeft / slider.clientWidth);
        dots.forEach(function (d, i) {
          d.classList.toggle("is-active", i === idx);
        });
      }, 60);
    },
    { passive: true },
  );

  if (isMobile()) buildDots();

  window.addEventListener("resize", function () {
    if (isMobile()) {
      buildDots();
    } else {
      dotsWrap.innerHTML = "";
    }
  });
});

/* =========================
   SUSTENTABILIDAD — Slider compromisos mobile con dots
========================= */
document.addEventListener("DOMContentLoaded", function () {
  function isMobile() {
    return window.matchMedia("(max-width: 640px)").matches;
  }

  var slider = document.getElementById("sustCompromisosSlider");
  var dotsWrap = document.getElementById("sustCompromisosDots");
  if (!slider || !dotsWrap) return;

  var items = Array.from(slider.querySelectorAll(".sust-compromiso"));
  if (!items.length) return;

  var dots = [];

  function buildDots() {
    dotsWrap.innerHTML = "";
    dots = [];
    items.forEach(function (_, i) {
      var btn = document.createElement("button");
      btn.className = "qs-pilares__dot" + (i === 0 ? " is-active" : "");
      btn.setAttribute("aria-label", "Item " + (i + 1));
      btn.addEventListener("click", function () {
        slider.scrollTo({ left: slider.clientWidth * i, behavior: "smooth" });
      });
      dotsWrap.appendChild(btn);
      dots.push(btn);
    });
  }

  var scrollTimer;
  slider.addEventListener(
    "scroll",
    function () {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () {
        if (!isMobile()) return;
        var idx = Math.round(slider.scrollLeft / slider.clientWidth);
        dots.forEach(function (d, i) {
          d.classList.toggle("is-active", i === idx);
        });
      }, 60);
    },
    { passive: true },
  );

  if (isMobile()) buildDots();

  window.addEventListener("resize", function () {
    if (isMobile()) buildDots();
    else dotsWrap.innerHTML = "";
  });
});

/* =========================
   LIGHTBOX — ec-porque VER MÁS
========================= */
document.addEventListener("DOMContentLoaded", function () {
  var lb = document.getElementById("ecLightbox");
  if (!lb) return;

  var lbImg = document.getElementById("ecLightboxImg");
  var lbCaption = document.getElementById("ecLightboxCaption");
  var lbThumbs = document.getElementById("ecLightboxThumbs");

  var images = [];
  var texts = [];
  var current = 0;

  function lbOpen(imgs, txts, startIdx) {
    images = imgs;
    texts = txts;
    current = startIdx || 0;
    buildThumbs();
    lbShow(current);
    lb.removeAttribute("hidden");
    var scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = "-" + scrollY + "px";
    document.body.style.width = "100%";
    document.body.dataset.scrollY = scrollY;
  }

  function lbClose() {
    lb.setAttribute("hidden", "");
    var scrollY = parseInt(document.body.dataset.scrollY || "0", 10);
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";
    window.scrollTo(0, scrollY);
  }

  function lbShow(idx) {
    current = (idx + images.length) % images.length;
    lbImg.classList.add("is-loading");
    var newImg = new Image();
    newImg.onload = function () {
      lbImg.src = images[current];
      lbImg.alt = texts[current] || "";
      lbImg.classList.remove("is-loading");
    };
    newImg.onerror = function () {
      lbImg.src = images[current];
      lbImg.classList.remove("is-loading");
    };
    newImg.src = images[current];
    lbCaption.textContent = texts[current] || "";
    var thumbEls = lbThumbs.querySelectorAll(".ec-lightbox__thumb");
    thumbEls.forEach(function (t, i) {
      t.classList.toggle("is-active", i === current);
    });
  }

  function buildThumbs() {
    lbThumbs.innerHTML = "";
    images.forEach(function (src, i) {
      var img = document.createElement("img");
      img.src = src;
      img.alt = texts[i] || "";
      img.className = "ec-lightbox__thumb" + (i === 0 ? " is-active" : "");
      img.addEventListener("click", function () {
        lbShow(i);
      });
      lbThumbs.appendChild(img);
    });
  }

  document.querySelectorAll(".js-lightbox-open").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var imgs = JSON.parse(btn.dataset.images || "[]");
      var txts = JSON.parse(btn.dataset.texts || "[]");
      var startIdx = parseInt(btn.dataset.start || "0", 10);
      lbOpen(imgs, txts, startIdx);
    });
  });

  document.querySelectorAll(".js-lightbox-close").forEach(function (el) {
    el.addEventListener("click", lbClose);
  });

  var prevBtn = lb.querySelector(".js-lightbox-prev");
  var nextBtn = lb.querySelector(".js-lightbox-next");
  if (prevBtn)
    prevBtn.addEventListener("click", function () {
      lbShow(current - 1);
    });
  if (nextBtn)
    nextBtn.addEventListener("click", function () {
      lbShow(current + 1);
    });

  document.addEventListener("keydown", function (e) {
    if (lb.hasAttribute("hidden")) return;
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowLeft") lbShow(current - 1);
    if (e.key === "ArrowRight") lbShow(current + 1);
  });
});
