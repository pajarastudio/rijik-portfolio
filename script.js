
// DARK MODE
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☾" : "☼";

  localStorage.setItem("rijik-theme", isDark ? "dark" : "light");
});

if (localStorage.getItem("rijik-theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☾";
}

// LANGUAGE
const languageToggle = document.getElementById("languageToggle");

let currentLanguage = "id";

const translations = {
  id: {
    "nav-home": "Beranda",
    "nav-portfolio": "Portofolio",
    "nav-about": "Tentang",
    "nav-contact": "Kontak",
    "hero-eyebrow": "PORTOFOLIO DESAIN PRIBADI",
    "hero-description": "Graphic Designer yang berfokus pada visual kreatif, identitas brand, dan desain komunikasi visual.",
    "hero-button": "Lihat Karya Saya",
    "portfolio-eyebrow": "KARYA PILIHAN",
    "portfolio-title": "Portofolio Saya.",
    "portfolio-subtitle": "Kumpulan karya kreatif saya.",
    "gallery-hint": "Geser ke samping untuk melihat karya lainnya →",
    "about-eyebrow": "PERKENALAN SINGKAT",
    "about-title": "Desain lebih dari sekadar visual.",
    "about-description": "Saya Muhamad Rijik Rifa'i, seorang Graphic Designer yang tertarik menciptakan desain dengan konsep, karakter, dan tujuan yang jelas.",
    "contact-title": "Mari ciptakan sesuatu.",
    "contact-description": "Punya ide atau project menarik? Mari terhubung."
  },

  en: {
    "nav-home": "Home",
    "nav-portfolio": "Portfolio",
    "nav-about": "About",
    "nav-contact": "Contact",
    "hero-eyebrow": "PERSONAL DESIGN PORTFOLIO",
    "hero-description": "A Graphic Designer focused on creative visuals, brand identity, and visual communication design.",
    "hero-button": "Explore My Work",
    "portfolio-eyebrow": "SELECTED WORKS",
    "portfolio-title": "My Portfolio.",
    "portfolio-subtitle": "A collection of my creative works.",
    "gallery-hint": "Swipe sideways to explore more works →",
    "about-eyebrow": "A LITTLE INTRODUCTION",
    "about-title": "Design is more than just visuals.",
    "about-description": "I'm Muhamad Rijik Rifa'i, a Graphic Designer interested in creating designs with clear concepts, character, and purpose.",
    "contact-title": "Let's create something.",
    "contact-description": "Have an interesting idea or project? Let's connect."
  }
};

languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "id" ? "en" : "id";

  document.querySelectorAll("[data-id]").forEach(element => {
    const key = element.dataset.id;
    element.textContent = translations[currentLanguage][key];
  });

  languageToggle.textContent = currentLanguage === "id" ? "EN" : "ID";
  document.documentElement.lang = currentLanguage;
});

// PORTFOLIO CATEGORY FILTER
const categoryButtons = document.querySelectorAll(".category");
const portfolioTrack = document.getElementById("portfolioTrack");

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    categoryButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    const selectedCategory = button.dataset.category;

    document.querySelectorAll(".portfolio-item").forEach(item => {
      const matches =
        selectedCategory === "all" ||
        item.dataset.category === selectedCategory;

      item.style.display = matches ? "block" : "none";
    });
  });
});

// ADD PORTFOLIO WORK
// Karya akan dimasukkan setelah file gambar disiapkan.


/* FINAL CAROUSEL CONTROLS */

const portfolioTrack = document.getElementById("portfolioTrack");
const galleryNext = document.getElementById("galleryNext");
const galleryPrev = document.getElementById("galleryPrev");

function moveGallery(direction) {
  const cards = [...portfolioTrack.querySelectorAll(".portfolio-item")];

  if (!cards.length) return;

  const currentPosition = portfolioTrack.scrollLeft;

  let currentIndex = 0;
  let smallestDistance = Infinity;

  cards.forEach((card, index) => {
    const cardCenter =
      card.offsetLeft + card.offsetWidth / 2;

    const trackCenter =
      currentPosition + portfolioTrack.clientWidth / 2;

    const distance = Math.abs(cardCenter - trackCenter);

    if (distance < smallestDistance) {
      smallestDistance = distance;
      currentIndex = index;
    }
  });

  const nextIndex = Math.max(
    0,
    Math.min(cards.length - 1, currentIndex + direction)
  );

  cards[nextIndex].scrollIntoView({
    behavior: "smooth",
    block: "nearest",
    inline: "center"
  });
}

galleryNext.addEventListener("click", () => moveGallery(1));
galleryPrev.addEventListener("click", () => moveGallery(-1));
