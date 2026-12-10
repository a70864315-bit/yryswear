import { Link } from 'react-router-dom';
import { findProduct } from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { Title, useTitle } from '../components/Extras';

export default function Favorites() {
  useTitle('Избранное');
  const { favs } = useStore();
  const list = favs.map(id => findProduct(id));

  if (list.length === 0) {
    return (
      <section className="section page center">
        <h2>Избранноедо товар жок</h2>
        <p>Товардагы ♡ белгисин басып, бул жерге сактап коюңуз.</p>
        <Link to="/catalog" className="btn gold">Каталогго өтүү</Link>
      </section>
    );
  }

  return (
    <section className="section page">
      <Title>Избранное</Title>
      <div className="products">
        {list.map(p => <ProductCard key={p.id} p={p} />)}
      </div>
    </section>
  );
}
