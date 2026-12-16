"use strict";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Небольшие демонстрационные данные. В дальнейшем их заменит ответ backend.
const vehicleCatalog = {
  Toyota: {
    Corolla: { years: ["2018", "2019", "2020", "2021"], modifications: ["1.6 бензин", "1.8 гибрид"] },
    Camry: { years: ["2019", "2020", "2021", "2022"], modifications: ["2.0 бензин", "2.5 бензин"] },
  },
  BMW: {
    "3 Series": { years: ["2017", "2018", "2019", "2020"], modifications: ["320i бензин", "320d дизель"] },
    "5 Series": { years: ["2018", "2019", "2020", "2021"], modifications: ["520i бензин", "530d дизель"] },
  },
  Kia: {
    Rio: { years: ["2017", "2018", "2019", "2020"], modifications: ["1.4 бензин", "1.6 бензин"] },
    Sportage: { years: ["2019", "2020", "2021", "2022"], modifications: ["2.0 бензин", "2.0 дизель"] },
  },
  LADA: {
    Granta: { years: ["2019", "2020", "2021", "2022"], modifications: ["1.6 8-клапанная", "1.6 16-клапанная"] },
    Vesta: { years: ["2019", "2020", "2021", "2022"], modifications: ["1.6 бензин", "1.8 бензин"] },
  },
};

const toast = $("#toast");
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3000);
}

// Выпадающее меню каталога.
const catalogMenuToggle = $("#catalog-menu-toggle");
const catalogDropdown = $("#catalog-dropdown");
function setCatalogMenuOpen(open) {
  if (!catalogMenuToggle || !catalogDropdown) return;
  catalogMenuToggle.setAttribute("aria-expanded", String(open));
  catalogDropdown.hidden = !open;
}

catalogMenuToggle?.addEventListener("click", () => {
  const isOpen = catalogMenuToggle.getAttribute("aria-expanded") === "true";
  setCatalogMenuOpen(!isOpen);
});

catalogDropdown?.addEventListener("click", (event) => {
  if (event.target.closest("a")) setCatalogMenuOpen(false);
});

document.addEventListener("click", (event) => {
  if (catalogDropdown && !event.target.closest(".catalog-menu")) setCatalogMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setCatalogMenuOpen(false);
});

// Мобильная навигация.
const menuToggle = $("#mobile-menu-toggle");
const primaryNav = $("#primary-nav");
if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Открыть меню" : "Закрыть меню");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Открыть меню");
      primaryNav.classList.remove("is-open");
    }
  });
}

// Демонстрация поиска: реальная фильтрация появится после подключения каталога.
const searchForm = $("#site-search");
if (searchForm) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = $("#search-input")?.value.trim();
    if (!query) {
      showToast("Введите название запчасти, артикул или производителя.");
      $("#search-input")?.focus();
      return;
    }
    showToast(`Поиск «${query}» будет подключён вместе с каталогом.`);
  });
}

// Зависимые поля подбора автомобиля.
const brandSelect = $("#vehicle-brand");
const modelSelect = $("#vehicle-model");
const yearSelect = $("#vehicle-year");
const modificationSelect = $("#vehicle-modification");
const vehicleSubmit = $("#vehicle-submit");
const vehicleMessage = $("#vehicle-message");

function fillSelect(select, placeholder, values, disabled = false) {
  if (!select) return;
  select.replaceChildren();
  const placeholderOption = document.createElement("option");
  placeholderOption.value = "";
  placeholderOption.textContent = placeholder;
  select.append(placeholderOption);
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.append(option);
  });
  select.disabled = disabled;
  select.value = "";
}

function updateVehicleButton() {
  if (!vehicleSubmit) return;
  const complete = Boolean(brandSelect?.value && modelSelect?.value && yearSelect?.value && modificationSelect?.value);
  vehicleSubmit.disabled = !complete;
  if (complete && vehicleMessage) {
    vehicleMessage.textContent = "Автомобиль выбран. Можно перейти к демонстрации подбора.";
  }
}

if (brandSelect && modelSelect && yearSelect && modificationSelect) {
  brandSelect.addEventListener("change", () => {
    const models = Object.keys(vehicleCatalog[brandSelect.value] || {});
    fillSelect(modelSelect, models.length ? "Выберите модель" : "Сначала выберите марку", models, models.length === 0);
    fillSelect(yearSelect, "Сначала выберите модель", [], true);
    fillSelect(modificationSelect, "Сначала выберите год", [], true);
    if (vehicleMessage) vehicleMessage.textContent = "Списки моделей зависят от выбранной марки.";
    updateVehicleButton();
  });

  modelSelect.addEventListener("change", () => {
    const modelData = vehicleCatalog[brandSelect.value]?.[modelSelect.value];
    const years = modelData?.years || [];
    fillSelect(yearSelect, "Выберите год", years, years.length === 0);
    fillSelect(modificationSelect, "Сначала выберите год", [], true);
    updateVehicleButton();
  });

  yearSelect.addEventListener("change", () => {
    const modelData = vehicleCatalog[brandSelect.value]?.[modelSelect.value];
    const modifications = yearSelect.value ? (modelData?.modifications || []) : [];
    fillSelect(modificationSelect, "Выберите модификацию", modifications, modifications.length === 0);
    updateVehicleButton();
  });

  modificationSelect.addEventListener("change", updateVehicleButton);

  $("#vehicle-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (vehicleSubmit.disabled) return;
    const vehicle = [brandSelect.value, modelSelect.value, yearSelect.value, modificationSelect.value].join(" ");
    if (vehicleMessage) vehicleMessage.textContent = `Выбран автомобиль: ${vehicle}. Подключение реального поиска будет следующим этапом.`;
    showToast("Параметры автомобиля выбраны.");
  });
}

// Демонстрационная корзина: хранит названия добавленных товаров только до перезагрузки страницы.
const cart = [];
const cartToggle = $("#cart-toggle");
const cartPopover = $("#cart-popover");
const cartCount = $("#cart-count");
const cartMessage = $("#cart-message");
const cartItems = $("#cart-items");

function renderCart() {
  if (cartCount) cartCount.textContent = String(cart.length);
  if (cartMessage) cartMessage.textContent = cart.length ? `Добавлено товаров: ${cart.length}.` : "Пока нет добавленных товаров.";
  if (cartItems) {
    cartItems.replaceChildren();
    cart.forEach((name) => {
      const item = document.createElement("li");
      item.textContent = name;
      cartItems.append(item);
    });
  }
  if (cartToggle) cartToggle.setAttribute("aria-label", `Корзина, товаров: ${cart.length}`);
}

function setCartOpen(open) {
  if (!cartPopover || !cartToggle) return;
  cartPopover.hidden = !open;
  cartToggle.setAttribute("aria-expanded", String(open));
}

cartToggle?.addEventListener("click", () => {
  const isOpen = cartToggle.getAttribute("aria-expanded") === "true";
  setCartOpen(!isOpen);
});
$("#cart-close")?.addEventListener("click", () => setCartOpen(false));
$("#continue-shopping")?.addEventListener("click", () => setCartOpen(false));
document.addEventListener("click", (event) => {
  if (cartPopover && !cartPopover.hidden && !event.target.closest(".cart-wrap")) setCartOpen(false);
});

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add-to-cart]");
  if (!addButton) return;
  const productCard = addButton.closest(".product-card");
  const productName = productCard?.dataset.product || "Товар";
  cart.push(productName);
  renderCart();
  addButton.classList.add("is-added");
  addButton.innerHTML = 'Добавлено <svg class="icon" aria-hidden="true"><use href="#icon-check"/></svg>';
  showToast("Товар добавлен в демонстрационную корзину.");
  window.setTimeout(() => {
    addButton.classList.remove("is-added");
    addButton.innerHTML = 'В корзину <svg class="icon" aria-hidden="true"><use href="#icon-cart"/></svg>';
  }, 1400);
});

// Ссылки на страницы, которые ещё не реализованы, показывают понятное сообщение вместо пустого перехода.
$$('[href="product.html"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showToast("Страница товара будет разработана после каталога.");
  });
});

// Кнопки-заглушки (например, вход в личный кабинет).
$$("[data-notice]").forEach((button) => {
  button.addEventListener("click", () => showToast(button.dataset.notice));
});

renderCart();
