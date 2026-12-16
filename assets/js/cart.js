'use strict';
/* AutoHub cart module: cart rendering, pricing, promo codes and checkout. */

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
function cartDetailedItems() {
	return cart
		.map(item => ({ ...item, product: products.find(product => product.id === item.id) }))
		.filter(item => item.product);
}

function cartTotal() {
	return cartDetailedItems().reduce((sum, item) => sum + item.product.price * item.qty, 0);
}

const PROMO_CODES = {
	AUTO5: {
		percent: 5,
		minSubtotal: 1000,
		title: 'Скидка 5% на заказ от 1 000 ₽'
	},
	WELCOME10: {
		percent: 10,
		minSubtotal: 3000,
		maxDiscount: 1500,
		title: 'Скидка 10% на заказ от 3 000 ₽'
	},
	GARAGE15: {
		percent: 15,
		minSubtotal: 10000,
		maxDiscount: 3000,
		title: 'Скидка 15% на заказ от 10 000 ₽'
	}
};

const BULK_DISCOUNTS = [
	{ minQuantity: 20, percent: 8 },
	{ minQuantity: 11, percent: 5 }
];

// Адреса используются как демонстрационные пункты AutoHub.
// Они не являются подтверждёнными действующими складами компании.
const TYUMEN_WAREHOUSES = [
	{
		id: 'center',
		name: 'AutoHub — Центральный пункт',
		address: 'г. Тюмень, ул. Республики, 65',
		hours: 'Ежедневно, 09:00–20:00'
	},
	{
		id: 'south',
		name: 'AutoHub — Южный пункт',
		address: 'г. Тюмень, ул. Мельникайте, 137',
		hours: 'Ежедневно, 09:00–20:00'
	},
	{
		id: 'east',
		name: 'AutoHub — Восточный пункт',
		address: 'г. Тюмень, ул. Федюнинского, 43',
		hours: 'Ежедневно, 09:00–20:00'
	}
];

// Условные расстояния в километрах от каждого пункта до районов доставки.
// Это демонстрационная матрица, а не результат построения реального маршрута.
const TYUMEN_DELIVERY_ZONES = [
	{ id: 'center', name: 'Центральный район', distances: { center: 2.4, south: 5.6, east: 8.2 } },
	{ id: 'kalininsky', name: 'Калининский район', distances: { center: 6.8, south: 8.5, east: 10.2 } },
	{ id: 'leninsky', name: 'Ленинский район', distances: { center: 7.6, south: 4.8, east: 8.9 } },
	{ id: 'eastern', name: 'Восточный район', distances: { center: 9.4, south: 8.1, east: 4.3 } },
	{ id: 'mzhk', name: 'МЖК / Южный', distances: { center: 10.5, south: 6.1, east: 7.8 } }
];

function getCartPricing() {
	const items = cartDetailedItems();
	const subtotal = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
	const quantity = items.reduce((sum, item) => sum + item.qty, 0);
	const bulkTier = BULK_DISCOUNTS.find(tier => quantity >= tier.minQuantity) || null;
	const bulkDiscount = bulkTier ? Math.round(subtotal * bulkTier.percent / 100) : 0;
	const afterBulk = Math.max(0, subtotal - bulkDiscount);
	const promo = PROMO_CODES[String(cartPromo || '').toUpperCase()] || null;
	const promoEligible = Boolean(promo && subtotal >= promo.minSubtotal);
	const promoDiscount = promoEligible
		? Math.min(
			Math.round(afterBulk * promo.percent / 100),
			promo.maxDiscount || Number.MAX_SAFE_INTEGER,
			afterBulk
		)
		: 0;

	return {
		subtotal,
		quantity,
		bulkTier,
		bulkDiscount,
		afterBulk,
		promo,
		promoEligible,
		promoDiscount,
		goodsTotal: Math.max(0, afterBulk - promoDiscount)
	};
}

function getCourierQuote(zoneId = 'center') {
	const zone = TYUMEN_DELIVERY_ZONES.find(item => item.id === zoneId) || TYUMEN_DELIVERY_ZONES[0];
	const options = TYUMEN_WAREHOUSES
		.map(warehouse => ({
			warehouse,
			distance: zone.distances[warehouse.id]
		}))
		.sort((a, b) => a.distance - b.distance);
	const nearest = options[0];
	const deliveryCost = Math.round((190 + nearest.distance * 35) / 10) * 10;

	return {
		zone,
		warehouse: nearest.warehouse,
		distance: nearest.distance,
		deliveryCost
	};
}

function getPickupWarehouse(id = 'center') {
	return TYUMEN_WAREHOUSES.find(warehouse => warehouse.id === id) || TYUMEN_WAREHOUSES[0];
}

function promoBreakdownMarkup(pricing) {
	if (!cartPromo) {
		return '';
	}

	if (!pricing.promo || !pricing.promoEligible) {
		return `<div class="promo-note promo-note--warning">Промокод ${escapeHTML(cartPromo)} сохранён, но сейчас не подходит к сумме заказа.</div>`;
	}

	return `<div class="cart-summary__row cart-summary__row--discount">
		<span>Промокод ${escapeHTML(cartPromo)}</span>
		<b>−${money(pricing.promoDiscount)}</b>
	</div>`;
}

function renderCartPage() {
	const root = $('#cart-page-content');
	if (!root) {
		return;
	}

	const items = cartDetailedItems();
	if (!items.length) {
		cartPromo = '';
		writeStore(STORAGE.promo, cartPromo);
		root.innerHTML = `
			<div class="empty-state empty-state--large">
				<div class="empty-state__symbol">${icon('cart')}</div>
				<h2>В корзине пока пусто</h2>
				<p>Добавьте подходящие запчасти из каталога, чтобы продолжить покупку.</p>
				<a class="button button--primary" href="catalog.html">Перейти в каталог ${icon('arrow')}</a>
			</div>
			${cartRecommendations()}
		`;
		return;
	}

	const pricing = getCartPricing();
	root.innerHTML = `
		<div class="cart-layout cart-layout--wireframe">
			<div class="cart-primary">
				<div class="cart-list-head">
					<b>Товары в корзине (${items.length})</b>
					<button type="button" class="text-button" id="clear-cart">Очистить корзину</button>
				</div>

				<div class="cart-list">
					${items.map(({ product, qty }) => `
						<article class="cart-row">
							<a class="cart-row__image" href="product.html?id=${product.id}">
								${image(product.image, product.name)}
							</a>
							<div class="cart-row__info">
								<a href="product.html?id=${product.id}" class="cart-row__name">${escapeHTML(product.name)}</a>
								<span>Артикул: ${escapeHTML(product.sku)} · Производитель: ${escapeHTML(product.brand)}</span>
								<span class="cart-row__unit-price">Цена за шт.: ${money(product.price)}</span>
								<div class="cart-row__controls">
									<span>Количество</span>
									<div class="quantity-control">
										<button type="button" data-cart-minus="${product.id}" aria-label="Уменьшить">−</button>
										<input value="${qty}" readonly aria-label="Количество">
										<button type="button" data-cart-plus="${product.id}" aria-label="Увеличить">+</button>
									</div>
									<button class="text-button text-button--danger" type="button" data-cart-remove="${product.id}">
										${icon('trash')}Удалить
									</button>
								</div>
							</div>
							<div class="cart-row__amount">
								<strong>${money(product.price * qty)}</strong>
								<small>Стоимость</small>
							</div>
						</article>
					`).join('')}
				</div>

				<a class="button button--secondary cart-continue" href="catalog.html">← Продолжить покупки</a>

				<section class="bulk-discount-card">
					<div class="bulk-discount-card__icon">${icon('box')}</div>
					<div>
						<b>Скидка за количество</b>
						<p>От 11 единиц — 5%, от 20 единиц — 8%. Количество считается по всем товарам в корзине.</p>
						${pricing.bulkTier
							? `<span class="bulk-discount-card__active">Применена скидка ${pricing.bulkTier.percent}%: −${money(pricing.bulkDiscount)}</span>`
							: `<span class="bulk-discount-card__hint">До оптовой скидки: ${Math.max(0, 11 - pricing.quantity)} шт.</span>`}
					</div>
				</section>

				<section class="promo-card">
					<div class="promo-card__heading">
						<div>
							<b>Есть промокод?</b>
							<p>Введите код, чтобы применить дополнительную скидку.</p>
						</div>
						${cartPromo ? `<button type="button" class="text-button" id="remove-promo">Удалить код</button>` : ''}
					</div>
					<form id="promo-form" class="promo-form">
						<input name="promo" type="text" autocomplete="off" placeholder="Например, AUTO5" value="${escapeHTML(cartPromo)}" aria-label="Промокод">
						<button class="button button--secondary" type="submit">Применить</button>
					</form>
					${cartPromo && pricing.promoEligible
						? `<p class="promo-note promo-note--success">${escapeHTML(pricing.promo.title)} применён.</p>`
						: cartPromo
							? `<p class="promo-note promo-note--warning">Для этого промокода минимальная сумма товаров — ${money(pricing.promo?.minSubtotal || 0)}.</p>`
							: `<p class="promo-card__examples">Демо-коды: <b>AUTO5</b>, <b>WELCOME10</b>, <b>GARAGE15</b>.</p>`}
				</section>

				<div class="cart-attention">
					<b>Обратите внимание</b>
					<p>Перед оформлением проверьте количество и характеристики выбранных деталей, а также их применимость к вашему автомобилю.</p>
				</div>
			</div>

			<aside class="cart-sidebar">
				<div class="cart-summary">
					<h2>Сумма заказа</h2>
					<div class="cart-summary__row">
						<span>Товары (${pricing.quantity} шт.)</span>
						<b>${money(pricing.subtotal)}</b>
					</div>
					${pricing.bulkDiscount ? `
						<div class="cart-summary__row cart-summary__row--discount">
							<span>Оптовая скидка (${pricing.bulkTier.percent}%)</span>
							<b>−${money(pricing.bulkDiscount)}</b>
						</div>
					` : ''}
					${promoBreakdownMarkup(pricing)}
					<div class="cart-summary__row">
						<span>Доставка</span>
						<span class="muted">Рассчитывается при оформлении</span>
					</div>
					<div class="cart-summary__total">
						<span>Итого без доставки</span>
						<strong>${money(pricing.goodsTotal)}</strong>
					</div>
					<a class="button button--primary button--block" href="checkout.html">Перейти к оформлению</a>
					<small>Стоимость доставки будет рассчитана после выбора способа получения и района Тюмени.</small>
					<div class="cart-summary__help">
						<b>Есть вопросы по заказу?</b>
						<a href="contacts.html">Свяжитесь с нами через страницу контактов.</a>
					</div>
				</div>
				<div class="cart-info-card">
					<b>Пункты самовывоза AutoHub</b>
					<p>В Тюмени предусмотрены три демонстрационных пункта получения заказа. Выбрать удобный можно на следующем шаге.</p>
				</div>
			</aside>
		</div>
		${cartRecommendations(items.map(item => item.id))}
	`;
}

function cartRecommendations(exclude = []) {
	const list = products.filter(p => !exclude.includes(p.id)).slice(0, 4);
	return `<section class="section cart-recommendations"><div class="section-heading section-heading--compact"><div><span class="section-kicker">Вам может понравиться</span><h2>С этими товарами часто покупают</h2></div><a href="catalog.html" class="text-link">Перейти в каталог ${icon('arrow')}</a></div>${renderProductGrid(list, 'product-grid product-grid--recommend')}</section>`;
}
function renderCheckoutPage() {
	const root = $('#checkout-content');
	if (!root) {
		return;
	}

	const items = cartDetailedItems();
	if (!items.length) {
		root.innerHTML = `
			<div class="empty-state">
				<h2>Сначала добавьте товары в корзину</h2>
				<p>После этого можно будет перейти к оформлению заказа.</p>
				<a href="catalog.html" class="button button--primary">Открыть каталог</a>
			</div>
		`;
		return;
	}

	if (!user) {
		root.innerHTML = `
			<div class="checkout-auth">
				<div class="checkout-auth__icon">${icon('lock')}</div>
				<div>
					<h2>Для оформления заказа войдите в аккаунт</h2>
					<p>Авторизация позволит сохранить заказ в истории покупок.</p>
					<button class="button button--primary" type="button" data-auth-open data-auth-redirect="checkout.html">Войти или зарегистрироваться</button>
				</div>
			</div>
		`;
		return;
	}

	const pricing = getCartPricing();
	const pickupOptions = TYUMEN_WAREHOUSES.map(warehouse => `
		<option value="${warehouse.id}">${escapeHTML(warehouse.name)} — ${escapeHTML(warehouse.address)}</option>
	`).join('');
	const zoneOptions = TYUMEN_DELIVERY_ZONES.map(zone => `
		<option value="${zone.id}">${escapeHTML(zone.name)}</option>
	`).join('');

	root.innerHTML = `
		<form id="checkout-form" class="checkout-layout">
			<div class="checkout-form-column">
				<section class="form-card">
					<div class="form-card__heading">
						<span>01</span>
						<div>
							<h2>Контактные данные</h2>
							<p>Информация для связи по заказу.</p>
						</div>
					</div>
					<div class="form-grid">
						<label class="field">
							<span>Имя и фамилия</span>
							<input name="recipient" required value="${escapeHTML(user.name || '')}">
						</label>
						<label class="field">
							<span>Телефон</span>
							<input name="phone" type="tel" inputmode="tel" autocomplete="tel" data-phone-mask required value="${escapeHTML(user.phone || '')}" placeholder="+7 (___) ___-__-__">
						</label>
						<label class="field field--full">
							<span>Электронная почта</span>
							<input name="email" type="email" required value="${escapeHTML(user.email || '')}">
						</label>
					</div>
				</section>

				<section class="form-card">
					<div class="form-card__heading">
						<span>02</span>
						<div>
							<h2>Получение заказа</h2>
							<p>Выберите самовывоз или курьерскую доставку.</p>
						</div>
					</div>

					<div class="radio-cards">
						<label>
							<input type="radio" name="delivery" value="pickup" checked>
							<span>
								<b>Самовывоз</b>
								<small>Бесплатно из одного из трёх пунктов AutoHub в Тюмени.</small>
							</span>
						</label>
						<label>
							<input type="radio" name="delivery" value="courier">
							<span>
								<b>Курьерская доставка</b>
								<small>Стоимость рассчитывается по району и ближайшему пункту отправки.</small>
							</span>
						</label>
					</div>

					<div class="checkout-delivery-fields" id="pickup-fields">
						<label class="field">
							<span>Пункт самовывоза</span>
							<select name="pickupPoint" id="pickup-point">${pickupOptions}</select>
						</label>
						<div class="warehouse-preview" id="pickup-warehouse-preview">
							<b>${escapeHTML(TYUMEN_WAREHOUSES[0].name)}</b>
							<span>${escapeHTML(TYUMEN_WAREHOUSES[0].address)}</span>
							<small>${escapeHTML(TYUMEN_WAREHOUSES[0].hours)} · Самовывоз бесплатно</small>
						</div>
					</div>

					<div class="checkout-delivery-fields" id="courier-fields" hidden>
						<label class="field">
							<span>Район доставки</span>
							<select name="deliveryZone" id="delivery-zone">${zoneOptions}</select>
						</label>
						<label class="field">
							<span>Адрес доставки</span>
							<input name="address" id="delivery-address" placeholder="Улица, дом, квартира">
						</label>
						<div class="courier-quote" id="courier-quote" aria-live="polite"></div>
						<small class="form-note">Расчёт демонстрационный: расстояние определяется по выбранному району, без геокодирования точного адреса.</small>
					</div>
				</section>

				<section class="form-card">
					<div class="form-card__heading">
						<span>03</span>
						<div>
							<h2>Способ оплаты</h2>
							<p>Демонстрационные варианты оплаты.</p>
						</div>
					</div>
					<div class="radio-cards">
						<label>
							<input type="radio" name="payment" value="cash" checked>
							<span><b>При получении</b><small>Оплата при получении заказа.</small></span>
						</label>
						<label>
							<input type="radio" name="payment" value="card">
							<span><b>Банковская карта</b><small>Онлайн-оплата будет подключена отдельно.</small></span>
						</label>
					</div>
				</section>

				<label class="field">
					<span>Комментарий к заказу</span>
					<textarea name="comment" rows="3" placeholder="Дополнительная информация (необязательно)"></textarea>
				</label>
			</div>

			<aside class="order-summary">
				<h2>Состав заказа</h2>
				<div class="order-summary__products">
					${items.map(({ product, qty }) => `
						<div class="summary-product">
							<span>${escapeHTML(product.short)} × ${qty}</span>
							<b>${money(product.price * qty)}</b>
						</div>
					`).join('')}
				</div>
				<div class="order-summary__calculation">
					<div class="cart-summary__row">
						<span>Товары</span>
						<b>${money(pricing.subtotal)}</b>
					</div>
					${pricing.bulkDiscount ? `
						<div class="cart-summary__row cart-summary__row--discount">
							<span>Оптовая скидка (${pricing.bulkTier.percent}%)</span>
							<b>−${money(pricing.bulkDiscount)}</b>
						</div>
					` : ''}
					${promoBreakdownMarkup(pricing)}
					<div class="cart-summary__row">
						<span>Доставка</span>
						<b id="checkout-delivery-cost">Бесплатно</b>
					</div>
				</div>
				<div class="order-summary__total">
					<span>Итого</span>
					<strong id="checkout-total">${money(pricing.goodsTotal)}</strong>
				</div>
				<button class="button button--primary button--block" type="submit">Подтвердить заказ</button>
				<small class="form-note">Заказ будет сохранён только в этом браузере в демонстрационном режиме.</small>
			</aside>
		</form>
	`;

	updateCheckoutDeliveryUI();

	$('#checkout-form')?.addEventListener('change', event => {
		if (event.target.name === 'delivery' || event.target.id === 'delivery-zone') {
			updateCheckoutDeliveryUI();
		}

		if (event.target.id === 'pickup-point') {
			updatePickupWarehousePreview();
		}
	});
}

function updatePickupWarehousePreview() {
	const preview = $('#pickup-warehouse-preview');
	const selected = getPickupWarehouse($('#pickup-point')?.value || 'center');

	if (!preview) {
		return;
	}

	preview.innerHTML = `
		<b>${escapeHTML(selected.name)}</b>
		<span>${escapeHTML(selected.address)}</span>
		<small>${escapeHTML(selected.hours)} · Самовывоз бесплатно</small>
	`;
}

function updateCheckoutDeliveryUI() {
	const form = $('#checkout-form');
	if (!form) {
		return;
	}

	const method = form.querySelector('input[name="delivery"]:checked')?.value || 'pickup';
	const pickupFields = $('#pickup-fields');
	const courierFields = $('#courier-fields');
	const addressInput = $('#delivery-address');

	pickupFields.hidden = method !== 'pickup';
	courierFields.hidden = method !== 'courier';

	if (addressInput) {
		addressInput.required = method === 'courier';
	}

	updatePickupWarehousePreview();
	updateCheckoutSummary();
}

function updateCheckoutSummary() {
	const deliveryCostNode = $('#checkout-delivery-cost');
	const totalNode = $('#checkout-total');
	const quoteNode = $('#courier-quote');
	const method = $('#checkout-form input[name="delivery"]:checked')?.value || 'pickup';
	const pricing = getCartPricing();
	let deliveryCost = 0;

	if (method === 'courier') {
		const quote = getCourierQuote($('#delivery-zone')?.value || 'center');
		deliveryCost = quote.deliveryCost;

		if (quoteNode) {
			quoteNode.innerHTML = `
				<div>
					<span>Ближайший пункт отправки</span>
					<b>${escapeHTML(quote.warehouse.name)}</b>
					<small>${escapeHTML(quote.warehouse.address)}</small>
				</div>
				<div>
					<span>Ориентировочное расстояние</span>
					<b>${quote.distance.toLocaleString('ru-RU', { maximumFractionDigits: 1 })} км</b>
				</div>
				<div class="courier-quote__price">
					<span>Стоимость доставки</span>
					<b>${money(deliveryCost)}</b>
				</div>
			`;
		}
	} else if (quoteNode) {
		quoteNode.innerHTML = '';
	}

	if (deliveryCostNode) {
		deliveryCostNode.textContent = deliveryCost ? money(deliveryCost) : 'Бесплатно';
	}

	if (totalNode) {
		totalNode.textContent = money(pricing.goodsTotal + deliveryCost);
	}
}

function initCartEvents() {
	document.addEventListener('click', event => {
		const plus = event.target.closest('[data-cart-plus]');
		if (plus) {
			changeCartQty(plus.dataset.cartPlus, 1);
			return;
		}

		const minus = event.target.closest('[data-cart-minus]');
		if (minus) {
			changeCartQty(minus.dataset.cartMinus, -1);
			return;
		}

		const remove = event.target.closest('[data-cart-remove]');
		if (remove) {
			removeCartItem(remove.dataset.cartRemove);
			return;
		}

		if (event.target.closest('#clear-cart')) {
			setModal(`
				<div class="modal__header">
					<span class="section-kicker">Корзина</span>
					<h2>Очистить корзину?</h2>
					<p>Все выбранные товары будут удалены из корзины.</p>
				</div>
				<div class="modal__actions">
					<button class="button button--secondary" type="button" data-modal-close>Отмена</button>
					<button class="button button--primary" type="button" data-clear-cart-confirm>Очистить корзину</button>
				</div>
			`);
			return;
		}

		if (event.target.closest('#remove-promo')) {
			cartPromo = '';
			writeStore(STORAGE.promo, cartPromo);
			renderCartPage();
			showToast('Промокод удалён.');
			return;
		}

		if (event.target.closest('[data-clear-cart-confirm]')) {
			cart = [];
			cartPromo = '';
			writeStore(STORAGE.cart, cart);
			writeStore(STORAGE.promo, cartPromo);
			updateCartCounters();
			closeModal();
			renderCartPage();
			showToast('Корзина очищена.');
		}
	});

	document.addEventListener('submit', event => {
		if (event.target.id === 'promo-form') {
			event.preventDefault();
			const formData = new FormData(event.target);
			const code = String(formData.get('promo') || '').trim().toUpperCase();
			const promo = PROMO_CODES[code];
			const subtotal = cartTotal();

			if (!promo) {
				showToast('Такой промокод не найден. Проверьте написание.', 'error');
				return;
			}

			if (subtotal < promo.minSubtotal) {
				showToast(`Для промокода ${code} сумма товаров должна быть не менее ${money(promo.minSubtotal)}.`, 'warning');
				return;
			}

			cartPromo = code;
			writeStore(STORAGE.promo, cartPromo);
			renderCartPage();
			showToast(`Промокод ${code} применён.`);
			return;
		}

		if (event.target.id === 'checkout-form') {
			event.preventDefault();
			const formData = new FormData(event.target);

			if (!formData.get('phone') || phoneDigits(formData.get('phone')).length !== 11) {
				showToast('Введите полный номер телефона в формате РФ.', 'error');
				event.target.elements.phone?.focus();
				return;
			}

			const pricing = getCartPricing();
			const deliveryMethod = formData.get('delivery');
			const courierQuote = deliveryMethod === 'courier'
				? getCourierQuote(formData.get('deliveryZone'))
				: null;
			const pickupPoint = deliveryMethod === 'pickup'
				? getPickupWarehouse(formData.get('pickupPoint'))
				: null;
			const deliveryCost = courierQuote ? courierQuote.deliveryCost : 0;
			const orderTotal = pricing.goodsTotal + deliveryCost;

			if (deliveryMethod === 'courier' && !String(formData.get('address') || '').trim()) {
				showToast('Укажите адрес курьерской доставки.', 'error');
				event.target.elements.address?.focus();
				return;
			}

			const order = {
				number: String(Date.now()).slice(-7),
				date: new Date().toLocaleDateString('ru-RU'),
				status: 'Новый',
				email: user.email,
				recipient: formData.get('recipient'),
				phone: formatRuPhone(formData.get('phone')),
				delivery: deliveryMethod,
				address: deliveryMethod === 'courier' ? formData.get('address') : pickupPoint.address,
				pickupPointId: pickupPoint?.id || '',
				pickupPointName: pickupPoint?.name || '',
				warehouseName: courierQuote?.warehouse.name || pickupPoint?.name || '',
				deliveryZone: courierQuote?.zone.name || '',
				deliveryDistance: courierQuote?.distance || 0,
				deliveryCost,
				payment: formData.get('payment'),
				comment: formData.get('comment'),
				items: cartDetailedItems().map(item => ({ id: item.id, qty: item.qty })),
				subtotal: pricing.subtotal,
				bulkDiscount: pricing.bulkDiscount,
				bulkDiscountPercent: pricing.bulkTier?.percent || 0,
				promoCode: cartPromo,
				promoDiscount: pricing.promoDiscount,
				total: orderTotal
			};

			orders.unshift(order);
			writeStore(STORAGE.orders, orders);
			cart = [];
			cartPromo = '';
			writeStore(STORAGE.cart, cart);
			writeStore(STORAGE.promo, cartPromo);
			updateCartCounters();

			$('#checkout-content').innerHTML = `
				<div class="success-order">
					<div class="success-order__mark">${icon('check')}</div>
					<span class="section-kicker">Заказ оформлен</span>
					<h1>Спасибо за покупку!</h1>
					<p>Ваш демонстрационный заказ №${order.number} сохранён в этом браузере.</p>
					<div class="success-order__details">
						<span>Номер заказа</span><b>${order.number}</b>
						<span>Товары</span><b>${money(order.subtotal)}</b>
						<span>Скидки</span><b>−${money(order.bulkDiscount + order.promoDiscount)}</b>
						<span>Доставка</span><b>${deliveryCost ? money(deliveryCost) : 'Бесплатно'}</b>
						<span>Итого</span><b>${money(order.total)}</b>
						<span>Статус</span><b>Новый</b>
					</div>
					<a class="button button--primary" href="account.html">Перейти в личный кабинет</a>
				</div>
			`;
			showToast('Заказ оформлен.');
		}
	});
}
