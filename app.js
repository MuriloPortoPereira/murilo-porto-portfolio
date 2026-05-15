const navToggle = document.querySelector("[data-nav-toggle]");
const navMenu = document.querySelector("[data-nav-menu]");
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll("main section[id]")];
const revealItems = [...document.querySelectorAll(".reveal")];
const parallaxItems = [...document.querySelectorAll("[data-parallax]")];
const yearNode = document.querySelector("#current-year");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const heroFrame = document.querySelector("[data-hero-frame]");

if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}

const closeMenu = () => {
  if (!navToggle || !navMenu) {
    return;
  }

  navToggle.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  navMenu.classList.remove("is-open");
};

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.classList.toggle("is-open", !isOpen);
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navMenu.classList.toggle("is-open", !isOpen);
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 820) {
      closeMenu();
    }
  });
});

const setActiveLink = (id) => {
  navLinks.forEach((link) => {
    const isMatch = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("is-active", isMatch);
  });
};

if (sections.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    {
      rootMargin: "-35% 0px -50% 0px",
      threshold: 0.1
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

if (revealItems.length) {
  if (reduceMotion.matches) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -8% 0px"
      }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }
}

const applyParallax = () => {
  if (reduceMotion.matches || window.innerWidth < 980) {
    parallaxItems.forEach((item) => {
      item.style.transform = "";
    });
    return;
  }

  parallaxItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    const offset = (window.innerHeight - rect.top) * 0.025;
    const clamped = Math.max(-8, Math.min(18, offset));
    item.style.transform = `translate3d(0, ${clamped}px, 0)`;
  });
};

if (parallaxItems.length) {
  applyParallax();
  window.addEventListener("scroll", applyParallax, { passive: true });
  window.addEventListener("resize", applyParallax);
}

if (heroFrame && !reduceMotion.matches) {
  let heroSwapped = false;

  window.setInterval(() => {
    heroSwapped = !heroSwapped;
    heroFrame.classList.toggle("is-swapped", heroSwapped);
  }, 4200);
}

document.querySelectorAll("img").forEach((image) => {
  const imageShell = image.closest("[data-image-shell]");

  image.addEventListener("error", () => {
    image.classList.add("is-broken");

    if (imageShell) {
      imageShell.classList.add("has-image-error");
      return;
    }

    image.alt = "Imagem indisponível";
  });

  image.addEventListener("load", () => {
    if (!imageShell) {
      return;
    }

    image.classList.remove("is-broken");
    imageShell.classList.remove("has-image-error");
  });

  if (image.complete && image.naturalWidth === 0) {
    image.classList.add("is-broken");
    imageShell?.classList.add("has-image-error");
  }
});
