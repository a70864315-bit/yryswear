import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CATS, COLORS, PRODUCTS, discount, findProduct, fmt } from '../data/products';
import { waLink } from '../data/shop';
import { useStore } from '../context/StoreContext';
import ProductImage from '../components/ProductImage';
import ProductCard from '../components/ProductCard';
import { Title, useTitle } from '../components/Extras';
import NotFound from './NotFound';

export default function Product() {
  const { id } = useParams();
  const p = findProduct(id);
  useTitle(p ? p.name : 'Барак табылган жок');
  if (!p) return <NotFound />;
  return <ProductInfo key={p.id} p={p} />;
}

function ProductInfo({ p }) {
  const { addToCart } = useStore();
  const [size, setSize] = useState(p.sizes[0]);
  const [color, setColor] = useState(p.colors[0]);
  const [qty, setQty] = useState(1);

  const similar = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);

  const message = `Саламатсызбы! Буйрутма бергим келет: ${p.name}, өлчөм: ${size}, түс: ${COLORS[color][0]}, саны: ${qty}`;

  return (
    <section className="section page">
      <p className="crumbs">
        <Link to="/">Башкы бет</Link> / <Link to={`/catalog?cat=${p.cat}`}>{CATS[p.cat].name}</Link> / {p.name}
      </p>

      <div className="product">
        <div className="p-media">
          <ProductImage img={p.img} name={p.name} />
        </div>

        <div className="p-info">
          <span className="card-cat">{CATS[p.cat].name}</span>
          <h1>{p.name}</h1>
          <div className="prices">
            <span className="new-price">{fmt(p.price)}</span>
            {p.old > 0 && <span className="old-price">{fmt(p.old)}</span>}
            {p.old > 0 && <span className="save">-{discount(p)}%</span>}
          </div>
          <p>{p.desc}</p>

          <b>Өлчөм: {size}</b>
          <div className="sizes">
            {p.sizes.map(s => (
              <button key={s} className={s === size ? 'size sel' : 'size'} onClick={() => setSize(s)}>{s}</button>
            ))}
          </div>

          <b>Түс: {COLORS[color][0]}</b>
          <div className="colors">
            {p.colors.map(c => (
              <button
                key={c}
                className={c === color ? 'color sel' : 'color'}
                style={{ background: COLORS[c][1] }}
                onClick={() => setColor(c)}
              />
            ))}
          </div>

          <b>Саны:</b>
          <div className="qty">
            <button onClick={() => qty > 1 && setQty(qty - 1)}>−</button>
            <span>{qty}</span>
            <button onClick={() => setQty(qty + 1)}>+</button>
          </div>

          <button className="btn dark" onClick={() => addToCart(p.id, size, color, qty)}>Корзинага кошуу</button>
          <a className="btn wa" href={waLink(message)} target="_blank" rel="noreferrer">WhatsApp аркылуу буйрутма берүү</a>
        </div>
      </div>

      {similar.length > 0 && (
        <div className="block">
          <Title>Окшош товарлар</Title>
          <div className="products">
            {similar.map(x => <ProductCard key={x.id} p={x} />)}
          </div>
        </div>
      )}
    </section>
  );
}
