import { useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { waLink } from '../data/shop';

export function Toast() {
  const { toastMsg } = useStore();
  return <div className={toastMsg ? 'toast show' : 'toast'}>{toastMsg}</div>;
}

export function WhatsAppButton() {
  return (
    <a className="wa-fab" href={waLink('Саламатсызбы! Суроом бар.')} target="_blank" rel="noreferrer">
      💬
    </a>
  );
}

export function Title({ children }) {
  return <h2 className="title">{children}</h2>;
}

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? title + ' — YrysWear' : 'YrysWear — эркектер үчүн сапаттуу кийимдер';
  }, [title]);
}
