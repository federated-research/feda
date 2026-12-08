/*
 * Small replacements for the parts of Elementor's frontend JavaScript this site used:
 * entrance animations, toggles/accordions and image carousels (Swiper).
 * Markup and class names are unchanged from the original Elementor output.
 */
(function () {
  'use strict';

  function settings(el) {
    try {
      return JSON.parse(el.getAttribute('data-settings') || '{}');
    } catch (e) {
      return {};
    }
  }

  /* Entrance animations: elements start hidden (.elementor-invisible) and animate in when scrolled into view. */
  var hidden = document.querySelectorAll('.elementor-invisible');
  function reveal(el) {
    var s = settings(el);
    var name = s._animation || s.animation;
    var delay = s._animation_delay || s.animation_delay || 0;
    setTimeout(function () {
      el.classList.remove('elementor-invisible');
      if (name && name !== 'none') el.classList.add('animated', name);
    }, delay);
  }
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          reveal(entry.target);
        }
      });
    });
    hidden.forEach(function (el) { observer.observe(el); });
  } else {
    hidden.forEach(reveal);
  }

  /* Toggles (items open independently) and accordions (one open at a time, first open on load). */
  document.querySelectorAll('.elementor-toggle, .elementor-accordion').forEach(function (widget) {
    var single = widget.classList.contains('elementor-accordion');
    var titles = widget.querySelectorAll('.elementor-tab-title');

    function setOpen(title, open) {
      var content = document.getElementById(title.getAttribute('aria-controls'));
      title.classList.toggle('elementor-active', open);
      title.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (content) {
        content.classList.toggle('elementor-active', open);
        content.style.display = open ? 'block' : 'none';
      }
    }

    titles.forEach(function (title) {
      function activate() {
        var open = !title.classList.contains('elementor-active');
        if (single) titles.forEach(function (t) { if (t !== title) setOpen(t, false); });
        setOpen(title, open);
      }
      title.addEventListener('click', activate);
      title.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    });

    if (single && titles.length) setOpen(titles[0], true);
  });

  /* Image carousels. */
  if (window.Swiper) {
    document.querySelectorAll('.elementor-widget-image-carousel').forEach(function (widget) {
      var s = settings(widget);
      var container = widget.querySelector('.swiper');
      if (!container) return;
      var config = {
        slidesPerView: +s.slides_to_show || 1,
        loop: s.infinite === 'yes',
        speed: s.speed || 500,
        effect: s.effect || 'slide',
      };
      if (s.autoplay === 'yes') {
        config.autoplay = {
          delay: s.autoplay_speed || 5000,
          disableOnInteraction: s.pause_on_interaction === 'yes',
          pauseOnMouseEnter: s.pause_on_hover === 'yes',
        };
      }
      var nav = s.navigation || 'both';
      if (nav === 'both' || nav === 'arrows') {
        config.navigation = {
          prevEl: widget.querySelector('.elementor-swiper-button-prev'),
          nextEl: widget.querySelector('.elementor-swiper-button-next'),
        };
      }
      if (nav === 'both' || nav === 'dots') {
        config.pagination = { el: widget.querySelector('.swiper-pagination'), type: 'bullets', clickable: true };
      }
      new window.Swiper(container, config);
    });
  }
})();
