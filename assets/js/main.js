/**
* Template Name: PhotoFolio
* Template URL: https://bootstrapmade.com/photofolio-bootstrap-photography-website-template/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /* ══════════════════════════════════════════════════════════════════
     INYECCIÓN DE ELEMENTOS DE UI GLOBAL
     Se crean aquí para que funcionen en todas las páginas del proyecto
     sin necesidad de editar cada HTML individualmente.
     ══════════════════════════════════════════════════════════════════ */
  (function injectUI() {
    /* Barra de progreso de desplazamiento */
    var prog = document.createElement('div');
    prog.id = 'scroll-progress';
    prog.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(prog, document.body.firstChild);

    /* Capa de grano fotográfico */
    var grain = document.createElement('div');
    grain.id = 'grain-overlay';
    grain.setAttribute('aria-hidden', 'true');
    document.body.appendChild(grain);

    /* Marca editorial del menú móvil — título + ubicación */
    var navmenu = document.getElementById('navmenu');
    if (navmenu && !navmenu.querySelector('.mobile-nav-brand')) {
      var brand = document.createElement('div');
      brand.className = 'mobile-nav-brand';
      brand.setAttribute('aria-hidden', 'true');
      brand.innerHTML =
        '<span class="mobile-nav-brand__title">Patrimonio de Encarnación</span>' +
        '<span class="mobile-nav-brand__place">Encarnación · Itapúa · Paraguay</span>';
      navmenu.insertBefore(brand, navmenu.firstChild);
    }

    /* Cursor del sistema — comportamiento nativo, sin sobrescribir */
  })();

  /* ── Actualización de la barra de progreso ───────────────────────── */
  (function() {
    var bar = document.getElementById('scroll-progress');
    if (!bar) return;
    function updateProgress() {
      var scrolled = window.scrollY || document.documentElement.scrollTop;
      var total    = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (total > 0 ? Math.min(scrolled / total * 100, 100) : 0) + '%';
    }
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  })();

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Botón de menú móvil — ahora es un <button> accesible con aria-expanded.
   * Las clases bi-list / bi-x se alternan en el <i> interno, no en el botón.
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    if (!mobileNavToggleBtn) return;
    const isActive = document.body.classList.toggle('mobile-nav-active');
    const navIcon = mobileNavToggleBtn.querySelector('i') || mobileNavToggleBtn;
    navIcon.classList.toggle('bi-list');
    navIcon.classList.toggle('bi-x');
    mobileNavToggleBtn.setAttribute('aria-expanded', isActive ? 'true' : 'false');
    mobileNavToggleBtn.setAttribute(
      'aria-label',
      isActive ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
    );
    /* Cerrar submenús al salir para que la próxima apertura arranque limpia */
    if (!isActive) {
      document.querySelectorAll('.navmenu .dropdown.active').forEach(function(item) {
        item.classList.remove('active');
        var sub = item.querySelector(':scope > ul');
        if (sub) sub.classList.remove('dropdown-active');
      });
    }
  }

  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Cerrar menú móvil al elegir un enlace (no al abrir un submenú)
   */
  document.querySelectorAll('#navmenu a').forEach(function(navLink) {
    navLink.addEventListener('click', function(e) {
      if (!document.body.classList.contains('mobile-nav-active')) return;
      if (e.target.closest('.toggle-dropdown')) return;
      mobileNavToogle();
    });
  });

  /**
   * Submenús — desplegar al tocar la flecha (chevron sin caja)
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(function(toggleBtn) {
    toggleBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      var dropdown = toggleBtn.closest('.dropdown');
      if (!dropdown) return;
      dropdown.classList.toggle('active');
      var subMenu = dropdown.querySelector(':scope > ul');
      if (subMenu) subMenu.classList.toggle('dropdown-active');
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('loaded');
      }, 1000);
      setTimeout(() => {
        preloader.remove();
      }, 2000);
    });
  }

  /* Revelación del hero — se añade .hero-revealed 50 ms después de que el
     preloader desaparece del DOM (2000 ms desde load), arrancando así la
     cascada de entrada de todos los elementos de texto del hero.           */
  window.addEventListener('load', function() {
    setTimeout(function() {
      var heroEl = document.querySelector('.hero');
      if (heroEl) heroEl.classList.add('hero-revealed');
    }, 2050);
  });

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  if (scrollTop) {
    scrollTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

    window.addEventListener('load', toggleScrollTop);
    document.addEventListener('scroll', toggleScrollTop);
  }

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-out-quart',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /* GLightbox y Swiper retirados: el sitio no usa lightbox ni sliders Swiper.
     El carrusel del hero usa Bootstrap; sus librerías se eliminaron para aligerar la carga. */

  /* Huella de archivo — mensaje para docentes y compañeros que inspeccionen el código fuente */
  (function() {
    var estiloTitulo = 'background:#1c1208;color:#c8820e;font-family:Georgia,serif;font-size:12px;padding:4px 14px;letter-spacing:.04em;';
    var detalle =
      '\n📍 Encarnación · Itapúa · Paraguay' +
      '\nProyecto académico — UNAE SZ16' +
      '\nBase: BootstrapMade PhotoFolio · Visual: trabajo propio\n' +
      '\n¿Curiosidad de desarrollador?' +
      '\nEl Kurupa\'y lleva más de 220 años en la Plaza de Armas.' +
      '\nEste código, algo menos.';
    console.log('%c Patrimonio de Encarnación ', estiloTitulo);
    console.log(detalle);
  })();

  /**
   * Paralaje del texto del hero — el contenedor sube más rápido que la página
   * y se desvanece, creando profundidad entre el fondo fotográfico y el texto.
   * Solo se activa si el usuario no prefiere reducir el movimiento.
   */
  (function() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var heroTextContainer = document.querySelector('.hero .container');
    var heroSection       = document.querySelector('.hero');
    if (!heroTextContainer || !heroSection) return;

    function heroScrollExit() {
      var scrollY = window.scrollY;
      var heroH   = heroSection.offsetHeight;
      if (scrollY > heroH) return;
      var progress = scrollY / heroH;
      heroTextContainer.style.transform = 'translateY(' + (-scrollY * 0.18) + 'px)';
      heroTextContainer.style.opacity   = Math.max(1 - progress * 2.4, 0);
    }

    window.addEventListener('scroll', heroScrollExit, { passive: true });
    /* Reinicia el estado cuando el usuario vuelve al tope */
    window.addEventListener('scroll', function() {
      if (window.scrollY === 0) {
        heroTextContainer.style.transform = '';
        heroTextContainer.style.opacity   = '';
      }
    }, { passive: true });
  })();

  /**
   * Revelado del divisor dorado — crece desde el origen al entrar en viewport
   */
  window.addEventListener('load', function() {
    document.querySelectorAll('.gold-divider').forEach(function(el) {
      el.classList.add('will-animate');
    });
    var dividerObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove('will-animate');
        entry.target.classList.add('divider-reveal');
        dividerObserver.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.gold-divider').forEach(function(el) {
      dividerObserver.observe(el);
    });
  });

  /**
   * Contador animado de cifras cívicas — anima los .num con data-count al entrar en viewport
   */
  window.addEventListener('load', function() {
    var statEls = document.querySelectorAll('.stat-box .num[data-count]');
    if (!statEls.length) return;
    var countObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.dataset.count, 10);
        var prefix = el.dataset.prefix || '';
        var suffix = el.dataset.suffix || '';
        var duration = 1100;
        var startTime = null;
        /* Curva ease-out cúbica para desaceleración natural */
        var easeOut = function(t) { return 1 - Math.pow(1 - t, 3); };
        function step(ts) {
          if (!startTime) startTime = ts;
          var progress = Math.min((ts - startTime) / duration, 1);
          el.textContent = prefix + Math.round(easeOut(progress) * target) + suffix;
          if (progress < 1) requestAnimationFrame(step);
          else el.textContent = prefix + target + suffix;
        }
        requestAnimationFrame(step);
        countObserver.unobserve(el);
      });
    }, { threshold: 0.5 });
    statEls.forEach(function(el) { countObserver.observe(el); });
  });

  /**
   * Entrada escalonada de las cajas de cifras cívicas
   * Añade .stat-visible a cada .stat-box al entrar en viewport.
   */
  window.addEventListener('load', function() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var statBoxEls = document.querySelectorAll('.stat-box');
    if (!statBoxEls.length) return;
    var statBoxObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('stat-visible');
        statBoxObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    statBoxEls.forEach(function(el) { statBoxObserver.observe(el); });
  });

  /**
   * Línea de tiempo — trazo de la línea central y vuelo de tarjetas
   * La línea crece al entrar en vista la sección (.tl-line-on).
   * Cada tarjeta recibe .tl-visible individualmente al entrar en viewport.
   */
  window.addEventListener('load', function() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    /* Trazo de la línea central */
    var timelineEl = document.querySelector('.timeline');
    if (timelineEl) {
      var lineObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (!entry.isIntersecting) return;
          timelineEl.classList.add('tl-line-on');
          lineObserver.unobserve(timelineEl);
        });
      }, { threshold: 0.04, rootMargin: '0px 0px -8% 0px' });
      lineObserver.observe(timelineEl);
    }

    /* Vuelo de cada tarjeta desde su lado */
    var tlItems = document.querySelectorAll('.tl-item');
    if (!tlItems.length) return;
    var tlObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('tl-visible');
        tlObserver.unobserve(entry.target);
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -4% 0px' });
    tlItems.forEach(function(el) { tlObserver.observe(el); });
  });

  /**
   * Revelado palabra a palabra del titular del hero
   * Divide el h2 en spans individuales por palabra y les asigna un
   * índice --wi para que CSS calcule el retardo escalonado.
   * El <br> y el span .underlight se preservan como unidades.
   */
  window.addEventListener('load', function() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var h2 = document.querySelector('.hero h1');
    if (!h2) return;

    /* Clonar nodos antes de vaciar el h2 */
    var originalNodes = Array.from(h2.childNodes).map(function(n) { return n.cloneNode(true); });
    h2.innerHTML = '';
    h2.classList.add('words-split');

    var wordIndex = 0;

    originalNodes.forEach(function(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        /* Dividir texto en palabras y separadores de espacio */
        var parts = node.textContent.split(/(\s+)/);
        parts.forEach(function(part) {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            /* Espacio en blanco — insertar como nodo de texto plano */
            h2.appendChild(document.createTextNode(part));
          } else {
            /* Palabra — envolver en span animado con índice */
            var span = document.createElement('span');
            span.className = 'wr';
            span.style.setProperty('--wi', wordIndex);
            /* El retardo se fija como estilo en línea para coordinarlo con el
               preloader, que desaparece 2000 ms después del evento load.
               CSS calc() usaría como base el momento en que se creó el span,
               pero inline style siempre gana y parte desde el momento correcto. */
            span.style.animationDelay = (2.1 + wordIndex * 0.07) + 's';
            span.textContent = part;
            h2.appendChild(span);
            wordIndex++;
          }
        });
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.tagName === 'BR') {
          /* Salto de línea — se preserva tal cual */
          h2.appendChild(node.cloneNode(false));
        } else {
          /* Elemento (p.ej. .underlight) — tratar como una sola unidad */
          var wrapper = document.createElement('span');
          wrapper.className = 'wr';
          wrapper.style.setProperty('--wi', wordIndex);
          wrapper.style.animationDelay = (2.1 + wordIndex * 0.07) + 's';
          wrapper.appendChild(node.cloneNode(true));
          h2.appendChild(wrapper);
          wordIndex++;
        }
      }
    });
  });

  /**
   * Botón de pausa del carrusel del hero — control WCAG 2.2.2
   * Se inyecta en el hero para que funcione sin tocar el HTML.
   * El botón alterna entre pausar y reanudar el avance automático.
   */
  window.addEventListener('load', function() {
    var carouselEl = document.getElementById('heroCarousel');
    if (!carouselEl) return;
    var heroEl = carouselEl.closest('.hero');
    if (!heroEl) return;

    var btn = document.createElement('button');
    btn.id   = 'carousel-pause';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Pausar presentación de imágenes');
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML = '<i class="bi bi-pause-fill" aria-hidden="true"></i>';
    heroEl.appendChild(btn);

    var bsCarousel = bootstrap.Carousel.getOrCreateInstance(carouselEl);
    var paused = false;

    btn.addEventListener('click', function() {
      paused = !paused;
      if (paused) {
        bsCarousel.pause();
        btn.setAttribute('aria-pressed', 'true');
        btn.setAttribute('aria-label', 'Reanudar presentación de imágenes');
        btn.innerHTML = '<i class="bi bi-play-fill" aria-hidden="true"></i>';
      } else {
        bsCarousel.cycle();
        btn.setAttribute('aria-pressed', 'false');
        btn.setAttribute('aria-label', 'Pausar presentación de imágenes');
        btn.innerHTML = '<i class="bi bi-pause-fill" aria-hidden="true"></i>';
      }
    });
  });

  /**
   * Encabezados de sección — revelado de sobrelinea y titular al desplazar
   * Añade .sh-visible al wrapper .sh cuando entra en viewport.
   */
  window.addEventListener('load', function() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var shEls = document.querySelectorAll('.sh');
    if (!shEls.length) return;
    var shObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('sh-visible');
        shObserver.unobserve(entry.target);
      });
    }, { threshold: 0.20, rootMargin: '0px 0px -6% 0px' });
    shEls.forEach(function(el) { shObserver.observe(el); });
  });

})();