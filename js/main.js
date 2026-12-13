// 번역 문구 — 한국어는 index.html 본문에, 영어는 아래 en 사전에 있습니다.
// 문구를 바꿀 때는 index.html의 한국어와 아래 영어를 함께 수정하세요.
const translations = {
  en: {
    "nav.about": "About",
    "nav.products": "Products",
    "nav.contact": "Contact",

    "hero.title": "Software that lowers<br>the language barrier on your screen",
    "hero.sub": "JinSoft builds software that anyone can use easily and that runs safely on your own PC.",
    "hero.cta1": "See products",
    "hero.cta2": "Contact us",

    "about.title": "About us",
    "about.lead": "We believe good software makes complex things simple.",
    "about.body": "JinSoft starts from the real problems people face, and builds and runs its own products. We start small, improve fast, and keep refining our products with user feedback long after launch.",
    "about.v1.title": "User first",
    "about.v1.body": "We look at the user's problem before the feature list.",
    "about.v2.title": "Privacy by design",
    "about.v2.body": "We design our software so your data stays on your PC.",
    "about.v3.title": "Continuous improvement",
    "about.v3.body": "Launch is only the start; feedback keeps shaping the product.",

    "products.title": "Products",
    "product.badge.ea": "Early Access",
    "product.desc": "Reads the text in games, videos and apps and shows the translation right on top of it. Translation runs on your own PC with an included AI model, so there is no sign-up or API key, and the text on your screen never leaves your PC.",
    "product.cta": "View on Steam",
    "product.f1.title": "AI translation that stays on your PC",
    "product.f1.body": "Capture, text recognition and translation all run on your PC, so translation works without an internet connection.",
    "product.f2.title": "Translations that fit your game",
    "product.f2.body": "Capture a whole monitor, a program window or a selected area, and get a fresh translation automatically when the screen changes.",
    "product.f3.title": "Refine translations yourself",
    "product.f3.body": "Fix misread text or translations, and keep the wording you want with sentence and word dictionaries.",
    "product.f4.title": "Made to run alongside your games",
    "product.f4.body": "Automatic game detection, automatic load control and hotkeys, with an interface in 31 languages.",

    "contact.title": "Contact",
    "contact.sub": "Product questions and partnership proposals are all welcome.",
    "contact.cta": "Send an email",

    "footer.ceo": "CEO 김진섭"
  }
};

const STORAGE_KEY = "jinsoft-lang";
const i18nNodes = document.querySelectorAll("[data-i18n]");

// 한국어 원문을 저장해 두었다가 KO로 돌아올 때 사용
i18nNodes.forEach(el => { el.dataset.i18nKo = el.innerHTML; });

function setLanguage(lang) {
  const dict = translations[lang];
  i18nNodes.forEach(el => {
    const key = el.dataset.i18n;
    el.innerHTML = dict && dict[key] ? dict[key] : el.dataset.i18nKo;
  });
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-switch button").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
}

document.querySelectorAll(".lang-switch button").forEach(btn => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

(function initLanguage() {
  let saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  const browserLang = (navigator.language || "ko").toLowerCase().startsWith("ko") ? "ko" : "en";
  const preferred = saved || browserLang;
  if (preferred !== "ko") setLanguage(preferred);
})();

// 모바일 메뉴
const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menuToggle");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// 스크롤 시 헤더 테두리
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 현재 섹션 메뉴 강조 + 등장 애니메이션
if ("IntersectionObserver" in window) {
  const links = nav.querySelectorAll("a");
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section[id]").forEach(s => sectionObserver.observe(s));

  const revealTargets = document.querySelectorAll(".section-head, .about-grid, .product, .features li, .contact");
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => { el.classList.add("reveal"); revealObserver.observe(el); });
}

document.getElementById("year").textContent = new Date().getFullYear();
