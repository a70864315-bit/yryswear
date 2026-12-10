import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Header() {
  const { cartCount, favs } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [text, setText] = useState('');
  const navigate = useNavigate();

  function search(e) {
    e.preventDefault();
    navigate(`/catalog?q=${text}`);
    setText('');
    setSearchOpen(false);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <header className="header">
        <Link to="/" className="logo" onClick={closeMenu}><img src={import.meta.env.BASE_URL + 'logo-mark.svg'} alt="" />Yrys<span>Wear</span></Link>

        <nav className={menuOpen ? 'nav open' : 'nav'} onClick={closeMenu}>
          <Link to="/">Башкы бет</Link>
          <Link to="/catalog">Каталог</Link>
          <Link to="/catalog?cat=chapan">Чапандар</Link>
          <Link to="/catalog?cat=ethno">Этно кийимдер</Link>
          <Link to="/catalog?disc=1">Арзандатуулар</Link>
          <Link to="/contact">Байланыш</Link>
        </nav>

        <div className="icons">
          <button className="icon-btn" onClick={() => setSearchOpen(!searchOpen)}>⌕</button>
          <Link to="/favorites" className="icon-btn">
            ♡ {favs.length > 0 && <b className="count">{favs.length}</b>}
          </Link>
          <Link to="/cart" className="icon-btn">
            🛒 {cartCount > 0 && <b className="count">{cartCount}</b>}
          </Link>
          <button className="icon-btn burger" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {searchOpen && (
        <form className="search-bar" onSubmit={search}>
          <input
            autoFocus
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Товардын аталышын жазыңыз…"
          />
          <button className="btn gold small">Издөө</button>
        </form>
      )}
    </>
  );
}
