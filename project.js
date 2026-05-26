/* =========================================================
   BACK BUTTON HIDE / SHOW
========================================================= */
let lastBackScroll = 0;

const backBtn =
  document.querySelector(".back-btn");

window.addEventListener("scroll", () => {

  let currentScroll =
    window.pageYOffset || document.documentElement.scrollTop;

  /* Scroll Down */
  if(currentScroll > lastBackScroll && currentScroll > 80){

    backBtn.style.transform =
      "translateY(-100px)";

    backBtn.style.opacity = "0";

  }

  /* Scroll Up */
  else{

    backBtn.style.transform =
      "translateY(0)";

    backBtn.style.opacity = "1";
  }

  lastBackScroll = currentScroll;

});

/* =========================================================
   NAVBAR HIDE / SHOW
========================================================= */
let lastNavbarScroll = 0;

const navbar =
  document.querySelector(".navbar");

window.addEventListener("scroll", () => {

  let currentScroll =
    window.pageYOffset || document.documentElement.scrollTop;

  /* Scroll Down */
  if(currentScroll > lastNavbarScroll && currentScroll > 80){

    navbar.style.top = "-120px";

    navbar.style.opacity = "0";
  }

  /* Scroll Up */
  else{

    navbar.style.top = "20px";

    navbar.style.opacity = "1";
  }

  lastNavbarScroll = currentScroll;

});

/* =========================================================
   ACTIVE NAVBAR LINK
========================================================= */
const sections =
  document.querySelectorAll("section");

const navLinks =
  document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop =
      section.offsetTop - 150;

    const sectionHeight =
      section.clientHeight;

    if(pageYOffset >= sectionTop){

      current =
        section.getAttribute("id");
    }

  });

  navLinks.forEach(link => {

    link.classList.remove("active");

    if(link.getAttribute("href")
      === `#${current}`){

      link.classList.add("active");
    }

  });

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