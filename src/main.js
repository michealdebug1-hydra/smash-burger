import gsap from "gsap";

const STORAGE_KEY = "smash-burger:language";

const categories = ["all", "pizza", "hotdogs", "burgers", "lavash", "sushi", "dessert", "drinks"];

const categoryVideos = {
  all: {
    src: "/videos/smashallcategoryvid.mp4",
    poster: "/images/video-posters/smashallcategoryvid.webp",
  },
  pizza: {
    src: "/videos/pitsalar.mp4",
    poster: "/images/video-posters/pitsalar.webp",
  },
  hotdogs: {
    src: "/videos/hot-dog.mp4",
    poster: "/images/video-posters/hot-dog.webp",
  },
  burgers: {
    src: "/videos/burger.mp4",
    poster: "/images/video-posters/burger.webp",
  },
  lavash: {
    src: "/videos/lavash.mp4",
    poster: "/images/video-posters/lavash.webp",
  },
  sushi: {
    src: "/videos/sushi.mp4",
    poster: "/images/video-posters/sushi.webp",
  },
  dessert: {
    src: "/videos/shirinliklr.mp4",
    poster: "/images/video-posters/shirinliklr.webp",
  },
  drinks: {
    src: "/videos/ichimliklar.mp4",
    poster: "/images/video-posters/ichimliklar.webp",
  },
};

const translations = {
  uz: {
    title: "Smash Burger — Menyu",
    description:
      "Smash Burger menyusi — pitsalar, lavashlar, burgerlar, sushi va shirinliklar narxlari bilan.",
    menu: "Menyu",
    search: "Qidirish",
    searchPlaceholder: "Taom nomini yozing...",
    searchLabel: "Taomlarni qidirish",
    clearSearch: "Qidiruvni tozalash",
    categoriesLabel: "Menyu kategoriyalari",
    categorySelect: "Kategoriyani tanlang",
    languageSelect: "Tilni tanlang",
    categories: [
      "Barchasi",
      "Pitsalar",
      "Hot Dogs",
      "Burgerlar",
      "Lavash",
      "Sushi",
      "Shirinliklar",
      "Ichimliklar",
    ],
    dishes: "taom",
    currency: "so‘m",
    noResults: "Bu nom bilan taom topilmadi.",
    thanks: "Bizni tanlaganingiz uchun raxmat.",
    delivery: "YETKAZIB BERISH",
    greeting: "Yaxshi ishtaha",
    contactLabel: "Aloqa ma’lumotlari",
    backToTop: "YUQORIGA ↑",
    videoClose: "Videoni yopish",
    videoUnavailable: "Video hozir mavjud emas.",
  },
  "uz-Cyrl": {
    title: "Smash Burger — Меню",
    description:
      "Smash Burger менюси — пиццалар, лавашлар, бургерлар, суши ва ширинликлар нархлари билан.",
    menu: "Меню",
    search: "Қидириш",
    searchPlaceholder: "Таом номини ёзинг...",
    searchLabel: "Таомларни қидириш",
    clearSearch: "Қидирувни тозалаш",
    categoriesLabel: "Меню тоифалари",
    categorySelect: "Тоифани танланг",
    languageSelect: "Тилни танланг",
    categories: [
      "Барчаси",
      "Пиццалар",
      "Хот-доглар",
      "Бургерлар",
      "Лаваш",
      "Суши",
      "Ширинликлар",
      "Ичимликлар",
    ],
    dishes: "таом",
    currency: "сўм",
    noResults: "Бу номдаги таом топилмади.",
    thanks: "Бизни танлаганингиз учун раҳмат.",
    delivery: "ЕТКАЗИБ БЕРИШ",
    greeting: "Ёқимли иштаҳа",
    contactLabel: "Алоқа маълумотлари",
    backToTop: "ЮҚОРИГА ↑",
    videoClose: "Видеони ёпиш",
    videoUnavailable: "Видео ҳозир мавжуд эмас.",
  },
};

const productNames = {
  Mixx: { uz: "Mixx" },
  Pepperoni: { uz: "Pepperoni" },
  Margarita: { uz: "Margarita" },
  Smash: { uz: "Smash" },
  Ijjon: { uz: "Ijjon" },
  Sezar: { uz: "Sezar" },
  Lavash: { uz: "Lavash" },
  "Tandir Lavash / Sir Lavash": { uz: "Tandir lavash / sir lavash" },
  Chizburger: { uz: "Chizburger" },
  "Chicken Burger": { uz: "Chicken Burger" },
  Chicken: { uz: "Chicken" },
  "Hot-dog": { uz: "Hot-dog" },
  Haggi: { uz: "Haggi" },
  "Ijjon Hot-dog": { uz: "Ijjon Hot-dog" },
  Donar: { uz: "Donar" },
  "Meat Hot-dog": { uz: "Go‘shtli hot-dog" },
  "Cheese Hot-dog": { uz: "Pishloqli hot-dog" },
  "Onion Hot-dog": { uz: "Piyozli hot-dog" },
  Fri: { uz: "Fri" },
  "Pasta Alfredo": { uz: "Alfredo pastasi" },
  "Запечённый ролл филадельфия": {
    uz: "Запечённый ролл филадельфия",
  },
  "Запеченные роллы темпура": {
    uz: "Запеченные роллы темпура",
  },
  "Запечённые роллы с лососем и сыром": {
    uz: "Запечённые роллы с лососем и сыром",
  },
  "Запеченные роллы с курицей": {
    uz: "Запеченные роллы с курицей",
  },
  "Muzqaymoqli vafli": { uz: "Muzqaymoqli vafli" },
  "Филадельфия с угрем": {
    uz: "Филадельфия с угрем",
  },
  "Калифор с курицей": {
    uz: "Калифор с курицей",
  },
  "Bananli vafli": { uz: "Bananli vafli" },
  "Запечённые ролл с угрем": {
    uz: "Запечённые ролл с угрем",
  },
  "Mevali vafli": { uz: "Mevali vafli" },
  "Milk shake": { uz: "Milk shake" },
  Moxito: { uz: "Moxito" },
  Kofe: { uz: "Kofe" },
  "Limon choy": { uz: "Limon choy" },
  "Sutli choy": { uz: "Sutli choy" },
  "Mevali choy": { uz: "Mevali choy" },
  "Bardaq chay": { uz: "Bardaq chay" },
  "Tovuqli pizza": { uz: "Tovuqli pizza", "uz-Cyrl": "Товуқли пицца" },
};

function toUzbekCyrillic(text) {
  const digraphs = { sh: "ш", ch: "ч", ng: "нг", yo: "ё", yu: "ю", ya: "я" };
  const letters = {
    a: "а", b: "б", c: "к", d: "д", e: "е", f: "ф", g: "г", h: "ҳ", i: "и", j: "ж",
    k: "к", l: "л", m: "м", n: "н", o: "о", p: "п", q: "қ", r: "р", s: "с",
    t: "т", u: "у", v: "в", x: "х", y: "й", z: "з",
  };
  const overrides = {
    Mixx: "Микс",
    Pepperoni: "Пепперони",
    Margarita: "Маргарита",
    Smash: "Смаш",
    Ijjon: "Ижжон",
    Sezar: "Сезар",
    Chizburger: "Чизбургер",
    "Chicken Burger": "Чикен бургер",
    Chicken: "Чикен",
    "Hot-dog": "Хот-дог",
    Fri: "Фри",
    "Green Mojito": "Яшил мохито",
    "Strawberry Mojito": "Қулупнайли мохито",
    Espresso: "Эспрессо",
    Koppuchino: "Капучино",
  };

  if (overrides[text]) return overrides[text];
  text = text.replace(/hot-dog/giu, (match) =>
    match[0] === match[0].toUpperCase() ? "Хот-дог" : "хот-дог");

  let result = "";
  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    const lower = character.toLowerCase();
    const pair = text.slice(index, index + 2).toLowerCase();
    let converted;

    if ((lower === "o" || lower === "g") && /['’‘ʻʼ]/u.test(text[index + 1] ?? "")) {
      converted = lower === "o" ? "ў" : "ғ";
      index += 1;
    } else if (digraphs[pair]) {
      converted = digraphs[pair];
      index += 1;
    } else if (
      lower === "e"
      && (index === 0 || !/[a-z‘’ʻʼ]/iu.test(text[index - 1]))
    ) {
      converted = "э";
    } else {
      converted = letters[lower] ?? character;
    }

    result += character === character.toUpperCase() && character !== character.toLowerCase()
      ? converted[0].toUpperCase() + converted.slice(1)
      : converted;
  }
  return result;
}

const sushiNamesSharedAcrossLanguages = new Set([
  "Запечённый ролл филадельфия",
  "Запеченные роллы темпура",
  "Запечённые роллы с лососем и сыром",
  "Запеченные роллы с курицей",
  "Филадельфия с угрем",
  "Калифор с курицей",
  "Запечённые ролл с угрем",
]);

Object.entries(productNames).forEach(([name, names]) => {
  names["uz-Cyrl"] ??= sushiNamesSharedAcrossLanguages.has(name)
    ? names.uz
    : toUzbekCyrillic(names.uz);
});

// `image` refers to /images/menu/<image>-640.webp (and -320.webp), generated from
// the restaurant's own photography in public/images.
const products = [
  { name: "Mixx", category: "pizza", image: "mixx-pizza-new", prices: [80000, 115000], sizes: [35, 40] },
  { name: "Pepperoni", category: "pizza", image: "pepperoni-pizza", prices: [70000, 105000], sizes: [35, 40] },
  { name: "Smash", category: "pizza", image: "ijjon-pizza", prices: [80000, 115000], sizes: [35, 40] },
  { name: "Margarita", category: "pizza", image: "margarita-pizza", prices: [75000, 105000], sizes: [35, 40] },
  { name: "Ijjon", category: "pizza", image: "smash-pizza", prices: [80000, 115000], sizes: [35, 40] },
  { name: "Sezar", category: "pizza", image: "sezar-pizza", prices: [80000, 105000], sizes: [35, 40] },
  { name: "Donar", category: "pizza", image: "donar-pizza", prices: [80000, 115000], sizes: [35, 40] },
  { name: "Tovuqli pizza", category: "pizza", image: "tovuqli-pizza", prices: [80000, 115000], sizes: [35, 40] },
  { name: "Lavash", category: "lavash", image: "lavash", prices: [38000] },
  { name: "Tandir Lavash / Sir Lavash", category: "lavash", image: "tandir-lavash", prices: [42000] },
  { name: "Chizburger", category: "burgers", image: "chizzburger", prices: [40000, 55000] },
  { name: "Chicken Burger", category: "burgers", image: "chizburger", prices: [40000] },
  { name: "Chicken", category: "burgers", image: "chicken", prices: [50000] },
  { name: "Hot-dog", category: "hotdogs", image: "hot-dog", prices: [20000, 25000, 30000] },
  { name: "Fri", category: ["all", "hotdogs", "burgers"], image: "fri", prices: [15000] },
  { name: "Haggi", category: "lavash", image: "hotdog-img_1991", prices: [42000] },
  { name: "Ijjon Hot-dog", category: "hotdogs", image: "ijjon-hot-dog", prices: [30000, 38000] },
  { name: "Donar", category: "lavash", image: "donar", prices: [38000] },
  { name: "Запечённый ролл филадельфия", category: "sushi", image: "baked-philadelphia-roll", prices: [75000] },
  { name: "Запеченные роллы темпура", category: "sushi", image: "tempura-roll", prices: [65000] },
  { name: "Запечённые роллы с лососем и сыром", category: "sushi", image: "baked-salmon-cheese-roll", prices: [55000] },
  { name: "Запеченные роллы с курицей", category: "sushi", image: "baked-chicken-roll", prices: [50000] },
  { name: "Muzqaymoqli vafli", category: "dessert", image: "waffle-ice-cream", prices: [50000] },
  { name: "Филадельфия с угрем", category: "sushi", image: "eel-philadelphia-roll", prices: [80000] },
  { name: "Калифор с курицей", category: "sushi", image: "california-chicken", prices: [45000] },
  { name: "Bananli vafli", category: "dessert", image: "banana-waffle", prices: [40000] },
  { name: "Запечённые ролл с угрем", category: "sushi", image: "baked-eel-roll", prices: [70000] },
  { name: "Mevali vafli", category: "dessert", image: "fruit-waffle", prices: [50000] },
  {
    name: "Milk shake",
    category: "drinks",
    image: "milk-shake-banana",
    imageSlides: ["milk-shake-banana", "milk-shake-oreo", "milk-shake-strawberry"],
    prices: [30000],
  },
  { name: "Moxito", category: "drinks", image: "moxito", prices: [22000] },
  { name: "Kofe", category: "drinks", image: "kofe", prices: [8000] },
  { name: "Limon choy", category: "drinks", image: "limon-choy", prices: [15000] },
  { name: "Sutli choy", category: "drinks", image: "sutli-choy", prices: [20000] },
  { name: "Mevali choy", category: "drinks", image: "mevali-choy", prices: [20000] },
  {
    name: "Bardaq chay",
    category: "drinks",
    image: "bardaq-chay",
    prices: [4000, 20000, 40000],
    variants: [
      { uz: "1 stakan", "uz-Cyrl": "1 стакан" },
      { uz: "1 bardak", "uz-Cyrl": "1 бардак" },
      { uz: "2 etaj bardak", "uz-Cyrl": "2 этаж бардак" },
    ],
  },
];

function shuffled(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[randomIndex]] = [result[randomIndex], result[index]];
  }
  return result;
}

const allProductOrder = shuffled(products);
const initiallyVisibleProducts = new Set(allProductOrder.slice(0, 4));
const numberFormat = new Intl.NumberFormat("uz-UZ");

const categoryList = document.querySelector("#category-list");
const menuGrid = document.querySelector("#menu-grid");
const menuEmpty = document.querySelector("#menu-empty");
const menuCount = document.querySelector("#menu-count");
const resultsStatus = document.querySelector("#results-status");
const searchToggle = document.querySelector("#search-toggle");
const searchPanel = document.querySelector("#search-panel");
const searchInput = document.querySelector("#menu-search");
const searchClear = document.querySelector("#search-clear");
const heroVideoPanel = document.querySelector("#hero-video-panel");
const heroVideo = document.querySelector("#hero-video");
const searchButtonLabel = document.querySelector("#search-button-label");
const searchLabel = document.querySelector("#search-label");
const languageSwitch = document.querySelector(".language-switch");
const languageButtons = Array.from(document.querySelectorAll("[data-language]"));
const contactThanks = document.querySelector("#contact-thanks");
const deliveryLabel = document.querySelector("#delivery-label");
const footerGreeting = document.querySelector("#footer-greeting");
const backToTop = document.querySelector("#back-to-top");
const metaDescription = document.querySelector('meta[name="description"]');
const pageShell = document.querySelector(".page-shell");
const freshLoader = document.querySelector("#fresh-loader");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const pointerIsCoarse = window.matchMedia("(pointer: coarse)").matches;
const desktopLoadingEnabled =
  !pointerIsCoarse && window.matchMedia("(min-width: 1024px)").matches;
const connection = navigator.connection;
const conserveData =
  Boolean(connection?.saveData) || ["slow-2g", "2g"].includes(connection?.effectiveType);

let language = "uz-Cyrl";
let activeCategory = "all";
let cardNodes = [];
let allCardOrder = [];
let cardObserver;
let statusTimer;
let milkshakeCard;
let milkshakeSlideIndex = 0;
let milkshakeVisibleLayer = 0;
let milkshakeCarouselTimer;
let milkshakeTransitionPending = false;
let activeCategoryVideo;
let heroVideoVisible = false;
let loaderDismissed = false;

const categoryVideoObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target !== heroVideoPanel) return;
        heroVideoVisible = entry.isIntersecting;
        if (heroVideoVisible) {
          playActiveCategoryVideo();
        } else {
          heroVideo.pause();
        }
      });
    }, { threshold: 0.1 })
  : null;

const categoryWords = new Map(
  categories.map((id, index) => [
    id,
    Object.values(translations).map((copy) => copy.categories[index]),
  ]),
);

const searchIndex = new Map(
  products.map((product) => [
    product,
    [
      product.name,
      ...Object.values(productNames[product.name] ?? {}),
      ...(Array.isArray(product.category)
        ? product.category.flatMap((category) => categoryWords.get(category) ?? [])
        : categoryWords.get(product.category) ?? []),
    ]
      .join(" ")
      .toLowerCase(),
  ]),
);

function productName(product) {
  return productNames[product.name]?.[language] ?? product.name;
}

function formatPrice(value) {
  return numberFormat.format(value).replace(/[,\u00a0\u202f]/gu, " ");
}

function cardMarkup(product, index) {
  const imageBase = product.imageSlides?.[0] ?? product.image;
  const base = `/images/menu/${imageBase}`;
  const eager = initiallyVisibleProducts.has(product);
  const prices = product.sizes
    ? product.prices
        .map(
          (price, priceIndex) =>
            `<span class="price-option"><span class="price-values">${formatPrice(price)}</span><span class="price-unit">${translations[language].currency}</span><span class="price-size">${product.sizes[priceIndex]} cm</span></span>`,
        )
        .join("")
    : product.variants
      ? product.variants
          .map(
            (variant, variantIndex) =>
              `<span class="price-option"><span class="price-values">${formatPrice(product.prices[variantIndex])}</span><span class="price-unit">${translations[language].currency}</span><span class="price-size">${variant[language]}</span></span>`,
          )
          .join("")
      : product.prices.length > 1
        ? product.prices
            .map(
              (price) =>
                `<span class="price-option"><span class="price-values">${formatPrice(price)}</span><span class="price-unit">${translations[language].currency}</span></span>`,
            )
            .join("")
      : `<span class="price-values">${product.prices.map(formatPrice).join(" / ")}</span><span class="price-unit">${translations[language].currency}</span>`;

  return `
    <article class="menu-card">
      <div class="card-image-wrap">
        <img
          class="card-image${product.imageSlides ? " card-image--carousel is-visible" : ""}"
          src="${base}-640.webp"
          srcset="${base}-320.webp 320w, ${base}-640.webp 640w"
          sizes="(max-width: 680px) 44vw, (max-width: 1000px) 30vw, 23vw"
          alt=""
          draggable="false"
          width="640"
          height="640"
          loading="${eager ? "eager" : "lazy"}"
          ${eager ? 'fetchpriority="high"' : ""}
          decoding="async"
        />
        ${
          product.imageSlides
            ? `<img
          class="card-image card-image--carousel"
          src="${base}-640.webp"
          srcset="${base}-320.webp 320w, ${base}-640.webp 640w"
          sizes="(max-width: 680px) 44vw, (max-width: 1000px) 30vw, 23vw"
          alt=""
          aria-hidden="true"
          draggable="false"
          width="640"
          height="640"
          loading="lazy"
          decoding="async"
        />`
            : ""
        }
        <span class="card-number">${String(index + 1).padStart(2, "0")}</span>
      </div>
      <div class="card-details">
        <h2>${productName(product)}</h2>
        <p class="card-prices${product.sizes || product.variants ? " card-prices--sized" : product.prices.length > 1 ? " card-prices--multiple" : ""}">${prices}</p>
      </div>
    </article>
  `;
}

function renderCategories() {
  const copy = translations[language];
  categoryList.setAttribute("aria-label", copy.categorySelect);

  if (categoryList.childElementCount !== categories.length) {
    categoryList.innerHTML = categories
      .map(
        (id) =>
          `<button class="category-button" type="button" data-category="${id}" aria-pressed="false"></button>`,
      )
      .join("");
  }

  Array.from(categoryList.children).forEach((button, index) => {
    button.textContent = copy.categories[index];
  });

  syncCategoryState();
}

function syncCategoryState() {
  Array.from(categoryList.children).forEach((button) => {
    const isActive = button.dataset.category === activeCategory;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  updateCategoryFade();
}

function updateCategoryFade() {
  const maxScroll = categoryList.scrollWidth - categoryList.clientWidth;
  categoryList.classList.toggle("is-faded-start", categoryList.scrollLeft > 4);
  categoryList.classList.toggle("is-faded-end", maxScroll - categoryList.scrollLeft > 4);
}

categoryList.addEventListener("scroll", updateCategoryFade, { passive: true });
window.addEventListener("resize", updateCategoryFade);

function revealActiveCategory() {
  const button = categoryList.querySelector(".is-active");
  if (!button || categoryList.scrollWidth <= categoryList.clientWidth) return;

  const left = button.offsetLeft - (categoryList.clientWidth - button.offsetWidth) / 2;
  categoryList.scrollTo({ left, behavior: reducedMotion ? "auto" : "smooth" });
}

function buildCards() {
  cardObserver?.disconnect();
  stopMilkshakeCarousel();
  milkshakeCard = null;

  menuGrid.innerHTML = products.map(cardMarkup).join("");
  cardNodes = Array.from(menuGrid.querySelectorAll(".menu-card"), (element, index) => ({
    product: products[index],
    element,
    number: element.querySelector(".card-number"),
    images: Array.from(element.querySelectorAll(".card-image--carousel")),
  }));
  milkshakeCard = cardNodes.find(({ product }) => product.name === "Milk shake");
  milkshakeSlideIndex = 0;
  milkshakeVisibleLayer = 0;
  milkshakeTransitionPending = false;
  const cardsByProduct = new Map(cardNodes.map((card) => [card.product, card]));
  allCardOrder = allProductOrder.map((product) => cardsByProduct.get(product));

  if (!reducedMotion) {
    gsap.set(
      cardNodes.map(({ element }) => element),
      { autoAlpha: 0, y: 14 },
    );
  }

  observeCards();
}

function stopMilkshakeCarousel() {
  window.clearInterval(milkshakeCarouselTimer);
  milkshakeCarouselTimer = undefined;
}

function syncMilkshakeCarousel() {
  if (!milkshakeCard) return;

  const { element, product, images } = milkshakeCard;
  const bounds = element.getBoundingClientRect();
  const inViewport = bounds.bottom > 0 && bounds.top < window.innerHeight;
  const shouldRotate =
    !reducedMotion &&
    !document.hidden &&
    pageShell.classList.contains("is-ready") &&
    !element.hidden &&
    inViewport;

  if (!shouldRotate) {
    stopMilkshakeCarousel();
    return;
  }

  if (milkshakeCarouselTimer) return;

  milkshakeCarouselTimer = window.setInterval(() => {
    if (milkshakeTransitionPending) return;

    const nextSlideIndex = (milkshakeSlideIndex + 1) % product.imageSlides.length;
    const base = `/images/menu/${product.imageSlides[nextSlideIndex]}`;
    const preload = new Image();
    preload.sizes = "(max-width: 680px) 44vw, (max-width: 1000px) 30vw, 23vw";
    preload.srcset = `${base}-320.webp 320w, ${base}-640.webp 640w`;
    milkshakeTransitionPending = true;
    preload.onload = () => {
      const bounds = element.getBoundingClientRect();
      const stillActive =
        !document.hidden &&
        pageShell.classList.contains("is-ready") &&
        !element.hidden &&
        bounds.bottom > 0 &&
        bounds.top < window.innerHeight;
      milkshakeTransitionPending = false;

      if (!stillActive) return;

      const nextLayerIndex = 1 - milkshakeVisibleLayer;
      const nextLayer = images[nextLayerIndex];
      nextLayer.src = `${base}-640.webp`;
      nextLayer.srcset = `${base}-320.webp 320w, ${base}-640.webp 640w`;
      requestAnimationFrame(() => {
        nextLayer.classList.add("is-visible");
        images[milkshakeVisibleLayer].classList.remove("is-visible");
        milkshakeVisibleLayer = nextLayerIndex;
        milkshakeSlideIndex = nextSlideIndex;
      });
    };
    preload.onerror = () => {
      milkshakeTransitionPending = false;
      console.error(`Unable to load Milk shake image: ${preload.src}`);
    };
    preload.src = `${base}-640.webp`;
  }, 7000);
}

window.addEventListener("scroll", syncMilkshakeCarousel, { passive: true });
window.addEventListener("resize", syncMilkshakeCarousel);
document.addEventListener("visibilitychange", () => {
  const loaderVideo = freshLoader.querySelector(".fresh-loader__video");

  if (document.hidden) {
    heroVideo.pause();
    loaderVideo?.pause();
    return;
  }

  if (!loaderDismissed && loaderVideo?.hasAttribute("src")) {
    loaderVideo.play().catch(() => {});
  }
  playActiveCategoryVideo();
});
document.addEventListener("visibilitychange", syncMilkshakeCarousel);

function observeCards() {
  if (reducedMotion) return;

  cardObserver = new IntersectionObserver(
    (entries, observer) => {
      const visibleCards = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) => entry.target);

      if (visibleCards.length) {
        gsap.to(visibleCards, {
          autoAlpha: 1,
          y: 0,
          duration: 0.46,
          stagger: pointerIsCoarse ? 0.025 : 0.035,
          ease: "power2.out",
          overwrite: true,
        });
      }

      entries.forEach((entry) => {
        if (entry.isIntersecting) observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );

  cardNodes.forEach(({ element }) => cardObserver.observe(element));
}

function applyFilter() {
  const copy = translations[language];
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;
  let cards = cardNodes;

  if (activeCategory === "all") {
    cards = allCardOrder;
  } else if (activeCategory === "sushi" || activeCategory === "dessert") {
    cards = [...cardNodes].sort(
      (a, b) => Number(a.product.name === "Fri") - Number(b.product.name === "Fri"),
    );
  }

  cards.forEach(({ product, element, number }) => {
    menuGrid.append(element);

    const inCategory =
      activeCategory === "all" ||
      (Array.isArray(product.category)
        ? product.category.includes(activeCategory)
        : product.category === activeCategory);
    const matches = !query || searchIndex.get(product).includes(query);
    const show = inCategory && matches;

    element.hidden = !show;

    if (show) {
      number.textContent = String(++visibleCount).padStart(2, "0");
    }
  });

  menuEmpty.textContent = copy.noResults;
  menuEmpty.hidden = visibleCount > 0;
  menuCount.textContent = `${String(visibleCount).padStart(2, "0")} ${copy.dishes}`;
  syncMilkshakeCarousel();

  window.clearTimeout(statusTimer);
  statusTimer = window.setTimeout(() => {
    resultsStatus.textContent = visibleCount
      ? `${visibleCount} ${copy.dishes}`
      : copy.noResults;
  }, 350);
}

function closeCategoryVideo() {
  gsap.killTweensOf(heroVideoPanel);
  categoryVideoObserver?.unobserve(heroVideoPanel);
  activeCategoryVideo = null;
  heroVideoVisible = false;
  const hadSource = heroVideo.hasAttribute("src");
  heroVideo.pause();
  heroVideo.removeAttribute("src");
  if (hadSource) heroVideo.load();
  heroVideo.removeAttribute("poster");
  heroVideoPanel.hidden = true;
  heroVideoPanel.style.opacity = "";
}

function playActiveCategoryVideo() {
  if (
    document.hidden ||
    !loaderDismissed ||
    !activeCategoryVideo ||
    !heroVideoVisible ||
    reducedMotion ||
    conserveData
  ) return;

  if (heroVideo.getAttribute("src") !== activeCategoryVideo.src) {
    heroVideo.preload = "metadata";
    heroVideo.src = activeCategoryVideo.src;
    heroVideo.load();
  }

  heroVideo.play().catch(() => heroVideo.pause());
}

function openCategoryVideo(category) {
  const video = categoryVideos[category];
  if (!video) {
    closeCategoryVideo();
    return;
  }
  closeCategoryVideo();
  activeCategoryVideo = video;
  heroVideo.poster = video.poster;
  heroVideo.setAttribute(
    "aria-label",
    translations[language].categories[categories.indexOf(category)],
  );
  heroVideo.controls = false;
  heroVideoPanel.hidden = false;

  if (categoryVideoObserver) {
    categoryVideoObserver.observe(heroVideoPanel);
  } else {
    const bounds = heroVideoPanel.getBoundingClientRect();
    heroVideoVisible = bounds.bottom > 0 && bounds.top < window.innerHeight;
    playActiveCategoryVideo();
  }

  if (!reducedMotion) {
    gsap.fromTo(
      heroVideoPanel,
      { opacity: 0 },
      { opacity: 1, duration: 0.32, ease: "power2.out", overwrite: true },
    );
  }
}

function setCategory(nextCategory) {
  if (nextCategory === activeCategory) {
    if (heroVideoPanel.hidden) openCategoryVideo(nextCategory);
    return;
  }

  activeCategory = nextCategory;
  syncCategoryState();
  revealActiveCategory();
  openCategoryVideo(nextCategory);

  if (reducedMotion) {
    applyFilter();
    return;
  }

  gsap.killTweensOf(menuGrid);
  gsap.to(menuGrid, {
    autoAlpha: 0.6,
    duration: 0.12,
    ease: "power1.out",
    overwrite: true,
    onComplete: () => {
      applyFilter();
      gsap.to(menuGrid, {
        autoAlpha: 1,
        duration: 0.24,
        ease: "power1.out",
        overwrite: true,
      });
    },
  });
}

function setSearchOpen(open) {
  searchToggle.setAttribute("aria-expanded", String(open));

  if (open) {
    searchPanel.hidden = false;
    searchPanel.style.opacity = "";
    if (!reducedMotion) {
      // Animate opacity (not autoAlpha): a visibility:hidden input cannot take focus.
      gsap.fromTo(
        searchPanel,
        { opacity: 0, y: -5 },
        { opacity: 1, y: 0, duration: 0.22, ease: "power2.out", overwrite: true },
      );
    }
    searchInput.focus();
    return;
  }

  searchInput.value = "";
  searchClear.hidden = true;
  applyFilter();

  if (reducedMotion) {
    searchPanel.hidden = true;
  } else {
    gsap.to(searchPanel, {
      opacity: 0,
      y: -4,
      duration: 0.14,
      ease: "power1.out",
      overwrite: true,
      onComplete: () => {
        if (searchToggle.getAttribute("aria-expanded") === "false") searchPanel.hidden = true;
      },
    });
  }

  searchToggle.focus();
}

function applyCopy() {
  const copy = translations[language];

  document.documentElement.lang = language === "uz" ? "uz-Latn" : "uz-Cyrl";
  document.title = copy.title;
  metaDescription?.setAttribute("content", copy.description);

  searchButtonLabel.textContent = copy.search;
  searchToggle.setAttribute("aria-label", copy.search);
  searchLabel.textContent = copy.searchLabel;
  searchInput.placeholder = copy.searchPlaceholder;
  searchClear.setAttribute("aria-label", copy.clearSearch);
  document.querySelector(".category-bar").setAttribute("aria-label", copy.categoriesLabel);
  languageSwitch.setAttribute("aria-label", copy.languageSelect);
  document.querySelector("#contact-strip").setAttribute("aria-label", copy.contactLabel);
  contactThanks.textContent = copy.thanks;
  deliveryLabel.textContent = copy.delivery;
  if (footerGreeting.firstChild) {
    footerGreeting.firstChild.textContent = `${copy.greeting} `;
  }
  backToTop.textContent = copy.backToTop;

  languageButtons.forEach((button) => {
    const isActive = button.dataset.language === language;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function setLanguage(nextLanguage) {
  if (!translations[nextLanguage] || nextLanguage === language) return;

  language = nextLanguage;
  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Storage can be unavailable (private mode); the language still applies.
  }

  applyCopy();
  renderCategories();
  buildCards();
  applyFilter();

  if (!reducedMotion) {
    gsap.fromTo(
      ".category-button.is-active",
      { y: 6, autoAlpha: 0.35 },
      { y: 0, autoAlpha: 1, duration: 0.34, stagger: 0.04, ease: "power2.out" },
    );
  }
}

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (button) setCategory(button.dataset.category);
});

document.addEventListener("contextmenu", (event) => {
  const target = event.target;
  if (
    target instanceof Element &&
    target.closest(
      "a, input, textarea, select, video, audio, [contenteditable]:not([contenteditable='false'])",
    )
  ) {
    return;
  }

  event.preventDefault();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !heroVideoPanel.hidden) {
    closeCategoryVideo();
    categoryList.querySelector(".is-active")?.focus();
  }
});

heroVideo.addEventListener("error", () => {
  console.error("Unable to load category video.", {
    source: heroVideo.currentSrc,
    error: heroVideo.error,
  });
  closeCategoryVideo();
});

languageSwitch.addEventListener("click", (event) => {
  const button = event.target.closest("[data-language]");
  if (button) setLanguage(button.dataset.language);
});

searchToggle.addEventListener("click", () => {
  setSearchOpen(searchToggle.getAttribute("aria-expanded") !== "true");
});

searchInput.addEventListener("input", () => {
  searchClear.hidden = !searchInput.value;
  applyFilter();
});

searchClear.addEventListener("click", () => {
  searchInput.value = "";
  searchClear.hidden = true;
  applyFilter();
  searchInput.focus();
});

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setSearchOpen(false);
});

function restoreLanguage() {
  let stored;
  try {
    stored = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    stored = null;
  }

  if (stored && translations[stored]) {
    language = stored;
  } else if (stored) {
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Storage can be unavailable (private mode); Uzbek Latin remains active.
    }
  }
}

function dismissLoader() {
  const video = freshLoader.querySelector(".fresh-loader__video");
  if (video?.hasAttribute("src")) {
    video.pause();
    video.removeAttribute("src");
    video.load();
  }
  pageShell.classList.add("is-ready");
  freshLoader.classList.add("is-dismissed");
  freshLoader.setAttribute("aria-hidden", "true");
  loaderDismissed = true;
  playActiveCategoryVideo();
  syncMilkshakeCarousel();
}

function playPageIntro() {
  gsap.fromTo(
    ".site-header",
    { y: -8, autoAlpha: 0 },
    { y: 0, autoAlpha: 1, duration: 0.34, ease: "power3.out" },
  );
}

function startLoader() {
  const video = freshLoader.querySelector(".fresh-loader__video");

  if (video) {
    video.addEventListener(
      "playing",
      () => video.classList.add("is-playing"),
      { once: true },
    );
    video.preload = "metadata";
    video.poster = desktopLoadingEnabled
      ? "/images/loading-desktop-poster.webp"
      : "/images/loading-mobile-poster.webp";
    video.src = desktopLoadingEnabled
      ? "/videos/loading-video.mp4"
      : "/videos/mobile-loading-video.mp4";
    video.load();
    video.currentTime = 0;
    video.play().catch(() => {});
  }

  if (reducedMotion) {
    window.setTimeout(dismissLoader, 3000);
    return;
  }

  gsap.timeline({
    onComplete: () => {
      pageShell.classList.add("is-ready");
      playPageIntro();
      dismissLoader();
    },
  }).to(freshLoader, {
    autoAlpha: 0,
    duration: 0.4,
    ease: "power1.inOut",
  }, 2.6);
}
try {
  restoreLanguage();
  applyCopy();
  renderCategories();
  buildCards();
  applyFilter();
  openCategoryVideo(activeCategory);
  startLoader();
} catch (error) {
  console.error(error);
  dismissLoader();
}
