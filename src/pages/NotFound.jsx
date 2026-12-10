import { Link } from 'react-router-dom';
import { useTitle } from '../components/Extras';

export default function NotFound() {
  useTitle('Барак табылган жок');
  return (
    <section className="section page center">
      <h2>404 — барак табылган жок</h2>
      <Link to="/catalog" className="btn gold">Каталогго өтүү</Link>
    </section>
  );
}
