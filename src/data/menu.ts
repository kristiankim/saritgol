export interface MenuItem {
  ko: string;
  ro: string;
  desc: string;
  price: string;
  tag?: 'BEST SELLER' | 'HOUSE FAVORITE' | 'SPICY' | 'NEW';
}

export interface MenuCategory {
  ko: string;
  en: string;
  items: MenuItem[];
}

export const MENU: Record<string, MenuCategory> = {
  soups: {
    ko: '탕 / 찌개', en: 'Soups & Stews',
    items: [
      { ko: '감자탕',   ro: 'Gam Ja Tang',      desc: 'Spicy pork rib soup with potatoes, greens, and perilla leaf.', price: '10.99', tag: 'BEST SELLER' },
      { ko: '김치찌개', ro: 'Kim Chi Jjigae',    desc: 'Slow-cooked kimchi stew with pork belly and tofu.',           price: '10.99' },
      { ko: '된장찌개', ro: 'Doenjang Jjigae',   desc: 'Soybean paste stew with tofu, vegetables, and mushrooms.',   price: '9.99' },
      { ko: '순두부찌개',ro: 'Sundubu Jjigae',   desc: 'Spicy soft tofu stew with seafood or beef.',                 price: '10.99', tag: 'SPICY' },
      { ko: '설렁탕',   ro: 'Seolleongtang',     desc: 'Long-simmered ox bone broth with brisket and noodles.',      price: '12.99' },
      { ko: '육개장',   ro: 'Yukgaejang',        desc: 'Spicy shredded beef soup with scallions and fern.',          price: '12.99', tag: 'SPICY' },
    ],
  },
  hotpots: {
    ko: '전골', en: 'Hot Pots',
    items: [
      { ko: '감자탕전골',   ro: 'Gam Ja Tang Jun Gol',   desc: 'Family-size pork rib hot pot with potatoes and greens.', price: '42.99', tag: 'HOUSE FAVORITE' },
      { ko: '해물탕전골',   ro: 'Hae Mul Tang Jun Gol',  desc: 'Spicy seafood hot pot with shrimp, clams, and squid.',   price: '46.99' },
      { ko: '닭도리탕',     ro: 'Dak Do Ri Tang',        desc: 'Spicy braised chicken with potatoes and carrots.',       price: '34.99', tag: 'SPICY' },
      { ko: '부대찌개전골', ro: 'Budae Jjigae Jun Gol',  desc: 'Army stew with sausage, spam, ramen, and kimchi.',       price: '38.99' },
    ],
  },
  bibimbap: {
    ko: '비빔밥 / 밥', en: 'Bibimbap & Rice',
    items: [
      { ko: '돌판비빔밥', ro: 'Dol Pan Bi Bim Bab',  desc: 'Sizzling stone bowl of rice, vegetables, beef, and egg.', price: '14.99', tag: 'BEST SELLER' },
      { ko: '비빔밥',     ro: 'Bi Bim Bab',          desc: 'Mixed rice with seasoned vegetables, beef, and gochujang.', price: '13.99' },
      { ko: '육회비빔밥', ro: 'Yuk Hoe Bi Bim Bab',  desc: 'Korean beef tartare bibimbap with pear and pine nut.',    price: '17.99' },
      { ko: '알밥',       ro: 'Al Bab',              desc: 'Flying fish roe rice bowl with seaweed and sesame.',       price: '15.99' },
    ],
  },
  noodles: {
    ko: '면', en: 'Noodles',
    items: [
      { ko: '냉면',     ro: 'Naeng Myun',       desc: 'Chilled buckwheat noodles in clear beef broth.',       price: '13.99' },
      { ko: '비빔냉면', ro: 'Bibim Naeng Myun', desc: 'Cold noodles tossed in spicy gochujang sauce.',        price: '13.99', tag: 'SPICY' },
      { ko: '잔치국수', ro: 'Janchi Guksu',     desc: 'Warm anchovy broth noodles with egg and scallion.',    price: '11.99' },
      { ko: '칼국수',   ro: 'Kal Guk Su',       desc: 'Hand-cut noodles in clam and zucchini broth.',         price: '12.99' },
    ],
  },
  meat: {
    ko: '고기', en: 'Pork & Beef',
    items: [
      { ko: '수육',     ro: 'Su Yook',         desc: 'Tender boiled pork belly with napa wraps and ssamjang.', price: '24.99', tag: 'HOUSE FAVORITE' },
      { ko: '제육볶음', ro: 'Jeyuk Bokkeum',   desc: 'Spicy stir-fried pork with onion and scallion.',         price: '18.99', tag: 'SPICY' },
      { ko: '불고기',   ro: 'Bul Go Gi',       desc: 'Marinated beef sirloin with mushrooms and glass noodles.', price: '22.99' },
      { ko: '갈비찜',   ro: 'Galbi Jjim',      desc: 'Braised short ribs with chestnut, jujube, and carrot.',  price: '28.99' },
    ],
  },
  sides: {
    ko: '사이드 / 음료', en: 'Sides & Drinks',
    items: [
      { ko: '해물파전', ro: 'Hae Mul Pa Jeon', desc: 'Crispy seafood and scallion pancake.',       price: '18.99' },
      { ko: '김치전',   ro: 'Kim Chi Jeon',    desc: 'Aged kimchi pancake with scallion.',          price: '15.99' },
      { ko: '공기밥',   ro: 'Steamed Rice',    desc: 'A bowl of short-grain white rice.',           price: '2.50' },
      { ko: '막걸리',   ro: 'Makgeolli',       desc: 'Cloudy rice wine — house bottle.',            price: '12.00' },
    ],
  },
};
