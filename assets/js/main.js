/*------------------------------------------------------------------
Template Name: Simply Beautiful Painting — Roofing Services HTML Template
Template URL: https://xroof.netlify.app
Description:  Simply Beautiful Painting — Roofing Services HTML Template is a clean, modern, and fully responsive template designed specifically for roofing companies, contractors, and construction businesses. Built with the latest technologies, Simply Beautiful Painting helps you showcase your services, projects, and team in a professional way that builds trust with customers.
Whether you’re a roofing contractor, construction service provider, or repair specialist, Simply Beautiful Painting provides all the essential pages and components to launch your website quickly and easily. With a well-structured codebase, developers can customize it effortlessly, while end-users enjoy a smooth, fast, and mobile-friendly browsing experience.
Author: RoxThemes
Author URL: https://kits.roxthemes.com/babio
Version: 1.0
-------------------------------------------------------------------

JS INDEX
===================

1. Dynamically set BG
2. Hero Bg Slider Home Two
3. Counter
4. Glightbox
5. Faq
6. Hero Two Slider
7. Projects Two Slider
8. Team Two
9. Team Three
10. Award Area
11. Contact form input date
12. Offcanvas
13. Info Panel
14. Nav Arrow Toggle
15. Services Video
16. Scroll Progress Circle
17. Hero Two bg Animation
18. Project filter
19. Phone input formatter

------------------------------------------------------------------*/

"use strict";

/* =============================
* 1. Dynamically set BG
============================= */
document.addEventListener("DOMContentLoaded", function () {
  const bgDivs = document.querySelectorAll("[data-bg-img]");
  if (bgDivs.length > 0) {
    bgDivs.forEach((div) => {
      const bgImg = div.getAttribute("data-bg-img");
      if (bgImg) {
        div.style.background = `url(${bgImg})`;
        div.style.backgroundSize = "cover";
        div.style.backgroundPosition = "center";
        div.style.zIndex = "999";
      }
    });
  }
});

/* =============================
* 2. Hero Bg Slider Home Two
============================= */
document.addEventListener("DOMContentLoaded", function () {
  const bgSliderContainer = document.querySelector("#hero-banner-2");
  const heroSection = document.querySelector("#hero-2");

  if (!bgSliderContainer || !heroSection) {
    return;
  }

  const bgSlider = tns({
    container: "#hero-banner-2",
    items: 1,
    slideBy: "page",
    autoplay: true,
    autoplayTimeout: 4000,
    autoplayButtonOutput: false,
    controls: false,
    nav: true,
    loop: true,
    mouseDrag: false,
    touch: false,
    speed: 1000,
  });

  function updateHeroBackground(index) {
    const currentSlide = document.querySelectorAll("#hero-banner-2 .hero__bg-slide")[index];
    if (!currentSlide) return;
    const bg = currentSlide.getAttribute("data-bg");
    if (bg) {
      heroSection.style.backgroundImage = `url(${bg})`;
    }
  }

  updateHeroBackground(bgSlider.getInfo().index);

  bgSlider.events.on("indexChanged", function (info) {
    updateHeroBackground(info.index);
  });

  const prevBtn = document.querySelector("#hero-2 .hero__btn--prev");
  const nextBtn = document.querySelector("#hero-2 .hero__btn--next");

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      bgSlider.goTo("prev");
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      bgSlider.goTo("next");
    });
  }
});

/* =============================
* 3. Counter
============================= */
document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('[data-start][data-end]');

  const animateCounter = (el) => {
    const start = parseFloat(el.dataset.start) || 0;
    const end = parseFloat(el.dataset.end) || 0;
    const duration = parseFloat(el.dataset.duration) || 2000; // ms
    const format = el.dataset.format || 'short'; // default short (k)
    const suffix = el.dataset.suffix || ''; // optional suffix
    let startTime = null;

    function animate(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1); // 0 → 1
      const value = start + (end - start) * progress;

      // Determine display based on format
      if (format === 'full') {
        el.innerText = Math.round(value) + suffix;
      } else {
        el.innerText = (value / 1000).toFixed(1) + 'k' + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        // Ensure exact final value
        if (format === 'full') {
          el.innerText = Math.round(end) + suffix;
        } else {
          el.innerText = (end / 1000).toFixed(1) + 'k' + suffix;
        }
      }
    }

    requestAnimationFrame(animate);
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target); // animate only once
      }
    });
  }, {
    threshold: 0.5
  });

  counters.forEach(el => observer.observe(el));
});

/* =============================
* 4. Glightbox
============================= */
let lightbox = null;

// Initialize Glightbox function
function initGlightbox() {
  if (typeof GLightbox !== 'undefined') {
    // Destroy existing instance if it exists
    if (lightbox) {
      try {
        lightbox.destroy();
      } catch (e) {
        // Ignore if destroy fails
      }
    }
    
    // Create new Glightbox instance
    lightbox = GLightbox({
      selector: '.glightbox',
      autoplayVideos: true
    });
  }
}

// Initialize Glightbox for any static elements on page load
document.addEventListener('DOMContentLoaded', function() {
  // Small delay to ensure gallery items are created first
  setTimeout(initGlightbox, 100);
});

/* =============================
* 5. Faq
============================= */
document.querySelectorAll('.faq__item').forEach(item => {
  const button = item.querySelector('.faq__question-wrap');
  const answer = item.querySelector('.faq__answer');

  button.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    document.querySelectorAll('.faq__item').forEach(i => {
      i.classList.remove('active');
      i.querySelector('.faq__answer').style.height = 0;
    });

    if (!isActive) {
      item.classList.add('active');
      answer.style.height = "auto";
    }
  });
});

/* =============================
* 6. Hero Two Slider
============================= */
const hero_two_slider = document.querySelector('#hero-two-slider');

if (hero_two_slider) {
  const hero_two_slider = tns({
    container: '#hero-two-slider',
    items: 1,
    slideBy: 'page',
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayButtonOutput: false,
    controls: false,
    nav: false,
    loop: true,
    lazyload: true,
    gutter: 10
  });
}

/* =============================
* 7. Projects Two Slider
============================= */
document.addEventListener("DOMContentLoaded", function () {
  const slider = document.querySelector('#project-slider-1');
  if (!slider) return;

  const slides = slider.querySelectorAll('.projects__slide');
  const prevBtn = slider.parentElement.querySelector('#prevButton');
  const nextBtn = slider.parentElement.querySelector('#nextButton');

  if (slides.length === 0 || !prevBtn || !nextBtn) return;

  let currentIndex = 0;
  let visibleCount = 3;
  let gap = 32;

  function updateVisibleCountAndGap() {
    const width = window.innerWidth;
    if (width < 540) {
      visibleCount = 1;
      gap = 8;
    } else if (width < 768) {
      visibleCount = 2;
      gap = 12;
    } else if (width < 1200) {
      visibleCount = 3;
      gap = 20;
    } else {
      visibleCount = 3;
      gap = 32;
    }
  }

  function updateSlider() {
    updateVisibleCountAndGap();

    slider.style.display = "flex";
    slider.style.transition = "transform 0.5s ease";

    slides.forEach((s, i) => {
      s.style.flex = `0 0 calc((100% - ${gap * (visibleCount - 1)}px) / ${visibleCount})`;
      s.style.marginRight = (i === slides.length - 1) ? "0px" : `${gap}px`;
    });

    const slideOuterWidth = slides[0].offsetWidth + gap;

    if (currentIndex < 0) {
      currentIndex = slides.length - visibleCount;
    }
    if (currentIndex > slides.length - visibleCount) {
      currentIndex = 0;
    }

    slider.style.transform = `translateX(-${currentIndex * slideOuterWidth}px)`;
  }

  nextBtn.addEventListener('click', () => {
    currentIndex++;
    updateSlider();
  });

  prevBtn.addEventListener('click', () => {
    currentIndex--;
    updateSlider();
  });

  slides.forEach((slide) => {
    slide.addEventListener("mouseenter", () => {
      if (visibleCount === 1) return;

      const groupStart = currentIndex;
      const groupSlides = Array.from(slides).slice(groupStart, groupStart + visibleCount);

      const growPercent = 20;
      const baseFlex = `calc((100% - ${gap * (visibleCount - 1)}px) / ${visibleCount})`;
      const hoveredFlex = `calc(${baseFlex} + ${growPercent}%)`;
      const nonHoveredFlex = `calc(${baseFlex} - ${growPercent / (visibleCount - 1)}%)`;

      groupSlides.forEach(s => {
        s.style.flexBasis = (s === slide) ? hoveredFlex : nonHoveredFlex;
      });
    });

    slide.addEventListener("mouseleave", () => {
      updateSlider();
    });
  });

  window.addEventListener('resize', updateSlider);
  updateSlider();
});

/* =============================
* 8. Team Two
============================= */
const team_slider_element = document.querySelector('#team-2');
document.addEventListener("DOMContentLoaded", function () {
  if (team_slider_element) {
    const wrapper = document.querySelector('.team__cards');
    const slides = document.querySelectorAll('.team__card');
    const prevBtn = document.getElementById("team-prev-btn");
    const nextBtn = document.getElementById("team-next-btn");

    let currentIndex = 0;
    let visibleCount = 3;
    let gap = 32;
    let isHovering = false;

    function updateVisibleCountAndGap() {
      const width = window.innerWidth;

      if (width >= 1441) {
        visibleCount = 3;
        gap = 32;
      }
      else if (width >= 1220 && width <= 1440) {
        visibleCount = 2;
        gap = 24;
      }
      else if (width >= 1025 && width < 1220) {
        visibleCount = 3;
        gap = 28;
      }
      else if (width >= 541 && width <= 1024) {
        visibleCount = 2;
        gap = 16;
      }
      else {
        visibleCount = 1;
        gap = 10;
      }
    }

    function updateSlider() {
      updateVisibleCountAndGap();
      const containerWidth = wrapper.parentElement.offsetWidth;
      const totalGapWidth = gap * (visibleCount - 1);
      const availableWidth = containerWidth - totalGapWidth;

      if (currentIndex > slides.length - visibleCount) {
        currentIndex = slides.length - visibleCount;
      }
      if (currentIndex < 0) {
        currentIndex = 0;
      }

      slides.forEach((slide, index) => {
        slide.classList.remove('active');

        // Set margins
        slide.style.marginRight = (index < slides.length - 1) ? gap + 'px' : '0';

        // Set flex-basis for all slides
        if (index >= currentIndex && index < currentIndex + visibleCount) {
          if (visibleCount === 3) {
            slide.style.flexBasis = (availableWidth * (index === currentIndex ? 0.5 : 0.25)) + 'px';
          } else if (visibleCount === 2) {
            slide.style.flexBasis = (availableWidth * (index === currentIndex ? 0.6 : 0.4)) + 'px';
          } else {
            slide.style.flexBasis = availableWidth + 'px';
          }
        } else {
          slide.style.flexBasis = (availableWidth / visibleCount) + 'px';
        }
      });

      // Add active class to the first visible slide only when not hovering
      if (!isHovering && slides[currentIndex]) {
        slides[currentIndex].classList.add('active');
      }

      let offset = 0;
      for (let i = 0; i < currentIndex; i++) {
        const nonVisibleBaseWidth = (containerWidth - gap * (visibleCount - 1)) / visibleCount;
        offset += nonVisibleBaseWidth + gap;
      }

      wrapper.style.transform = `translateX(-${offset}px)`;
    }

    // Function to handle hover state
    function handleHover(hoveredSlide) {
      const containerWidth = wrapper.parentElement.offsetWidth;
      const totalGapWidth = gap * (visibleCount - 1);
      const availableWidth = containerWidth - totalGapWidth;

      const hoveredIndex = Array.from(slides).indexOf(hoveredSlide);
      const startOfVisibleGroup = currentIndex;

      slides.forEach((slide, index) => {
        slide.classList.remove('active');
      });

      const group = Array.from(slides).slice(startOfVisibleGroup, startOfVisibleGroup + visibleCount);
      if (visibleCount === 2) {
        group.forEach(s => s.style.flexBasis = (s === hoveredSlide ? availableWidth * 0.6 : availableWidth * 0.4) + 'px');
      } else if (visibleCount === 3) {
        group.forEach(s => s.style.flexBasis = (s === hoveredSlide ? availableWidth * 0.5 : availableWidth * 0.25) + 'px');
      }
    }

    slides.forEach(slide => {
      slide.addEventListener('mouseenter', () => {
        isHovering = true;
        handleHover(slide);
      });

      slide.addEventListener('mouseleave', () => {
        isHovering = false;
        updateSlider();
      });
    });

    nextBtn.addEventListener('click', () => {
      isHovering = false;
      currentIndex++;
      updateSlider();
    });

    prevBtn.addEventListener('click', () => {
      isHovering = false;
      currentIndex--;
      updateSlider();
    });

    window.addEventListener('resize', updateSlider);
    updateSlider();
  }
});

/* =============================
* 9. Team Three
============================= */
const team_slider_three = document.querySelector('#team-slider-3');

if (team_slider_three) {
  const teamSliderThree = tns({
    container: '#team-slider-3 .team-slider__wrapper',
    items: 1,
    slideBy: 1,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayButtonOutput: false,
    controls: true,
    nav: false,
    loop: true,
    lazyload: true,
    gutter: 32,
    prevButton: document.getElementById('team-slider-3-prev'),
    nextButton: document.getElementById('team-slider-3-next'),
    responsive: {
      0: { items: 1 },
      768: { items: 2 },
      1200: { items: 3 },
      1920: { items: 4 }
    }
  });
}

/* =============================
* 10. Award Area
============================= */
const awardItems = document.querySelectorAll('.award__item');

if (awardItems) {
  awardItems.forEach(item => {
    item.addEventListener('click', () => {
      awardItems.forEach(el => el.classList.remove('award__item--active'));
      item.classList.add('award__item--active');
    });
  });
}

/* =============================
* 11. Contact form input date
============================= */
document.addEventListener('DOMContentLoaded', function () {
  const today = new Date().toISOString().split("T")[0];
  const dateInput = document.getElementById("dateInput");

  if (dateInput) {
    dateInput.value = today;
  }
});

/* =============================
* 12. Offcanvas
============================= */
document.addEventListener('DOMContentLoaded', function () {
  const offcanvas = document.querySelector('.offcanvas');
  const offcanvasToggle = document.querySelector('#offcanvas-toggle');
  const offcanvasClose = document.querySelector('#offcanvas-close');
  const offcanvasNavMenu = document.querySelector('#offcanvas-nav-menu');
  const body = document.body;

  if (offcanvas) {
    const overlay = document.createElement('div');
    overlay.classList.add('offcanvas-overlay');
    document.body.appendChild(overlay);

    const openOffcanvas = () => {
      offcanvas.classList.add('active');
      overlay.classList.add('offcanvas-overlay---active');
      body.classList.add('offcanvas-active');
    };

    const closeOffcanvas = () => {
      offcanvas.classList.remove('active');
      overlay.classList.remove('offcanvas-overlay---active');
      body.classList.remove('offcanvas-active');
    };

    offcanvasToggle.addEventListener('click', openOffcanvas);

    if (offcanvasClose) {
      offcanvasClose.addEventListener('click', closeOffcanvas);
    }

    overlay.addEventListener('click', closeOffcanvas);

    const parentLinks = offcanvasNavMenu.querySelectorAll('.nav__item-has-children > .nav__link');
    parentLinks.forEach(link => {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        this.classList.toggle('active');

        const submenu = this.nextElementSibling;
        if (submenu) {
          submenu.classList.toggle('active');
        }
      });
    });

    document.addEventListener('click', function (e) {
      if (offcanvas.classList.contains('active') && !offcanvas.contains(e.target) && !offcanvasToggle.contains(e.target) && !overlay.contains(e.target)) {
        closeOffcanvas();
      }
    });

    const navLinks = offcanvasNavMenu.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
      link.addEventListener('click', function () {
        const parentItem = this.parentElement;
        if (!parentItem.classList.contains('nav__item-has-children')) {
          closeOffcanvas();
        }
      });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1200 && offcanvas.classList.contains('active')) {
        closeOffcanvas();
      }

      if (window.innerWidth > 1200) {
        document.querySelectorAll('.nav__item-has-children > .nav__link').forEach(link => {
          link.classList.remove('active');
        });
        document.querySelectorAll('.nav__submenu').forEach(submenu => {
          submenu.classList.remove('active');
        });
      }
    });
  }
});

/* =============================
* 13. Info Panel
============================= */
document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.getElementById("info-toggle"); // main toggle
  const toggleBtnClose = document.getElementById("info-toggle-close"); // secondary toggle/close
  const closeBtn = document.getElementById("offcanvas-toggle-close"); // inside panel close button
  const infoPanel = document.getElementById("info-panel"); // the panel itself

  if (infoPanel) {

    // Open/Toggle panel with main button
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        infoPanel.classList.toggle("active");
      });
    }

    // Close panel with secondary toggle button
    if (toggleBtnClose) {
      toggleBtnClose.addEventListener("click", function (e) {
        e.stopPropagation();
        infoPanel.classList.remove("active");
      });
    }

    // Close panel with inside close button
    if (closeBtn) {
      closeBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        infoPanel.classList.remove("active");
      });
    }

    // Prevent closing when clicking inside panel
    infoPanel.addEventListener("click", function (e) {
      e.stopPropagation();
    });

    // Close panel when clicking outside
    document.addEventListener("click", function () {
      infoPanel.classList.remove("active");
    });
  }
});

/* =============================
* 14. Nav Arrow Toggle
============================= */
document.addEventListener("DOMContentLoaded", function () {
  const arrow = document.querySelector('.nav__arrow');
  const menuWrap = document.querySelector('.nav__menu');
  const breakpoint = 768; 

  if (!arrow || !menuWrap) return;

  let lastKnownWidth = 0;

  // Function to calculate and set the menu's width
  const setMenuWidth = () => {
    // Temporarily set width to 'auto' to get the true scrollWidth
    menuWrap.style.width = 'auto';
    lastKnownWidth = menuWrap.scrollWidth;
    // Set the fixed width back
    menuWrap.style.width = lastKnownWidth + 'px';
  };

  const handleResize = () => {
    // Hide the menu if the screen is smaller than the breakpoint
    if (window.innerWidth < breakpoint) {
      menuWrap.classList.add('hide');
      menuWrap.style.width = '0';
      menuWrap.style.padding = '0';
      menuWrap.style.visibility = 'hidden';
    } else {
      menuWrap.classList.remove('hide');
      menuWrap.style.visibility = 'visible';
      menuWrap.style.overflow = 'visible';
      menuWrap.style.padding = '0 2rem';
      setMenuWidth(); // Recalculate and set the full width
    }
  };

  // Initial setup on page load
  menuWrap.style.transition = 'width 0.5s ease, padding 0.5s ease';
  handleResize(); // Initial check

  arrow.addEventListener('click', () => {
    if (menuWrap.classList.contains('hide')) {
      menuWrap.style.visibility = 'visible';
      menuWrap.classList.remove('hide');
      menuWrap.style.overflow = 'hidden';
      menuWrap.style.width = '0';
      menuWrap.style.padding = '0';

      requestAnimationFrame(() => {
        menuWrap.style.width = lastKnownWidth + 'px';
        menuWrap.style.padding = '0 2rem';
      });

      setTimeout(() => {
        menuWrap.style.overflow = 'visible';
      }, 500);
    } else {
      // Hide menu
      lastKnownWidth = menuWrap.scrollWidth;
      menuWrap.style.overflow = 'hidden';
      menuWrap.style.width = '0';
      menuWrap.style.padding = '0';
      setTimeout(() => {
        menuWrap.style.visibility = 'hidden';
        menuWrap.classList.add('hide');
      }, 500);
    }
  });

  // Recalculate width on resize
  window.addEventListener('resize', handleResize);
});

/* =============================
* 15. Services Video
============================= */
document.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById("bgVideo");
  const playBtn = document.getElementById("playBtn");

  if (!video || !playBtn) return;

  const playIcon = `
    <svg width="31" height="35" viewBox="0 0 31 35" fill="none">
      <path d="M30.6092 17.4998L0.445408 34.9149V0.0847454L30.6092 17.4998Z" fill="white" />
    </svg>`;
  const pauseIcon = `
    <svg width="31" height="35" viewBox="0 0 31 35" fill="none">
      <rect x="2" y="2" width="10" height="31" fill="white"/>
      <rect x="19" y="2" width="10" height="31" fill="white"/>
    </svg>`;

  playBtn.innerHTML = playIcon;

  playBtn.addEventListener("click", () => {
    if (video.paused) {
      video.muted = false;
      video.play();
      playBtn.innerHTML = pauseIcon;
    } else {
      video.pause();
      playBtn.innerHTML = playIcon;
    }
  });
});

/* =============================
* 18. Project filter
============================= */
document.addEventListener("DOMContentLoaded", function () {
  const grid = document.querySelector('#projects-grid');

  if (!grid) return;

  const iso = new Isotope(grid, {
    itemSelector: '[data-category]',
    layoutMode: 'fitRows',
    percentPosition: true,
    transitionDuration: '0.6s'

  });

  const filterButtons = document.querySelectorAll('.projects__filter-item');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', function () {
      filterButtons.forEach(b => b.classList.remove('projects__filter-item--active'));
      this.classList.add('projects__filter-item--active');

      const filterValue = this.getAttribute('data-filter');
      if (filterValue === '*') {
        iso.arrange({ filter: '*' });
      } else {
        iso.arrange({ filter: `[data-category="${filterValue}"]` });
      }
    });
  });
});

/* =============================
* 19. Phone input formatter
============================= */
document.addEventListener('DOMContentLoaded', function () {
  const phoneInputs = document.querySelectorAll('[data-phone-input]');
  if (!phoneInputs.length) return;

  const locale = Intl.DateTimeFormat().resolvedOptions().locale || navigator.language || 'en-US';
  const inferredRegion = (locale.split('-')[1] || locale.split('_')[1] || '').toUpperCase();

  const regionMeta = {
    US: { format: '(###) ###-####', placeholder: '(555) 123-4567', code: '+1', flag: '🇺🇸' },
    CA: { format: '(###) ###-####', placeholder: '(555) 123-4567', code: '+1', flag: '🇨🇦' },
    GB: { format: '#### ### ####', placeholder: '0207 123 4567', code: '+44', flag: '🇬🇧' },
    AU: { format: '#### ### ###', placeholder: '0291 234 567', code: '+61', flag: '🇦🇺' },
    DEFAULT: { format: '### ### ####', placeholder: '123 456 7890', code: '+1', flag: '🌐' }
  };

  const applyPattern = (digits, pattern) => {
    let formatted = '';
    let digitIndex = 0;

    for (let i = 0; i < pattern.length; i++) {
      const patternChar = pattern[i];

      if (patternChar === '#') {
        if (digitIndex < digits.length) {
          formatted += digits[digitIndex];
          digitIndex++;
        } else {
          break;
        }
      } else if (digitIndex > 0) {
        formatted += patternChar;
      }
    }

    return formatted;
  };

  phoneInputs.forEach((input) => {
    const phoneField = input.closest('.hero__phone-field');
    const countrySelect = phoneField ? phoneField.querySelector('[data-phone-country]') : null;
    const flagEl = phoneField ? phoneField.querySelector('[data-phone-flag]') : null;
    const codeEl = phoneField ? phoneField.querySelector('[data-phone-code]') : null;

    const setRegionMeta = (regionCode) => {
      const meta = regionMeta[regionCode] || regionMeta.DEFAULT;
      input.dataset.phoneFormat = meta.format;
      input.placeholder = meta.placeholder;
      input.dataset.region = regionCode;

      if (flagEl) {
        flagEl.textContent = meta.flag;
      }
      if (codeEl) {
        codeEl.textContent = meta.code;
      }

      if (countrySelect && countrySelect.value.toUpperCase() !== regionCode) {
        countrySelect.value = regionCode;
      }

      const digitsOnly = input.value.replace(/\D/g, '');
      input.value = applyPattern(digitsOnly, meta.format);
    };

    const initialRegion = (countrySelect?.value || input.dataset.region || inferredRegion || 'CA').toUpperCase();
    setRegionMeta(initialRegion);

    if (countrySelect) {
      countrySelect.addEventListener('change', (event) => {
        const selectedRegion = event.target.value.toUpperCase();
        setRegionMeta(selectedRegion);
      });
    }

    input.addEventListener('input', () => {
      const pattern = input.dataset.phoneFormat || regionMeta.DEFAULT.format;
      const digitsOnly = input.value.replace(/\D/g, '');
      input.value = applyPattern(digitsOnly, pattern);
    });
  });
});

/* =============================
* 16. Scroll Progress Circle
============================= */
 function initCircularProgress() {
  // Create container div
  const container = document.createElement('div');
  container.classList.add('progress-circle');

  // Create SVG
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 100 100');

  // Background circle
  const bgCircle = document.createElementNS(svgNS, 'circle');
  bgCircle.setAttribute('class', 'progress-circle-bg');
  bgCircle.setAttribute('cx', 50);
  bgCircle.setAttribute('cy', 50);
  bgCircle.setAttribute('r', 40);

  // Progress circle
  const progressCircle = document.createElementNS(svgNS, 'circle');
  progressCircle.setAttribute('class', 'progress-circle-progress');
  progressCircle.setAttribute('cx', 50);
  progressCircle.setAttribute('cy', 50);
  progressCircle.setAttribute('r', 40);

  // Text
  const progressText = document.createElementNS(svgNS, 'text');
  progressText.setAttribute('class', 'progress-circle-text');
  progressText.setAttribute('x', 50);
  progressText.setAttribute('y', 50);
  progressText.setAttribute('text-anchor', 'middle');
  progressText.setAttribute('dy', '0.3em');
  progressText.textContent = '0%';

  // Append elements
  svg.appendChild(bgCircle);
  svg.appendChild(progressCircle);
  svg.appendChild(progressText);
  container.appendChild(svg);
  document.body.appendChild(container);

  // Setup circular stroke
  const radius = progressCircle.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;
  progressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
  progressCircle.style.strokeDashoffset = circumference;

  // Function to check if progress circle is over a dark background or image
  function checkDarkBackground() {
    const containerRect = container.getBoundingClientRect();
    const centerX = containerRect.left + containerRect.width / 2;
    const centerY = containerRect.top + containerRect.height / 2;
    
    // Temporarily hide the progress circle to get the element behind it
    const originalPointerEvents = container.style.pointerEvents;
    container.style.pointerEvents = 'none';
    
    // Get element at the center of the progress circle
    const elementBelow = document.elementFromPoint(centerX, centerY);
    
    // Restore pointer events
    container.style.pointerEvents = originalPointerEvents;
    
    if (!elementBelow) return false;
    
    // Check if element or its parents have dark background or are images
    let currentElement = elementBelow;
    while (currentElement && currentElement !== document.body) {
      // Check if element is an image
      if (currentElement.tagName === 'IMG' || currentElement.tagName === 'PICTURE') {
        return true; // Image detected
      }
      
      // Check if element contains an image
      if (currentElement.querySelector('img')) {
        return true; // Image container detected
      }
      
      // Check for image background
      const styles = window.getComputedStyle(currentElement);
      const bgImage = styles.backgroundImage;
      if (bgImage && bgImage !== 'none' && bgImage.includes('url(')) {
        return true; // Element has background image
      }
      
      // Check for common dark background classes first (more reliable)
      if (currentElement.classList.contains('footer__content') || 
          currentElement.closest('.footer__content') ||
          currentElement.classList.contains('footer') ||
          currentElement.closest('.footer')) {
        return true;
      }
      
      const bgColor = styles.backgroundColor;
      
      // Check if background is dark (footer, etc.)
      if (bgColor && bgColor !== 'rgba(0, 0, 0, 0)' && bgColor !== 'transparent') {
        // Convert rgb to brightness
        const rgb = bgColor.match(/\d+/g);
        if (rgb && rgb.length >= 3) {
          const brightness = (parseInt(rgb[0]) * 299 + parseInt(rgb[1]) * 587 + parseInt(rgb[2]) * 114) / 1000;
          if (brightness < 128) {
            return true; // Dark background detected
          }
        }
      }
      
      currentElement = currentElement.parentElement;
    }
    
    return false;
  }

  // Function to update progress circle color
  function updateProgressCircleColor(isDark) {
    const darkColor = '#e75432';
    const defaultColor = '#112132'; // Current primary color
    
    // Add smooth transition
    progressCircle.style.transition = 'stroke 0.3s ease';
    progressText.style.transition = 'fill 0.3s ease';
    
    if (isDark) {
      progressCircle.style.stroke = darkColor;
      progressText.style.fill = darkColor;
    } else {
      progressCircle.style.stroke = defaultColor;
      progressText.style.fill = defaultColor;
    }
  }

  // Scroll event
  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (scrollTop / scrollHeight);

    const offset = circumference - (scrollPercent * circumference);
    progressCircle.style.strokeDashoffset = offset;

    progressText.textContent = `${Math.round(scrollPercent * 100)}%`;
    
    // Check for dark background and update color
    const isOverDarkBackground = checkDarkBackground();
    updateProgressCircleColor(isOverDarkBackground);
  });
  
  // Also check on initial load and window resize
  setTimeout(() => {
    const isOverDarkBackground = checkDarkBackground();
    updateProgressCircleColor(isOverDarkBackground);
  }, 100);
  
  window.addEventListener('resize', () => {
    const isOverDarkBackground = checkDarkBackground();
    updateProgressCircleColor(isOverDarkBackground);
  });
}
initCircularProgress();

/* =============================
* 17. Hero Two bg Animation
============================= */
document.addEventListener("DOMContentLoaded", function () {
  if (typeof particlesJS !== "undefined" && document.getElementById("hero-particles")) {
    particlesJS("hero-particles", {
      particles: {
        number: { value: 60, density: { enable: true, value_area: 800 } },
        color: { value: "#ffffff" },
        shape: { type: "circle" },
        opacity: { value: 0.5, random: true },
        size: { value: 3, random: true },
        line_linked: { enable: true, distance: 150, color: "#ffffff", opacity: 0.4, width: 1 },
        move: { enable: true, speed: 2, direction: "none", out_mode: "out" }
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: { enable: true, mode: "repulse" },
          onclick: { enable: true, mode: "push" }
        },
        modes: {
          repulse: { distance: 100, duration: 0.4 },
          push: { particles_nb: 4 }
        }
      },
      retina_detect: true
    });
  }
});

/* =============================
* 20. Preloader
============================= */
(function() {
  // Function to restore body scrolling
  function restoreBodyScroll() {
    document.body.style.overflow = '';
    document.body.style.height = '';
    document.body.classList.remove("preloader-active");
  }

  // Function to hide preloader
  function hidePreloader() {
    const preloader = document.getElementById("preloader");
    if (!preloader) {
      restoreBodyScroll();
      return;
    }

    const preloaderPanel = preloader.querySelector(".preloader__panel");
    const preloaderContent = preloader.querySelector(".preloader__content");

    if (!preloaderPanel || !preloaderContent) {
      restoreBodyScroll();
      return;
    }

    // After 1.5 seconds, start the exit animation
    setTimeout(function() {
      // Fade out the logo/content
      preloaderContent.classList.add("preloader__content--fade-out");

      // Slide the panel upward (reveal/curtain effect)
      setTimeout(function() {
        preloaderPanel.classList.add("preloader__panel--slide-up");

        // Hide the preloader completely after the slide animation
        setTimeout(function() {
          preloader.classList.add("preloader--hidden");
          
          // Restore body scrolling
          restoreBodyScroll();
          
          // Remove from DOM after animation completes
          setTimeout(function() {
            if (preloader && preloader.parentNode) {
              preloader.remove();
            }
          }, 600);
        }, 900);
      }, 400);
    }, 1500);
  }

  // Wait for window load event, then start preloader animation
  if (document.readyState === "complete") {
    // Page already loaded
    hidePreloader();
  } else {
    window.addEventListener("load", function() {
      hidePreloader();
    });
  }

  // Fallback: if window.load doesn't fire within reasonable time, hide preloader anyway
  setTimeout(function() {
    const preloader = document.getElementById("preloader");
    if (preloader && !preloader.classList.contains("preloader--hidden")) {
      hidePreloader();
    }
  }, 5000); // 5 second fallback
})();

/* =============================
* 21. Form Submission Handler
============================= */
document.addEventListener('DOMContentLoaded', function () {
  // Web3Forms Access Key
  const WEB3FORMS_ACCESS_KEY = '58705a66-90d5-498d-90d2-f8c0a3042376';

  // Function to get phone number with country code
  function getFullPhoneNumber(form) {
    const phoneField = form.querySelector('.hero__phone-field');
    if (!phoneField) return '';
    
    const countrySelect = phoneField.querySelector('[data-phone-country]');
    const phoneInput = phoneField.querySelector('[data-phone-input]');
    
    if (!countrySelect || !phoneInput) return '';
    
    const countryCode = countrySelect.value;
    const phoneCodeMap = {
      'US': '+1',
      'CA': '+1',
      'GB': '+44',
      'AU': '+61'
    };
    
    const code = phoneCodeMap[countryCode] || '+1';
    const phone = phoneInput.value.replace(/\D/g, '');
    
    return phone ? `${code} ${phone}` : '';
  }

  // Function to show success message
  function showSuccessMessage(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    const originalBg = submitBtn.style.backgroundColor;
    const originalColor = submitBtn.style.color;
    
    submitBtn.textContent = 'Message Sent! ✓';
    submitBtn.style.backgroundColor = '#28a745';
    submitBtn.style.color = '#fff';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      submitBtn.textContent = originalText;
      submitBtn.style.backgroundColor = originalBg;
      submitBtn.style.color = originalColor;
      submitBtn.disabled = false;
      form.reset();
    }, 3000);
  }

  // Function to show error message
  function showErrorMessage(form, message) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    const originalBg = submitBtn.style.backgroundColor;
    const originalColor = submitBtn.style.color;
    
    submitBtn.textContent = message || 'Error - Please try again';
    submitBtn.style.backgroundColor = '#dc3545';
    submitBtn.style.color = '#fff';
    
    setTimeout(() => {
      submitBtn.textContent = originalText;
      submitBtn.style.backgroundColor = originalBg;
      submitBtn.style.color = originalColor;
    }, 3000);
  }

  // Function to handle form submission
  function handleFormSubmit(event, form) {
    event.preventDefault();
    
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Validate form
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    
    // Disable submit button
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    
    // Get form data
    const formData = {
      fullName: form.querySelector('[name="fullName"]').value,
      email: form.querySelector('[name="email"]').value,
      phone: getFullPhoneNumber(form),
      service: form.querySelector('[name="service"]').value,
      message: form.querySelector('[name="message"]').value
    };
    
    // Create timeout to prevent hanging
    const timeoutId = setTimeout(() => {
      console.error('Request timeout');
      showErrorMessage(form, 'Request timed out. Please try again.');
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }, 15000); // 15 second timeout
    
    // Use Web3Forms to send email
    const emailData = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `New Quote Request from ${formData.fullName} - Simply Beautiful Painting`,
      from_name: formData.fullName,
      email: formData.email,
      phone: formData.phone || 'Not provided',
      service: formData.service || 'Not specified',
      message: formData.message,
      // Web3Forms will send to the email configured in your dashboard (vtfslu@gmail.com)
    };
    
    // Send using Web3Forms API
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(emailData)
    })
    .then(async (response) => {
      clearTimeout(timeoutId);
      const result = await response.json();
      if (response.ok && result.success) {
        console.log('SUCCESS! Email sent via Web3Forms', result);
        showSuccessMessage(form);
      } else {
        throw new Error(result.message || 'Failed to send email');
      }
    })
    .catch((error) => {
      clearTimeout(timeoutId);
      console.error('Web3Forms failed, trying PHP fallback...', error);
      
      // Fallback: Try PHP if available
      const phpFormData = new FormData();
      phpFormData.append('fullName', formData.fullName);
      phpFormData.append('email', formData.email);
      phpFormData.append('phone', formData.phone);
      phpFormData.append('service', formData.service);
      phpFormData.append('message', formData.message);
      
      const phpTimeout = setTimeout(() => {
        console.error('PHP request timeout');
        showErrorMessage(form, 'Unable to send. Please email us directly at vtfslu@gmail.com');
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }, 10000);
      
      fetch('send-email.php', {
        method: 'POST',
        body: phpFormData
      })
      .then(async (response) => {
        clearTimeout(phpTimeout);
        if (response.ok) {
          try {
            const json = await response.json();
            if (json.success) {
              console.log('SUCCESS! Email sent via PHP', json);
              showSuccessMessage(form);
              return;
            }
          } catch (e) {
            // PHP might return HTML error, that's okay
            console.log('PHP response received (might be HTML)');
            showSuccessMessage(form); // Assume success if we got a response
            return;
          }
        }
        throw new Error('PHP request failed');
      })
      .catch((phpError) => {
        clearTimeout(phpTimeout);
        console.error('All methods failed:', phpError);
        // Last resort: show error but allow retry
        showErrorMessage(form, 'Unable to send. Please email us directly at vtfslu@gmail.com');
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      });
    });
  }

  // Attach handlers to hero form
  const heroForm = document.querySelector('.hero__form');
  if (heroForm) {
    heroForm.addEventListener('submit', function(event) {
      handleFormSubmit(event, heroForm);
    });
  }

  // Attach handlers to contact form
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
      handleFormSubmit(event, contactForm);
    });
  }
});

/* =============================
* 22. Gallery Load More
============================= */
document.addEventListener('DOMContentLoaded', function () {
  const galleryContainer = document.getElementById('gallery-container');
  const loadMoreBtn = document.getElementById('load-more-btn');

  if (!galleryContainer || !loadMoreBtn) return;

  // Generate all gallery images (exclude images 30, 31, and 36)
  const excludedImages = [30, 31, 36];
  const totalImages = 41;
  const imagesPerLoad = 12;
  let currentVisibleCount = 0;

  // Create array of valid image numbers (excluding 30 and 31)
  const validImageNumbers = [];
  for (let i = 1; i <= totalImages; i++) {
    if (!excludedImages.includes(i)) {
      validImageNumbers.push(i);
    }
  }

  // Function to create a gallery item
  function createGalleryItem(imageNumber, isVisible) {
    const colDiv = document.createElement('div');
    colDiv.className = 'col col-12 col-sm-6 col-xl-4';

    const cardDiv = document.createElement('div');
    cardDiv.className = 'projects__card';
    if (!isVisible) {
      cardDiv.classList.add('hidden');
    }

    const link = document.createElement('a');
    const imagePath = `./assets/img/gallery/gallery-img${imageNumber}.jpeg`;
    link.href = imagePath;
    link.className = 'projects__card-thumb-wrap glightbox';
    link.setAttribute('data-gallery', 'gallery-projects');

    const img = document.createElement('img');
    img.src = imagePath;
    img.alt = `Gallery Image ${imageNumber}`;
    img.className = 'projects__card-thumb';
    
    // Add error handling for image loading
    img.onerror = function() {
      console.error('Failed to load image:', imagePath);
    };

    const iconSpan = document.createElement('span');
    iconSpan.className = 'projects__card-icon';
    iconSpan.innerHTML = '<i class="fas fa-search"></i>';

    link.appendChild(img);
    link.appendChild(iconSpan);
    cardDiv.appendChild(link);
    colDiv.appendChild(cardDiv);

    return colDiv;
  }

  // Generate all gallery items (show first 12, hide the rest)
  console.log('Creating gallery with', validImageNumbers.length, 'images');
  validImageNumbers.forEach((imageNumber, index) => {
    const isVisible = index < imagesPerLoad;
    const galleryItem = createGalleryItem(imageNumber, isVisible);
    galleryContainer.appendChild(galleryItem);
    if (isVisible) {
      currentVisibleCount++;
    }
  });
  console.log('Gallery created with', currentVisibleCount, 'visible items');

  // Initialize Glightbox for gallery items after they're created
  setTimeout(function() {
    initGlightbox();
  }, 50);

  // Update button visibility
  function updateButtonVisibility() {
    const hiddenItems = galleryContainer.querySelectorAll('.projects__card.hidden');
    if (hiddenItems.length === 0) {
      loadMoreBtn.style.display = 'none';
    } else {
      loadMoreBtn.style.display = 'inline-flex';
    }
  }

  // Initial button visibility
  updateButtonVisibility();

  // Load More functionality
  loadMoreBtn.addEventListener('click', function () {
    const hiddenItems = Array.from(galleryContainer.querySelectorAll('.projects__card.hidden'));
    const itemsToShow = Math.min(imagesPerLoad, hiddenItems.length);

    // Show the next batch of items
    for (let i = 0; i < itemsToShow; i++) {
      if (hiddenItems[i]) {
        hiddenItems[i].classList.remove('hidden');
      }
    }

    // Reinitialize Glightbox to include newly visible items
    setTimeout(function() {
      initGlightbox();
    }, 50);

    updateButtonVisibility();

    // Smooth scroll to newly loaded items
    if (itemsToShow > 0 && hiddenItems[0]) {
      setTimeout(() => {
        const firstNewItem = hiddenItems[0];
        if (firstNewItem) {
          firstNewItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 100);
    }
  });
});


