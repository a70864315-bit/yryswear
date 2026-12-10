import { useSearchParams } from 'react-router-dom';
import { CATS, PRODUCTS, SEASONS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Title, useTitle } from '../components/Extras';

export default function Catalog() {
  useTitle('Каталог');
  const [params, setParams] = useSearchParams();

  const q = params.get('q') || '';
  const cat = params.get('cat') || '';
  const season = params.get('season') || '';
  const price = params.get('price') || '';
  const disc = params.get('disc') || '';
  const sort = params.get('sort') || '';

  function setFilter(key, value) {
    if (value) params.set(key, value);
    else params.delete(key);
    setParams(params);
  }

  let list = PRODUCTS.filter(p => {
    if (q && !p.name.toLowerCase().includes(q.toLowerCase())) return false;
    if (cat && p.cat !== cat) return false;
    if (season && !p.seasons.includes(season)) return false;
    if (price === 'cheap' && p.price > 2500) return false;
    if (price === 'middle' && (p.price <= 2500 || p.price > 5000)) return false;
    if (price === 'expensive' && p.price <= 5000) return false;
    if (disc && !p.old) return false;
    return true;
  });

  if (sort === 'asc') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'desc') list = [...list].sort((a, b) => b.price - a.price);

  return (
    <section className="section page">
      <Title>{cat ? CATS[cat].name : 'Каталог'}</Title>

      <div className="filters">
        <input placeholder="Издөө…" value={q} onChange={e => setFilter('q', e.target.value)} />

        <select value={cat} onChange={e => setFilter('cat', e.target.value)}>
          <option value="">Бардык категориялар</option>
          {Object.keys(CATS).map(key => (
            <option key={key} value={key}>{CATS[key].name}</option>
          ))}
        </select>

        <select value={season} onChange={e => setFilter('season', e.target.value)}>
          <option value="">Бардык мезгилдер</option>
          {Object.keys(SEASONS).map(key => (
            <option key={key} value={key}>{SEASONS[key].name}</option>
          ))}
        </select>

        <select value={price} onChange={e => setFilter('price', e.target.value)}>
          <option value="">Бардык баалар</option>
          <option value="cheap">2 500 сомго чейин</option>
          <option value="middle">2 500 — 5 000 сом</option>
          <option value="expensive">5 000 сомдон жогору</option>
        </select>

        <select value={disc} onChange={e => setFilter('disc', e.target.value)}>
          <option value="">Бардык товарлар</option>
          <option value="1">Арзандатуудагылар гана</option>
        </select>

        <select value={sort} onChange={e => setFilter('sort', e.target.value)}>
          <option value="">Иреттөө</option>
          <option value="asc">Арзанынан кымбатына</option>
          <option value="desc">Кымбатынан арзанына</option>
        </select>

        <button className="btn dark small" onClick={() => setParams({})}>Тазалоо</button>
      </div>

      <p className="found">Табылган товарлар: {list.length}</p>

      <div className="products">
        {list.map(p => <ProductCard key={p.id} p={p} />)}
      </div>
      {list.length === 0 && <p className="empty">Эч нерсе табылган жок.</p>}
    </section>
  );
}
