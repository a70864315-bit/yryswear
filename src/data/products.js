export function imgUrl(img) {
  if (!img) return null;
  if (img.startsWith('/')) return import.meta.env.BASE_URL + img.slice(1);
  return `https://images.unsplash.com/photo-${img}?auto=format&fit=crop&w=900&q=75`;
}

export const CATS = {
  sport:  { name: 'Спорттук кийимдер',   img: '/images/hudi-dvoyka.jpg' },
  namaz:  { name: 'Намаз үчүн кийимдер', img: '1519817650390-64a93db51149' },
  ajylyk: { name: 'Ажылык кийимдери',    img: '1564769625905-50e93615e769' },
  umra:   { name: 'Умра кийимдери',      img: '/images/umra.jpg' },
  casual: { name: 'Күнүмдүк кийимдер',   img: '/images/oversize-dvoyka.jpg' },
  ethno:  { name: 'Этно кийимдер',       img: '/images/ak-kalpak.jpg' },
  chapan: { name: 'Чапандар',            img: '/images/ulut-chapan.jpg' },
};

export const SEASONS = {
  kysh: { name: 'Кышкы коллекция', img: '1491336477066-31156b5e4f35' },
  jaz:  { name: 'Жазгы коллекция', img: '1523381210434-271e8be1f52b' },
  jay:  { name: 'Жайкы коллекция', img: '1521572163474-6864f9cf17ab' },
  kuz:  { name: 'Күзгү коллекция', img: '1489987707025-afc232f7ea0f' },
};

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

export const COLORS = {
  black: ['Кара', '#111'],
  green: ['Кочкул жашыл', '#14382a'],
  beige: ['Беж', '#d8c8a5'],
  blue:  ['Көк', '#1f3a5f'],
  white: ['Ак', '#f7f5ef'],
  red:   ['Кызыл күрөң', '#7a1f1f'],
  gray:  ['Боз', '#8a8a85'],
};

export const PRODUCTS = [
  { id: 1, name: 'Классикалык эркектер костюму', cat: 'casual', price: 9900, old: 12900, sizes: SIZES, seasons: ['kuz', 'jaz'], colors: ['black', 'blue', 'gray'], img: '1507679799987-c73779587ccf', desc: 'Сапаттуу кездемеден тигилген классикалык костюм. Иш жолугушуулары жана майрамдар үчүн ылайыктуу.' },
  { id: 2, name: 'Кышкы реглан двойка', cat: 'sport', price: 2500, old: 3500, sizes: SIZES, seasons: ['kuz', 'kysh'], colors: ['gray', 'black'], img: '/images/sport-reglan.jpg', desc: 'Жылуу жана жумшак спорттук двойка. Машыгууга жана күнүмдүк кийүүгө ыңгайлуу.' },
  { id: 3, name: 'Намаз үчүн жеңил кийим', cat: 'namaz', price: 2200, old: 2800, sizes: ['S', 'M', 'L', 'XL'], seasons: ['jaz', 'jay'], colors: ['gray', 'white', 'beige'], img: '/images/namaz.jpg', isNew: true, desc: 'Таза пахтадан жасалган, кең жана жеңил кийим.' },
  { id: 4, name: 'Ажылык үчүн кийим', cat: 'ajylyk', price: 3200, old: 4000, sizes: ['M', 'L', 'XL', 'XXL'], seasons: ['jay', 'jaz'], colors: ['white'], img: '/images/ajylyk.jpg', desc: 'Ажылык сапарына ылайыкталган ак кийим. Жеңил жана бышык.' },
  { id: 5, name: 'Умра үчүн кийим', cat: 'umra', price: 2900, old: 3600, sizes: ['M', 'L', 'XL', 'XXL'], seasons: ['jay', 'jaz'], colors: ['white', 'beige'], img: '/images/umra.jpg', desc: 'Умра сапарына арналган таза жана жеңил кийим.' },
  { id: 6, name: 'Кыргыз этно көйнөгү', cat: 'ethno', price: 3400, old: 0, sizes: SIZES, seasons: ['jaz', 'kuz'], colors: ['white', 'beige', 'black'], img: '/images/etno-koynok.jpg', isNew: true, desc: 'Улуттук оюм-чийимдер менен кооздолгон көйнөк.' },
  { id: 7, name: 'Шырылган бархат чапан', cat: 'chapan', price: 7500, old: 9500, sizes: ['M', 'L', 'XL', 'XXL'], seasons: ['kuz', 'kysh'], colors: ['blue', 'black'], img: '/images/ulut-chapan.jpg', desc: 'Шырылган бархаттан тигилген улуттук чапан.' },
  { id: 8, name: 'Бархат чапан-бомбер', cat: 'chapan', price: 6800, old: 0, sizes: SIZES, seasons: ['jaz', 'kuz'], colors: ['blue', 'black'], img: '/images/chapan-bomber.jpg', isNew: true, desc: 'Улуттук чапан менен заманбап бомбердин айкалышы.' },
  { id: 9, name: 'Кышкы жылуу чапан', cat: 'chapan', price: 8900, old: 11900, sizes: ['L', 'XL', 'XXL'], seasons: ['kysh'], colors: ['black'], img: '/images/kyshky-chapan.jpg', desc: 'Ичи жумшак жылуу астарлуу чапан.' },
  { id: 10, name: 'Оверсайз жылуу двойка', cat: 'casual', price: 2500, old: 3500, sizes: SIZES, seasons: ['kysh', 'kuz'], colors: ['gray', 'black'], img: '/images/oversize-dvoyka.jpg', desc: 'Кең бичилген жылуу двойка — ар күнкү жашоо үчүн.' },
  { id: 11, name: 'Этно бархат суртук', cat: 'chapan', price: 12500, old: 0, sizes: ['M', 'L', 'XL'], seasons: ['kuz', 'kysh'], colors: ['black'], img: '/images/surtuk.jpg', isNew: true, desc: 'Той жана майрамдарга арналган узун бархат суртук.' },
  { id: 12, name: 'Жайкы жеңил накидка', cat: 'chapan', price: 4200, old: 5600, sizes: SIZES, seasons: ['jay', 'jaz'], colors: ['white', 'beige'], img: '/images/jaiky-nakidka.jpg', desc: 'Жука кездемеден жасалган, ысык күндөргө ылайыктуу жеңил накидка.' },
  { id: 13, name: 'Кийиз калпак', cat: 'ethno', price: 1800, old: 0, sizes: ['56', '57', '58', '59'], seasons: ['jaz', 'jay', 'kuz', 'kysh'], colors: ['white'], img: '/images/ak-kalpak.jpg', desc: 'Кол менен жасалган салттуу ак калпак.' },
  { id: 14, name: 'Жылуу двойка', cat: 'casual', price: 3900, old: 0, sizes: SIZES, seasons: ['kysh', 'kuz'], colors: ['gray', 'black'], img: '/images/dvoyka.jpg', isNew: true, desc: 'Ичи жылуу, жумшак кездемеден жасалган двойка.' },
  { id: 15, name: 'Кышкы худи двойка', cat: 'sport', price: 3600, old: 4500, sizes: SIZES, seasons: ['kysh'], colors: ['gray'], img: '/images/hudi-dvoyka.jpg', desc: 'Капюшону бар жылуу спорттук двойка.' },
];

export function findProduct(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}

export function discount(p) {
  return p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
}

export function fmt(n) {
  return n.toLocaleString('ru-RU') + ' сом';
}
