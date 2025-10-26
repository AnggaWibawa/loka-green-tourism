// Ambil semua elemen bagian (sections) dan tautan navigasi
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;

    if (pageYOffset >= sectionTop - 100) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("activeLink");

    if (link.getAttribute("href").includes(current)) {
      link.classList.add("activeLink");
    }
  });
});

// Change Navbar
const navbar = document.getElementById("nav-bar");
const navmenu = document.getElementById("nav-menu");

window.addEventListener("scroll", () => {
  if (!navmenu.classList.contains("activeHamburger")) {
    if (window.scrollY > 50) {
      navbar.classList.add("activeNav");
    } else {
      navbar.classList.remove("activeNav");
    }
  }
});

// Hamburger Menu
const hamburgerMenu = document.getElementById("hamburger");
const overlay = document.getElementById("overlay");

// Function helper untuk mengatur navbar berdasarkan scroll
const updateNavbarScroll = () => {
  if (window.scrollY > 50) {
    navbar.classList.add("activeNav");
  } else {
    navbar.classList.remove("activeNav");
  }
};

// Event listener untuk hamburger (hanya perlu toggle class)
hamburgerMenu.addEventListener("click", () => {
  const isActive = navmenu.classList.toggle("activeHamburger");

  if (isActive) {
    navbar.classList.add("activeNav");
    overlay.classList.add("activeOverlay");
  } else {
    overlay.classList.remove("activeOverlay");
    updateNavbarScroll();
  }
});

// Event listener untuk overlay (didefinisikan sekali saja)
overlay.addEventListener("click", () => {
  overlay.classList.remove("activeOverlay");
  navbar.classList.remove("activeNav");
  navmenu.classList.remove("activeHamburger");
  updateNavbarScroll();
});
