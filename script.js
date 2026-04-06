// ── DESCRIPTION DROPDOWNS ──────────────────────────────────
document.querySelectorAll(".description-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = btn.getAttribute("data-target");
    if (!targetId) return;
    const targetOverlay = document.getElementById(targetId);
    
    // Toggle active
    if (targetOverlay.classList.contains("active")) {
      targetOverlay.classList.remove("active");
    } else {
      // Close others
      document.querySelectorAll(".dropdown-overlay.active").forEach((overlay) => {
        if (overlay !== targetOverlay) overlay.classList.remove("active");
      });
      targetOverlay.classList.add("active");
    }
  });
});

document.querySelectorAll(".dropdown-overlay .modal-close").forEach((closeBtn) => {
  closeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.target.closest(".dropdown-overlay").classList.remove("active");
  });
});


// ── CONTACT DROPDOWN MENU ──────────────────────────────────
const contactBtn = document.querySelector(".contact-btn");
const contactDropdown = document.querySelector(".contact-dropdown");
const contactMenu = document.querySelector(".contact-menu");
const closeBtn = document.querySelector(".close-btn");

if (contactBtn && contactDropdown) {
  contactBtn.addEventListener("click", (e) => {
    e.preventDefault();
    contactMenu.classList.toggle("active");
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      contactMenu.classList.remove("active");
    });
  }

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    if (!contactDropdown.contains(e.target)) {
      contactMenu.classList.remove("active");
    }
  });
}

// ── ACTIVE NAV LINK ON SCROLL ──────────────────────────────
const navLinks = document.querySelectorAll(".top-nav nav a");
const sections = ["home", "projects", "resume", "about", "contact"].map((id) =>
  document.getElementById(id)
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
);

sections.forEach((s) => s && observer.observe(s));

// ── PROJECT CAROUSEL ───────────────────────────────────────
const scrollArea = document.querySelector(".projects-scroll-area");
const projectColumns = document.querySelectorAll(".project-column");
let autoScrollInterval;

if (scrollArea && projectColumns.length > 0) {
  // Guarantee all projects are rendered side-by-side
  projectColumns.forEach(col => col.style.display = "flex");

  const startAutoScroll = () => {
    autoScrollInterval = setInterval(() => {
      // Calculate exact distance to scroll to the next fully visible card
      const gap = parseInt(window.getComputedStyle(scrollArea).gap) || 69;
      const scrollAmount = projectColumns[0].offsetWidth + gap;
      
      // Loop back to start if we reach the end of the scroll container
      if (scrollArea.scrollLeft + scrollArea.clientWidth >= scrollArea.scrollWidth - 10) {
        scrollArea.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        scrollArea.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }, 5000); // 5 second delay rotating loop
  };

  startAutoScroll();

  // Stop the auto-scroll delay loop when the user hovers to read or interact
  scrollArea.addEventListener("mouseenter", () => clearInterval(autoScrollInterval));
  scrollArea.addEventListener("mouseleave", startAutoScroll);
}
