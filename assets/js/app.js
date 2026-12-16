'use strict';
/* AutoHub front-end prototype. All product, stock and order data are demo-only. */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const STORAGE = { cart: 'autohub_cart_v1', user: 'autohub_user_v1', orders: 'autohub_orders_v1', vehicle: 'autohub_vehicle_v1' };
const products = [
    { id: 'brake-pads-rl204', name: 'Тормозные колодки Roadline RL-204', short: 'Тормозные колодки', sku: 'RL-204', brand: 'Roadline', category: 'brakes', price: 2490, oldPrice: 2890, stock: 14, label: 'Популярное', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85', description: 'Комплект тормозных колодок для повседневной эксплуатации. Демонстрационная позиция каталога.', specs: [['Артикул', 'RL-204'], ['Производитель', 'Roadline'], ['Категория', 'Тормозная система'], ['Комплектность', 'Передняя ось'], ['Гарантия', '12 месяцев']], fits: ['Toyota Corolla 2018–2021', 'Toyota Camry 2019–2022'] },
    { id: 'oil-filter-pf118', name: 'Масляный фильтр PartCore PF-118', short: 'Масляный фильтр', sku: 'PF-118', brand: 'PartCore', category: 'filters', price: 890, oldPrice: null, stock: 32, label: 'Хит продаж', image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85', description: 'Масляный фильтр для регулярного технического обслуживания автомобиля.', specs: [['Артикул', 'PF-118'], ['Производитель', 'PartCore'], ['Категория', 'Фильтры'], ['Тип', 'Масляный'], ['Гарантия', '6 месяцев']], fits: ['Toyota Corolla 2018–2021', 'Kia Rio 2017–2020'] },
    { id: 'air-filter-af320', name: 'Воздушный фильтр AirFlow AF-320', short: 'Воздушный фильтр', sku: 'AF-320', brand: 'AirFlow', category: 'filters', price: 1150, oldPrice: null, stock: 21, label: '', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85', description: 'Воздушный фильтр для системы впуска. Помогает задерживать пыль и другие загрязнения.', specs: [['Артикул', 'AF-320'], ['Производитель', 'AirFlow'], ['Категория', 'Фильтры'], ['Тип', 'Воздушный'], ['Гарантия', '6 месяцев']], fits: ['BMW 3 Series 2017–2020', 'Kia Sportage 2019–2022'] },
    { id: 'spark-plug-sp09', name: 'Свеча зажигания SparkPro SP-09', short: 'Свеча зажигания', sku: 'SP-09', brand: 'SparkPro', category: 'electrics', price: 620, oldPrice: null, stock: 48, label: '', image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85', description: 'Свеча зажигания для бензиновых двигателей. Демонстрационные характеристики.', specs: [['Артикул', 'SP-09'], ['Производитель', 'SparkPro'], ['Категория', 'Электрика'], ['Тип', 'Свеча зажигания'], ['Гарантия', '6 месяцев']], fits: ['LADA Vesta 2019–2022', 'Toyota Corolla 2018–2021'] },
    { id: 'shock-absorber-sa51', name: 'Амортизатор DriveTech SA-51', short: 'Амортизатор', sku: 'SA-51', brand: 'DriveTech', category: 'suspension', price: 4380, oldPrice: 4790, stock: 8, label: '', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85', description: 'Амортизатор подвески. Подробные параметры указаны в характеристиках.', specs: [['Артикул', 'SA-51'], ['Производитель', 'DriveTech'], ['Категория', 'Подвеска'], ['Тип', 'Амортизатор'], ['Гарантия', '12 месяцев']], fits: ['Kia Sportage 2019–2022'] },
    { id: 'brake-disc-bd220', name: 'Тормозной диск Rotor BD-220', short: 'Тормозной диск', sku: 'BD-220', brand: 'Rotor', category: 'brakes', price: 3690, oldPrice: null, stock: 11, label: '', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85', description: 'Тормозной диск для обслуживания тормозной системы автомобиля.', specs: [['Артикул', 'BD-220'], ['Производитель', 'Rotor'], ['Категория', 'Тормозная система'], ['Тип', 'Диск'], ['Гарантия', '12 месяцев']], fits: ['Toyota Camry 2019–2022'] },
    { id: 'engine-belt-eb10', name: 'Ремень приводной Motrix EB-10', short: 'Ремень приводной', sku: 'EB-10', brand: 'Motrix', category: 'engine', price: 1780, oldPrice: null, stock: 17, label: '', image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85', description: 'Приводной ремень для планового обслуживания двигателя.', specs: [['Артикул', 'EB-10'], ['Производитель', 'Motrix'], ['Категория', 'Двигатель'], ['Тип', 'Ремень'], ['Гарантия', '6 месяцев']], fits: ['BMW 3 Series 2017–2020', 'LADA Granta 2019–2022'] },
    { id: 'wiper-wp600', name: 'Щётки стеклоочистителя ClearView WP-600', short: 'Щётки стеклоочистителя', sku: 'WP-600', brand: 'ClearView', category: 'other', price: 990, oldPrice: null, stock: 26, label: '', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85', description: 'Комплект щёток стеклоочистителя. Длина и тип крепления уточняются перед покупкой.', specs: [['Артикул', 'WP-600'], ['Производитель', 'ClearView'], ['Категория', 'Прочие детали'], ['Комплектность', '2 щётки'], ['Гарантия', '6 месяцев']], fits: ['Универсальная применимость уточняется по автомобилю'] }
];
const categories = [
    { id: 'brakes', name: 'Тормозная система', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85', description: 'Колодки, диски и компоненты тормозной системы.' },
    { id: 'engine', name: 'Двигатель', image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85', description: 'Ремни, детали и комплектующие двигателя.' },
    { id: 'filters', name: 'Фильтры', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85', description: 'Масляные, воздушные и другие фильтры.' },
    { id: 'suspension', name: 'Подвеска', image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85', description: 'Амортизаторы и элементы ходовой части.' },
    { id: 'electrics', name: 'Электрика', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85', description: 'Свечи, датчики и электрические компоненты.' },
    { id: 'other', name: 'Прочие детали', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85', description: 'Дополнительные детали и аксессуары.' }
];
const vehicleCatalog = {
    Toyota: { Corolla: { years: ['2018', '2019', '2020', '2021'], mods: ['1.6 бензин', '1.8 гибрид'] }, Camry: { years: ['2019', '2020', '2021', '2022'], mods: ['2.0 бензин', '2.5 бензин'] } },
    BMW: { '3 Series': { years: ['2017', '2018', '2019', '2020'], mods: ['320i бензин', '320d дизель'] }, '5 Series': { years: ['2018', '2019', '2020', '2021'], mods: ['520i бензин', '530d дизель'] } },
    Kia: { Rio: { years: ['2017', '2018', '2019', '2020'], mods: ['1.4 бензин', '1.6 бензин'] }, Sportage: { years: ['2019', '2020', '2021', '2022'], mods: ['2.0 бензин', '2.0 дизель'] } },
    LADA: { Granta: { years: ['2019', '2020', '2021', '2022'], mods: ['1.6 8-клапанная', '1.6 16-клапанная'] }, Vesta: { years: ['2019', '2020', '2021', '2022'], mods: ['1.6 бензин', '1.8 бензин'] } }
};
const money = value => new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const readStore = (key, fallback) => { try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
}
catch {
    return fallback;
} };
const writeStore = (key, value) => localStorage.setItem(key, JSON.stringify(value));
let cart = readStore(STORAGE.cart, []);
let user = readStore(STORAGE.user, null);
let orders = readStore(STORAGE.orders, []);
let selectedVehicle = readStore(STORAGE.vehicle, null);
let toastTimeout;
function icon(name, cls = '') {
    const paths = {
        search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2"/>',
        user: '<circle cx="12" cy="8" r="3.5"/><path d="M4.8 20c.7-3.6 3.3-5.4 7.2-5.4s6.5 1.8 7.2 5.4"/>',
        cart: '<path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.5L21 8H6"/><circle cx="9.5" cy="20" r="1"/><circle cx="17.5" cy="20" r="1"/>',
        menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
        close: '<path d="m6 6 12 12M18 6 6 18"/>',
        arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
        chevron: '<path d="m6 9 6 6 6-6"/>',
        check: '<path d="m5 12 4.5 4.5L19 7"/>',
        car: '<path d="m5 11 1.5-4.2A2 2 0 0 1 8.4 5.5h7.2a2 2 0 0 1 1.9 1.3L19 11l1.5 1.4v5.1h-2v-2H5.5v2h-2v-5.1L5 11Z"/><path d="M5 11h14"/>',
        truck: '<path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/>',
        shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/>',
        refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.4-3"/>',
        plus: '<path d="M12 5v14M5 12h14"/>',
        minus: '<path d="M5 12h14"/>',
        trash: '<path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"/>',
        image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
        mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
        phone: '<path d="M5 3h4l2 5-2.5 1.5a15 15 0 0 0 6 6L16 13l5 2v4c0 1-1 2-2 2C10 20 4 14 3 5c0-1 1-2 2-2Z"/>',
        map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/>',
        clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
        lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
        box: '<path d="m12 3 9 4.5v9L12 21l-9-4.5v-9L12 3Z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/>',
    };
    return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.info}</svg>`;
}
function image(url, alt, cls = '') {
    return `<img class="${cls}" src="${url}" alt="${escapeHTML(alt)}" loading="lazy" onerror="this.onerror=null;this.src='assets/img/product-fallback.svg'">`;
}
function showToast(message, type = 'success') {
    const toast = $('#toast');
    if (!toast)
        return;
    toast.textContent = message;
    toast.dataset.type = type;
    toast.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('is-visible'), 3200);
}
function headerTemplate() {
    const cartQty = cart.reduce((sum, item) => sum + item.qty, 0);
    return `
  <div class="topline"><div class="container topline__inner"><p>Автозапчасти для вашего автомобиля</p><div class="topline__links"><a href="how-to-order.html">Как заказать</a><a href="delivery.html">Доставка и оплата</a><a href="contacts.html">Контакты</a></div></div></div>
  <header class="site-header"><div class="header-main"><div class="container header-main__inner">
    <a class="brand" href="index.html" aria-label="AutoHub — главная"><img src="assets/logo/autohub-full-logo.svg" alt="AutoHub" class="brand__logo"></a>
    <form class="search" id="site-search" role="search"><span class="search__icon">${icon('search')}</span><input id="search-input" type="search" placeholder="Название запчасти, артикул или производитель" aria-label="Поиск по каталогу"><button class="button button--primary search__button" type="submit">Найти</button></form>
    <div class="header-actions">${user ? `<a class="header-action" href="account.html">${icon('user')}<span>Кабинет</span></a>` : `<button class="header-action" type="button" data-auth-open>${icon('user')}<span>Войти</span></button>`}<a class="header-action header-action--cart" href="cart.html"><span class="cart-icon-wrap">${icon('cart')}<span class="cart-count" id="cart-count">${cartQty}</span></span><span>Корзина</span></a></div>
    <button class="mobile-menu-button" id="mobile-menu-toggle" type="button" aria-label="Открыть меню" aria-expanded="false">${icon('menu')}<span>Меню</span></button>
  </div></div>
  <nav class="primary-nav" id="primary-nav" aria-label="Основная навигация"><div class="container primary-nav__inner">
    <a href="catalog.html" class="nav-link">Каталог</a><a href="vehicle.html" class="nav-link">Подбор по автомобилю</a><a href="how-to-order.html" class="nav-link">Как заказать</a><a href="delivery.html" class="nav-link">Доставка и оплата</a><a href="contacts.html" class="nav-link">Контакты</a>
  </div></nav></header>`;
}
function footerTemplate() {
    return `<footer class="footer"><div class="container"><div class="footer__main">
    <div class="footer__brand"><a class="brand brand--footer" href="index.html"><img src="assets/logo/autohub-emblem.svg" alt="" class="brand__emblem"><span class="brand__word">Auto<span>Hub</span></span></a><p>Интернет-магазин автомобильных запчастей. Подбор деталей по параметрам автомобиля и удобное оформление заказов.</p></div>
    <div class="footer__column"><h3>Каталог</h3><a href="catalog.html">Все товары</a><a href="catalog.html?category=brakes">Тормозная система</a><a href="catalog.html?category=filters">Фильтры</a><a href="vehicle.html">Подбор по автомобилю</a></div>
    <div class="footer__column"><h3>Покупателям</h3><a href="how-to-order.html">Как заказать</a><a href="delivery.html">Доставка и оплата</a><a href="account.html">Личный кабинет</a><a href="contacts.html">Контакты</a></div>
    <div class="footer__column"><h3>Информация</h3><a href="about.html">О магазине</a><a href="contacts.html#feedback">Обратная связь</a><a href="#privacy" data-static-info="Политика конфиденциальности">Политика конфиденциальности</a><a href="#terms" data-static-info="Пользовательское соглашение">Пользовательское соглашение</a></div>
  </div><div class="footer__bottom"><span>© 2026 AutoHub. Демонстрационный проект.</span><span>Цены, товары и условия приведены для примера.</span></div></div></footer>`;
}
function breadcrumb(items) {
    return `<nav class="breadcrumbs" aria-label="Хлебные крошки">${items.map((item, i) => `${i ? '<span class="breadcrumbs__sep">/</span>' : ''}${item.href && i < items.length - 1 ? `<a href="${item.href}">${item.label}</a>` : `<span>${item.label}</span>`}`).join('')}</nav>`;
}
function productCard(product) {
    return `<article class="product-card" data-product-card data-id="${product.id}"><a class="product-card__image" href="product.html?id=${product.id}">${product.label ? `<span class="product-badge">${escapeHTML(product.label)}</span>` : ''}${image(product.image, product.name)}</a><div class="product-card__body"><span class="product-card__sku">Артикул: ${product.sku}</span><h3><a href="product.html?id=${product.id}">${escapeHTML(product.name)}</a></h3><div class="stock ${product.stock ? 'stock--yes' : 'stock--no'}"><span></span>${product.stock ? 'В наличии' : 'Нет в наличии'}</div><div class="product-card__bottom"><div class="product-card__price"><strong>${money(product.price)}</strong>${product.oldPrice ? `<del>${money(product.oldPrice)}</del>` : ''}</div><button class="button button--small button--primary" type="button" data-add-to-cart="${product.id}" ${product.stock ? '' : 'disabled'}>${icon('cart')}В корзину</button></div></div></article>`;
}
function renderProductGrid(list, cls = 'product-grid') {
    return list.length ? `<div class="${cls}">${list.map(productCard).join('')}</div>` : `<div class="empty-state"><div class="empty-state__symbol">${icon('search')}</div><h3>Ничего не найдено</h3><p>Попробуйте изменить запрос или параметры фильтрации.</p><a class="button button--primary" href="catalog.html">Сбросить фильтры</a></div>`;
}
function vehicleForm(prefix = 'vehicle') {
    const stored = selectedVehicle || {};
    return `<form class="vehicle-form" data-vehicle-form data-prefix="${prefix}">
    <label class="field"><span>Марка автомобиля</span><select name="brand" required><option value="">Выберите марку</option>${Object.keys(vehicleCatalog).map(v => `<option ${stored.brand === v ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
    <label class="field"><span>Модель</span><select name="model" required disabled><option value="">Сначала выберите марку</option></select></label>
    <label class="field"><span>Год выпуска</span><select name="year" required disabled><option value="">Сначала выберите модель</option></select></label>
    <label class="field"><span>Модификация</span><select name="modification" required disabled><option value="">Сначала выберите год</option></select></label>
    <button class="button button--primary vehicle-form__submit" type="submit" disabled>Подобрать запчасти ${icon('arrow')}</button>
    <p class="form-note" data-vehicle-note>Поля заполняются последовательно, с учётом предыдущего выбора.</p>
  </form>`;
}
function homePage() {
    return `<section class="hero"><div class="container hero__grid"><div class="hero__content"><span class="eyebrow"><span class="eyebrow__dot"></span> Интернет-магазин автозапчастей</span><h1>Нужная деталь.<br><span>Без лишнего поиска.</span></h1><p class="hero__description">Подбирайте запчасти по своему автомобилю или находите их по названию и артикулу. Всё необходимое — в одном месте.</p><div class="hero__features"><span>${icon('check')}Подбор по автомобилю</span><span>${icon('check')}Информация о совместимости</span></div><a class="text-link" href="catalog.html">Перейти в каталог ${icon('arrow')}</a></div><div class="hero__visual"><div class="hero__visual-photo"></div><div class="vehicle-panel"><div class="section-kicker">Быстрый подбор</div><h2>Выберите свой автомобиль</h2><p>Укажите параметры, чтобы увидеть подходящие запчасти.</p>${vehicleForm('home')}</div></div></div></section>
  <section class="section section--categories"><div class="container"><div class="section-heading"><div><span class="section-kicker">Ассортимент</span><h2>Популярные категории</h2><p>Начните поиск с нужного раздела.</p></div><a class="text-link" href="catalog.html">Все категории ${icon('arrow')}</a></div><div class="category-grid">${categories.map(cat => `<a class="category-card" href="catalog.html?category=${cat.id}"><div class="category-card__image">${image(cat.image, cat.name)}</div><div class="category-card__content"><h3>${cat.name}</h3><span>${icon('arrow')}</span></div></a>`).join('')}</div></div></section>
  <section class="section"><div class="container"><div class="section-heading"><div><span class="section-kicker">Выбор покупателей</span><h2>Популярные товары</h2><p>Демонстрационные позиции каталога AutoHub.</p></div><a class="text-link" href="catalog.html">Перейти в каталог ${icon('arrow')}</a></div>${renderProductGrid(products.slice(0, 4))}</div></section>
  <section class="section section--soft"><div class="container"><div class="section-heading section-heading--center"><div><span class="section-kicker">Всё просто</span><h2>Как это работает</h2><p>Три шага от поиска детали до оформления заказа.</p></div></div><div class="steps-grid"><article class="step-card"><span class="step-card__number">01</span><h3>Найдите запчасть</h3><p>Выберите автомобиль или воспользуйтесь поиском по названию и артикулу.</p></article><article class="step-card"><span class="step-card__number">02</span><h3>Добавьте в корзину</h3><p>Проверьте информацию о товаре и добавьте подходящие детали в корзину.</p></article><article class="step-card"><span class="step-card__number">03</span><h3>Оформите заказ</h3><p>Укажите контактные данные и выберите удобный способ получения заказа.</p></article></div></div></section>
  <section class="section"><div class="container about-teaser"><div class="about-teaser__photo">${image('https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=85', 'Автомобильные комплектующие')}</div><div class="about-teaser__content"><span class="section-kicker">О магазине</span><h2>AutoHub — удобный поиск автомобильных запчастей</h2><p>Мы создаём единое пространство для поиска и подбора автомобильных деталей. Каталог, сведения о совместимости и история заказов помогают ориентироваться в покупке.</p><div class="advantage-list"><div>${icon('car')}<span><b>Подбор по автомобилю</b><small>Марка, модель, год и модификация.</small></span></div><div>${icon('shield')}<span><b>Информация о товарах</b><small>Артикулы, производители и характеристики.</small></span></div><div>${icon('refresh')}<span><b>Понятный заказ</b><small>Корзина и отслеживание статуса покупки.</small></span></div></div><a class="button button--secondary" href="about.html">Подробнее о магазине</a></div></div></section>`;
}
function catalogPage() {
    const params = new URLSearchParams(location.search);
    const selectedCategory = params.get('category') || '';
    const categoryTiles = categories.map(cat => `
    <a class="catalog-category-card ${selectedCategory === cat.id ? 'is-active' : ''}" href="catalog.html?category=${cat.id}">
      <span class="catalog-category-card__image">${image(cat.image, cat.name)}</span>
      <span class="catalog-category-card__text"><b>${escapeHTML(cat.name)}</b><small>${products.filter(p => p.category === cat.id).length} товара</small></span>
    </a>`).join('');
    const categoryFilters = categories.map(cat => `
    <label class="filter-check"><input type="checkbox" data-filter-category value="${cat.id}" ${selectedCategory === cat.id ? 'checked' : ''}><span>${escapeHTML(cat.name)}</span></label>`).join('');
    const brands = [...new Set(products.map(p => p.brand))].map(brand => `
    <label class="filter-check"><input type="checkbox" data-filter-brand value="${escapeHTML(brand)}"><span>${escapeHTML(brand)}</span></label>`).join('');
    return `${breadcrumb([{ label: 'Главная', href: 'index.html' }, { label: 'Каталог' }])}
  <section class="page-intro"><div class="container page-intro__row"><div><span class="section-kicker">Ассортимент AutoHub</span><h1>Каталог запчастей</h1><p>Находите необходимые детали по названию, артикулу или категории.</p></div><div class="page-intro__meta"><b>${products.length} демонстрационных товаров</b><span>Каталог обновляется по мере добавления позиций</span></div></div></section>
  <section class="section section--tight catalog-page">
    <div class="container">
      <div class="catalog-category-section">
        <div class="section-heading section-heading--compact"><div><span class="section-kicker">Быстрый переход</span><h2>Категории запчастей</h2></div><a class="text-link" href="#catalog-results">Все товары ${icon('arrow')}</a></div>
        <div class="catalog-category-strip">${categoryTiles}</div>
      </div>
      <div class="catalog-layout">
        <aside class="filters-panel" aria-label="Фильтры каталога">
          <div class="filters-panel__head"><h2>Фильтры</h2><button class="text-button" type="button" id="reset-filters">Сбросить</button></div>
          <div class="filter-group"><h3>Категория</h3><div class="filter-options">${categoryFilters}</div></div>
          <div class="filter-group"><h3>Цена, ₽</h3><div class="filter-price__inputs"><label class="filter-mini-field"><span>От</span><input id="price-min" type="number" min="0" placeholder="500"></label><label class="filter-mini-field"><span>До</span><input id="price-max" type="number" min="0" placeholder="20 000"></label></div></div>
          <div class="filter-group"><h3>Производитель</h3><div class="filter-options">${brands}</div></div>
          <div class="filter-group"><h3>Наличие</h3><div class="filter-options">
            <label class="filter-check"><input type="checkbox" id="filter-stock"><span>В наличии</span></label>
            <label class="filter-check"><input type="checkbox" id="filter-preorder"><span>Под заказ / нет в наличии</span></label>
          </div></div>
          <button class="button button--primary button--block" id="apply-filters" type="button">Применить фильтры</button>
        </aside>
        <div class="catalog-results" id="catalog-results">
          <div class="catalog-results__toolbar"><div><span class="section-kicker">Результаты каталога</span><h2 id="catalog-title">${selectedCategory ? escapeHTML(categories.find(c => c.id === selectedCategory)?.name || 'Каталог') : 'Все товары'}</h2><p id="catalog-count"></p></div><label class="sort-control"><span>Сортировка</span><select id="sort-products"><option value="popular">Сначала популярные</option><option value="price-asc">Сначала дешевле</option><option value="price-desc">Сначала дороже</option><option value="name">По названию</option></select></label></div>
          <div class="active-filters" id="active-filters"></div>
          <div id="catalog-grid">${renderProductGrid(products, 'product-grid product-grid--catalog')}</div>
          <nav class="pagination catalog-pagination" aria-label="Страницы каталога"><button type="button" class="is-disabled" disabled>‹</button><button type="button" class="is-active">1</button><button type="button">2</button><button type="button">3</button><button type="button">…</button><button type="button">›</button></nav>
        </div>
      </div>
      <a class="catalog-vehicle-cta" href="vehicle.html"><span class="catalog-vehicle-cta__copy"><small>Не уверены, какая деталь подойдёт?</small><b>Подберите запчасти по своему автомобилю</b><span>Укажите марку, модель, год и модификацию.</span></span><span class="button button--primary">Перейти к подбору ${icon('arrow')}</span></a>
    </div>
  </section>`;
}
function productPage() {
    const id = new URLSearchParams(location.search).get('id') || products[0].id;
    const p = products.find(x => x.id === id) || products[0];
    const categoryName = categories.find(c => c.id === p.category)?.name || 'Запчасти';
    const compactSpecs = p.specs.slice(0, 4).map(row => `<div class="product-spec-preview__row"><span>${escapeHTML(row[0])}</span><b>${escapeHTML(row[1])}</b></div>`).join('');
    const thumbs = [p.image, p.image, p.image].map((src, i) => `<button type="button" class="${i === 0 ? 'is-active' : ''}" data-gallery-thumb="${src}" aria-label="Изображение ${i + 1}">${image(src, `${p.name} — изображение ${i + 1}`)}</button>`).join('');
    return `${breadcrumb([{ label: 'Главная', href: 'index.html' }, { label: 'Каталог', href: 'catalog.html' }, { label: categoryName, href: `catalog.html?category=${p.category}` }, { label: p.short }])}
  <section class="section section--tight product-page">
    <div class="container">
      <div class="product-detail">
        <div class="product-detail__gallery">
          <div class="product-detail__main-image">${image(p.image, p.name, 'product-detail__main-photo')}</div>
          <div class="product-detail__thumbs">${thumbs}</div>
          <span class="product-gallery-note">Фотографии товара · Демонстрационный пример</span>
        </div>
        <div class="product-detail__info">
          <div class="product-detail__eyebrow"><a href="catalog.html?category=${p.category}">${escapeHTML(categoryName)}</a><span>Артикул ${escapeHTML(p.sku)}</span></div>
          <h1>${escapeHTML(p.name)}</h1>
          <div class="product-detail__meta"><span>Производитель: <b>${escapeHTML(p.brand)}</b></span><span>Код товара: <b>${escapeHTML(p.sku)}</b></span></div>
          <p class="product-detail__description">${escapeHTML(p.description)}</p>
          <div class="product-spec-preview"><div class="product-spec-preview__head"><b>Основные характеристики</b><span>Кратко</span></div>${compactSpecs}</div>
          <div class="product-stock-line"><span class="stock ${p.stock ? 'stock--yes' : 'stock--no'}"><span></span>${p.stock ? 'В наличии' : 'Нет в наличии'}</span><span class="product-stock-line__count">${p.stock ? `Остаток: ${p.stock} шт.` : 'Можно уточнить поступление'}</span></div>
          <div class="product-buy-panel">
            <div class="product-buy-panel__price"><span>Цена за единицу</span><strong>${money(p.price)}</strong>${p.oldPrice ? `<del>${money(p.oldPrice)}</del>` : ''}</div>
            <div class="product-buy-panel__actions">
              <label class="quantity-control" aria-label="Количество"><button type="button" data-qty-minus aria-label="Уменьшить количество">−</button><input type="number" id="product-qty" value="1" min="1" max="${Math.max(1, p.stock)}" aria-label="Количество"><button type="button" data-qty-plus aria-label="Увеличить количество">+</button></label>
              <button class="button button--primary" data-add-to-cart="${p.id}" type="button" ${p.stock ? '' : 'disabled'}>${icon('cart')}Добавить в корзину</button>
            </div>
            <div class="product-buy-panel__foot"><span>${icon('truck')} Доставка рассчитывается при оформлении</span><span>${icon('shield')} Информация о гарантии в характеристиках</span></div>
          </div>
        </div>
      </div>
      <section class="detail-tabs">
        <div class="detail-tabs__heading"><div><span class="section-kicker">Подробная информация</span><h2>О товаре</h2></div><span class="detail-tabs__sku">Артикул: ${escapeHTML(p.sku)}</span></div>
        <div class="detail-tabs__nav" role="tablist"><button class="is-active" data-tab="description" role="tab">Описание</button><button data-tab="specs" role="tab">Характеристики</button><button data-tab="compatibility" role="tab">Совместимость</button></div>
        <div class="detail-tabs__content" id="detail-tab-content"><p>${escapeHTML(p.description)}</p></div>
      </section>
      <div class="section-heading section-heading--compact product-related-heading"><div><span class="section-kicker">Подборка</span><h2>Похожие товары</h2></div><a class="text-link" href="catalog.html?category=${p.category}">Все товары категории ${icon('arrow')}</a></div>
      ${renderProductGrid(products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4))}
    </div>
  </section>`;
}
function vehiclePage() {
    return `${breadcrumb([{ label: 'Главная', href: 'index.html' }, { label: 'Подбор по автомобилю' }])}
  <section class="page-intro"><div class="container"><span class="section-kicker">Точный подбор</span><h1>Подбор запчастей по автомобилю</h1><p>Укажите параметры автомобиля, чтобы найти детали, подходящие именно вашей комплектации.</p></div></section>
  <section class="section section--tight vehicle-page-section">
    <div class="container">
      <div class="vehicle-page-layout">
        <div class="vehicle-page-card">
          <div class="vehicle-page-card__heading"><span class="vehicle-step-number">01</span><div><h2>Ваш автомобиль</h2><p>Выберите марку, модель, год выпуска и модификацию.</p></div></div>
          ${vehicleForm('vehicle-page')}
          <div class="saved-vehicle" id="saved-vehicle"></div>
        </div>
        <aside class="vehicle-page-aside">
          <div class="vehicle-aside-photo">${image('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85', 'Автомобиль в профиль')}</div>
          <span class="section-kicker">Точный результат</span>
          <h2>Зачем выбирать автомобиль?</h2>
          <p>Параметры автомобиля помогают сузить поиск и быстрее найти детали, подходящие по применимости.</p>
          <ul class="check-list"><li>Меньше неподходящих товаров в выдаче.</li><li>Быстрый повторный подбор при следующих покупках.</li><li>Удобный переход от автомобиля к подходящим деталям.</li></ul>
        </aside>
      </div>
      <div class="vehicle-results" id="vehicle-results" hidden></div>
    </div>
  </section>`;
}
function cartPage() {
    return `${breadcrumb([{ label: 'Главная', href: 'index.html' }, { label: 'Корзина' }])}<section class="page-intro"><div class="container"><span class="section-kicker">Покупки</span><h1>Корзина</h1><p>Проверьте выбранные товары и перейдите к оформлению заказа.</p></div></section><section class="section section--tight"><div class="container" id="cart-page-content"></div></section>`;
}
function checkoutPage() {
    return `${breadcrumb([{ label: 'Главная', href: 'index.html' }, { label: 'Корзина', href: 'cart.html' }, { label: 'Оформление заказа' }])}<section class="page-intro"><div class="container"><span class="section-kicker">Завершение покупки</span><h1>Оформление заказа</h1><p>Укажите контактные данные и параметры получения заказа.</p></div></section><section class="section section--tight"><div class="container" id="checkout-content"></div></section>`;
}
function accountPage() {
    return `${breadcrumb([{ label: 'Главная', href: 'index.html' }, { label: 'Личный кабинет' }])}<section class="page-intro"><div class="container"><span class="section-kicker">Ваш профиль</span><h1>Личный кабинет</h1><p>Личные данные и история заказов.</p></div></section><section class="section section--tight"><div class="container" id="account-content"></div></section>`;
}
function howPage() {
    const steps = [
        { n: '01', title: 'Найдите запчасть', desc: 'Откройте каталог или воспользуйтесь поиском по названию, артикулу и производителю.', img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85', alt: 'Автомобильные детали' },
        { n: '02', title: 'Проверьте детали', desc: 'Изучите фотографии, характеристики, производителя и информацию о совместимости.', img: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85', alt: 'Проверка автозапчасти' },
        { n: '03', title: 'Соберите корзину', desc: 'Добавьте нужные позиции, укажите количество и проверьте общую стоимость.', img: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=85', alt: 'Работа с комплектующими' },
        { n: '04', title: 'Оформите заказ', desc: 'Заполните контактные данные, выберите получение и подтвердите заказ.', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85', alt: 'Подготовка заказа' }
    ];
    return `${breadcrumb([{ label: 'Главная', href: 'index.html' }, { label: 'Как заказать' }])}
  <section class="page-intro"><div class="container"><span class="section-kicker">Покупка в AutoHub</span><h1>Как сделать заказ</h1><p>Весь процесс состоит из нескольких понятных шагов — от поиска детали до оформления покупки.</p></div></section>
  <section class="section how-process-section"><div class="container">
    <div class="how-process-intro"><div><span class="section-kicker">Путь к покупке</span><h2>Четыре шага до нужной детали</h2><p>Вы можете начать с каталога или сразу подобрать запчасти по параметрам автомобиля.</p></div><a class="button button--primary" href="catalog.html">Открыть каталог ${icon('arrow')}</a></div>
    <div class="how-steps">${steps.map(s => `<article class="how-step-card"><div class="how-step-card__visual">${image(s.img, s.alt)}<span>${s.n}</span></div><div class="how-step-card__body"><span class="how-step-card__eyebrow">ШАГ ${s.n}</span><h2>${s.title}</h2><p>${s.desc}</p></div></article>`).join('')}</div>
    <div class="how-help-banner"><div class="how-help-banner__copy"><span class="section-kicker">Нужна помощь с выбором?</span><h2>Начните с подбора по автомобилю</h2><p>Укажите марку, модель, год и модификацию — каталог покажет подходящие позиции.</p><a class="button button--primary" href="vehicle.html">Подобрать по авто ${icon('arrow')}</a></div><div class="how-help-banner__visual">${image('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85', 'Автомобиль')}</div></div>
    <div class="callout"><div>${icon('info')}</div><div><h3>Обратите внимание</h3><p>AutoHub сейчас работает в демонстрационном режиме. Цены, наличие и обработка заказов не связаны с реальными поставщиками.</p></div></div>
  </div></section>`;
}
function deliveryPage() {
    return `${breadcrumb([{ label: 'Главная', href: 'index.html' }, { label: 'Доставка и оплата' }])}
  <section class="page-intro"><div class="container"><span class="section-kicker">Информация покупателям</span><h1>Доставка и оплата</h1><p>Основная информация о получении заказа и способах оплаты. Конкретные условия будут указаны после подключения реальных служб.</p></div></section>
  <section class="section delivery-page-section"><div class="container">
    <div class="delivery-hero"><div class="delivery-hero__copy"><span class="section-kicker">Покупка без лишних шагов</span><h2>Всё важное о получении и оплате заказа</h2><p>Выберите удобный вариант получения, укажите контактные данные и проверьте заказ перед подтверждением.</p><a class="button button--primary" href="how-to-order.html">Как оформить заказ ${icon('arrow')}</a></div><div class="delivery-hero__photo">${image('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85', 'Упакованные заказы')}</div></div>
    <div class="delivery-methods">
      <article class="delivery-method-card"><div class="delivery-method-card__image">${image('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=85', 'Доставка заказа')}</div><div class="delivery-method-card__body"><span class="section-kicker">Получение</span><h2>Доставка и самовывоз</h2><p>В демонстрационной версии предусмотрены два сценария получения. После подключения доставки здесь появятся реальные сроки, стоимость и география.</p><ul><li>Доступные варианты получения.</li><li>Сроки и стоимость по адресу.</li><li>Порядок отслеживания заказа.</li></ul></div></article>
      <article class="delivery-method-card"><div class="delivery-method-card__image">${image('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=85', 'Оплата заказа')}</div><div class="delivery-method-card__body"><span class="section-kicker">Оплата</span><h2>Способы оплаты</h2><p>На этапе прототипа доступны демонстрационные варианты. Реальные способы оплаты будут добавлены после подключения платёжного сервиса.</p><ul><li>Оплата при получении.</li><li>Банковская карта — после подключения эквайринга.</li><li>Подтверждение и информация о заказе.</li></ul></div></article>
    </div>
    <div class="delivery-info-strip"><article><span class="delivery-info-strip__number">01</span><b>Подтверждение</b><p>После оформления заказ появится в личном кабинете.</p></article><article><span class="delivery-info-strip__number">02</span><b>Подготовка</b><p>Состав заказа и наличие можно будет проверить до отправки.</p></article><article><span class="delivery-info-strip__number">03</span><b>Получение</b><p>Способ и срок получения будут указаны в данных заказа.</p></article></div>
    <div class="delivery-faq"><div><span class="section-kicker">Частые вопросы</span><h2>Что ещё важно знать?</h2></div><div class="delivery-faq__items"><details><summary>Когда будут известны сроки доставки?</summary><p>Сроки будут рассчитываться по адресу и выбранному способу после подключения службы доставки.</p></details><details><summary>Можно ли изменить заказ после оформления?</summary><p>В рабочей версии возможность изменения будет зависеть от статуса заказа. Пока заказ сохраняется локально в демонстрационном режиме.</p></details><details><summary>Где посмотреть статус заказа?</summary><p>После входа в аккаунт откройте раздел «История заказов».</p></details></div></div>
  </div></section>`;
}
function contactsPage() {
    return `${breadcrumb([{ label: 'Главная', href: 'index.html' }, { label: 'Контакты' }])}<section class="page-intro"><div class="container"><span class="section-kicker">Связь с нами</span><h1>Контакты</h1><p>Здесь можно будет узнать контактную информацию и отправить обращение.</p></div></section><section class="section"><div class="container contacts-layout"><div class="contacts-info"><h2>Информация для покупателей</h2><div class="contact-line">${icon('phone')}<span><b>Телефон</b><small>+7 (000) 000-00-00 — демонстрационный номер</small></span></div><div class="contact-line">${icon('mail')}<span><b>Электронная почта</b><small>info@autohub.example — демонстрационный адрес</small></span></div><div class="contact-line">${icon('clock')}<span><b>Режим работы</b><small>Пн–Пт: 09:00–18:00</small></span></div><div class="contact-placeholder">${icon('map')}<span>Здесь может быть размещена карта или адрес пункта выдачи.</span></div></div><form class="form-card" id="feedback-form"><h2 id="feedback">Форма обратной связи</h2><p>Оставьте сообщение, и мы сможем связаться с вами после подключения серверной части.</p><label class="field"><span>Ваше имя</span><input name="name" required placeholder="Имя"></label><label class="field"><span>Электронная почта</span><input name="email" type="email" required placeholder="name@example.com"></label><label class="field"><span>Тема обращения</span><select name="topic"><option>Вопрос по товару</option><option>Вопрос по заказу</option><option>Другое</option></select></label><label class="field"><span>Сообщение</span><textarea name="message" rows="5" required placeholder="Текст обращения"></textarea></label><button class="button button--primary" type="submit">Отправить сообщение</button><small class="form-note">Демонстрационная форма: сообщение не отправляется на сервер.</small></form></div></section>`;
}
function aboutPage() {
    return `${breadcrumb([{ label: 'Главная', href: 'index.html' }, { label: 'О магазине' }])}<section class="page-intro"><div class="container"><span class="section-kicker">AutoHub</span><h1>О магазине</h1><p>Единое пространство для поиска и подбора автомобильных запчастей.</p></div></section><section class="section"><div class="container about-page"><div class="about-page__photo">${image('https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=85', 'Автомобильные комплектующие')}</div><div><h2>Удобный путь к нужной детали</h2><p>AutoHub — проект интернет-магазина автомобильных запчастей. Его задача — упростить поиск деталей и сделать основные этапы покупки понятными для частных автовладельцев и специалистов по ремонту автомобилей.</p><p>В каталоге предусмотрены категории товаров, поиск по названию и артикулу, а также подбор запчастей по марке, модели, году выпуска и модификации автомобиля.</p><p>Для покупателей также проектируются корзина, оформление заказа и личный кабинет с историей покупок.</p><a class="button button--primary" href="catalog.html">Перейти в каталог</a></div></div></section>`;
}
function adminPage() {
    return `${breadcrumb([{ label: 'Главная', href: 'index.html' }, { label: 'Административная панель' }])}<section class="page-intro"><div class="container"><span class="section-kicker">Служебный раздел</span><h1>Административная панель</h1><p>Демонстрационный интерфейс управления магазином.</p></div></section><section class="section section--tight"><div class="container" id="admin-content"></div></section>`;
}
const pageRenderers = { home: homePage, catalog: catalogPage, product: productPage, vehicle: vehiclePage, cart: cartPage, checkout: checkoutPage, account: accountPage, how: howPage, delivery: deliveryPage, contacts: contactsPage, about: aboutPage, admin: adminPage };
function setModal(content, title = 'Окно AutoHub') {
    const root = $('#modal-root');
    if (!root)
        return;
    root.innerHTML = `<div class="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-label="${escapeHTML(title)}"><button class="modal__close" type="button" data-modal-close aria-label="Закрыть">${icon('close')}</button>${content}</section></div>`;
    $('body').classList.add('modal-open');
    $('[data-modal-close].modal__close', root)?.focus();
}
function closeModal() { $('#modal-root').innerHTML = ''; $('body').classList.remove('modal-open'); }
function authModal(mode = 'login', redirect = '') {
    const titles = { login: 'Вход в аккаунт', register: 'Создание аккаунта', forgot: 'Восстановление пароля' };
    let content = '';
    if (mode === 'login')
        content = `<div class="modal__header"><span class="section-kicker">Личный кабинет</span><h2>Вход в аккаунт</h2><p>Войдите, чтобы просматривать историю заказов и оформлять покупки.</p></div><form id="auth-form" data-mode="login" data-redirect="${escapeHTML(redirect)}"><label class="field"><span>Электронная почта</span><input name="email" type="email" required placeholder="name@example.com" autocomplete="email"></label><label class="field"><span>Пароль</span><input name="password" type="password" required minlength="4" placeholder="Введите пароль" autocomplete="current-password"></label><button class="button button--primary button--block" type="submit">Войти</button><button class="text-button modal__forgot" type="button" data-auth-mode="forgot">Забыли пароль?</button><div class="modal__switch">Нет аккаунта? <button type="button" data-auth-mode="register">Зарегистрироваться</button></div><small class="form-note">Демо-режим: пароль не отправляется на сервер.</small></form>`;
    if (mode === 'register')
        content = `<div class="modal__header"><span class="section-kicker">Новый пользователь</span><h2>Регистрация</h2><p>Создайте аккаунт для работы с заказами.</p></div><form id="auth-form" data-mode="register" data-redirect="${escapeHTML(redirect)}"><label class="field"><span>Имя</span><input name="name" required placeholder="Ваше имя" autocomplete="name"></label><label class="field"><span>Электронная почта</span><input name="email" type="email" required placeholder="name@example.com" autocomplete="email"></label><label class="field"><span>Телефон</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" data-phone-mask placeholder="+7 (___) ___-__-__"></label><label class="field"><span>Пароль</span><input name="password" type="password" required minlength="6" placeholder="Не менее 6 символов" autocomplete="new-password"></label><button class="button button--primary button--block" type="submit">Создать аккаунт</button><div class="modal__switch">Уже есть аккаунт? <button type="button" data-auth-mode="login">Войти</button></div><small class="form-note">Демо-регистрация сохраняет данные только в этом браузере.</small></form>`;
    if (mode === 'forgot')
        content = `<div class="modal__header"><span class="section-kicker">Помощь с доступом</span><h2>Восстановление пароля</h2><p>Укажите электронную почту, связанную с аккаунтом.</p></div><form id="forgot-form"><label class="field"><span>Электронная почта</span><input name="email" type="email" required placeholder="name@example.com"></label><button class="button button--primary button--block" type="submit">Продолжить</button><div class="modal__switch"><button type="button" data-auth-mode="login">Вернуться ко входу</button></div></form>`;
    setModal(content, titles[mode]);
    initPhoneMasks($('#modal-root'));
}
function addToCart(id, qty = 1) {
    const p = products.find(x => x.id === id);
    if (!p)
        return;
    const existing = cart.find(x => x.id === id);
    if (existing)
        existing.qty = Math.min(p.stock, existing.qty + qty);
    else
        cart.push({ id, qty: Math.max(1, Math.min(p.stock, qty)) });
    writeStore(STORAGE.cart, cart);
    updateCartCounters();
    showToast(`${p.short}: добавлено в корзину.`);
}
function updateCartCounters() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const node = $('#cart-count');
    if (node)
        node.textContent = count;
}
function changeCartQty(id, delta) {
    const item = cart.find(x => x.id === id);
    if (!item)
        return;
    const product = products.find(x => x.id === id);
    item.qty += delta;
    if (item.qty <= 0)
        cart = cart.filter(x => x.id !== id);
    else if (product)
        item.qty = Math.min(product.stock, item.qty);
    writeStore(STORAGE.cart, cart);
    updateCartCounters();
    renderCartPage();
    renderCheckoutPage();
}
function removeCartItem(id) {
    const p = products.find(x => x.id === id);
    setModal(`<div class="modal__header"><span class="section-kicker">Корзина</span><h2>Удалить товар?</h2><p>Убрать из корзины «${escapeHTML(p?.name || 'товар')}»?</p></div><div class="modal__actions"><button class="button button--secondary" type="button" data-modal-close>Отмена</button><button class="button button--danger" type="button" id="confirm-remove">Удалить</button></div>`, 'Подтверждение удаления');
    $('#confirm-remove')?.addEventListener('click', () => { cart = cart.filter(x => x.id !== id); writeStore(STORAGE.cart, cart); updateCartCounters(); closeModal(); renderCartPage(); showToast('Товар удалён из корзины.'); });
}
function cartDetailedItems() { return cart.map(item => ({ ...item, product: products.find(p => p.id === item.id) })).filter(x => x.product); }
function cartTotal() { return cartDetailedItems().reduce((sum, item) => sum + item.product.price * item.qty, 0); }
function renderCartPage() {
    const root = $('#cart-page-content');
    if (!root)
        return;
    const items = cartDetailedItems();
    if (!items.length) {
        root.innerHTML = `<div class="empty-state empty-state--large"><div class="empty-state__symbol">${icon('cart')}</div><h2>В корзине пока пусто</h2><p>Добавьте подходящие запчасти из каталога, чтобы продолжить покупку.</p><a class="button button--primary" href="catalog.html">Перейти в каталог ${icon('arrow')}</a></div>${cartRecommendations()}`;
        return;
    }
    const qtyTotal = items.reduce((sum, item) => sum + item.qty, 0);
    root.innerHTML = `<div class="cart-layout cart-layout--wireframe">
    <div class="cart-primary">
      <div class="cart-list-head"><b>Товары в корзине (${items.length})</b><button type="button" class="text-button" id="clear-cart">Очистить корзину</button></div>
      <div class="cart-list">${items.map(({ product: p, qty }) => `<article class="cart-row">
        <a class="cart-row__image" href="product.html?id=${p.id}">${image(p.image, p.name)}</a>
        <div class="cart-row__info"><a href="product.html?id=${p.id}" class="cart-row__name">${escapeHTML(p.name)}</a><span>Артикул: ${escapeHTML(p.sku)} · Производитель: ${escapeHTML(p.brand)}</span><span class="cart-row__unit-price">Цена за шт.: ${money(p.price)}</span><div class="cart-row__controls"><span>Количество</span><div class="quantity-control"><button type="button" data-cart-minus="${p.id}" aria-label="Уменьшить">−</button><input value="${qty}" readonly aria-label="Количество"><button type="button" data-cart-plus="${p.id}" aria-label="Увеличить">+</button></div><button class="text-button text-button--danger" type="button" data-cart-remove="${p.id}">${icon('trash')}Удалить</button></div></div>
        <div class="cart-row__amount"><strong>${money(p.price * qty)}</strong><small>Стоимость</small></div>
      </article>`).join('')}</div>
      <a class="button button--secondary cart-continue" href="catalog.html">← Продолжить покупки</a>
      <div class="cart-attention"><b>Обратите внимание</b><p>Перед оформлением проверьте количество и характеристики выбранных деталей, а также их применимость к вашему автомобилю.</p></div>
    </div>
    <aside class="cart-sidebar">
      <div class="cart-summary"><h2>Сумма заказа</h2><div class="cart-summary__row"><span>Товары (${qtyTotal} шт.)</span><b>${money(cartTotal())}</b></div><div class="cart-summary__row"><span>Доставка</span><span class="muted">Рассчитывается отдельно</span></div><div class="cart-summary__total"><span>Итого</span><strong>${money(cartTotal())}</strong></div><a class="button button--primary button--block" href="checkout.html">Перейти к оформлению</a><small>Нажимая кнопку, вы перейдёте к заполнению данных получателя и выбору способа получения.</small><div class="cart-summary__help"><b>Есть вопросы по заказу?</b><a href="contacts.html">Свяжитесь с нами через страницу контактов.</a></div></div>
      <div class="cart-info-card"><b>Информация о покупке</b><p>Заказ можно будет проверить ещё раз на следующем шаге. Данные в этой версии сохраняются в браузере.</p></div>
    </aside>
  </div>${cartRecommendations(items.map(x => x.id))}`;
}
function cartRecommendations(exclude = []) {
    const list = products.filter(p => !exclude.includes(p.id)).slice(0, 4);
    return `<section class="section cart-recommendations"><div class="section-heading section-heading--compact"><div><span class="section-kicker">Вам может понравиться</span><h2>С этими товарами часто покупают</h2></div><a href="catalog.html" class="text-link">Перейти в каталог ${icon('arrow')}</a></div>${renderProductGrid(list, 'product-grid product-grid--recommend')}</section>`;
}
function renderCheckoutPage() {
    const root = $('#checkout-content');
    if (!root)
        return;
    const items = cartDetailedItems();
    if (!items.length) {
        root.innerHTML = `<div class="empty-state"><h2>Сначала добавьте товары в корзину</h2><p>После этого можно будет перейти к оформлению заказа.</p><a href="catalog.html" class="button button--primary">Открыть каталог</a></div>`;
        return;
    }
    if (!user) {
        root.innerHTML = `<div class="checkout-auth"><div class="checkout-auth__icon">${icon('lock')}</div><div><h2>Для оформления заказа войдите в аккаунт</h2><p>Авторизация позволит сохранить заказ в истории покупок.</p><button class="button button--primary" type="button" data-auth-open data-auth-redirect="checkout.html">Войти или зарегистрироваться</button></div></div>`;
        return;
    }
    root.innerHTML = `<form id="checkout-form" class="checkout-layout"><div class="checkout-form-column"><section class="form-card"><div class="form-card__heading"><span>01</span><div><h2>Контактные данные</h2><p>Информация для связи по заказу.</p></div></div><div class="form-grid"><label class="field"><span>Имя и фамилия</span><input name="recipient" required value="${escapeHTML(user.name || '')}"></label><label class="field"><span>Телефон</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" data-phone-mask required value="${escapeHTML(user.phone || '')}" placeholder="+7 (___) ___-__-__"></label><label class="field field--full"><span>Электронная почта</span><input name="email" type="email" required value="${escapeHTML(user.email || '')}"></label></div></section><section class="form-card"><div class="form-card__heading"><span>02</span><div><h2>Получение заказа</h2><p>Выберите подходящий вариант.</p></div></div><div class="radio-cards"><label><input type="radio" name="delivery" value="pickup" checked><span><b>Самовывоз</b><small>Демонстрационный вариант получения.</small></span></label><label><input type="radio" name="delivery" value="courier"><span><b>Курьерская доставка</b><small>Условия будут уточнены после подключения доставки.</small></span></label></div><label class="field field--full" id="address-field" hidden><span>Адрес доставки</span><input name="address" placeholder="Город, улица, дом"></label></section><section class="form-card"><div class="form-card__heading"><span>03</span><div><h2>Способ оплаты</h2><p>Демонстрационные варианты.</p></div></div><div class="radio-cards"><label><input type="radio" name="payment" value="cash" checked><span><b>При получении</b><small>Оплата при получении заказа.</small></span></label><label><input type="radio" name="payment" value="card"><span><b>Банковская карта</b><small>Онлайн-оплата будет подключена отдельно.</small></span></label></div></section><label class="field"><span>Комментарий к заказу</span><textarea name="comment" rows="3" placeholder="Дополнительная информация (необязательно)"></textarea></label></div><aside class="order-summary"><h2>Состав заказа</h2>${items.map(({ product: p, qty }) => `<div class="summary-product"><span>${escapeHTML(p.short)} × ${qty}</span><b>${money(p.price * qty)}</b></div>`).join('')}<div class="order-summary__total"><span>Итого</span><strong>${money(cartTotal())}</strong></div><button class="button button--primary button--block" type="submit">Подтвердить заказ</button><small class="form-note">Заказ будет сохранён только в этом браузере в демонстрационном режиме.</small></aside></form>`;
    $('#checkout-form')?.addEventListener('change', e => { if (e.target.name === 'delivery')
        $('#address-field').hidden = e.target.value !== 'courier'; });
}
function accountTabMarkup(tab = 'profile', selectedOrder = '') {
    const myOrders = orders.filter(o => o.email === user?.email);
    if (tab === 'orders') {
        return `<div class="account-main__heading"><div><span class="section-kicker">Покупки</span><h2>История заказов</h2><p>Все оформленные вами заказы и их текущие статусы.</p></div></div>
    ${myOrders.length ? `<div class="account-orders-table-wrap"><table class="account-orders-table"><thead><tr><th>Номер</th><th>Дата</th><th>Сумма</th><th>Статус</th><th>Действие</th></tr></thead><tbody>${myOrders.map(o => `<tr><td>№ ${o.number}</td><td>${escapeHTML(o.date)}</td><td><b>${money(o.total)}</b></td><td><span class="order-status">${escapeHTML(o.status)}</span></td><td><button class="button button--secondary button--small" type="button" data-account-order="${o.number}">Подробнее</button></td></tr>`).join('')}</tbody></table></div>` : `<div class="empty-state"><h3>Заказов пока нет</h3><p>Оформленные покупки появятся в этом разделе.</p><a class="button button--primary" href="catalog.html">Перейти в каталог</a></div>`}`;
    }
    if (tab === 'order-detail') {
        const o = myOrders.find(item => item.number === selectedOrder);
        if (!o)
            return `<div class="empty-state"><h3>Заказ не найден</h3><button class="button button--secondary" type="button" data-account-tab="orders">Вернуться к истории</button></div>`;
        const rows = (o.items || []).map(item => { const p = products.find(product => product.id === item.id); return p ? `<div class="account-order-product"><span>${escapeHTML(p.name)} × ${item.qty}</span><b>${money(p.price * item.qty)}</b></div>` : ''; }).join('');
        return `<div class="account-main__heading"><div><span class="section-kicker">История заказов</span><h2>Заказ №${o.number}</h2><p>Информация о выбранном заказе.</p></div><button type="button" class="button button--secondary" data-account-tab="orders">← К истории заказов</button></div>
    <div class="account-order-detail"><div class="account-order-detail__summary"><div><small>Дата</small><b>${escapeHTML(o.date)}</b></div><div><small>Статус</small><span class="order-status">${escapeHTML(o.status)}</span></div><div><small>Итоговая сумма</small><b>${money(o.total)}</b></div></div><h3>Состав заказа</h3>${rows}<div class="account-order-detail__total"><span>Итого</span><b>${money(o.total)}</b></div><h3>Получатель</h3><p>${escapeHTML(o.recipient || '')} · ${escapeHTML(o.phone || '')} · ${escapeHTML(o.email || '')}</p><h3>Получение и оплата</h3><p>${o.delivery === 'courier' ? 'Курьерская доставка' : 'Самовывоз'} · ${o.payment === 'card' ? 'Банковская карта' : 'При получении'} ${o.address ? `· ${escapeHTML(o.address)}` : ''}</p></div>`;
    }
    if (tab === 'settings') {
        return `<div class="account-main__heading"><div><span class="section-kicker">Параметры профиля</span><h2>Настройки аккаунта</h2><p>Управление безопасностью и настройками уведомлений.</p></div></div><form id="password-form" class="form-card account-security-card"><h3>Безопасность</h3><label class="field"><span>Текущий пароль</span><input type="password" name="currentPassword" required placeholder="Введите текущий пароль"></label><label class="field"><span>Новый пароль</span><input type="password" name="newPassword" minlength="6" required placeholder="Не менее 6 символов"></label><label class="field"><span>Повторите новый пароль</span><input type="password" name="confirmPassword" minlength="6" required placeholder="Повторите новый пароль"></label><button class="button button--primary" type="submit">Сохранить новый пароль</button><small class="form-note">В демонстрационной версии новый пароль не отправляется на сервер.</small></form><div class="account-settings-note"><b>Уведомления</b><label class="toggle-line"><span>Получать уведомления об изменении статуса заказа</span><input type="checkbox" checked></label></div>`;
    }
    return `<div class="account-main__heading"><div><span class="section-kicker">Ваш профиль</span><h2>Личные данные</h2><p>Просмотр и изменение информации профиля.</p></div></div>
  <form id="profile-form" class="form-card account-profile-form">
    <div class="account-form-section"><h3>Основная информация</h3><label class="field field--full"><span>Имя и фамилия</span><input name="name" required value="${escapeHTML(user?.name || '')}"></label><div class="form-grid"><label class="field"><span>Телефон</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" data-phone-mask value="${escapeHTML(user?.phone || '')}" placeholder="+7 (___) ___-__-__"></label><label class="field"><span>Электронная почта</span><input type="email" value="${escapeHTML(user?.email || '')}" disabled></label></div></div>
    <div class="account-form-section"><h3>Безопасность</h3><div class="form-grid"><label class="field"><span>Текущий пароль</span><input type="password" placeholder="••••••••" disabled></label><label class="field"><span>Новый пароль</span><input type="password" placeholder="Изменить в настройках аккаунта" disabled></label></div><a class="text-link" href="#settings" data-account-tab="settings">Перейти к настройкам безопасности ${icon('arrow')}</a></div>
    <div class="account-profile-form__actions"><button class="button button--primary" type="submit">Сохранить изменения</button></div>
  </form>`;
}
function renderAccountPage() {
    const root = $('#account-content');
    if (!root)
        return;
    if (!user) {
        root.innerHTML = `<div class="checkout-auth"><div class="checkout-auth__icon">${icon('user')}</div><div><h2>Войдите в личный кабинет</h2><p>После входа здесь будут доступны личные данные и история заказов.</p><button class="button button--primary" type="button" data-auth-open>Войти или зарегистрироваться</button></div></div>`;
        return;
    }
    const myOrders = orders.filter(o => o.email === user.email);
    root.innerHTML = `<div class="account-layout"><aside class="account-sidebar"><div class="account-avatar">${escapeHTML((user.name || 'A').trim().charAt(0).toUpperCase())}</div><h2>${escapeHTML(user.name || 'Покупатель')}</h2><span>${escapeHTML(user.email || '')}</span><nav aria-label="Разделы личного кабинета"><a href="#profile" class="is-active" data-account-tab="profile">Личные данные</a><a href="#orders" data-account-tab="orders">История заказов (${myOrders.length})</a><a href="#settings" data-account-tab="settings">Настройки аккаунта</a></nav><button class="text-button text-button--danger" id="logout-button" type="button">Выйти из аккаунта</button></aside><div class="account-main" id="account-tab-content">${accountTabMarkup('profile')}</div></div>`;
}
function renderAdminPage() {
    const root = $('#admin-content');
    if (!root)
        return;
    if (sessionStorage.getItem('autohub_admin') !== 'yes') {
        root.innerHTML = `<div class="form-card admin-login"><h2>Вход администратора</h2><p>Демонстрационный доступ к панели управления.</p><form id="admin-login-form"><label class="field"><span>Логин</span><input name="login" required placeholder="admin"></label><label class="field"><span>Пароль</span><input name="password" type="password" required placeholder="admin123"></label><button class="button button--primary" type="submit">Войти</button></form><small class="form-note">Для демонстрации используйте логин admin и пароль admin123.</small></div>`;
        return;
    }
    root.innerHTML = `<div class="admin-layout"><aside class="admin-sidebar"><h2>Управление</h2><button class="is-active" data-admin-tab="products">Товары</button><button data-admin-tab="orders">Заказы</button><button data-admin-tab="categories">Категории</button><button data-admin-tab="vehicles">Автомобили</button><button id="admin-logout" class="text-button">Выйти</button></aside><div class="admin-main" id="admin-tab-content"><div class="admin-main__head"><div><span class="section-kicker">Каталог</span><h2>Товары</h2></div><button class="button button--primary" id="admin-add-product">Добавить товар</button></div><div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Артикул</th><th>Наименование</th><th>Категория</th><th>Цена</th><th>Остаток</th></tr></thead><tbody>${products.map(p => `<tr><td>${p.sku}</td><td>${escapeHTML(p.name)}</td><td>${categories.find(c => c.id === p.category)?.name}</td><td>${money(p.price)}</td><td>${p.stock}</td></tr>`).join('')}</tbody></table></div></div></div>`;
}
function renderPage() {
    const page = document.body.dataset.page || 'home';
    $('#site-header').innerHTML = headerTemplate();
    $('#site-footer').innerHTML = footerTemplate();
    $('#page-content').innerHTML = (pageRenderers[page] || homePage)();
    const currentFile = location.pathname.split('/').pop() || 'index.html';
    const navFile = currentFile === 'product.html' ? 'catalog.html' : currentFile;
    $$('.nav-link').forEach(link => { if (link.getAttribute('href') === navFile)
        link.classList.add('is-active'); });
    updateCartCounters();
    if (page === 'catalog')
        initCatalog();
    if (page === 'vehicle' || page === 'home')
        initVehicleForms();
    if (page === 'product')
        initProductTabs();
    if (page === 'cart')
        renderCartPage();
    if (page === 'checkout')
        renderCheckoutPage();
    if (page === 'account')
        renderAccountPage();
    if (page === 'admin')
        renderAdminPage();
    initPhoneMasks(document);
}
function initCatalog() {
    const categoryInputs = $$('[data-filter-category]'), brandInputs = $$('[data-filter-brand]'), minInput = $('#price-min'), maxInput = $('#price-max'), stockInput = $('#filter-stock'), preorderInput = $('#filter-preorder'), sortSelect = $('#sort-products');
    const params = new URLSearchParams(location.search);
    if (params.get('q'))
        $('#search-input').value = params.get('q');
    if (params.get('category'))
        categoryInputs.forEach(input => input.checked = input.value === params.get('category'));
    function apply() {
        let list = [...products];
        const selectedCategories = categoryInputs.filter(x => x.checked).map(x => x.value);
        const selectedBrands = brandInputs.filter(x => x.checked).map(x => x.value);
        const min = Number(minInput?.value) || 0, max = Number(maxInput?.value) || Infinity, onlyStock = !!stockInput?.checked, onlyPreorder = !!preorderInput?.checked, q = (params.get('q') || '').toLowerCase();
        if (selectedCategories.length)
            list = list.filter(p => selectedCategories.includes(p.category));
        if (selectedBrands.length)
            list = list.filter(p => selectedBrands.includes(p.brand));
        list = list.filter(p => p.price >= min && p.price <= max);
        if (onlyStock && !onlyPreorder)
            list = list.filter(p => p.stock > 0);
        if (onlyPreorder && !onlyStock)
            list = list.filter(p => p.stock === 0);
        if (q)
            list = list.filter(p => [p.name, p.sku, p.brand].join(' ').toLowerCase().includes(q));
        if (sortSelect.value === 'price-asc')
            list.sort((a, b) => a.price - b.price);
        if (sortSelect.value === 'price-desc')
            list.sort((a, b) => b.price - a.price);
        if (sortSelect.value === 'name')
            list.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
        const title = selectedCategories.length === 1 ? categories.find(c => c.id === selectedCategories[0])?.name : (q ? `Результаты поиска: «${params.get('q')}»` : 'Все товары');
        $('#catalog-title').textContent = title || 'Выбранные категории';
        $('#catalog-count').textContent = `Найдено товаров: ${list.length}`;
        $('#catalog-grid').innerHTML = renderProductGrid(list, 'product-grid product-grid--catalog');
        const chips = [...selectedCategories.map(id => categories.find(c => c.id === id)?.name), ...selectedBrands].filter(Boolean);
        if (min)
            chips.push(`от ${money(min)}`);
        if (Number.isFinite(max))
            chips.push(`до ${money(max)}`);
        if (onlyStock)
            chips.push('В наличии');
        if (onlyPreorder)
            chips.push('Под заказ');
        $('#active-filters').innerHTML = chips.length ? chips.map(c => `<span class="active-filter-chip">${escapeHTML(c)}<span>×</span></span>`).join('') : '';
        $$('.catalog-category-card').forEach(tile => tile.classList.toggle('is-active', selectedCategories.includes(new URL(tile.href).searchParams.get('category'))));
    }
    $('#apply-filters')?.addEventListener('click', apply);
    categoryInputs.forEach(input => input.addEventListener('change', () => { }));
    brandInputs.forEach(input => input.addEventListener('change', () => { }));
    [minInput, maxInput, stockInput, preorderInput].forEach(input => input?.addEventListener('change', () => { }));
    sortSelect?.addEventListener('change', apply);
    $('#reset-filters')?.addEventListener('click', () => { categoryInputs.forEach(x => x.checked = false); brandInputs.forEach(x => x.checked = false); minInput.value = ''; maxInput.value = ''; stockInput.checked = false; preorderInput.checked = false; params.delete('q'); params.delete('category'); history.replaceState({}, '', location.pathname); apply(); });
    apply();
}
function vehicleResultsMarkup(vehicle, category = '', sort = 'popular') {
    let list = products.filter(p => p.fits.some(f => f.toLowerCase().includes(vehicle.brand.toLowerCase())));
    if (category)
        list = list.filter(p => p.category === category);
    if (sort === 'price-asc')
        list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc')
        list.sort((a, b) => b.price - a.price);
    return `<div class="vehicle-results__heading"><div><span class="section-kicker">Результаты подбора</span><h2>Подходящие запчасти</h2><p>Найденные демонстрационные позиции для выбранной конфигурации.</p></div><span class="vehicle-results__count">Найдено товаров: ${list.length}</span></div>
    <div class="vehicle-selected-bar"><span><b>Выбранный автомобиль:</b> ${escapeHTML(Object.values(vehicle).join(' · '))}</span><button type="button" class="button button--secondary button--small" data-vehicle-change>Изменить автомобиль</button></div>
    <div class="vehicle-results__toolbar"><div class="vehicle-category-pills"><button class="${!category ? 'is-active' : ''}" type="button" data-vehicle-category="">Все детали</button>${categories.map(c => `<button class="${category === c.id ? 'is-active' : ''}" type="button" data-vehicle-category="${c.id}">${escapeHTML(c.name)}</button>`).join('')}</div><label class="sort-control"><span>Сортировка</span><select id="vehicle-sort"><option value="popular" ${sort === 'popular' ? 'selected' : ''}>По популярности</option><option value="price-asc" ${sort === 'price-asc' ? 'selected' : ''}>Сначала дешевле</option><option value="price-desc" ${sort === 'price-desc' ? 'selected' : ''}>Сначала дороже</option></select></label></div>
    <div id="vehicle-result-grid">${renderProductGrid(list, 'product-grid product-grid--vehicle')}</div>
    <nav class="pagination vehicle-pagination" aria-label="Страницы результатов"><button class="is-active" type="button">1</button><button type="button">2</button><button type="button">3</button><button type="button">4</button><button type="button">5</button><button type="button">Следующая →</button></nav>`;
}
function initVehicleForms() {
    $$('[data-vehicle-form]').forEach(form => {
        const brand = form.elements.brand, model = form.elements.model, year = form.elements.year, modification = form.elements.modification, submit = form.querySelector('button[type="submit"]'), note = form.querySelector('[data-vehicle-note]');
        const fill = (select, placeholder, values) => { select.innerHTML = `<option value="">${placeholder}</option>` + values.map(v => `<option>${escapeHTML(v)}</option>`).join(''); select.disabled = !values.length; };
        const refresh = () => { submit.disabled = !(brand.value && model.value && year.value && modification.value); };
        brand.addEventListener('change', () => { const models = Object.keys(vehicleCatalog[brand.value] || {}); fill(model, 'Выберите модель', models); fill(year, 'Сначала выберите модель', []); fill(modification, 'Сначала выберите год', []); refresh(); });
        model.addEventListener('change', () => { const years = vehicleCatalog[brand.value]?.[model.value]?.years || []; fill(year, 'Выберите год', years); fill(modification, 'Сначала выберите год', []); refresh(); });
        year.addEventListener('change', () => { const mods = vehicleCatalog[brand.value]?.[model.value]?.mods || []; fill(modification, 'Выберите модификацию', year.value ? mods : []); refresh(); });
        modification.addEventListener('change', refresh);
        form.addEventListener('submit', e => {
            e.preventDefault();
            selectedVehicle = { brand: brand.value, model: model.value, year: year.value, modification: modification.value };
            writeStore(STORAGE.vehicle, selectedVehicle);
            if (note)
                note.textContent = `Выбран автомобиль: ${Object.values(selectedVehicle).join(' · ')}`;
            if (document.body.dataset.page === 'vehicle') {
                const results = $('#vehicle-results');
                results.hidden = false;
                results.innerHTML = vehicleResultsMarkup(selectedVehicle);
                results.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            else {
                showToast('Автомобиль выбран.');
                location.href = 'vehicle.html';
            }
        });
        if (selectedVehicle && brand.value === selectedVehicle.brand) {
            brand.dispatchEvent(new Event('change'));
            model.value = selectedVehicle.model;
            model.dispatchEvent(new Event('change'));
            year.value = selectedVehicle.year;
            year.dispatchEvent(new Event('change'));
            modification.value = selectedVehicle.modification;
            refresh();
        }
    });
    const saved = $('#saved-vehicle');
    if (saved && selectedVehicle)
        saved.innerHTML = `<div class="saved-vehicle__box">${icon('car')}<span><b>Последний выбранный автомобиль</b><small>${escapeHTML(Object.values(selectedVehicle).join(' · '))}</small></span><button type="button" class="text-button" id="clear-vehicle">Сбросить</button></div>`;
    $('#clear-vehicle')?.addEventListener('click', () => { selectedVehicle = null; localStorage.removeItem(STORAGE.vehicle); $('#saved-vehicle').innerHTML = ''; showToast('Выбранный автомобиль сброшен.'); });
}
function initProductTabs() {
    const p = products.find(x => x.id === (new URLSearchParams(location.search).get('id') || products[0].id)) || products[0];
    const content = $('#detail-tab-content');
    $$('[data-tab]').forEach(btn => btn.addEventListener('click', () => {
        $$('[data-tab]').forEach(x => { x.classList.toggle('is-active', x === btn); x.setAttribute('aria-selected', String(x === btn)); });
        if (btn.dataset.tab === 'description')
            content.innerHTML = `<div class="product-description-content"><h3>Описание ${escapeHTML(p.name)}</h3><p>${escapeHTML(p.description)}</p><p>Информация о товаре приведена для демонстрации структуры карточки. Перед покупкой рекомендуется сверить артикул и применимость по каталогу производителя.</p></div>`;
        if (btn.dataset.tab === 'specs')
            content.innerHTML = `<div class="product-spec-table">${p.specs.map((row, i) => `<div class="product-spec-table__row ${i % 2 ? 'is-alt' : ''}"><span>${escapeHTML(row[0])}</span><b>${escapeHTML(row[1])}</b></div>`).join('')}</div>`;
        if (btn.dataset.tab === 'compatibility')
            content.innerHTML = `<div class="product-compatibility-content"><h3>Совместимые автомобили</h3><p>Демонстрационные данные применимости для выбранной детали.</p><ul class="check-list">${p.fits.map(f => `<li>${escapeHTML(f)}</li>`).join('')}</ul><small class="form-note">Окончательную совместимость необходимо подтвердить по VIN или официальному каталогу производителя.</small></div>`;
    }));
    $$('[data-gallery-thumb]').forEach(btn => btn.addEventListener('click', () => {
        $$('[data-gallery-thumb]').forEach(x => x.classList.toggle('is-active', x === btn));
        const main = $('.product-detail__main-photo');
        if (main)
            main.src = btn.dataset.galleryThumb;
    }));
}
function handleSearch(event) {
    event.preventDefault();
    const value = $('#search-input')?.value.trim();
    if (!value) {
        showToast('Введите название запчасти, артикул или производителя.', 'warning');
        $('#search-input')?.focus();
        return;
    }
    location.href = `catalog.html?q=${encodeURIComponent(value)}`;
}
function formatRuPhone(value) {
    let digits = String(value || '').replace(/\D/g, '');
    if (digits.startsWith('8'))
        digits = '7' + digits.slice(1);
    if (digits.startsWith('7'))
        digits = digits.slice(1);
    digits = digits.slice(0, 10);
    let result = '+7';
    if (digits.length > 0)
        result += ` (${digits.slice(0, 3)}`;
    if (digits.length >= 4)
        result += `) ${digits.slice(3, 6)}`;
    if (digits.length >= 7)
        result += `-${digits.slice(6, 8)}`;
    if (digits.length >= 9)
        result += `-${digits.slice(8, 10)}`;
    return result;
}
function phoneDigits(value) {
    let digits = String(value || '').replace(/\D/g, '');
    if (digits.startsWith('8'))
        digits = '7' + digits.slice(1);
    if (!digits.startsWith('7'))
        digits = '7' + digits;
    return digits.slice(0, 11);
}
function initPhoneMasks(root = document) {
    $$('[data-phone-mask]', root).forEach(input => {
        if (input.dataset.maskReady)
            return;
        input.dataset.maskReady = 'true';
        if (input.value)
            input.value = formatRuPhone(input.value);
    });
}
function applyPhoneMask(input) {
    const oldValue = input.value;
    const caret = input.selectionStart ?? oldValue.length;
    const digitsBefore = oldValue.slice(0, caret).replace(/\D/g, '').replace(/^[78]/, '').length;
    input.value = formatRuPhone(oldValue);
    let position = 3;
    if (digitsBefore > 0) {
        let count = 0;
        for (let i = 0; i < input.value.length; i++) {
            if (/\d/.test(input.value[i]) && !(i === 1 && input.value[i] === '7'))
                count++;
            if (count >= digitsBefore + 1) {
                position = i + 1;
                break;
            }
            position = i + 1;
        }
    }
    try {
        input.setSelectionRange(position, position);
    }
    catch { }
}
function initGlobalEvents() {
    document.addEventListener('input', e => {
        if (e.target.matches('[data-phone-mask]'))
            applyPhoneMask(e.target);
    });
    document.addEventListener('click', e => {
        if (e.target.closest('#mobile-menu-toggle')) {
            const nav = $('#primary-nav'), btn = $('#mobile-menu-toggle');
            const open = btn.getAttribute('aria-expanded') !== 'true';
            btn.setAttribute('aria-expanded', String(open));
            nav.classList.toggle('is-open', open);
            return;
        }
        const add = e.target.closest('[data-add-to-cart]');
        if (add) {
            const id = add.dataset.addToCart;
            const qty = Number($('#product-qty')?.value || 1);
            addToCart(id, qty);
            return;
        }
        const auth = e.target.closest('[data-auth-open]');
        if (auth) {
            authModal('login', auth.dataset.authRedirect || '');
            return;
        }
        const authMode = e.target.closest('[data-auth-mode]');
        if (authMode) {
            authModal(authMode.dataset.authMode, $('#auth-form')?.dataset.redirect || '');
            return;
        }
        const close = e.target.closest('[data-modal-close]');
        if (close || e.target.classList.contains('modal-backdrop')) {
            closeModal();
            return;
        }
        const plus = e.target.closest('[data-cart-plus]');
        if (plus) {
            changeCartQty(plus.dataset.cartPlus, 1);
            renderCartPage();
            return;
        }
        const minus = e.target.closest('[data-cart-minus]');
        if (minus) {
            changeCartQty(minus.dataset.cartMinus, -1);
            renderCartPage();
            return;
        }
        const remove = e.target.closest('[data-cart-remove]');
        if (remove) {
            removeCartItem(remove.dataset.cartRemove);
            renderCartPage();
            return;
        }
        if (e.target.closest('#clear-cart')) {
            setModal(`<div class="modal__header"><span class="section-kicker">Корзина</span><h2>Очистить корзину?</h2><p>Все выбранные товары будут удалены из корзины.</p></div><div class="modal__actions"><button class="button button--secondary" type="button" data-modal-close>Отмена</button><button class="button button--primary" type="button" data-clear-cart-confirm>Очистить корзину</button></div>`);
            return;
        }
        if (e.target.closest('[data-clear-cart-confirm]')) {
            cart = [];
            writeStore(STORAGE.cart, cart);
            updateCartCounters();
            closeModal();
            renderCartPage();
            showToast('Корзина очищена.');
            return;
        }
        const qplus = e.target.closest('[data-qty-plus]');
        if (qplus) {
            const input = $('#product-qty');
            input.value = Math.min(Number(input.max) || 99, Number(input.value) + 1);
            return;
        }
        const qminus = e.target.closest('[data-qty-minus]');
        if (qminus) {
            const input = $('#product-qty');
            input.value = Math.max(1, Number(input.value) - 1);
            return;
        }
        const staticInfo = e.target.closest('[data-static-info]');
        if (staticInfo) {
            e.preventDefault();
            setModal(`<div class="modal__header"><span class="section-kicker">Информация</span><h2>${escapeHTML(staticInfo.dataset.staticInfo)}</h2><p>Текст документа будет добавлен при подготовке юридических материалов сайта.</p></div>`);
            return;
        }
        if (e.target.closest('#logout-button')) {
            user = null;
            localStorage.removeItem(STORAGE.user);
            showToast('Вы вышли из аккаунта.');
            renderAccountPage();
            return;
        }
        if (e.target.closest('#admin-logout')) {
            sessionStorage.removeItem('autohub_admin');
            renderAdminPage();
            return;
        }
        const vehicleChange = e.target.closest('[data-vehicle-change]');
        if (vehicleChange) {
            $('#vehicle-results').hidden = true;
            $('#vehicle-results').innerHTML = '';
            $('.vehicle-page-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }
        const vehicleCategory = e.target.closest('[data-vehicle-category]');
        if (vehicleCategory && selectedVehicle) {
            const results = $('#vehicle-results');
            results.innerHTML = vehicleResultsMarkup(selectedVehicle, vehicleCategory.dataset.vehicleCategory || '');
            return;
        }
        const adminTab = e.target.closest('[data-admin-tab]');
        if (adminTab) {
            $$('[data-admin-tab]').forEach(x => x.classList.toggle('is-active', x === adminTab));
            const tab = adminTab.dataset.adminTab;
            const root = $('#admin-tab-content');
            if (tab === 'orders') {
                root.innerHTML = `<div class="admin-main__head"><div><span class="section-kicker">Продажи</span><h2>Заказы</h2></div></div>${orders.length ? `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Номер</th><th>Покупатель</th><th>Дата</th><th>Сумма</th><th>Статус</th></tr></thead><tbody>${orders.map(o => `<tr><td>${o.number}</td><td>${escapeHTML(o.recipient)}</td><td>${o.date}</td><td>${money(o.total)}</td><td><select data-order-status="${o.number}"><option ${o.status === 'Новый' ? 'selected' : ''}>Новый</option><option ${o.status === 'Подтверждён' ? 'selected' : ''}>Подтверждён</option><option ${o.status === 'Передан в доставку' ? 'selected' : ''}>Передан в доставку</option><option ${o.status === 'Выполнен' ? 'selected' : ''}>Выполнен</option><option ${o.status === 'Отменён' ? 'selected' : ''}>Отменён</option></select></td></tr>`).join('')}</tbody></table></div>` : '<div class="empty-state"><h3>Заказов пока нет</h3></div>'}`;
            }
            else if (tab === 'categories') {
                root.innerHTML = `<div class="admin-main__head"><div><span class="section-kicker">Каталог</span><h2>Категории</h2></div></div><div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Название</th><th>Код</th><th>Товаров</th></tr></thead><tbody>${categories.map(c => `<tr><td>${c.name}</td><td>${c.id}</td><td>${products.filter(p => p.category === c.id).length}</td></tr>`).join('')}</tbody></table></div>`;
            }
            else if (tab === 'vehicles') {
                root.innerHTML = `<div class="admin-main__head"><div><span class="section-kicker">Справочник</span><h2>Автомобили</h2></div></div><div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Марка</th><th>Модель</th><th>Годы</th><th>Модификации</th></tr></thead><tbody>${Object.entries(vehicleCatalog).flatMap(([brand, models]) => Object.entries(models).map(([model, data]) => `<tr><td>${brand}</td><td>${model}</td><td>${data.years.join(', ')}</td><td>${data.mods.join(', ')}</td></tr>`)).join('')}</tbody></table></div>`;
            }
            else {
                renderAdminPage();
            }
            return;
        }
        if (e.target.closest('#admin-add-product')) {
            setModal(`<div class="modal__header"><span class="section-kicker">Каталог</span><h2>Добавить товар</h2><p>Демонстрационная форма создания позиции.</p></div><form id="admin-product-form"><label class="field"><span>Название</span><input name="name" required></label><label class="field"><span>Артикул</span><input name="sku" required></label><label class="field"><span>Цена</span><input name="price" type="number" min="1" required></label><label class="field"><span>Категория</span><select name="category">${categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}</select></label><button class="button button--primary button--block" type="submit">Добавить в демонстрационный список</button></form>`);
            return;
        }
        const accountTab = e.target.closest('[data-account-tab]');
        if (accountTab) {
            e.preventDefault();
            const tab = accountTab.dataset.accountTab;
            $$('[data-account-tab]').forEach(x => x.classList.toggle('is-active', x === accountTab));
            const root = $('#account-tab-content');
            if (root) {
                root.innerHTML = accountTabMarkup(tab);
                initPhoneMasks(root);
            }
            return;
        }
        const orderButton = e.target.closest('[data-account-order]');
        if (orderButton) {
            const root = $('#account-tab-content');
            if (root) {
                $$('[data-account-tab]').forEach(x => x.classList.toggle('is-active', x.dataset.accountTab === 'orders'));
                root.innerHTML = accountTabMarkup('order-detail', orderButton.dataset.accountOrder);
            }
            return;
        }
    });
    document.addEventListener('change', e => {
        const status = e.target.closest('[data-order-status]');
        if (status) {
            const order = orders.find(o => o.number === status.dataset.orderStatus);
            if (order) {
                order.status = status.value;
                writeStore(STORAGE.orders, orders);
                showToast('Статус заказа обновлён.');
            }
        }
        if (e.target.id === 'vehicle-sort' && selectedVehicle) {
            const activeCategory = $('[data-vehicle-category].is-active')?.dataset.vehicleCategory || '';
            const results = $('#vehicle-results');
            if (results)
                results.innerHTML = vehicleResultsMarkup(selectedVehicle, activeCategory, e.target.value);
        }
    });
    document.addEventListener('submit', e => {
        if (e.target.id === 'site-search') {
            handleSearch(e);
            return;
        }
        if (e.target.id === 'auth-form') {
            e.preventDefault();
            const fd = new FormData(e.target), mode = e.target.dataset.mode;
            const data = Object.fromEntries(fd.entries());
            if (mode === 'register' && !data.name.trim()) {
                showToast('Укажите имя.', 'error');
                return;
            }
            if (mode === 'register' && data.phone && phoneDigits(data.phone).length !== 11) {
                showToast('Введите российский номер телефона полностью.', 'error');
                e.target.elements.phone?.focus();
                return;
            }
            user = { name: data.name || data.email.split('@')[0], email: data.email, phone: data.phone ? formatRuPhone(data.phone) : '' };
            writeStore(STORAGE.user, user);
            const redirect = e.target.dataset.redirect;
            closeModal();
            showToast(mode === 'register' ? 'Аккаунт создан в демонстрационном режиме.' : 'Вы вошли в демонстрационный аккаунт.');
            renderPage();
            if (redirect)
                location.href = redirect;
            return;
        }
        if (e.target.id === 'forgot-form') {
            e.preventDefault();
            showToast('В демонстрационной версии отправка письма не выполняется.', 'warning');
            closeModal();
            return;
        }
        if (e.target.id === 'checkout-form') {
            e.preventDefault();
            const fd = new FormData(e.target);
            if (!fd.get('phone') || phoneDigits(fd.get('phone')).length !== 11) {
                showToast('Введите полный номер телефона в формате РФ.', 'error');
                e.target.elements.phone?.focus();
                return;
            }
            const order = { number: String(Date.now()).slice(-7), date: new Date().toLocaleDateString('ru-RU'), status: 'Новый', email: user.email, recipient: fd.get('recipient'), phone: formatRuPhone(fd.get('phone')), delivery: fd.get('delivery'), address: fd.get('address'), payment: fd.get('payment'), comment: fd.get('comment'), items: cartDetailedItems().map(x => ({ id: x.id, qty: x.qty })), total: cartTotal() };
            orders.unshift(order);
            writeStore(STORAGE.orders, orders);
            cart = [];
            writeStore(STORAGE.cart, cart);
            updateCartCounters();
            $('#checkout-content').innerHTML = `<div class="success-order"><div class="success-order__mark">${icon('check')}</div><span class="section-kicker">Заказ оформлен</span><h1>Спасибо за покупку!</h1><p>Ваш демонстрационный заказ №${order.number} сохранён в этом браузере.</p><div class="success-order__details"><span>Номер заказа</span><b>${order.number}</b><span>Сумма</span><b>${money(order.total)}</b><span>Статус</span><b>Новый</b></div><a class="button button--primary" href="account.html">Перейти в личный кабинет</a></div>`;
            showToast('Заказ оформлен.');
            return;
        }
        if (e.target.id === 'feedback-form') {
            e.preventDefault();
            e.target.reset();
            showToast('Спасибо! Форма проверена в демонстрационном режиме.');
            return;
        }
        if (e.target.id === 'profile-form') {
            e.preventDefault();
            const fd = new FormData(e.target);
            if (fd.get('phone') && phoneDigits(fd.get('phone')).length !== 11) {
                showToast('Проверьте номер телефона.', 'error');
                e.target.elements.phone?.focus();
                return;
            }
            user = { ...user, name: fd.get('name'), phone: fd.get('phone') ? formatRuPhone(fd.get('phone')) : '' };
            writeStore(STORAGE.user, user);
            showToast('Данные профиля сохранены.');
            renderAccountPage();
            return;
        }
        if (e.target.id === 'password-form') {
            e.preventDefault();
            const fd = new FormData(e.target);
            if (fd.get('newPassword') !== fd.get('confirmPassword')) {
                showToast('Новые пароли не совпадают.', 'error');
                return;
            }
            showToast('Настройки пароля сохранены в демонстрационном режиме.');
            e.target.reset();
            return;
        }
        if (e.target.id === 'admin-product-form') {
            e.preventDefault();
            const fd = new FormData(e.target);
            const name = fd.get('name').trim();
            const sku = fd.get('sku').trim();
            const price = Number(fd.get('price'));
            const category = fd.get('category');
            if (products.some(p => p.sku.toLowerCase() === sku.toLowerCase())) {
                showToast('Товар с таким артикулом уже существует.', 'error');
                return;
            }
            products.unshift({ id: `demo-${Date.now()}`, name, short: name, sku, brand: 'Новый производитель', category, price, oldPrice: null, stock: 1, label: 'Новый', image: 'assets/img/product-fallback.svg', description: 'Новая демонстрационная позиция каталога.', specs: [['Артикул', sku], ['Категория', category]], fits: ['Совместимость не указана'] });
            closeModal();
            renderAdminPage();
            showToast('Товар добавлен в демонстрационный список.');
            return;
        }
        if (e.target.id === 'admin-login-form') {
            e.preventDefault();
            const fd = new FormData(e.target);
            if (fd.get('login') === 'admin' && fd.get('password') === 'admin123') {
                sessionStorage.setItem('autohub_admin', 'yes');
                renderAdminPage();
                showToast('Вход в демонстрационную панель выполнен.');
            }
            else
                showToast('Неверный логин или пароль.', 'error');
            return;
        }
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#modal-root').innerHTML)
        closeModal(); });
}

// Application bootstrap: render the current page and register shared interactions.
document.addEventListener('DOMContentLoaded', () => {
  try {
    initGlobalEvents();
    renderPage();
  } catch (error) {
    console.error('AutoHub initialization error:', error);

    const pageContent = document.querySelector('#page-content');
    if (pageContent) {
      pageContent.innerHTML = `
        <section class="container startup-error">
          <h1>Не удалось загрузить страницу</h1>
          <p>Проверьте консоль браузера и пути к файлам проекта.</p>
        </section>
      `;
    }
  }
});
