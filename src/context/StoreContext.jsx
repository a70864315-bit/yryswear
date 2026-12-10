import { createContext, useContext, useEffect, useState } from 'react';
import { findProduct } from '../data/products';

const StoreContext = createContext();

function loadData(key) {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : [];
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(loadData('cart'));
  const [favs, setFavs] = useState(loadData('favs'));
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('favs', JSON.stringify(favs));
  }, [favs]);

  function toast(msg) {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2500);
  }

  function addToCart(id, size, color, qty = 1) {
    const found = cart.find(item => item.id === id && item.size === size && item.color === color);
    if (found) {
      setCart(cart.map(item => (item === found ? { ...item, qty: item.qty + qty } : item)));
    } else {
      setCart([...cart, { id, size, color, qty }]);
    }
    toast('Товар корзинага кошулду ✓');
  }

  function changeQty(index, change) {
    setCart(cart.map((item, i) => (i === index ? { ...item, qty: Math.max(1, item.qty + change) } : item)));
  }

  function removeFromCart(index) {
    setCart(cart.filter((item, i) => i !== index));
  }

  function clearCart() {
    setCart([]);
  }

  function toggleFav(id) {
    if (favs.includes(id)) {
      setFavs(favs.filter(f => f !== id));
      toast('Избранноедон алынды');
    } else {
      setFavs([...favs, id]);
      toast('Избранноего кошулду ♥');
    }
  }

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + findProduct(item.id).price * item.qty, 0);

  return (
    <StoreContext.Provider
      value={{ cart, favs, toastMsg, cartCount, total, addToCart, changeQty, removeFromCart, clearCart, toggleFav }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
