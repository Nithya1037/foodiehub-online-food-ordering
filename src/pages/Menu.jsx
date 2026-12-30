import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { restaurants } from '../data/data';
import { useStore } from '../context/store';
import DishCard from '../components/DishCard';

export default function Menu() {
  const { id } = useParams();
  const { location, count, subtotal } = useStore();
  const [search, setSearch] = useState('');
  const [type, setType] = useState('All');
  const [category, setCategory] = useState('All');

  const r = restaurants.find((x) => x.id === Number(id));
  if (!r || r.city !== location?.city) return <Navigate to="/" replace />;

  const items = r.menu.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase()) &&
    (type === 'All' || m.veg === (type === 'Veg')) &&
    (category === 'All' || m.category === category));

  return (
    <>
      <h1>{r.name}</h1>
      <p>⭐ {r.rating} &nbsp; 🕒 {r.time} min &nbsp; 📍 {r.address}</p>
      <div className="filters">
        <input placeholder="Search this menu" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Veg or Non-Veg">
          <option>All</option><option>Veg</option><option>Non-Veg</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
          {['All', ...new Set(r.menu.map((m) => m.category))].map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div className="grid">{items.map((m) => <DishCard key={m.id} item={m} />)}</div>
      {items.length === 0 && <p className="note">No dishes match these filters.</p>}
      {count > 0 && <Link className="btn float" to="/cart">View cart: {count} items, ₹{subtotal}</Link>}
    </>
  );
}
