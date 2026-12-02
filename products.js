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
  },
  {
    id: 'queen', name: 'Queen of Obsession', category: 'perfume', price: 21400, availability: 'in-stock',
    image: '03261.png', tagline: 'Алая вспышка на чёрном стекле.',
    gallery: [
      { image: '7ab83.png', label: 'Флакон' },
      { image: '03a05.png', label: 'Второй ракурс' },
      { image: 'b394a.png', label: 'Кадр кампании' },
    ],
  },
  {
    id: 'platinum', name: 'Platinum', category: 'perfume', price: 21400, availability: 'in-stock',
    image: '3b451.png',
  },
  {
    id: 'medium-chain-bag', name: 'Сумка через плечо с цепью Medium', category: 'bags',
    price: 21400, availability: 'in-stock', image: '8d970.png', detail: '2 цвета',
  },
  {
    id: 'patent-mini-bag', name: 'Лакированная мини-сумка', category: 'bags',
    price: 21400, availability: 'in-stock', image: 'd7092.png', detail: '2 цвета',
  },
  {
    id: 'chain-clutch', name: 'Сумка-клатч с цепью', category: 'bags',
    price: 21400, availability: 'in-stock', image: '1edcb.png', detail: '2 цвета',
  },
  {
    id: 'black-mini-bag', name: 'Кожаная мини-сумка', category: 'bags',
    price: 21400, availability: 'in-stock', image: '5586f.png', detail: '2 цвета',
  },
  {
    id: 'red-mini-bag', name: 'Кожаная мини-сумка', category: 'bags',
    price: 11400, availability: 'in-stock', image: 'cbed8.png', detail: '2 цвета',
  },
  {
    id: 'ruby-ring', name: 'Кольцо с красным камнем', category: 'jewelry',
    price: 51400, availability: 'in-stock', image: 'b31af.png', detail: '1 цвет',
  },
  {
    id: 'lingerie-set', name: 'Комплект белья', category: 'lingerie',
    price: 21400, availability: 'in-stock', image: '60ddb.png', detail: '2 цвета',
  },
];

export const productById = new Map(products.map(product => [product.id, product]));
export const isPerfume = product => product.category === 'perfume';
export const itemDetail = product => isPerfume(product) ? 'Туалетная вода · 50\u00a0мл' : product.detail;
export const productUrl = product => `./product.html?id=${product.id}`;
export const categoryUrl = category => `./catalog.html?category=${category}`;
export const formatPrice = value => `${new Intl.NumberFormat('ru-RU').format(value)} ₽`;
