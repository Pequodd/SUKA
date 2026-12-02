import { categories, products, productById, productUrl, formatPrice, itemDetail, isPerfume } from './products.js';
import { asset, header, footer, home, catalogControls, catalogGrid, productView } from './views.js?v=2';

const page = document.body.dataset.page;
const fullscreenHome = document.body.dataset.homeLayout === 'fullscreen';
const main = document.querySelector('#main');
const dialog = document.querySelector('#dialog');
const url = new URL(window.location.href);
let quantity = 1;
let activeFrame = 0;
let currentProduct;

function readList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(`thousuka:${key}`));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function saveList(key, value) {
  try {
    localStorage.setItem(`thousuka:${key}`, JSON.stringify(value));
  } catch {
    // The controls also work for the current page when storage is unavailable.
  }
}

const favorites = new Set(readList('favorites').filter(id => productById.has(id)));
const cart = new Map(readList('cart').filter(entry => Array.isArray(entry) &&
  productById.get(entry[0])?.availability === 'in-stock' && Number.isSafeInteger(entry[1]) && entry[1] > 0));

function updateFavorites() {
  for (const button of document.querySelectorAll('[data-favorite]')) {
    const selected = favorites.has(button.dataset.favorite);
    button.setAttribute('aria-pressed', String(selected));
    const action = selected ? 'В избранном' : 'В избранное';
    button.setAttribute('aria-label', `${action}: ${productById.get(button.dataset.favorite).name}`);
    const label = button.querySelector('span');
    if (label) label.textContent = action;
  }
}

function updateCart() {
  const count = [...cart.values()].reduce((total, itemCount) => total + itemCount, 0);
  const badge = document.querySelector('#cart-count');
  badge.hidden = count === 0;
  badge.textContent = count;
  badge.parentElement.setAttribute('aria-label', count ? `Корзина: ${count}` : 'Корзина');
}

function showDialog(content, className = 'dialog--plain') {
  dialog.className = className;
  dialog.innerHTML = `<button class="dialog-close" type="button" data-action="close" aria-label="Закрыть">×</button>${content}`;
  if (!dialog.open) dialog.showModal();
}

function showAdded(product) {
  const photo = product.gallery?.[0].image ?? product.image;
  const detail = isPerfume(product) ? 'Туалетная вода, 50 мл' : itemDetail(product);
  const unit = isPerfume(product) ? 'за флакон' : 'за единицу';
  showDialog(`<div class="dialog-photo${product.gallery ? '' : ' dialog-photo--cutout'}"><img src="${asset(photo)}" alt="${product.name}"></div>
    <div class="dialog-copy"><h2 id="dialog-title">Добавлено в корзину</h2>
      <div class="dialog-item"><p>${product.name}</p><p>${detail}</p><p>${formatPrice(product.price)} ${unit}</p></div>
      <button class="button button--dark" type="button" data-action="close">Продолжить покупки</button>
    </div>`, 'dialog--product dialog--added');
}

function showPreorder(product) {
  showDialog(`<div class="dialog-photo"><img src="${asset(product.gallery[0].image)}" alt="${product.name}"></div>
    <div class="dialog-copy"><h2 id="dialog-title">Предзаказ ${product.name}</h2>
      <p class="dialog-description">Оставьте email, чтобы оформить заявку на предзаказ без оплаты.</p>
      <div class="preorder-body"><form id="preorder-form">
        <label for="preorder-email">Электронная почта</label>
        <input id="preorder-email" type="email" name="email" placeholder="Ваш email" autocomplete="email" required>
        <button class="button button--dark" type="submit">Оформить предзаказ</button>
      </form></div>
    </div>`, 'dialog--product dialog--preorder');
}

function showCart() {
  const rows = [...cart].map(([id, count]) => {
    const product = productById.get(id);
    return `<li><a href="${productUrl(product)}">${product.name}</a><span>${count} × ${formatPrice(product.price)}</span><button type="button" data-remove="${id}" aria-label="Удалить: ${product.name}">×</button></li>`;
  }).join('');
  const total = [...cart].reduce((sum, [id, count]) => sum + productById.get(id).price * count, 0);
  showDialog(`<h2 id="dialog-title">Корзина</h2>${rows ? `<ul class="dialog-list">${rows}</ul><p><strong>Итого ${formatPrice(total)}</strong></p>` : '<p>Корзина пока пуста.</p>'}`);
}

function showFavorites() {
  const rows = [...favorites].map(id => {
    const product = productById.get(id);
    return `<li><a href="${productUrl(product)}">${product.name}</a><span>${formatPrice(product.price)}</span></li>`;
  }).join('');
  showDialog(`<h2 id="dialog-title">Избранное</h2>${rows ? `<ul class="dialog-list">${rows}</ul>` : '<p>Здесь появятся избранные товары.</p>'}`);
}

function showSearch() {
  showDialog(`<h2 id="dialog-title">Поиск</h2><form action="./catalog.html" method="get" class="search-form">
    <input type="search" name="q" aria-label="Название товара" placeholder="Название товара" required autofocus>
    <button class="button button--dark" type="submit">Найти</button>
  </form>`);
}

function renderCatalog() {
  const category = document.querySelector('#category-filter').value;
  const availability = document.querySelector('#availability-filter').value;
  const sort = document.querySelector('#sort').value;
  const query = (url.searchParams.get('q') ?? '').trim();
  const normalized = query.toLocaleLowerCase('ru');
  const items = products.filter(product => (!category || product.category === category) &&
    (!availability || product.availability === availability) &&
    `${product.name} ${categories[product.category].name}`.toLocaleLowerCase('ru').includes(normalized));
  if (sort) items.sort((a, b) => sort === 'price-asc' ? a.price - b.price : b.price - a.price);
  const title = document.querySelector('#catalog-title');
  title.textContent = query ? `Поиск: ${query}` : (categories[category]?.name ?? 'Все товары');
  document.querySelector('#catalog-results').innerHTML = catalogGrid(items, !category && !availability && !sort && !query);
  updateFavorites();
}

function selectFrame(index) {
  const gallery = currentProduct.gallery;
  activeFrame = (index + gallery.length) % gallery.length;
  const frame = gallery[activeFrame];
  const image = document.querySelector('#gallery-image');
  image.src = asset(frame.image);
  image.alt = `${currentProduct.name} — ${frame.label}`;
  document.querySelector('#gallery-index').textContent = `${activeFrame + 1} / ${gallery.length}`;
  document.querySelector('#gallery-caption').textContent = frame.label;
  for (const button of main.querySelectorAll('[data-frame]')) {
    button.setAttribute('aria-pressed', String(Number(button.dataset.frame) === activeFrame));
  }
}

function selectSlide(index) {
  const slides = ['b967f.png', '7561a.png', 'f6261.png'];
  main.querySelector('.hero-photo').src = asset(slides[index]);
  for (const button of main.querySelectorAll('[data-slide]')) {
    button.setAttribute('aria-pressed', String(Number(button.dataset.slide) === index));
  }
}

const siteHeader = document.querySelector('#header');
const homeUrl = fullscreenHome ? './fullscreen.html' : './index.html';
siteHeader.innerHTML = header(page, homeUrl);
document.querySelector('#footer').innerHTML = footer(homeUrl);

if (page === 'home') main.innerHTML = home(fullscreenHome);
if (fullscreenHome) {
  const syncHeaderHeight = () => {
    document.body.style.setProperty('--fullscreen-header-height', `${siteHeader.getBoundingClientRect().height}px`);
  };
  syncHeaderHeight();
  new ResizeObserver(syncHeaderHeight).observe(siteHeader);

  const content = main.querySelector('.home-content');
  main.querySelector('.hero').addEventListener('focusin', event => {
    if (event.target.getBoundingClientRect().bottom > content.getBoundingClientRect().top) {
      window.scrollTo(0, 0);
    }
  });
}
if (page === 'catalog') {
  main.innerHTML = catalogControls();
  const category = url.searchParams.get('category');
  if (Object.hasOwn(categories, category)) document.querySelector('#category-filter').value = category;
  for (const select of main.querySelectorAll('select')) select.addEventListener('change', renderCatalog);
  renderCatalog();
}
if (page === 'product') {
  currentProduct = productById.get(url.searchParams.get('id') ?? 'queen');
  if (currentProduct) {
    main.innerHTML = productView(currentProduct);
    document.title = `${currentProduct.name} — ТЫЛЮБОВЬ`;
  } else {
    main.innerHTML = '<div class="shell empty-state"><h1>Товар не найден</h1><a href="./catalog.html">Вернуться в каталог</a></div>';
  }
}

updateFavorites();
updateCart();

const actions = { cart: showCart, favorites: showFavorites, search: showSearch, close: () => dialog.close() };

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const { action, favorite, add, preorder, remove, frame, galleryStep, slide, quantity: step } = button.dataset;
  if (action) actions[action]();
  if (favorite) {
    if (favorites.has(favorite)) favorites.delete(favorite);
    else favorites.add(favorite);
    saveList('favorites', [...favorites]);
    updateFavorites();
  }
  if (add) {
    const product = productById.get(add);
    if (product?.availability === 'in-stock') {
      cart.set(add, (cart.get(add) ?? 0) + quantity);
      saveList('cart', [...cart]);
      updateCart();
      showAdded(product);
    }
  }
  if (preorder) showPreorder(productById.get(preorder));
  if (remove) {
    cart.delete(remove);
    saveList('cart', [...cart]);
    updateCart();
    showCart();
    dialog.querySelector('.dialog-close').focus();
  }
  if (frame !== undefined) selectFrame(Number(frame));
  if (galleryStep) selectFrame(activeFrame + Number(galleryStep));
  if (slide !== undefined) selectSlide(Number(slide));
  if (step) {
    quantity = Math.max(1, quantity + Number(step));
    document.querySelector('#quantity').textContent = quantity;
    main.querySelector('[data-quantity="-1"]').disabled = quantity === 1;
  }
});

dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const { left, right, top, bottom } = dialog.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
});

dialog.addEventListener('submit', event => {
  if (event.target.id !== 'preorder-form') return;
  event.preventDefault();
  const confirmation = document.createElement('p');
  confirmation.className = 'form-confirmation';
  confirmation.tabIndex = -1;
  confirmation.textContent = 'Заявка на предзаказ принята.';
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'button button--dark';
  close.dataset.action = 'close';
  close.textContent = 'Продолжить покупки';
  event.target.replaceWith(confirmation, close);
  confirmation.focus();
});

document.querySelector('#newsletter').addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.reset();
  const status = document.querySelector('#newsletter-result');
  status.hidden = false;
  status.textContent = 'Спасибо за подписку.';
});
