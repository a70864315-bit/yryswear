import { Link } from 'react-router-dom';
import { CATS } from '../data/products';
import { SHOP, waLink } from '../data/shop';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="foot-grid">
        <div>
          <Link to="/" className="logo"><img src={import.meta.env.BASE_URL + 'logo-mark.svg'} alt="" />Yrys<span>Wear</span></Link>
          <p>Эркектер үчүн сапаттуу, ыңгайлуу жана заманбап кийимдер дүкөнү.</p>
          <p className="muted">{SHOP.address}<br />{SHOP.hours}</p>
        </div>
        <div>
          <h4>Барактар</h4>
          <Link to="/">Башкы бет</Link>
          <Link to="/catalog">Каталог</Link>
          <Link to="/favorites">Избранное</Link>
          <Link to="/cart">Корзина</Link>
          <Link to="/contact">Байланыш</Link>
        </div>
        <div>
          <h4>Категориялар</h4>
          {Object.keys(CATS).map(key => (
            <Link key={key} to={`/catalog?cat=${key}`}>{CATS[key].name}</Link>
          ))}
        </div>
        <div>
          <h4>Байланыш</h4>
          <a href={`tel:${SHOP.phoneLink}`}>{SHOP.phone}</a>
          <a href={waLink()} target="_blank" rel="noreferrer">WhatsApp: {SHOP.whatsappShow}</a>
          <a href={`https://instagram.com/${SHOP.instagram}`} target="_blank" rel="noreferrer">Instagram</a>
          <a href={`https://t.me/${SHOP.telegram}`} target="_blank" rel="noreferrer">Telegram-бот</a>
        </div>
      </div>
      <p className="copy">© 2026 YrysWear. Бардык укуктар корголгон.</p>
    </footer>
  );
}
