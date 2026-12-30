import { createContext, useContext, useEffect, useState } from 'react';

const Store = createContext();
export const useStore = () => useContext(Store);

function useSaved(key, initial) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial; }
    catch { return initial; }
  });
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value]);
  return [value, setValue];
}

export function StoreProvider({ children }) {
  const [location, saveLocation] = useSaved('fh-location', null);
  const [cart, setCart] = useSaved('fh-cart', []);
  const [order, setOrder] = useSaved('fh-order', null);
  const [user, setUser] = useSaved('user', null);

  const setLocation = (next) => {
    if (next.city !== location?.city) setCart([]); // cart belongs to one city
    saveLocation(next);
  };

  const addItem = (item) => {
    const other = cart.length && cart[0].restaurantId !== item.restaurantId;
    if (other && !window.confirm(`Clear your cart and order from ${item.restaurant}?`)) return;
    setCart((old) => {
      const list = other ? [] : old;
      return list.some((i) => i.id === item.id)
        ? list.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i))
        : [...list, { ...item, qty: 1 }];
    });
  };
  const decrease = (id) =>
    setCart((old) => old.map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i)).filter((i) => i.qty > 0));
  const remove = (id) => setCart((old) => old.filter((i) => i.id !== id));

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = subtotal === 0 || subtotal >= 499 ? 0 : 40;
  const count = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <Store.Provider value={{ location, setLocation, cart, setCart, addItem, decrease, remove,
      subtotal, delivery, total: subtotal + delivery, count, order, setOrder, user, setUser }}>
      {children}
    </Store.Provider>
  );
}
