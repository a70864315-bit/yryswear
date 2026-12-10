import { useState } from 'react';
import { Link } from 'react-router-dom';
import { COLORS, findProduct, fmt } from '../data/products';
import { waLink } from '../data/shop';
import { useStore } from '../context/StoreContext';
import ProductImage from '../components/ProductImage';
import { Title, useTitle } from '../components/Extras';

export default function Cart() {
  useTitle('Корзина');
  const { cart, total, changeQty, removeFromCart, clearCart } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  function sendOrder(e) {
    e.preventDefault();

    if (name.length < 3) return setError('Аты-жөнүңүздү жазыңыз');
    if (phone.length < 9) return setError('Телефон номерин туура жазыңыз');
    if (address.length < 5) return setError('Дарегиңизди жазыңыз');

    let text = 'Жаңы буйрутма — YrysWear\n\n';
    cart.forEach(item => {
      const p = findProduct(item.id);
      text += `• ${p.name} (${item.size}, ${COLORS[item.color][0]}) × ${item.qty} = ${fmt(p.price * item.qty)}\n`;
    });
    text += `\nЖалпы: ${fmt(total)}\nАты: ${name}\nТелефон: ${phone}\nДарек: ${address}`;

    window.open(waLink(text), '_blank');
    clearCart();
    setSent(true);
  }

  if (sent) {
    return (
      <section className="section page center">
        <div className="tick">✓</div>
        <h2>Рахмат! Буйрутмаңыз WhatsApp'та ачылды.</h2>
        <p>Билдирүүнү жөнөтүңүз — биз сиз менен жакын арада байланышабыз.</p>
        <Link to="/catalog" className="btn gold">Каталогго кайтуу</Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="section page center">
        <h2>Корзина бош</h2>
        <Link to="/catalog" className="btn gold">Каталогго өтүү</Link>
      </section>
    );
  }

  return (
    <section className="section page">
      <Title>Корзина</Title>
      <div className="cart-layout">
        <div>
          {cart.map((item, index) => {
            const p = findProduct(item.id);
            return (
              <div className="line" key={index}>
                <div className="thumb"><ProductImage img={p.img} name="" /></div>
                <div>
                  <h4>{p.name}</h4>
                  <small>Өлчөм: {item.size} · {COLORS[item.color][0]}</small>
                  <div className="qty">
                    <button onClick={() => changeQty(index, -1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => changeQty(index, 1)}>+</button>
                  </div>
                </div>
                <div className="line-end">
                  <b>{fmt(p.price * item.qty)}</b>
                  <button className="del" onClick={() => removeFromCart(index)}>Өчүрүү</button>
                </div>
              </div>
            );
          })}
        </div>

        <form className="checkout" onSubmit={sendOrder}>
          <h3>Буйрутма берүү</h3>
          <label>Аты-жөнү<input value={name} onChange={e => setName(e.target.value)} /></label>
          <label>Телефон<input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+996 ..." /></label>
          <label>Дарек<input value={address} onChange={e => setAddress(e.target.value)} placeholder="Шаар, көчө, үй" /></label>
          {error && <p className="error">{error}</p>}
          <div className="total"><span>Жалпы:</span><b>{fmt(total)}</b></div>
          <button className="btn gold full">WhatsApp аркылуу буйрутма берүү</button>
        </form>
      </div>
    </section>
  );
}
