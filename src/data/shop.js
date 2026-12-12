export const SHOP = {
  phone: '0990 052 110',
  phoneLink: '+996990052110',
  whatsappShow: '0777 230 708',
  whatsapp: '996777230708',
  telegram: 'yryswear_bot',
  instagram: 'yryswear_osh',
  address: 'Ош шаары, ТЦ Тадж-Махал, 2-этаж',
  hours: 'Күн сайын 09:00 — 20:00',
};

export function waLink(text = '') {
  return `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;
}
