export const categories = {
  perfume: { name: 'Парфюм', image: '52713.png', description: 'Mystery of Temptation, Queen of Obsession' },
  bags: { name: 'Сумки', image: '5586f.png', description: 'Клатчи, мини-сумки и сумки на цепи' },
  lingerie: { name: 'Бельё', image: '60ddb.png', description: 'Комплекты, боди и кружево' },
  jewelry: { name: 'Украшения', image: 'b31af.png', description: 'Кольца с камнями и металлом' },
};

export const products = [
  {
    id: 'gold', name: 'Gold', category: 'perfume', price: 21400, availability: 'preorder',
    image: '26f78.png', gallery: [{ image: '02432.png', label: 'Флакон' }],
    tagline: 'Тёплый свет на чёрном стекле.',
    description: 'Gold — аромат для вечера, который хочется продлить. Золотой блеск крышки и матовый чёрный флакон передают его настроение: тёплое, чувственное и чуть загадочное. Туалетная вода, 50 мл.',
  },
  {
    id: 'queen', name: 'Queen of Obsession', category: 'perfume', price: 21400, availability: 'in-stock',
    image: '03261.png', tagline: 'Алая вспышка на чёрном стекле.',
    description: 'Queen of Obsession — аромат с дерзким, театральным настроением. Алый акцент на строгом чёрном флаконе напоминает красную помаду в вечернем образе: одного штриха достаточно. Туалетная вода, 50 мл.',
    gallery: [
      { image: '7ab83.png', label: 'Флакон' },
      { image: '03a05.png', label: 'Второй ракурс' },
      { image: 'b394a.png', label: 'Кадр кампании' },
    ],
  },
  {
    id: 'platinum', name: 'Platinum', category: 'perfume', price: 21400, availability: 'in-stock',
    image: '3b451.png',
    tagline: 'Серебряный блеск и спокойная уверенность.',
    description: 'Platinum — аромат в настроении вечернего минимализма. Чёрный флакон и серебристая крышка напоминают о простом сочетании, которое всегда работает: строгий силуэт и одно выразительное украшение. Туалетная вода, 50 мл.',
  },
  {
    id: 'medium-chain-bag', name: 'Сумка через плечо с цепью Medium', category: 'bags',
    price: 21400, availability: 'in-stock', image: '8d970.png', detail: '2 цвета',
    tagline: 'Рельефная фактура и широкая цепь.',
    description: 'У сумки Medium объёмная лицевая панель с крупной стёжкой. Её можно носить на плече: цепь добавляет блеска и подчёркивает геометрию сумки. Красный вариант особенно выразителен с однотонным пальто или жакетом.',
  },
  {
    id: 'patent-mini-bag', name: 'Лакированная мини-сумка', category: 'bags',
    price: 21400, availability: 'in-stock', image: 'd7092.png', detail: '2 цвета',
    tagline: 'Лаковый блеск в компактном силуэте.',
    description: 'Мини-сумка с короткой ручкой, глянцевой поверхностью и кольцом по центру. Её пропорции подходят для вечернего образа, а блеск лака хорошо выделяется на фоне матовых тканей.',
  },
  {
    id: 'chain-clutch', name: 'Сумка-клатч с цепью', category: 'bags',
    price: 21400, availability: 'in-stock', image: '1edcb.png', detail: '2 цвета',
    tagline: 'Лаконичная форма, крупные звенья.',
    description: 'Чёрный клатч вытянутой формы с золотистой цепью вдоль клапана. Цепь работает как украшение, поэтому клатч легко сочетать с простым вечерним платьем или строгим жакетом.',
  },
  {
    id: 'black-mini-bag', name: 'Кожаная мини-сумка', category: 'bags',
    price: 21400, availability: 'in-stock', image: '5586f.png', detail: '2 цвета',
    tagline: 'Чёрная мини-сумка с чётким силуэтом.',
    description: 'Чёрная кожаная мини-сумка с длинными ручками и фирменным кольцом. Сдержанный силуэт и спокойный цвет легко вписываются и в повседневный образ, и в вечерний комплект.',
  },
  {
    id: 'red-mini-bag', name: 'Кожаная мини-сумка', category: 'bags',
    price: 11400, availability: 'in-stock', image: 'cbed8.png', detail: '2 цвета',
    tagline: 'Красный цвет как главный акцент.',
    description: 'Красная кожаная мини-сумка с тонкими ручками и фирменным кольцом. Насыщенный цвет особенно заметен рядом с чёрным жакетом, серым пальто или тёмным денимом.',
  },
  {
    id: 'ruby-ring', name: 'Кольцо с красным камнем', category: 'jewelry',
    price: 51400, availability: 'in-stock', image: 'b31af.png', detail: '1 цвет',
    tagline: 'Красный камень в сияющей оправе.',
    description: 'Крупный красный камень в центре окружён прозрачными вставками. Серебристая оправа подчёркивает глубину цвета. Кольцо выразительно смотрится само по себе, особенно с лаконичным вечерним образом.',
  },
  {
    id: 'lingerie-set', name: 'Комплект белья', category: 'lingerie',
    price: 21400, availability: 'in-stock', image: '60ddb.png', detail: '2 цвета',
    tagline: 'Цветочное кружево и тонкие бретели.',
    description: 'Комплект из красного кружева с цветочным рисунком. Тонкие бретели и фигурные края подчёркивают линию плеч и силуэт. Кружево можно оставить заметным под свободным жакетом.',
  },
];

export const productById = new Map(products.map(product => [product.id, product]));
export const isPerfume = product => product.category === 'perfume';
export const itemDetail = product => isPerfume(product) ? 'Туалетная вода · 50\u00a0мл' : product.detail;
export const productUrl = product => `./product.html?id=${product.id}`;
export const categoryUrl = category => `./catalog.html?category=${category}`;
export const formatPrice = value => `${new Intl.NumberFormat('ru-RU').format(value)} ₽`;
