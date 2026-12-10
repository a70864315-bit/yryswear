import { Link } from 'react-router-dom';
import { CATS, PRODUCTS, SEASONS, imgUrl } from '../data/products';
import ProductCard from '../components/ProductCard';
import ProductImage from '../components/ProductImage';
import { Title, useTitle } from '../components/Extras';

export default function Home() {
  useTitle('');
  const newProducts = PRODUCTS.filter(p => p.isNew).slice(0, 4);
  const chapans = PRODUCTS.filter(p => p.cat === 'chapan').slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="hero-in">
          <h1>YrysWear — эркектер үчүн сапаттуу кийимдер</h1>
          <p>Спортко, намазга, ажылыкка, умрага жана күнүмдүк жашоого ылайыктуу кийимдер</p>
          <Link to="/catalog" className="btn gold">Коллекцияны көрүү</Link>
          <Link to="/catalog?disc=1" className="btn outline">Арзандатуулар</Link>
        </div>
      </section>

      <section className="section">
        <Title>Категориялар</Title>
        <div className="cat-grid">
          {Object.keys(CATS).map(key => (
            <Link key={key} to={`/catalog?cat=${key}`} className="cat-card">
              <ProductImage img={CATS[key].img} name="" />
              <h3>{CATS[key].name}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <Title>Жаңы товарлар</Title>
        <div className="products">
          {newProducts.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className="sale">
        <h2>Чоң арзандатуу!</h2>
        <p>Тандалган товарларга 30% чейин арзандатуу</p>
        <Link to="/catalog?disc=1" className="btn gold">Арзандатууларды көрүү</Link>
      </section>

      <section className="section">
        <Title>Чапандар</Title>
        <div className="products">
          {chapans.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className="section beige">
        <Title>Мезгилдик коллекциялар</Title>
        <div className="cat-grid">
          {Object.keys(SEASONS).map(key => (
            <Link key={key} to={`/catalog?season=${key}`} className="cat-card">
              <img className="pimg" src={imgUrl(SEASONS[key].img)} alt="" loading="lazy" decoding="async" />
              <h3>{SEASONS[key].name}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <Title>YrysWear жөнүндө</Title>
        <p className="about-text">
          YrysWear — эркектер үчүн сапаттуу, ыңгайлуу жана заманбап кийимдерди сунуштаган дүкөн.
          Биз спортко, намазга, ажылыкка, умрага, күнүмдүк жашоого жана улуттук стилге ылайыктуу кийимдерди сунуштайбыз.
        </p>
      </section>
    </>
  );
}
