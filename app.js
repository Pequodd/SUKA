import { categories, products, productById, formatPrice, itemDetail, isPerfume } from './products.js?v=2';
import { asset, header, footer, home, heroCopy, catalogControls, catalogGrid, productView } from './views.js?v=8';

const page = document.body.dataset.page;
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

const cart = new Map(readList('cart').filter(entry => Array.isArray(entry) &&
  productById.get(entry[0])?.availability === 'in-stock' && Number.isSafeInteger(entry[1]) && entry[1] > 0));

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

function showPending() {
  showDialog('<h2 id="dialog-title">Пока не готово</h2>');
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
  const pagination = main.querySelector('.hero-pagination');
  const previous = Number(pagination.dataset.active || 0);
  if (previous === index) return;
  pagination.dataset.active = index;
  pagination.dataset.direction = index > previous ? 'forward' : 'backward';
  pagination.style.setProperty('--slide-index', index);
  main.querySelectorAll('.hero-slide').forEach((slide, position) => {
    slide.classList.toggle('is-active', position === index);
  });
  const hero = main.querySelector('.hero');
  const copy = heroCopy[index];
  hero.querySelector('h1').textContent = copy.title;
  hero.querySelector('.hero-copy p').textContent = copy.description;
  hero.querySelector('.hero-cta').setAttribute('href', copy.href);
  hero.classList.toggle('hero--bags', index === 1);
  for (const button of main.querySelectorAll('[data-slide]')) {
    button.setAttribute('aria-pressed', String(Number(button.dataset.slide) === index));
  }
}

function initHeroPlayback() {
  const pagination = main.querySelector('.hero-pagination');
  const toggle = pagination.querySelector('.hero-playback');
  const slideCount = pagination.querySelectorAll('[data-slide]').length;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !reducedMotion.matches;
  let timer;

  function schedule() {
    window.clearTimeout(timer);
    if (!playing || document.hidden) return;
    timer = window.setTimeout(() => {
      const current = Number(pagination.dataset.active || 0);
      selectSlide((current + 1) % slideCount);
      schedule();
    }, 6000);
  }

  function setPlaying(value) {
    playing = value;
    const label = playing ? 'Приостановить смену слайдов' : 'Включить смену слайдов';
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    toggle.firstElementChild.textContent = playing ? 'Ⅱ' : '▶';
    schedule();
  }

  pagination.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button === toggle) setPlaying(!playing);
    if (button?.hasAttribute('data-slide')) {
      selectSlide(Number(button.dataset.slide));
      schedule();
    }
  });
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', () => setPlaying(!reducedMotion.matches));
  setPlaying(playing);
}

function initVideoPlayback(section, videoLabel) {
  const video = section.querySelector('video');
  const toggle = section.querySelector('.video-playback');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let enabled = !reducedMotion.matches;
  let inView = false;

  function syncPlayback() {
    if (enabled && inView && !document.hidden) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  function syncButton() {
    toggle.setAttribute('aria-label', `${video.paused ? 'Воспроизвести' : 'Приостановить'} ${videoLabel}`);
    toggle.firstElementChild.textContent = video.paused ? '▶' : 'Ⅱ';
  }

  if (toggle) {
    toggle.addEventListener('click', () => {
      enabled = video.paused;
      syncPlayback();
    });
    video.addEventListener('play', syncButton);
    video.addEventListener('pause', syncButton);
  }
  document.addEventListener('visibilitychange', syncPlayback);
  reducedMotion.addEventListener('change', () => {
    enabled = !reducedMotion.matches;
    syncPlayback();
  });
  new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .1;
    syncPlayback();
  }, { threshold: .1 }).observe(video);
}

const siteHeader = document.querySelector('#header');
siteHeader.innerHTML = header(page);
document.querySelector('#footer').innerHTML = footer();

if (page === 'home') {
  main.innerHTML = home();
  initHeroPlayback();
  initVideoPlayback(main.querySelector('.journal'), 'фоновое видео');
  initVideoPlayback(main.querySelector('.campaign'));
  initVideoPlayback(main.querySelector('.editorial-bag'), 'видео с сумкой');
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

updateCart();

const actions = { pending: showPending, close: () => dialog.close() };

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const { action, add, preorder, frame, galleryStep, quantity: step } = button.dataset;
  if (action) actions[action]();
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
  if (frame !== undefined) selectFrame(Number(frame));
  if (galleryStep) selectFrame(activeFrame + Number(galleryStep));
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
