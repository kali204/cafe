document.addEventListener("DOMContentLoaded", () => {
  // Main initialization function
  function init() {
    initSmoothScroll();
    initCursor();
    initAnimations();
  }

  // 1. Initialize Lenis for smooth scrolling
  function initSmoothScroll() {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Integrate with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  /* --- NEW: 2. INITIALIZE CUSTOM CURSOR --- */
  function initCursor() {
    const cursor = document.querySelector(".custom-cursor");
    const links = document.querySelectorAll("a, button"); // Add any other interactive elements

    window.addEventListener("mousemove", (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.2,
        ease: "power3.out",
      });
    });

    links.forEach((link) => {
      link.addEventListener("mouseenter", () => {
        cursor.classList.add("hovered");
      });
      link.addEventListener("mouseleave", () => {
        cursor.classList.remove("hovered");
      });
    });
  }

  // 3. Initialize all GSAP animations
  function initAnimations() {
    // Floating elements animation
    gsap.to(".bean-1", {
      x: () => window.innerWidth * 0.4 * Math.random(),
      y: () => window.innerHeight * 0.8 * Math.random(),
      rotation: () => 360 * (Math.random() - 0.5),
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
      },
    });
    gsap.to(".bean-2", {
      x: () => window.innerWidth * -0.3 * Math.random(),
      y: () => window.innerHeight * -0.7 * Math.random(),
      rotation: () => 360 * (Math.random() - 0.5),
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
      },
    });

    // Hero section animation
    const heroTl = gsap.timeline();
    heroTl
      .to(".hero__title span", {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power4.out",
        stagger: 0.2,
      })
      .to(
        ".hero__subtitle",
        {
          opacity: 1,
          duration: 1,
          ease: "power2.out",
        },
        "-=1"
      );

    gsap.to(".hero__background", {
      scale: 1.2,
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    /* --- UPDATED: ABOUT SECTION ANIMATION WITH CLIP-PATH --- */
    gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "top 70%",
        end: "bottom center",
        // Use toggleClass to add/remove the 'is-inview' class for the clip-path
        toggleClass: { targets: ".about", className: "is-inview" },
        onEnter: () => {
          // Trigger the text animation when the clip-path animation starts
          gsap.fromTo(
            ".about__content .section-title, .about__content p",
            { opacity: 0, x: -50 },
            {
              opacity: 1,
              x: 0,
              stagger: 0.2,
              duration: 1,
              ease: "power3.out",
              delay: 0.4,
            }
          );
        },
      },
    });

    gsap.fromTo(
      ".about__image img",
      { scale: 1.2 },
      {
        scale: 1,
        scrollTrigger: {
          trigger: ".about",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      }
    );

    /* --- UPDATED: RESPONSIVE MENU & GALLERY ANIMATIONS --- */
    ScrollTrigger.matchMedia({
      // Desktop animations (viewport width > 768px)
      "(min-width: 769px)": function () {
        const menuItems = document.querySelector(".menu__items");
        const menuSection = document.querySelector(".menu");
        let scrollWidth =
          menuItems.scrollWidth -
          window.innerWidth +
          window.innerWidth * 0.05 * 4;

        // Horizontal scroll for the menu
        gsap.to(menuItems, {
          x: () => -scrollWidth,
          ease: "none",
          scrollTrigger: {
            trigger: menuSection,
            start: "top top",
            end: () => `+=${scrollWidth}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      },

      // Mobile animations (viewport width <= 768px)
      "(max-width: 768px)": function () {
        // On mobile, we don't do horizontal scroll.
        // Instead, just a simple fade-in for each menu item.
        gsap.from(".menu__item", {
          opacity: 0,
          y: 100,
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".menu",
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        });
      },

      // Animations for all screen sizes
      all: function () {
        // Gallery animation
        gsap.from(".gallery__item", {
          opacity: 0,
          y: 50,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".gallery",
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        });

        // Contact animation
        const contactTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".contact",
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        });
        contactTl
          .from(".contact .section-title", { opacity: 0, y: 50, duration: 1 })
          .from(".contact p", { opacity: 0, y: 30, stagger: 0.2 }, "-=0.7");
      },
    });
  }

  // Run the initialization
  init();
});
