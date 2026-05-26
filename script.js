// =========================================
// LOADER INTRO
// =========================================
function playOctopusIntro() {
  const loader = document.getElementById("octopus-loader");
  
  if (!loader) return;

  // Kunci scroll & tampilkan container loading
  document.body.classList.add("loading-active");
  loader.style.display = "block";
  loader.style.opacity = "1";
  loader.innerHTML = ""; // Bersihkan canvas lama (jika fungsi ini dipanggil ulang)

  // 1. SETUP PIXIJS APP
  const app = new PIXI.Application({
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundAlpha: 0, // Transparan agar background biru laut CSS terlihat
    resizeTo: window
  });
  loader.appendChild(app.view);

  // 2. CONTAINER UTAMA
  const container = new PIXI.Container();
  app.stage.addChild(container);

  // 2.5 SETUP BUBBLES (GELEMBUNG AIR)
  const bubbles = [];
  for (let i = 0; i < 40; i++) {
    const bubble = new PIXI.Graphics();
    bubble.lineStyle(1, 0xffffff, Math.random() * 0.4 + 0.1); // Garis luar putih transparan
    bubble.beginFill(0xffffff, Math.random() * 0.2); // Isi putih sangat transparan
    bubble.drawCircle(0, 0, Math.random() * 5 + 2); // Radius acak 2 - 7px
    bubble.endFill();
    
    bubble.x = Math.random() * window.innerWidth;
    bubble.y = Math.random() * window.innerHeight;
    bubble.speed = Math.random() * 1.5 + 0.5; // Kecepatan naik ke atas
    bubble.wobbleSpeed = Math.random() * 0.05 + 0.02; // Kecepatan goyangan
    bubble.wobbleDistance = Math.random() * 1.5; // Jarak goyang kiri-kanan
    bubble.seed = Math.random() * Math.PI * 2;
    
    container.addChild(bubble); // Masukkan ke container agar kena efek liquify air
    bubbles.push(bubble);
  }

  // 3. LOAD LOGO GURITA
  const octopus = PIXI.Sprite.from("logo-gurita-emas.png");
  octopus.anchor.set(0.5);
  octopus.x = app.screen.width / 2;
  octopus.y = app.screen.height / 2;
  octopus.alpha = 0;
  
  // Skala Awal (Diperkecil lagi agar tampak dari jauh)
  const baseScale = 0.18; 
  octopus.scale.set(0); // Mulai dari 0 agar benar-benar terlihat muncul dari titik yang sangat jauh
  container.addChild(octopus);

  // Menangani resize ukuran layar
  window.addEventListener("resize", () => {
    if (octopus) {
      octopus.x = app.screen.width / 2;
      octopus.y = app.screen.height / 2;
    }
    if (ink) {
      ink.x = app.screen.width / 2;
      ink.y = app.screen.height / 2;
    }
  });

  // 4. BUAT DISPLACEMENT MAP (EFEK LIQUIFY / MELIUK)
  // Membangun peta noise secara prosedural agar tidak butuh file gambar tambahan
  const dispCanvas = document.createElement("canvas");
  dispCanvas.width = 256;
  dispCanvas.height = 256;
  const ctx = dispCanvas.getContext("2d");
  ctx.filter = "blur(15px)";
  for (let i = 0; i < 80; i++) {
    ctx.beginPath();
    ctx.arc(Math.random() * 256, Math.random() * 256, Math.random() * 30 + 10, 0, Math.PI * 2);
    ctx.fillStyle = `rgb(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255})`;
    ctx.fill();
  }

  const dispTexture = PIXI.Texture.from(dispCanvas);
  dispTexture.baseTexture.wrapMode = PIXI.WRAP_MODES.REPEAT;
  
  const displacementSprite = new PIXI.Sprite(dispTexture);
  app.stage.addChild(displacementSprite);

  const displacementFilter = new PIXI.filters.DisplacementFilter(displacementSprite);
  displacementFilter.scale.x = 35; // Kekuatan meliuk X
  displacementFilter.scale.y = 35; // Kekuatan meliuk Y
  container.filters = [displacementFilter];

  // Loop animasi untuk menggerakkan air/liquify terus menerus
  app.ticker.add(() => {
    displacementSprite.x += 1.8;
    displacementSprite.y += 1.8;
    // Memberikan efek gurita mengambang halus naik-turun
    octopus.y = (app.screen.height / 2) + Math.sin(Date.now() / 300) * 10;

    // Animasikan pergerakan gelembung air
    bubbles.forEach(b => {
      b.y -= b.speed;
      b.seed += b.wobbleSpeed;
      b.x += Math.sin(b.seed) * b.wobbleDistance; // Efek goyang kiri-kanan
      // Jika gelembung melewati batas atas layar, reset ke bawah layar
      if (b.y < -20) {
        b.y = app.screen.height + 20;
        b.x = Math.random() * app.screen.width;
      }
    });
  });

  // 5. ANIMASI GURITA MUNCUL
  // Diberi delay 0.3 detik agar gambar selesai dimuat oleh browser sebelum animasi jalan
  gsap.to(octopus, { alpha: 1, duration: 2.0, delay: 0.3, ease: "power2.out" });
  gsap.to(octopus.scale, {
    x: baseScale + 0.05, 
    y: baseScale + 0.05,
    duration: 4,
    delay: 0.3,
    ease: "sine.inOut"
  });

  // 6. SETUP PARTIKEL TINTA HITAM
  const ink = new PIXI.Graphics();
  ink.beginFill(0x000000);
  ink.drawCircle(0, 0, 50); // Radius pusat partikel
  ink.endFill();
  ink.x = app.screen.width / 2;
  ink.y = app.screen.height / 2;
  ink.scale.set(0); 
  
  const blurFilter = new PIXI.filters.BlurFilter();
  blurFilter.blur = 20; // Agar tepi semprotan tinta menyebar bagai air
  ink.filters = [blurFilter];
  app.stage.addChild(ink);

  // 7. TIMELINE AKSI: Gurita Meliuk (4 detik) -> Tinta Meledak -> Web Muncul
  setTimeout(() => {
    
    // Mainkan efek suara cipratan tinta
    const splashSound = new Audio("ink-splash.mp3"); // Pastikan kamu menyiapkan file ini
    splashSound.volume = 0.7; // Atur volume (0.0 sampai 1.0)
    splashSound.play().catch(err => console.log("Autoplay audio diblokir oleh browser sebelum ada interaksi user."));
    
    // Ledakan Tinta (Radius membesar agresif menutupi layar)
    gsap.to(ink.scale, { x: 50, y: 50, duration: 1.5, ease: "power3.in" });

    // Gurita tenggelam/menghilang ke dalam tinta
    gsap.to(octopus, { alpha: 0, duration: 0.8, ease: "power2.in" });
    gsap.to(octopus.scale, { x: 0, y: 0, duration: 0.8 }); // Mengecil hingga hilang (scale 0)
    gsap.to(displacementFilter.scale, { x: 0, y: 0, duration: 0.5 }); // Hentikan riak liquify

    // Setelah layar sepenuhnya hitam (1.5 detik kemudian)
    setTimeout(() => {
      // Pindahkan animasi konten ke sini agar berjalan BERSAMAAN dengan memudarnya tinta hitam
      gsap.from("main", { duration: 1.5, opacity: 0, y: 30, ease: "power3.out", clearProps: "all" });

      gsap.to(loader, {
        opacity: 0,
        duration: 1.2,
        ease: "power2.inOut",
        onComplete: () => {
          loader.style.display = "none";
          document.body.classList.remove("loading-active");
          
          // HANCURKAN PIXIJS AGAR PERFORMA WEB RINGAN KEMBALI
          app.destroy(true, { children: true });
        }
      });
    }, 1500);

  }, 4000);
}

window.addEventListener("load", () => {
  playOctopusIntro();
});

// =========================================
// TYPING TEXT EFFECT (BUG FIXED)
// =========================================
const typing = document.getElementById("typing");
if (typing) {
  const words = ["MEP Designer", "BIM Modeler", "Drafter", "3D Designer", "Revit Specialist"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      typing.textContent = currentWord.substring(0, charIndex);
      charIndex--;
    } else {
      typing.textContent = currentWord.substring(0, charIndex);
      charIndex++;
    }

    // Selesai ngetik satu kata penuh
    if (!isDeleting && charIndex > currentWord.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }

    // Selesai menghapus kata
    if (isDeleting && charIndex < 0) {
      isDeleting = false;
      charIndex = 0;
      wordIndex = (wordIndex + 1) % words.length; // Otomatis balik ke 0 jika sudah kata terakhir
    }

    setTimeout(typeEffect, isDeleting ? 55 : 110);
  }

  typeEffect();
}

// =========================================
// HIGH-PERFORMANCE SCROLL HANDLER (THROTTLED)
// =========================================
const header = document.getElementById("header");
const carousel = document.getElementById("carousel");
const rightBtn = document.getElementById("rightBtn");
const leftBtn = document.getElementById("leftBtn");
const revealElements = document.querySelectorAll(".card, .service-card, .stat-card, .quote-box, .contact-frame");
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll("nav a");

let lastScroll = 0;
let isScrolling = false;

function handleScrollFunctions() {
  const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

  if (header) {
    // 1. Hide/Show Header
    if (currentScroll > lastScroll && currentScroll > 120) {
      header.classList.add("hide");
    } else {
      header.classList.remove("hide");
    }

    // 2. Transisi Background Header (Menggunakan Class, Bukan Inline Style)
    if (currentScroll > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  // 2.5 Scroll Progress Bar
  const scrollProgress = document.getElementById("scrollProgress");
  if (scrollProgress) {
    const winScroll = window.pageYOffset || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + "%";
  }

  // 3. Scroll Reveal Animation
  revealElements.forEach(el => {
    const windowHeight = window.innerHeight;
    const revealTop = el.getBoundingClientRect().top;
    if (revealTop < windowHeight - 100) {
      el.classList.add("show");
    }
  });

  // 4. Active Nav Link Dynamic Tracking
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    if (currentScroll >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach(link => {
    link.classList.remove("active-link");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active-link");
    }
  });

  lastScroll = currentScroll <= 0 ? 0 : currentScroll;
  isScrolling = false;
}

// Mengoptimalkan performa event scroll menggunakan RequestAnimationFrame
window.addEventListener("scroll", () => {
  if (!isScrolling) {
    window.requestAnimationFrame(handleScrollFunctions);
    isScrolling = true;
  }
});

// Jalankan sekali saat start untuk render reveal awal
handleScrollFunctions();

// =========================================
// PREMIUM CAROUSEL
// =========================================
if (carousel && rightBtn && leftBtn) {
  rightBtn.addEventListener("click", () => {
    carousel.scrollBy({ left: 420, behavior: "smooth" });
  });

  leftBtn.addEventListener("click", () => {
    carousel.scrollBy({ left: -420, behavior: "smooth" });
  });
}

// =========================================
// LOGO REPLAY INTRO
// =========================================
const logoBtn = document.getElementById("logoBtn");
if (logoBtn) {
  logoBtn.addEventListener("click", () => {
    playOctopusIntro();
  });
}

// =========================================
// MOBILE MENU NAVIGATION
// =========================================
const mobileMenuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");
const mobileNavLinks = document.querySelectorAll("nav a");

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener("click", () => {
    mobileNav.classList.toggle("active");
    if (mobileNav.classList.contains("active")) {
      mobileMenuBtn.innerHTML = "✕";
    } else {
      mobileMenuBtn.innerHTML = "☰";
    }
  });
}

mobileNavLinks.forEach(link => {
  link.addEventListener("click", () => {
    if (mobileNav) {
      mobileNav.classList.remove("active");
      if (mobileMenuBtn) mobileMenuBtn.innerHTML = "☰";
    }
  });
});

// =========================================
// PARALLAX HERO EFFECT
// =========================================
const heroImage = document.querySelector(".hero-image img");
window.addEventListener("mousemove", (e) => {
  if (heroImage && window.innerWidth > 768) {
    const x = (window.innerWidth / 2 - e.pageX) / 40;
    const y = (window.innerHeight / 2 - e.pageY) / 40;
    heroImage.style.transform = `translate(${x}px, ${y}px)`;
  }
});

// =========================================
// SMOOTH BUTTON GLOW (EFFICIENT CSS ALTERNATIVE)
// =========================================

function scrollToProject(name) {
  const card = document.querySelector(`[data-project="${name}"]`);

  if (!card) return;

  card.scrollIntoView({
    behavior: "smooth",
    inline: "center",
    block: "nearest"
  });

  document.querySelectorAll(".card").forEach(c => {
    c.classList.remove("active-glow");
  });

  card.classList.add("active-glow");
}