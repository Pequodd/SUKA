import { categories, products, productById, categoryUrl, productUrl, formatPrice, isPerfume, itemDetail } from './products.js?v=2';

export const asset = file => `./assets/${file}`;

export function icon(file, width, height = width) {
  return `<img src="${asset(file)}" alt="" width="${width}" height="${height}">`;
}

export function header(page) {
  return `<div class="shell header-inner">
    <nav class="header-nav" aria-label="Основная навигация">
      <a href="./catalog.html">Каталог</a>
      <a href="./#about">О бренде</a>
      <a href="./#journal">Блог</a>
    </nav>
    <a class="wordmark" href="./" aria-label="ТЫЛЮБОВЬ — главная">
      ${icon(page === 'home' ? 'a06dc.svg' : 'cccd9.svg', 160, 21)}<span>ТЫЛЮБОВЬ</span>
    </a>
    <div class="header-actions">
      <button type="button" data-action="pending">Поиск</button>
      <button type="button" class="icon-button account-button" aria-label="Личный кабинет" data-action="pending">${icon('f7dd7.svg', 14, 16)}</button>
      <button type="button" class="icon-button basket-button" aria-label="Корзина" data-action="pending">${icon('84217.svg', 20)}<span id="cart-count" hidden></span></button>
    </div>
  </div>`;
}

export function footer() {
  return `<div class="shell footer-inner" id="contacts">
    <div class="footer-grid">
      <div class="newsletter">
        <h2>Новости и закрытые показы</h2>
        <p>Расскажем о новинках и событиях бренда. Без спама.</p>
        <form class="newsletter-form" id="newsletter">
          <input type="email" name="email" aria-label="Ваш email" placeholder="Ваш email" required>
          <button type="submit" class="icon-button" aria-label="Подписаться">${icon('4b5c4.svg', 20)}</button>
        </form>
        <p class="newsletter-result" id="newsletter-result" role="status" hidden></p>
      </div>
      <div class="footer-column"><h2>Каталог</h2>
        ${Object.entries(categories).map(([key, category]) => `<a href="${categoryUrl(key)}">${category.name}</a>`).join('')}
      </div>
      <div class="footer-column"><h2>ТЫЛЮБОВЬ</h2>
        <a href="./#about">О бренде</a><a href="./#journal">Блог</a><span>Контакты</span>
      </div>
      <div class="footer-column"><h2>Помощь</h2>
        <span>Доставка и оплата</span><span>Возврат</span><span>Написать нам</span>
      </div>
    </div>
    <a class="wordmark footer-wordmark" href="./" aria-label="ТЫЛЮБОВЬ — главная">
      ${icon('37ba4.svg', 1344, 177)}<span>ТЫЛЮБОВЬ</span>
    </a>
    <div class="footer-legal"><span>© ТЫЛЮБОВЬ, 2026</span><span class="socials"><span>Telegram</span><span>VK</span></span><span>Юридическая информация</span></div>
  </div>`;
}

export function favorite(product, withText = false) {
  return `<button type="button" class="${withText ? 'favorite-label' : 'icon-button favorite-icon'}" data-action="pending" aria-label="В избранное: ${product.name}">
    ${icon(withText ? '592fa.svg' : '72928.svg', 16, 14)}${withText ? '<span>В избранное</span>' : ''}
  </button>`;
}

export function card(product, layout) {
  const preorder = product.availability === 'preorder';
  const home = layout === 'home';
  const feature = layout === 'feature';
  const title = home && product.id === 'gold' ? 'Туалетная вода THOUSUKA Gold' :
    home ? `<span>Туалетная вода THOUSUKA</span>${product.name}` : product.name;
  const formattedTitle = feature && product.id === 'queen' ? 'Queen<br>of Obsession' : title;
  const alternate = product.gallery?.[1];
  return `<article class="card card--${layout} card--${product.id}">
    <a class="card-link" href="${productUrl(product)}">
      <div class="card-copy"><h3>${formattedTitle}</h3><strong>${formatPrice(product.price)}</strong></div>
      <p class="card-detail${isPerfume(product) ? ' card-detail--perfume' : ''}">${home ? '50 ml' : itemDetail(product)}</p>
      <div class="card-picture"><img src="${asset(product.image)}" alt="" loading="lazy"></div>
      ${home ? '' : `<div class="card-scene card-scene--${alternate ? 'photo' : product.category}" aria-hidden="true">
        <img src="${asset(alternate?.image ?? product.image)}" alt="" loading="lazy" decoding="async">
      </div>`}
    </a>
    ${feature && preorder ? '' : favorite(product)}
    <button type="button" class="button button--red card-purchase" ${preorder ? `data-preorder="${product.id}"` : `data-add="${product.id}"`}>${preorder ? 'Оформить предзаказ' : 'Добавить в корзину'}</button>
  </article>`;
}

const defaultHeroCopy = {
  title: 'Новинки бренда ТЫЛЮБОВЬ',
  description: 'Для тех, кто чувствует по‑своему, выбирает по зову сердца и не боится быть заметной',
  href: './catalog.html',
};

export const heroCopy = [
  defaultHeroCopy,
  {
    title: 'Лимитированная коллекция сумок',
    description: 'Аксессуар с характером — дерзкий, самобытный, настоящий, как ты сама',
    href: categoryUrl('bags'),
  },
  defaultHeroCopy,
];

function homeHero() {
  return `<div class="hero">
      <div class="hero-slides" aria-hidden="true">
        <div class="hero-slide hero-slide--gold is-active"><img class="hero-photo hero-photo--gold" src="${asset('hero-perfume-gold.webp')}" alt="" fetchpriority="high"></div>
        <div class="hero-slide hero-diptych">
          <img src="${asset('0e84b.png')}" alt="">
          <img src="${asset('60eab.png')}" alt="">
        </div>
        <div class="hero-slide"><img class="hero-photo" src="${asset('f6261.png')}" alt=""></div>
      </div>
      <img class="hero-shade" src="${asset('ddc24.svg')}" alt="" width="1007" height="768">
      <div class="shell hero-inner">
        <div class="hero-copy"><h1>${heroCopy[0].title}</h1>
          <p>${heroCopy[0].description}</p></div>
        <a href="${heroCopy[0].href}" class="button button--red hero-cta">За покупками</a>
        <div class="hero-pagination" aria-label="Слайды">
          ${['Новинки', 'Коллекция сумок', 'Парфюм'].map((name, index) => `<button type="button" aria-label="${name}" data-slide="${index}" aria-pressed="${index === 0}"></button>`).join('')}
          <button type="button" class="hero-playback" aria-label="Приостановить смену слайдов"><span aria-hidden="true">Ⅱ</span></button>
        </div>
      </div>
    </div>`;
}

function homeJournal() {
  return `<section class="journal full-width" id="journal">
      <div class="journal-media" aria-hidden="true">
        <video class="journal-video" src="${asset('journal-video.mp4')}" poster="${asset('journal-poster.webp')}" muted loop playsinline preload="none"></video>
      </div>
      <div class="shell journal-inner"><div class="journal-copy">
        <div><h2>Истории о вещах, которые мы создаём, и о том, как они живут в кадре</h2><p>Читайте в нашем блоге</p></div>
        <a href="#editorial" class="button button--outline">Все статьи</a>
      </div></div>
      <button type="button" class="video-playback journal-playback" aria-label="Воспроизвести фоновое видео"><span aria-hidden="true">▶</span></button>
    </section>`;
}

function homeSections() {
  return `<section class="shell home-section home-perfumes">
    <div class="section-heading"><div><h2>Парфюмы ТЫЛЮБОВЬ</h2><p>Выбирай то, что откликается именно тебе</p></div>
      <a class="inline-link" href="./catalog.html">Смотреть все товары ${icon('09d4a.svg', 16)}</a></div>
    <div class="home-card-grid">${['queen', 'gold', 'platinum'].map(id => card(productById.get(id), 'home')).join('')}</div>
  </section>
  <section class="shell brand-statement">
    ${icon('0a921.svg', 45, 47)}
    <p>ТЫЛЮБОВЬ — мир, в котором встречаются чувственность, смелость и любовь к самовыражению.</p>
  </section>
  <section class="shell home-section category-section">
    <div class="section-heading"><div><h2>Категории</h2><p>Выбирай по настроению — от аромата до украшений</p></div></div>
    <div class="category-grid">${Object.entries(categories).map(([key, category]) => `<a class="category category--${key}" href="${categoryUrl(key)}">
      <div class="category-picture"><img src="${asset(category.image)}" alt="" loading="lazy"></div>
      <div class="category-caption"><div><h3>${category.name}</h3><p>${category.description}</p></div>${icon('2d3cc.svg', 20)}</div>
    </a>`).join('')}</div>
  </section>
  <section class="campaign full-width" id="editorial" aria-label="Кампейн ТЫЛЮБОВЬ">
    <video src="${asset('campaign-video.mp4')}" poster="${asset('campaign-poster.webp')}" width="1280" height="720" aria-label="Парфюмерная съёмка ТЫЛЮБОВЬ" muted loop playsinline preload="none" disablepictureinpicture disableremoteplayback></video>
  </section>
  <section class="shell editorial" id="about">
    <div class="editorial-intro">
      <div class="editorial-crop editorial-portrait"><img src="${asset('3e576.png')}" alt="Кадр кампании ТЫЛЮБОВЬ" loading="lazy"></div>
      <div class="editorial-copy"><div><h2>Философия бренда это воплощение элегантности и силы</h2>
        <p>Это воплощение элегантности и силы. Бренд, созданный для женщин, уверенно заявляющих о своей уникальности и не боящихся быть в центре внимания. Наш бренд объединяет в себе коллекцию из ароматов, аксессуаров и одежды и постоянно расширяет свои горизонты.</p></div>
        <p>Каждая деталь Thousuka — отражение внутренней гармонии, смелости и стремления к самовыражению.</p>
      </div>
      <div class="editorial-crop editorial-bag">
        <video src="${asset('editorial-bag.mp4')}" poster="${asset('editorial-bag-poster.webp')}" aria-label="Красная сумка ТЫЛЮБОВЬ" muted loop playsinline preload="none"></video>
        <button type="button" class="video-playback" aria-label="Воспроизвести видео с сумкой"><span aria-hidden="true">▶</span></button>
      </div>
    </div>
    <div class="editorial-gallery">
      <div class="editorial-crop editorial-wide"><img src="${asset('9627e.png')}" alt="Бельё и сумка ТЫЛЮБОВЬ" loading="lazy"></div>
      <div class="editorial-tiles">
        <div class="editorial-crop editorial-first"><img src="${asset('9627e.png')}" alt="Деталь кампании" loading="lazy"></div>
        <div class="editorial-crop editorial-second"><img src="${asset('20ae9.png')}" alt="" loading="lazy"><img src="${asset('160d5.png')}" alt="Кадр кампании с красным комплектом" loading="lazy"></div>
        <div class="editorial-crop editorial-third"><img src="${asset('f0a3b.png')}" alt="Кадр кампании с чёрной юбкой" loading="lazy"></div>
      </div>
    </div>
  </section>`;
}

export function home() {
  return `${homeHero()}<div class="home-content">${homeJournal()}${homeSections()}</div>`;
}

export function catalogControls() {
  return `<section class="shell catalog" aria-labelledby="catalog-title">
    <div class="catalog-heading"><h1 id="catalog-title">Все товары</h1>
      <div class="catalog-tools">
        <details class="filters"><summary>Фильтры ${icon('a71d7.svg', 16)}</summary>
          <div class="filter-panel">
            <label>Категория<select id="category-filter"><option value="">Все категории</option>
              ${Object.entries(categories).map(([key, category]) => `<option value="${key}">${category.name}</option>`).join('')}</select></label>
            <label>Наличие<select id="availability-filter"><option value="">Все товары</option><option value="in-stock">В наличии</option><option value="preorder">Под заказ</option></select></label>
          </div>
        </details>
        <label class="sort-label">Сортировка:
          <select id="sort" aria-label="Сортировка"><option value="">Новинки</option><option value="price-asc">Сначала дешевле</option><option value="price-desc">Сначала дороже</option></select>
        </label>
      </div>
    </div>
    <div id="catalog-results"></div>
  </section>`;
}

export function catalogGrid(items, originalLayout) {
  if (!items.length) return '<p class="empty-state">По выбранным условиям товаров нет.</p>';
  if (!originalLayout) return `<div class="collection-grid collection-grid--filtered">${items.map(product => card(product, 'small')).join('')}</div>`;

  return `<div class="perfume-grid" aria-label="Парфюмерная коллекция">
    ${products.filter(isPerfume).map(product => card(product, 'feature')).join('')}
    <div class="catalog-campaign"><img src="${asset('03b1f.png')}" alt="" loading="lazy"><img src="${asset('f6261.png')}" alt="Парфюмерная съёмка ТЫЛЮБОВЬ" loading="lazy"></div>
  </div>
  <section class="collection-grid" aria-labelledby="collection-title">
    <h2 id="collection-title">Другие<br>линейки товаров</h2>
    ${products.filter(product => !isPerfume(product)).map(product => card(product, 'small')).join('')}
  </section>`;
}

export function productView(product) {
  const preorder = product.availability === 'preorder';
  const perfume = isPerfume(product);
  const gallery = product.gallery ?? [{ image: product.image, label: 'Товар' }];
  return `<div class="shell product-page">
    <nav class="breadcrumbs" aria-label="Путь к товару"><a href="./catalog.html">Каталог</a><span aria-hidden="true">/</span><a href="${categoryUrl(product.category)}">${categories[product.category].name}</a><span aria-hidden="true">/</span><span aria-current="page">${product.name}</span></nav>
    <div class="product-layout">
      <section class="product-gallery" aria-label="Фотографии товара">
        <div class="gallery-main${product.gallery ? '' : ' gallery-main--cutout'}"><img id="gallery-image" src="${asset(gallery[0].image)}" alt="${product.name} — ${gallery[0].label}"></div>
        ${gallery.length > 1 ? `<div class="gallery-controls"><div class="gallery-thumbs">${gallery.map((frame, index) => `<button type="button" data-frame="${index}" aria-label="${frame.label}" aria-pressed="${index === 0}"><img src="${asset(frame.image)}" alt=""></button>`).join('')}</div>
        <div class="gallery-caption" aria-live="polite"><span id="gallery-index">1 / ${gallery.length}</span><span id="gallery-caption">${gallery[0].label}</span></div>
        <div class="gallery-arrows"><button type="button" data-gallery-step="-1" aria-label="Предыдущая фотография">←</button><button type="button" data-gallery-step="1" aria-label="Следующая фотография">→</button></div></div>` : ''}
      </section>
      <div class="product-info">
        <div class="product-intro"><p class="product-type">${perfume ? 'Туалетная вода' : categories[product.category].name}</p><h1>${product.name}</h1>
          ${product.tagline ? `<p class="product-tagline">${product.tagline}</p><p class="product-note">Временный текст</p>` : ''}</div>
        <section class="purchase" aria-label="Заказ">
          <div class="purchase-meta"><strong class="${preorder ? 'preorder-status' : ''}">${preorder ? 'Под заказ' : 'В наличии'}</strong><span>${perfume ? '50 мл' : product.detail}</span></div>
          <p class="purchase-price">${formatPrice(product.price)}</p>
          ${preorder ? '' : `<div class="purchase-quantity"><span>Количество</span><div class="quantity" aria-label="Количество">
            <button type="button" data-quantity="-1" aria-label="Уменьшить количество" disabled>−</button><output id="quantity">1</output><button type="button" data-quantity="1" aria-label="Увеличить количество">+</button>
          </div></div>`}
          <div class="purchase-actions">
            ${preorder ? `<button type="button" class="button button--red" data-preorder="${product.id}">Оформить предзаказ</button>` : `<button type="button" class="button button--dark" data-add="${product.id}">Добавить в корзину</button>`}
            ${favorite(product, true)}
          </div>
        </section>
        ${perfume ? `<div class="product-details">
          <details open><summary>Описание аромата</summary><p>Туалетная вода THOUSUKA, 50 мл.${product.id === 'queen' ? '<br>Характер аромата — временный текст.' : ''}</p></details>
          <details><summary>Парфюмерные ноты</summary><p>Описание парфюмерных нот появится позже.</p></details>
          <details><summary>Состав</summary><p>Информация о составе появится позже.</p></details>
          <details><summary>Доставка</summary><p>Информация о доставке появится позже.</p></details>
        </div>` : ''}
      </div>
    </div>
  </div>`;
}
