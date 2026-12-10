import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CATS, discount, fmt } from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductImage from './ProductImage';

export default function ProductCard({ p }) {
  const { favs, toggleFav, addToCart } = useStore();
  const [size, setSize] = useState(p.sizes[0]);
  const liked = favs.includes(p.id);

  return (
    <article className="card">
      <Link to={`/product/${p.id}`} className="card-img">
        {p.old > 0 && <span className="badge-disc">-{discount(p)}%</span>}
        {p.isNew && !p.old && <span className="badge-new">Жаңы</span>}
        <ProductImage img={p.img} name={p.name} />
      </Link>

      <button className={liked ? 'heart active' : 'heart'} onClick={() => toggleFav(p.id)}>
        {liked ? '♥' : '♡'}
      </button>

      <div className="card-body">
        <span className="card-cat">{CATS[p.cat].name}</span>
        <h3><Link to={`/product/${p.id}`}>{p.name}</Link></h3>

        <div className="prices">
          <span className="new-price">{fmt(p.price)}</span>
          {p.old > 0 && <span className="old-price">{fmt(p.old)}</span>}
        </div>

        <div className="sizes">
          {p.sizes.map(s => (
            <button key={s} className={s === size ? 'size sel' : 'size'} onClick={() => setSize(s)}>
              {s}
            </button>
          ))}
        </div>

        <button className="btn dark small" onClick={() => addToCart(p.id, size, p.colors[0])}>
          Корзинага кошуу
        </button>
      </div>
    </article>
  );
}
