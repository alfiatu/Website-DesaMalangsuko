// Desa Malangsuko — shared interactions
document.addEventListener("DOMContentLoaded", () => {
  // Back to top
  document.querySelectorAll(".back-top").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // Mobile nav toggle
  const navToggle = document.getElementById("navToggle");
  const navMobile = document.getElementById("navMobile");
  if (navToggle && navMobile) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMobile.classList.toggle("open");
      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      document.body.classList.toggle("nav-open", isOpen);
    });
    // Close mobile nav when a link is tapped
    navMobile.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMobile.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      });
    });
  }

  // Smooth-scroll for on-page anchor links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });
});

document.querySelectorAll(".kegiatan-mini-card .chev").forEach((chev) => {
  chev.addEventListener("click", function () {
    const card = this.closest(".kegiatan-mini-card");
    const photo = card.querySelector(".photo");
    const detail = card.querySelector(".kegiatan-detail");

    if (card.classList.contains("active")) {
      // Tutup
      card.classList.remove("active");

      photo.style.height = "170px";
      detail.style.maxHeight = "0";
      detail.style.opacity = "0";
      detail.style.padding = "0 14px";
      this.style.transform = "rotate(0deg)";
    } else {
      // Buka
      card.classList.add("active");

      photo.style.height = "420px";
      detail.style.maxHeight = "250px";
      detail.style.opacity = "1";
      detail.style.padding = "18px 14px";
      this.style.transform = "rotate(180deg)";
    }
  });
});

const cards = document.querySelectorAll(".berita-list-card");
const grid = document.querySelector(".berita-list-grid");
const section = document.querySelector(".berita-list-section");

cards.forEach((card) => {
  const rect = card.getBoundingClientRect();
  const gridRect = grid.getBoundingClientRect();
  card.dataset.top = rect.top - gridRect.top;

  card.addEventListener("click", () => {
    if (card.classList.contains("active")) {
      card.classList.remove("active");
      card.style.top = "";
      section.classList.remove("expanded");
      return;
    }

    cards.forEach((c) => {
      c.classList.remove("active");
      c.style.top = "";
    });

    card.style.top = card.dataset.top + "px";
    card.classList.add("active");

    section.classList.add("expanded");
  });
});
