// GANTI BAGIAN LOADER DI JS KAMU DENGAN INI:
window.addEventListener("load", () => {
  // Menggunakan querySelector supaya bisa membaca .loader (class) atau #loader (id)
  const loader = document.querySelector("#loader, .loader");

  if (loader) {
    setTimeout(() => {
      loader.classList.add("hide");
    }, 1200);
  }
});

// =========================
// FORM MODAL
// =========================
const openButtons = document.querySelectorAll(".open-form");
const formOverlay = document.getElementById("formOverlay");
const closeButton = document.getElementById("closeForm");

function closeModal() {
  if (formOverlay) {
    formOverlay.classList.remove("active");
    document.body.style.overflow = "auto";
  }
}

if (openButtons.length && formOverlay) {
  openButtons.forEach(button => {
    button.addEventListener("click", () => {
      formOverlay.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  if (closeButton) closeButton.addEventListener("click", closeModal);

  formOverlay.addEventListener("click", (e) => {
    if (e.target === formOverlay) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

// =========================
// SERVICE ACCORDION (OPTIMIZED)
// =========================
// Klik di mana saja pada area .service-header (Judul / Badge / Tombol) akan membuka akordion
const serviceHeaders = document.querySelectorAll(".service-header");

serviceHeaders.forEach(header => {
  header.addEventListener("click", () => {
    const currentCard = header.closest(".service-card");
    const toggleBtn = currentCard.querySelector(".toggle-btn");
    
    // Toggle class 'active' pada card untuk memicu animasi CSS
    currentCard.classList.toggle("active");

    // Mengubah icon + / - di dalam tombol
    if (toggleBtn) {
      if (currentCard.classList.contains("active")) {
        toggleBtn.innerHTML = "−";
      } else {
        toggleBtn.innerHTML = "+";
      }
    }
  });
});

// =========================
// SCROLL ANIMATION (CLEAN & SMOOTH)
// =========================
const animatedCards = document.querySelectorAll(".service-card, .why-card");

const observerOptions = {
  root: null,
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px" // Triggers sedikit sebelum elemen masuk penuh
};

const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Menggunakan inline style langsung agar transisi mulus dan aman dari konflik class CSS
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      scrollObserver.unobserve(entry.target); // Stop observing setelah animasi jalan (opsional, hemat performa)
    }
  });
}, observerOptions);

// Set state awal elemen sebelum animasi berjalan
animatedCards.forEach(card => {
  card.style.opacity = "0";
  card.style.transform = "translateY(50px)";
  card.style.transition = "opacity 0.8s ease, transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)";
  scrollObserver.observe(card);
});

// =========================
// NAVBAR SHADOW ON SCROLL
// =========================
const navbar = document.querySelector(".navbar-container");
let isNavbarScrolling = false;

if (navbar) {
  window.addEventListener("scroll", () => {
    if (!isNavbarScrolling) {
      window.requestAnimationFrame(() => {
        if (window.scrollY > 40) {
          navbar.style.background = "rgba(6, 10, 18, 0.92)";
          navbar.style.borderBottom = "1px solid rgba(255, 255, 255, 0.08)";
        } else {
          navbar.style.background = "rgba(6, 10, 18, 0.65)";
          navbar.style.borderBottom = "1px solid rgba(255, 255, 255, 0.05)";
        }
        isNavbarScrolling = false;
      });
      isNavbarScrolling = true;
    }
  });
}