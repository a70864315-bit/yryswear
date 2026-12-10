import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section page center">
      <h2>404 — барак табылган жок</h2>
      <Link to="/catalog" className="btn gold">Каталогго өтүү</Link>
    </section>
  );
}
