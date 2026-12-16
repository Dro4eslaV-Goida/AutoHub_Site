'use strict';
/* AutoHub front-end prototype. All product, stock and order data are demo-only. */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const STORAGE = { cart: 'autohub_cart_v1', user: 'autohub_user_v1', orders: 'autohub_orders_v1', vehicle: 'autohub_vehicle_v1', promo: 'autohub_promo_v1' };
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

// Дополнительные демонстрационные позиции каталога (всего 35 товаров).
products.push(
  {
    id: 'brake-fluid-bf500', name: 'Тормозная жидкость Roadline BF-500', short: 'Тормозная жидкость', sku: 'BF-500', brand: 'Roadline', category: 'brakes',
    price: 740, oldPrice: null, stock: 25, label: '',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85',
    description: 'Тормозная жидкость для обслуживания гидравлической тормозной системы.',
    specs: [['Артикул', 'BF-500'], ['Производитель', 'Roadline'], ['Категория', 'Тормозная система'], ['Объём', '500 мл']],
    fits: ['Toyota Corolla 2018–2021', 'Kia Rio 2017–2020']
  },
  {
    id: 'brake-disc-rd310', name: 'Тормозной диск Rotor RD-310', short: 'Тормозной диск', sku: 'RD-310', brand: 'Rotor', category: 'brakes',
    price: 4190, oldPrice: 4590, stock: 9, label: 'Скидка',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85',
    description: 'Вентилируемый тормозной диск для передней оси.',
    specs: [['Артикул', 'RD-310'], ['Производитель', 'Rotor'], ['Категория', 'Тормозная система'], ['Тип', 'Вентилируемый диск']],
    fits: ['BMW 3 Series 2017–2020', 'Toyota Camry 2019–2022']
  },
  {
    id: 'brake-pad-dt110', name: 'Колодки тормозные DriveTech DT-110', short: 'Тормозные колодки', sku: 'DT-110', brand: 'DriveTech', category: 'brakes',
    price: 2850, oldPrice: null, stock: 16, label: '',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85',
    description: 'Комплект тормозных колодок для ежедневной эксплуатации.',
    specs: [['Артикул', 'DT-110'], ['Производитель', 'DriveTech'], ['Категория', 'Тормозная система'], ['Комплектность', '4 шт.']],
    fits: ['Kia Sportage 2019–2022', 'LADA Vesta 2019–2022']
  },
  {
    id: 'engine-oil-mx5w40', name: 'Моторное масло Motrix 5W-40', short: 'Моторное масло', sku: 'MX-5W40', brand: 'Motrix', category: 'engine',
    price: 3290, oldPrice: null, stock: 18, label: 'Популярное',
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85',
    description: 'Моторное масло для бензиновых и дизельных двигателей, демонстрационная позиция.',
    specs: [['Артикул', 'MX-5W40'], ['Производитель', 'Motrix'], ['Категория', 'Двигатель'], ['Вязкость', '5W-40']],
    fits: ['BMW 3 Series 2017–2020', 'Kia Rio 2017–2020']
  },
  {
    id: 'engine-belt-mt22', name: 'Ремень генератора Motrix MT-22', short: 'Ремень генератора', sku: 'MT-22', brand: 'Motrix', category: 'engine',
    price: 1260, oldPrice: null, stock: 21, label: '',
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85',
    description: 'Приводной ремень для обслуживания навесного оборудования двигателя.',
    specs: [['Артикул', 'MT-22'], ['Производитель', 'Motrix'], ['Категория', 'Двигатель'], ['Тип', 'Ремень приводной']],
    fits: ['Toyota Corolla 2018–2021', 'LADA Granta 2019–2022']
  },
  {
    id: 'engine-mount-em80', name: 'Опора двигателя AutoLine EM-80', short: 'Опора двигателя', sku: 'EM-80', brand: 'AutoLine', category: 'engine',
    price: 2480, oldPrice: null, stock: 7, label: '',
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85',
    description: 'Опора двигателя для снижения вибраций и фиксации силового агрегата.',
    specs: [['Артикул', 'EM-80'], ['Производитель', 'AutoLine'], ['Категория', 'Двигатель'], ['Гарантия', '12 месяцев']],
    fits: ['Kia Sportage 2019–2022']
  },
  {
    id: 'filter-cabin-cf220', name: 'Салонный фильтр AirFlow CF-220', short: 'Салонный фильтр', sku: 'CF-220', brand: 'AirFlow', category: 'filters',
    price: 680, oldPrice: null, stock: 34, label: '',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85',
    description: 'Салонный фильтр для очистки воздуха, поступающего в салон автомобиля.',
    specs: [['Артикул', 'CF-220'], ['Производитель', 'AirFlow'], ['Категория', 'Фильтры'], ['Тип', 'Салонный']],
    fits: ['Toyota Corolla 2018–2021', 'Kia Rio 2017–2020']
  },
  {
    id: 'filter-oil-op620', name: 'Масляный фильтр OilPro OP-620', short: 'Масляный фильтр', sku: 'OP-620', brand: 'OilPro', category: 'filters',
    price: 790, oldPrice: null, stock: 29, label: '',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85',
    description: 'Фильтрующий элемент для регулярного технического обслуживания.',
    specs: [['Артикул', 'OP-620'], ['Производитель', 'OilPro'], ['Категория', 'Фильтры'], ['Тип', 'Масляный']],
    fits: ['BMW 3 Series 2017–2020', 'LADA Vesta 2019–2022']
  },
  {
    id: 'filter-air-af510', name: 'Воздушный фильтр AirFlow AF-510', short: 'Воздушный фильтр', sku: 'AF-510', brand: 'AirFlow', category: 'filters',
    price: 990, oldPrice: 1190, stock: 14, label: 'Скидка',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85',
    description: 'Воздушный фильтр для системы впуска двигателя.',
    specs: [['Артикул', 'AF-510'], ['Производитель', 'AirFlow'], ['Категория', 'Фильтры'], ['Тип', 'Воздушный']],
    fits: ['Toyota Camry 2019–2022', 'Kia Sportage 2019–2022']
  },
  {
    id: 'suspension-link-sl16', name: 'Стойка стабилизатора DriveTech SL-16', short: 'Стойка стабилизатора', sku: 'SL-16', brand: 'DriveTech', category: 'suspension',
    price: 1150, oldPrice: null, stock: 22, label: '',
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85',
    description: 'Элемент подвески для соединения стабилизатора с узлом колеса.',
    specs: [['Артикул', 'SL-16'], ['Производитель', 'DriveTech'], ['Категория', 'Подвеска'], ['Тип', 'Стойка стабилизатора']],
    fits: ['Kia Rio 2017–2020', 'LADA Vesta 2019–2022']
  },
  {
    id: 'suspension-bearing-ab90', name: 'Опорный подшипник AutoLine AB-90', short: 'Опорный подшипник', sku: 'AB-90', brand: 'AutoLine', category: 'suspension',
    price: 1680, oldPrice: null, stock: 13, label: '',
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85',
    description: 'Подшипник опоры стойки передней подвески.',
    specs: [['Артикул', 'AB-90'], ['Производитель', 'AutoLine'], ['Категория', 'Подвеска'], ['Гарантия', '12 месяцев']],
    fits: ['Toyota Corolla 2018–2021', 'BMW 3 Series 2017–2020']
  },
  {
    id: 'suspension-spring-sp44', name: 'Пружина подвески SpringPro SP-44', short: 'Пружина подвески', sku: 'SP-44', brand: 'SpringPro', category: 'suspension',
    price: 3120, oldPrice: null, stock: 6, label: '',
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85',
    description: 'Пружина подвески для восстановления штатной высоты автомобиля.',
    specs: [['Артикул', 'SP-44'], ['Производитель', 'SpringPro'], ['Категория', 'Подвеска'], ['Тип', 'Пружина']],
    fits: ['Kia Sportage 2019–2022']
  },
  {
    id: 'suspension-arm-ca30', name: 'Рычаг подвески AutoLine CA-30', short: 'Рычаг подвески', sku: 'CA-30', brand: 'AutoLine', category: 'suspension',
    price: 3890, oldPrice: 4190, stock: 0, label: 'Под заказ',
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85',
    description: 'Рычаг подвески в сборе с шаровой опорой, демонстрационная позиция.',
    specs: [['Артикул', 'CA-30'], ['Производитель', 'AutoLine'], ['Категория', 'Подвеска'], ['Наличие', 'Под заказ']],
    fits: ['Toyota Camry 2019–2022']
  },
  {
    id: 'electrics-sensor-es12', name: 'Датчик ABS SensorPro ES-12', short: 'Датчик ABS', sku: 'ES-12', brand: 'SensorPro', category: 'electrics',
    price: 1390, oldPrice: null, stock: 17, label: '',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964a9d7?auto=format&fit=crop&w=900&q=85',
    description: 'Датчик скорости вращения колеса для системы ABS.',
    specs: [['Артикул', 'ES-12'], ['Производитель', 'SensorPro'], ['Категория', 'Электрика'], ['Тип', 'Датчик ABS']],
    fits: ['BMW 3 Series 2017–2020', 'Kia Sportage 2019–2022']
  },
  {
    id: 'electrics-coil-ic70', name: 'Катушка зажигания SparkPro IC-70', short: 'Катушка зажигания', sku: 'IC-70', brand: 'SparkPro', category: 'electrics',
    price: 2140, oldPrice: null, stock: 12, label: '',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964a9d7?auto=format&fit=crop&w=900&q=85',
    description: 'Катушка зажигания для бензинового двигателя.',
    specs: [['Артикул', 'IC-70'], ['Производитель', 'SparkPro'], ['Категория', 'Электрика'], ['Тип', 'Катушка']],
    fits: ['Toyota Corolla 2018–2021', 'LADA Granta 2019–2022']
  },
  {
    id: 'electrics-battery-bt60', name: 'Аккумулятор VoltMax BT-60', short: 'Аккумулятор', sku: 'BT-60', brand: 'VoltMax', category: 'electrics',
    price: 8490, oldPrice: null, stock: 5, label: 'Мало осталось',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964a9d7?auto=format&fit=crop&w=900&q=85',
    description: 'Автомобильный аккумулятор для легковых автомобилей.',
    specs: [['Артикул', 'BT-60'], ['Производитель', 'VoltMax'], ['Категория', 'Электрика'], ['Ёмкость', '60 А·ч']],
    fits: ['Toyota Corolla 2018–2021', 'Kia Rio 2017–2020']
  },
  {
    id: 'electrics-alternator-alt90', name: 'Генератор VoltMax ALT-90', short: 'Генератор', sku: 'ALT-90', brand: 'VoltMax', category: 'electrics',
    price: 12800, oldPrice: null, stock: 0, label: 'Под заказ',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964a9d7?auto=format&fit=crop&w=900&q=85',
    description: 'Генератор для системы электроснабжения автомобиля.',
    specs: [['Артикул', 'ALT-90'], ['Производитель', 'VoltMax'], ['Категория', 'Электрика'], ['Наличие', 'Под заказ']],
    fits: ['BMW 3 Series 2017–2020']
  },
  {
    id: 'other-wipers-wp700', name: 'Щётки стеклоочистителя ClearView WP-700', short: 'Щётки стеклоочистителя', sku: 'WP-700', brand: 'ClearView', category: 'other',
    price: 1290, oldPrice: null, stock: 31, label: '',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85',
    description: 'Комплект бескаркасных щёток стеклоочистителя.',
    specs: [['Артикул', 'WP-700'], ['Производитель', 'ClearView'], ['Категория', 'Прочие детали'], ['Комплектность', '2 шт.']],
    fits: ['Toyota Camry 2019–2022', 'Kia Sportage 2019–2022']
  },
  {
    id: 'other-bearing-wh45', name: 'Ступичный подшипник Rotor WH-45', short: 'Ступичный подшипник', sku: 'WH-45', brand: 'Rotor', category: 'other',
    price: 2760, oldPrice: null, stock: 10, label: '',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85',
    description: 'Подшипник ступицы колеса для ремонтного обслуживания.',
    specs: [['Артикул', 'WH-45'], ['Производитель', 'Rotor'], ['Категория', 'Прочие детали'], ['Гарантия', '12 месяцев']],
    fits: ['Toyota Corolla 2018–2021', 'LADA Vesta 2019–2022']
  },
  {
    id: 'other-washer-pump-wp12', name: 'Насос омывателя ClearView WP-12', short: 'Насос омывателя', sku: 'WP-12', brand: 'ClearView', category: 'other',
    price: 890, oldPrice: null, stock: 20, label: '',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85',
    description: 'Электрический насос системы омывания стёкол.',
    specs: [['Артикул', 'WP-12'], ['Производитель', 'ClearView'], ['Категория', 'Прочие детали'], ['Тип', 'Насос']],
    fits: ['Kia Rio 2017–2020', 'LADA Granta 2019–2022']
  },
  {
    id: 'other-mirror-mr22', name: 'Зеркальный элемент AutoLine MR-22', short: 'Зеркальный элемент', sku: 'MR-22', brand: 'AutoLine', category: 'other',
    price: 1580, oldPrice: null, stock: 4, label: 'Мало осталось',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85',
    description: 'Зеркальный элемент бокового зеркала заднего вида.',
    specs: [['Артикул', 'MR-22'], ['Производитель', 'AutoLine'], ['Категория', 'Прочие детали'], ['Тип', 'Зеркальный элемент']],
    fits: ['BMW 3 Series 2017–2020']
  },
  {
    id: 'engine-thermostat-th82', name: 'Термостат Motrix TH-82', short: 'Термостат', sku: 'TH-82', brand: 'Motrix', category: 'engine',
    price: 1370, oldPrice: null, stock: 19, label: '',
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85',
    description: 'Термостат системы охлаждения двигателя.',
    specs: [['Артикул', 'TH-82'], ['Производитель', 'Motrix'], ['Категория', 'Двигатель'], ['Температура открытия', '82 °C']],
    fits: ['Toyota Camry 2019–2022', 'Kia Sportage 2019–2022']
  },
  {
    id: 'engine-pump-wp44', name: 'Водяной насос Motrix WP-44', short: 'Водяной насос', sku: 'WP-44', brand: 'Motrix', category: 'engine',
    price: 3640, oldPrice: null, stock: 8, label: '',
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85',
    description: 'Насос системы охлаждения для циркуляции охлаждающей жидкости.',
    specs: [['Артикул', 'WP-44'], ['Производитель', 'Motrix'], ['Категория', 'Двигатель'], ['Тип', 'Водяной насос']],
    fits: ['BMW 3 Series 2017–2020']
  },
  {
    id: 'filters-fuel-ff18', name: 'Топливный фильтр PartCore FF-18', short: 'Топливный фильтр', sku: 'FF-18', brand: 'PartCore', category: 'filters',
    price: 1120, oldPrice: null, stock: 22, label: '',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85',
    description: 'Фильтр тонкой очистки топлива.',
    specs: [['Артикул', 'FF-18'], ['Производитель', 'PartCore'], ['Категория', 'Фильтры'], ['Тип', 'Топливный']],
    fits: ['Toyota Corolla 2018–2021', 'LADA Vesta 2019–2022']
  },
  {
    id: 'suspension-bushing-bu30', name: 'Сайлентблок AutoLine BU-30', short: 'Сайлентблок', sku: 'BU-30', brand: 'AutoLine', category: 'suspension',
    price: 540, oldPrice: null, stock: 40, label: '',
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85',
    description: 'Резинометаллический шарнир для элементов подвески.',
    specs: [['Артикул', 'BU-30'], ['Производитель', 'AutoLine'], ['Категория', 'Подвеска'], ['Тип', 'Сайлентблок']],
    fits: ['Kia Rio 2017–2020', 'LADA Granta 2019–2022']
  },
  {
    id: 'suspension-ball-joint-bj16', name: 'Шаровая опора DriveTech BJ-16', short: 'Шаровая опора', sku: 'BJ-16', brand: 'DriveTech', category: 'suspension',
    price: 1240, oldPrice: null, stock: 15, label: '',
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85',
    description: 'Шаровая опора для передней подвески.',
    specs: [['Артикул', 'BJ-16'], ['Производитель', 'DriveTech'], ['Категория', 'Подвеска'], ['Тип', 'Шаровая опора']],
    fits: ['Toyota Corolla 2018–2021', 'Toyota Camry 2019–2022']
  },
  {
    id: 'electrics-lamp-h7', name: 'Лампа головного света LightWay H7', short: 'Лампа H7', sku: 'H7-55W', brand: 'LightWay', category: 'electrics',
    price: 490, oldPrice: null, stock: 50, label: '',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964a9d7?auto=format&fit=crop&w=900&q=85',
    description: 'Галогенная лампа для автомобильной оптики.',
    specs: [['Артикул', 'H7-55W'], ['Производитель', 'LightWay'], ['Категория', 'Электрика'], ['Мощность', '55 Вт']],
    fits: ['Toyota Corolla 2018–2021', 'Kia Rio 2017–2020']
  },

);

const categories = [
    { id: 'brakes', name: 'Тормозная система', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85', description: 'Колодки, диски и компоненты тормозной системы.' },
    { id: 'engine', name: 'Двигатель', image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85', description: 'Ремни, детали и комплектующие двигателя.' },
    { id: 'filters', name: 'Фильтры', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85', description: 'Масляные, воздушные и другие фильтры.' },
    { id: 'suspension', name: 'Подвеска', image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85', description: 'Амортизаторы и элементы ходовой части.' },
    { id: 'electrics', name: 'Электрика', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85', description: 'Свечи, датчики и электрические компоненты.' },
    { id: 'other', name: 'Прочие детали', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85', description: 'Дополнительные детали и аксессуары.' }
];
const vehicleCatalog = {
    "Toyota": {
        "Corolla (E120)": { years: ['2000', '2001', '2002', '2003', '2004', '2005', '2006', '2007'], mods: ["1.4 бензин", "1.6 бензин", "1.8 бензин", "2.0 дизель"] },
        "Camry (XV40)": { years: ['2006', '2007', '2008', '2009', '2010', '2011'], mods: ["2.4 бензин", "3.5 V6 бензин", "2.0 бензин"] }
    },
    "BMW": {
        "3 серия (E90)": { years: ['2005', '2006', '2007', '2008', '2009', '2010', '2011', '2012'], mods: ["318i 2.0 бензин", "320i 2.0 бензин", "320d 2.0 дизель", "325i 2.5 бензин"] },
        "5 серия (F10)": { years: ['2010', '2011', '2012', '2013', '2014', '2015', '2016', '2017'], mods: ["520i 2.0 бензин", "528i 2.0 бензин", "530d 3.0 дизель", "535i 3.0 бензин"] }
    },
    "Kia": {
        "Rio (QB)": { years: ['2011', '2012', '2013', '2014', '2015', '2016', '2017'], mods: ["1.4 MPI бензин", "1.6 MPI бензин", "1.4 дизель"] },
        "Sportage (QL)": { years: ['2015', '2016', '2017', '2018', '2019', '2020', '2021'], mods: ["2.0 MPI бензин", "2.0 CRDi дизель", "2.4 GDI бензин", "1.6 T-GDI бензин"] }
    },
    "LADA": {
        "Granta (2190)": { years: ['2011', '2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'], mods: ["1.6 8V 87 л.с.", "1.6 8V 90 л.с.", "1.6 16V 106 л.с."] },
        "Vesta (GFL)": { years: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'], mods: ["1.6 16V 106 л.с.", "1.8 16V 122 л.с.", "1.6 EVO бензин"] }
    },
    "Hyundai": {
        "Solaris (RB)": { years: ['2010', '2011', '2012', '2013', '2014', '2015', '2016', '2017'], mods: ["1.4 MPI бензин", "1.6 MPI бензин", "1.4 CRDi дизель"] },
        "Creta (GS)": { years: ['2016', '2017', '2018', '2019', '2020', '2021'], mods: ["1.6 MPI бензин", "2.0 MPI бензин", "1.6 CRDi дизель"] }
    },
    "Volkswagen": {
        "Polo (5G)": { years: ['2010', '2011', '2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020'], mods: ["1.6 MPI 90 л.с.", "1.6 MPI 110 л.с.", "1.4 TSI бензин", "1.2 TSI бензин"] },
        "Tiguan (5N)": { years: ['2007', '2008', '2009', '2010', '2011', '2012', '2013', '2014', '2015', '2016'], mods: ["1.4 TSI бензин", "2.0 TSI бензин", "2.0 TDI дизель"] }
    },
    "Renault": {
        "Logan (L90)": { years: ['2004', '2005', '2006', '2007', '2008', '2009', '2010', '2011', '2012', '2013', '2014', '2015'], mods: ["1.4 бензин", "1.6 8V бензин", "1.6 16V бензин", "1.5 dCi дизель"] },
        "Duster (HS)": { years: ['2010', '2011', '2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021'], mods: ["1.6 бензин", "2.0 бензин", "1.5 dCi дизель"] }
    },
    "Nissan": {
        "Qashqai (J10)": { years: ['2006', '2007', '2008', '2009', '2010', '2011', '2012', '2013'], mods: ["1.6 бензин", "2.0 бензин", "1.5 dCi дизель", "2.0 dCi дизель"] },
        "X-Trail (T31)": { years: ['2007', '2008', '2009', '2010', '2011', '2012', '2013', '2014'], mods: ["2.0 бензин", "2.5 бензин", "2.0 dCi дизель"] }
    },
    "Mercedes-Benz": {
        "C-класс (W204)": { years: ['2007', '2008', '2009', '2010', '2011', '2012', '2013', '2014'], mods: ["C180 1.8 бензин", "C200 1.8 бензин", "C220 CDI дизель", "C250 1.8 бензин"] },
        "E-класс (W212)": { years: ['2009', '2010', '2011', '2012', '2013', '2014', '2015', '2016'], mods: ["E200 2.0 бензин", "E250 2.0 бензин", "E220 CDI дизель", "E350 3.5 бензин"] }
    },
    "Skoda": {
        "Octavia (A5)": { years: ['2004', '2005', '2006', '2007', '2008', '2009', '2010', '2011', '2012', '2013'], mods: ["1.6 MPI бензин", "1.8 TSI бензин", "1.4 TSI бензин", "1.9 TDI дизель"] },
        "Rapid (NH)": { years: ['2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020'], mods: ["1.6 MPI 90 л.с.", "1.6 MPI 110 л.с.", "1.4 TSI бензин"] }
    },
    "Mazda": {
        "Mazda 3 (BL)": { years: ['2009', '2010', '2011', '2012', '2013'], mods: ["1.6 бензин", "2.0 бензин", "2.2 дизель"] },
        "CX-5 (KE)": { years: ['2011', '2012', '2013', '2014', '2015', '2016', '2017'], mods: ["2.0 SkyActiv бензин", "2.5 SkyActiv бензин", "2.2 дизель"] }
    },
    "Honda": {
        "Civic (8 поколение)": { years: ['2005', '2006', '2007', '2008', '2009', '2010', '2011'], mods: ["1.4 i-VTEC бензин", "1.8 i-VTEC бензин", "2.0 Type R бензин"] },
        "CR-V (III поколение)": { years: ['2006', '2007', '2008', '2009', '2010', '2011', '2012'], mods: ["2.0 i-VTEC бензин", "2.4 i-VTEC бензин", "2.2 i-CTDi дизель"] }
    },
    "Ford": {
        "Focus (II)": { years: ['2004', '2005', '2006', '2007', '2008', '2009', '2010', '2011'], mods: ["1.6 бензин", "1.8 бензин", "2.0 бензин", "1.8 TDCi дизель"] },
        "Kuga (II)": { years: ['2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019'], mods: ["1.6 EcoBoost бензин", "2.5 бензин", "2.0 TDCi дизель"] }
    },
    "Mitsubishi": {
        "Lancer (X)": { years: ['2007', '2008', '2009', '2010', '2011', '2012', '2013', '2014', '2015', '2016', '2017'], mods: ["1.5 бензин", "1.6 бензин", "1.8 бензин", "2.0 бензин"] },
        "Outlander (III)": { years: ['2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021'], mods: ["2.0 бензин", "2.4 бензин", "3.0 V6 бензин"] }
    },
    "Audi": {
        "A4 (B8)": { years: ['2007', '2008', '2009', '2010', '2011', '2012', '2013', '2014', '2015'], mods: ["1.8 TFSI бензин", "2.0 TFSI бензин", "2.0 TDI дизель", "3.0 TDI дизель"] },
        "Q5 (8R)": { years: ['2008', '2009', '2010', '2011', '2012', '2013', '2014', '2015', '2016', '2017'], mods: ["2.0 TFSI бензин", "3.0 TFSI бензин", "2.0 TDI дизель"] }
    }
};
const categoryImages = {
    brakes: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85',
    engine: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85',
    filters: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85',
    suspension: 'https://images.unsplash.com/photo-1492144534655-ae79c964a9d7?auto=format&fit=crop&w=900&q=85',
    electrics: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85',
    other: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85'
};
products.forEach(product => {
    product.image = categoryImages[product.category] || product.image;
});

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
let cartPromo = readStore(STORAGE.promo, '');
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
function productCard(product) {
    const badge = product.label
        ? `<span class="product-badge">${escapeHTML(product.label)}</span>`
        : '';
    const oldPrice = product.oldPrice
        ? `<del>${money(product.oldPrice)}</del>`
        : '';
    const stockText = product.stock > 0 ? 'В наличии' : 'Нет в наличии';

    return `
        <article class="product-card" data-product-card data-id="${product.id}">
            <a class="product-card__image" href="product.html?id=${product.id}">
                ${badge}
                ${image(product.image, product.name)}
            </a>
            <div class="product-card__body">
                <span class="product-card__sku">Артикул: ${escapeHTML(product.sku)}</span>
                <h3><a href="product.html?id=${product.id}">${escapeHTML(product.name)}</a></h3>
                <div class="stock ${product.stock > 0 ? 'stock--yes' : 'stock--no'}">
                    <span></span>${stockText}
                </div>
                <div class="product-card__bottom">
                    <div class="product-card__price">
                        <strong>${money(product.price)}</strong>
                        ${oldPrice}
                    </div>
                    <button
                        class="button button--small button--primary"
                        type="button"
                        data-add-to-cart="${product.id}"
                        ${product.stock > 0 ? '' : 'disabled'}
                    >
                        ${icon('cart')}В корзину
                    </button>
                </div>
            </div>
        </article>
    `;
}

function renderProductGrid(list, className = 'product-grid') {
    if (!list.length) {
        return `
            <div class="empty-state">
                <div class="empty-state__symbol">${icon('search')}</div>
                <h3>Ничего не найдено</h3>
                <p>Попробуйте изменить запрос или параметры фильтрации.</p>
                <a class="button button--primary" href="catalog.html">Сбросить фильтры</a>
            </div>
        `;
    }

    return `<div class="${className}">${list.map(productCard).join('')}</div>`;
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
function updateHeaderUI() {
    const authSlot = $('#header-auth-slot');

    if (authSlot) {
        authSlot.innerHTML = user
            ? `<a class="header-action" href="account.html">${icon('user')}<span>Кабинет</span></a>`
            : `<button class="header-action" type="button" data-auth-open>${icon('user')}<span>Войти</span></button>`;
    }

    updateCartCounters();
}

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
    <div class="account-order-detail">
        <div class="account-order-detail__summary">
            <div><small>Дата</small><b>${escapeHTML(o.date)}</b></div>
            <div><small>Статус</small><span class="order-status">${escapeHTML(o.status)}</span></div>
            <div><small>Итоговая сумма</small><b>${money(o.total)}</b></div>
        </div>
        <h3>Состав заказа</h3>
        ${rows}
        <div class="order-history-calculation">
            <div><span>Товары</span><b>${money(o.subtotal ?? o.total)}</b></div>
            ${o.bulkDiscount ? `<div><span>Оптовая скидка</span><b>−${money(o.bulkDiscount)}</b></div>` : ''}
            ${o.promoDiscount ? `<div><span>Промокод ${escapeHTML(o.promoCode || '')}</span><b>−${money(o.promoDiscount)}</b></div>` : ''}
            <div><span>Доставка</span><b>${o.deliveryCost ? money(o.deliveryCost) : 'Бесплатно'}</b></div>
        </div>
        <div class="account-order-detail__total"><span>Итого</span><b>${money(o.total)}</b></div>
        <h3>Получатель</h3>
        <p>${escapeHTML(o.recipient || '')} · ${escapeHTML(o.phone || '')} · ${escapeHTML(o.email || '')}</p>
        <h3>Получение и оплата</h3>
        <p>${o.delivery === 'courier' ? 'Курьерская доставка' : 'Самовывоз'} · ${o.payment === 'card' ? 'Банковская карта' : 'При получении'} · ${escapeHTML(o.address || '')}</p>
        ${o.warehouseName ? `<p class="form-note">Пункт отправки / получения: ${escapeHTML(o.warehouseName)}</p>` : ''}
    </div>`;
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
function initStaticProductPage() {
    const id = new URLSearchParams(location.search).get('id') || products[0].id;
    const product = products.find(item => item.id === id) || products[0];
    const category = categories.find(item => item.id === product.category);

    $('#product-breadcrumb-name').textContent = product.short;
    $('#product-category-link').textContent = category?.name || 'Запчасти';
    $('#product-category-link').href = `catalog.html?category=${product.category}`;
    $('#product-sku').textContent = `Артикул ${product.sku}`;
    $('#product-name').textContent = product.name;
    $('#product-brand').textContent = product.brand;
    $('#product-code').textContent = product.sku;
    $('#product-description').textContent = product.description;
    $('#detail-tab-sku').textContent = `Артикул: ${product.sku}`;
    $('#product-main-image').innerHTML = image(product.image, product.name, 'product-detail__main-photo');
    $('#product-thumbs').innerHTML = [product.image, product.image, product.image]
        .map((src, index) => `<button type="button" class="${index === 0 ? 'is-active' : ''}" data-gallery-thumb="${src}" aria-label="Изображение ${index + 1}">${image(src, `${product.name} — изображение ${index + 1}`)}</button>`)
        .join('');
    $('#product-compact-specs').innerHTML = product.specs.slice(0, 4)
        .map(row => `<div class="product-spec-preview__row"><span>${escapeHTML(row[0])}</span><b>${escapeHTML(row[1])}</b></div>`)
        .join('');

    const stock = $('#product-stock');
    stock.innerHTML = `<span class="stock ${product.stock ? 'stock--yes' : 'stock--no'}"><span></span>${product.stock ? 'В наличии' : 'Нет в наличии'}</span><span class="product-stock-line__count">${product.stock ? `Остаток: ${product.stock} шт.` : 'Можно уточнить поступление'}</span>`;
    $('#product-price').textContent = money(product.price);
    const oldPrice = $('#product-old-price');
    oldPrice.hidden = !product.oldPrice;
    oldPrice.textContent = product.oldPrice ? money(product.oldPrice) : '';

    const quantity = $('#product-qty');
    quantity.max = Math.max(1, product.stock);
    quantity.value = 1;

    const addButton = $('#product-add-button');
    addButton.dataset.addToCart = product.id;
    addButton.disabled = product.stock <= 0;

    $('#product-related-link').href = `catalog.html?category=${product.category}`;
    $('#product-related-grid').innerHTML = renderProductGrid(
        products.filter(item => item.category === product.category && item.id !== product.id).slice(0, 4),
        'product-grid product-grid--recommend'
    );

    initProductTabs(product);
}

function renderPage() {
    const page = document.body.dataset.page || 'home';
    const currentFile = location.pathname.split('/').pop() || 'index.html';
    const navFile = currentFile === 'product.html' ? 'catalog.html' : currentFile;

    updateHeaderUI();

    $$('.nav-link').forEach(link => {
        link.classList.toggle('is-active', link.getAttribute('href') === navFile);
    });

    if (page === 'home') {
        const homeGrid = $('#home-product-grid');
        if (homeGrid) {
            homeGrid.innerHTML = renderProductGrid(products.slice(0, 4), 'product-grid product-grid--home');
        }
    }

    if (page === 'catalog') {
        initCatalog();
    }

    if (page === 'vehicle' || page === 'home') {
        initVehicleForms();
    }

    if (page === 'product') {
        initStaticProductPage();
    }

    if (page === 'cart') {
        renderCartPage();
    }

    if (page === 'checkout') {
        renderCheckoutPage();
    }

    if (page === 'account') {
        renderAccountPage();
    }

    if (page === 'admin') {
        renderAdminPage();
    }

    initPhoneMasks(document);
}

function initCatalog() {
    const categoryInputs = $$('[data-filter-category]');
    const brandRoot = $('#brand-filters');
    const minInput = $('#price-min');
    const maxInput = $('#price-max');
    const stockInput = $('#filter-stock');
    const preorderInput = $('#filter-preorder');
    const sortSelect = $('#sort-products');
    const params = new URLSearchParams(location.search);
    const pageSize = 12;
    let currentPage = 1;
    let filteredProducts = [...products];

    if (params.get('q') && $('#search-input')) {
        $('#search-input').value = params.get('q');
    }

    const brands = [...new Set(products.map(product => product.brand))].sort((a, b) => a.localeCompare(b, 'ru'));
    brandRoot.innerHTML = brands.map(brand => `
        <label class="filter-check">
            <input type="checkbox" data-filter-brand value="${escapeHTML(brand)}">
            <span>${escapeHTML(brand)}</span>
        </label>
    `).join('');

    if (params.get('category')) {
        categoryInputs.forEach(input => {
            input.checked = input.value === params.get('category');
        });
    }

    function renderPagination(totalItems) {
        const root = $('#catalog-pagination');
        const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

        if (currentPage > totalPages) {
            currentPage = totalPages;
        }

        if (totalPages <= 1) {
            root.innerHTML = '';
            return;
        }

        const buttons = [];
        buttons.push(`
            <button type="button" data-catalog-page="${Math.max(1, currentPage - 1)}" aria-label="Предыдущая страница" ${currentPage === 1 ? 'disabled class="is-disabled"' : ''}>‹</button>
        `);

        for (let pageNumber = 1; pageNumber <= totalPages; pageNumber += 1) {
            buttons.push(`
                <button type="button" data-catalog-page="${pageNumber}" class="${pageNumber === currentPage ? 'is-active' : ''}" aria-current="${pageNumber === currentPage ? 'page' : 'false'}">${pageNumber}</button>
            `);
        }

        buttons.push(`
            <button type="button" data-catalog-page="${Math.min(totalPages, currentPage + 1)}" aria-label="Следующая страница" ${currentPage === totalPages ? 'disabled class="is-disabled"' : ''}>›</button>
        `);

        root.innerHTML = buttons.join('');
    }

    function apply() {
        const brandInputs = $$('[data-filter-brand]');
        const selectedCategories = categoryInputs.filter(input => input.checked).map(input => input.value);
        const selectedBrands = brandInputs.filter(input => input.checked).map(input => input.value);
        const min = Number(minInput.value) || 0;
        const max = Number(maxInput.value) || Infinity;
        const onlyStock = stockInput.checked;
        const onlyPreorder = preorderInput.checked;
        const query = (params.get('q') || '').toLowerCase();

        let list = [...products];

        if (selectedCategories.length) {
            list = list.filter(product => selectedCategories.includes(product.category));
        }

        if (selectedBrands.length) {
            list = list.filter(product => selectedBrands.includes(product.brand));
        }

        list = list.filter(product => product.price >= min && product.price <= max);

        if (onlyStock && !onlyPreorder) {
            list = list.filter(product => product.stock > 0);
        }

        if (onlyPreorder && !onlyStock) {
            list = list.filter(product => product.stock === 0);
        }

        if (query) {
            list = list.filter(product => {
                const searchable = [product.name, product.sku, product.brand].join(' ').toLowerCase();
                return searchable.includes(query);
            });
        }

        if (sortSelect.value === 'price-asc') {
            list.sort((a, b) => a.price - b.price);
        } else if (sortSelect.value === 'price-desc') {
            list.sort((a, b) => b.price - a.price);
        } else if (sortSelect.value === 'name') {
            list.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
        }

        filteredProducts = list;
        const selectedTitle = selectedCategories.length === 1
            ? categories.find(category => category.id === selectedCategories[0])?.name
            : null;
        const title = selectedTitle || (query ? `Результаты поиска: «${params.get('q')}»` : 'Все товары');

        $('#catalog-title').textContent = title;
        $('#catalog-count').textContent = `Найдено товаров: ${list.length}`;
        $('#catalog-total-label').textContent = `${products.length} демонстрационных товаров`;

        const start = (currentPage - 1) * pageSize;
        const pageProducts = list.slice(start, start + pageSize);
        $('#catalog-grid').innerHTML = renderProductGrid(pageProducts, 'product-grid product-grid--catalog');
        renderPagination(list.length);

        const chips = [
            ...selectedCategories.map(id => categories.find(category => category.id === id)?.name),
            ...selectedBrands
        ].filter(Boolean);

        if (min) chips.push(`от ${money(min)}`);
        if (Number.isFinite(max)) chips.push(`до ${money(max)}`);
        if (onlyStock) chips.push('В наличии');
        if (onlyPreorder) chips.push('Под заказ');

        $('#active-filters').innerHTML = chips.length
            ? chips.map(label => `<span class="active-filter-chip">${escapeHTML(label)}</span>`).join('')
            : '';
    }

    $('#apply-filters')?.addEventListener('click', () => {
        currentPage = 1;
        apply();
    });

    [minInput, maxInput, stockInput, preorderInput].forEach(input => {
        input?.addEventListener('change', () => {
            currentPage = 1;
            apply();
        });
    });

    categoryInputs.forEach(input => input.addEventListener('change', () => {
        currentPage = 1;
        apply();
    }));

    brandRoot.addEventListener('change', () => {
        currentPage = 1;
        apply();
    });

    sortSelect?.addEventListener('change', () => {
        currentPage = 1;
        apply();
    });

    $('#catalog-pagination')?.addEventListener('click', event => {
        const button = event.target.closest('[data-catalog-page]');
        if (!button || button.disabled) return;

        currentPage = Number(button.dataset.catalogPage);
        apply();
        $('#catalog-results').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    $('#reset-filters')?.addEventListener('click', () => {
        categoryInputs.forEach(input => input.checked = false);
        $$('[data-filter-brand]').forEach(input => input.checked = false);
        minInput.value = '';
        maxInput.value = '';
        stockInput.checked = false;
        preorderInput.checked = false;
        params.delete('q');
        params.delete('category');
        history.replaceState({}, '', location.pathname);
        currentPage = 1;
        if ($('#search-input')) $('#search-input').value = '';
        apply();
    });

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
        const brand = form.elements.brand;
        const model = form.elements.model;
        const year = form.elements.year;
        const modification = form.elements.modification;
        const submit = form.querySelector('button[type="submit"]');
        const note = form.querySelector('[data-vehicle-note]');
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
        if (selectedVehicle && !brand.value) {
            brand.value = selectedVehicle.brand;
        }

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
function initProductTabs(product) {
    const content = $('#detail-tab-content');

    function showTab(tabName) {
        $$('[data-tab]').forEach(button => {
            const active = button.dataset.tab === tabName;
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-selected', String(active));
        });

        if (tabName === 'description') {
            content.innerHTML = `
                <div class="product-description-content">
                    <h3>Описание ${escapeHTML(product.name)}</h3>
                    <p>${escapeHTML(product.description)}</p>
                    <p>Перед покупкой рекомендуется сверить артикул и применимость по каталогу производителя.</p>
                </div>
            `;
        }

        if (tabName === 'specs') {
            content.innerHTML = `
                <div class="product-spec-table">
                    ${product.specs.map((row, index) => `
                        <div class="product-spec-table__row ${index % 2 ? 'is-alt' : ''}">
                            <span>${escapeHTML(row[0])}</span>
                            <b>${escapeHTML(row[1])}</b>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        if (tabName === 'compatibility') {
            content.innerHTML = `
                <div class="product-compatibility-content">
                    <h3>Совместимые автомобили</h3>
                    <p>Демонстрационные данные применимости для выбранной детали.</p>
                    <ul class="check-list">
                        ${product.fits.map(item => `<li>${escapeHTML(item)}</li>`).join('')}
                    </ul>
                    <small class="form-note">Окончательную совместимость необходимо подтвердить по VIN или официальному каталогу производителя.</small>
                </div>
            `;
        }
    }

    $$('[data-tab]').forEach(button => {
        button.addEventListener('click', () => showTab(button.dataset.tab));
    });

    $$('#product-thumbs [data-gallery-thumb]').forEach(button => {
        button.addEventListener('click', () => {
            $$('#product-thumbs [data-gallery-thumb]').forEach(item => {
                item.classList.toggle('is-active', item === button);
            });

            const mainImage = $('.product-detail__main-photo');
            if (mainImage) {
                mainImage.src = button.dataset.galleryThumb;
            }
        });
    });

    showTab('description');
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
    if (e.target.closest('#filters-toggle')) {
        document.body.classList.add('filters-open');
        const backdrop = document.getElementById('filters-backdrop');
        if (backdrop) backdrop.hidden = false;
        document.getElementById('filters-toggle')?.setAttribute('aria-expanded', 'true');
    }
    if (e.target.closest('#filters-close') || e.target.closest('#filters-backdrop') || e.target.closest('#apply-filters')) {
        document.body.classList.remove('filters-open');
        const backdrop = document.getElementById('filters-backdrop');
        if (backdrop) backdrop.hidden = true;
        document.getElementById('filters-toggle')?.setAttribute('aria-expanded', 'false');
    }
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
        if (e.target.closest('#remove-promo')) {
            cartPromo = '';
            writeStore(STORAGE.promo, cartPromo);
            renderCartPage();
            showToast('Промокод удалён.');
            return;
        }
        if (e.target.closest('[data-clear-cart-confirm]')) {
            cart = [];
            cartPromo = '';
            writeStore(STORAGE.cart, cart);
            writeStore(STORAGE.promo, cartPromo);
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
        if (e.target.id === 'promo-form') {
            e.preventDefault();
            const fd = new FormData(e.target);
            const code = String(fd.get('promo') || '').trim().toUpperCase();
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

        if (e.target.id === 'checkout-form') {
            e.preventDefault();
            const fd = new FormData(e.target);
            if (!fd.get('phone') || phoneDigits(fd.get('phone')).length !== 11) {
                showToast('Введите полный номер телефона в формате РФ.', 'error');
                e.target.elements.phone?.focus();
                return;
            }
            const pricing = getCartPricing();
            const deliveryMethod = fd.get('delivery');
            const courierQuote = deliveryMethod === 'courier'
                ? getCourierQuote(fd.get('deliveryZone'))
                : null;
            const pickupPoint = deliveryMethod === 'pickup'
                ? getPickupWarehouse(fd.get('pickupPoint'))
                : null;
            const deliveryCost = courierQuote ? courierQuote.deliveryCost : 0;
            const orderTotal = pricing.goodsTotal + deliveryCost;

            if (deliveryMethod === 'courier' && !String(fd.get('address') || '').trim()) {
                showToast('Укажите адрес курьерской доставки.', 'error');
                e.target.elements.address?.focus();
                return;
            }

            const order = {
                number: String(Date.now()).slice(-7),
                date: new Date().toLocaleDateString('ru-RU'),
                status: 'Новый',
                email: user.email,
                recipient: fd.get('recipient'),
                phone: formatRuPhone(fd.get('phone')),
                delivery: deliveryMethod,
                address: deliveryMethod === 'courier' ? fd.get('address') : pickupPoint.address,
                pickupPointId: pickupPoint?.id || '',
                pickupPointName: pickupPoint?.name || '',
                warehouseName: courierQuote?.warehouse.name || pickupPoint?.name || '',
                deliveryZone: courierQuote?.zone.name || '',
                deliveryDistance: courierQuote?.distance || 0,
                deliveryCost,
                payment: fd.get('payment'),
                comment: fd.get('comment'),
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
