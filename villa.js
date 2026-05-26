/* =========================================================
   OPTIMIZED SCROLL ANIMATIONS
========================================================= */
let lastScroll = 0;
let isScrolling = false;

const backBtn = document.querySelector(".back-btn");
const navbar = document.querySelector(".navbar");
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  if (!isScrolling) {
    window.requestAnimationFrame(() => {
      let currentScroll = window.pageYOffset || document.documentElement.scrollTop;

      /* Scroll Down: Hide Navbar & Back Button */
      if (currentScroll > lastScroll && currentScroll > 80) {
        if (backBtn) {
          backBtn.style.transform = "translateY(-100px)";
          backBtn.style.opacity = "0";
        }
        if (navbar) {
          navbar.style.top = "-120px";
          navbar.style.opacity = "0";
        }
      } else { /* Scroll Up: Show Navbar & Back Button */
        if (backBtn) {
          backBtn.style.transform = "translateY(0)";
          backBtn.style.opacity = "1";
        }
        if (navbar) {
          navbar.style.top = "20px";
          navbar.style.opacity = "1";
        }
      }
      lastScroll = currentScroll;

      /* Active Navbar Link Tracking */
      let current = "";
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.pageYOffset >= sectionTop) {
          current = section.getAttribute("id");
        }
      });

      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
          link.classList.add("active");
        }
      });

      isScrolling = false;
    });
    isScrolling = true;
  }
});

/* =========================================================
   SMOOTH IMAGE FADE IN
========================================================= */
const images =
  document.querySelectorAll(".project-img-spec");

const observer =
  new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if(entry.isIntersecting){

        entry.target.style.opacity = "1";

        entry.target.style.transform =
          "translateY(0)";
      }

    });

  }, {
    threshold:0.2
  });

images.forEach(image => {

  image.style.opacity = "0";

  image.style.transform =
    "translateY(40px)";

  image.style.transition =
    "all 0.8s ease";

  observer.observe(image);

});