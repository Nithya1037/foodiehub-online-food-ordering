import { useState } from 'react';
import { Link } from 'react-router-dom';
import { restaurants, categories, img } from '../data/data';
import { useStore } from '../context/store';
import LocationPicker from '../components/LocationPicker';
import DishCard from '../components/DishCard';
import Picture from '../components/Picture';

export default function Home() {
  const { location } = useStore();
  const [search, setSearch] = useState('');
  const [changing, setChanging] = useState(false);

  const q = search.trim().toLowerCase();
  const local = restaurants.filter((r) => r.city === location?.city);
  const typed = location?.area.toLowerCase();
  const inArea = (r) => r.area.toLowerCase() === typed;
  const shown = local
    .filter((r) => [r.name, r.cuisine, ...r.menu.map((m) => m.name + ' ' + m.category)]
      .join(' ').toLowerCase().includes(q))
    .sort((a, b) => inArea(b) - inArea(a));
  const popular = local.flatMap((r) => r.menu)
    .filter((m) => (q ? `${m.name} ${m.category} ${m.restaurant}`.toLowerCase().includes(q) : m.id % 100 === 0));

  return (
    <>
      <header className="hero" style={{ backgroundImage: `linear-gradient(90deg,#2b1408ee,#2b140866),url(${img('food', 7)})` }}>
        <h1>Good food, delivered hot to your door</h1>
        {location && (
          <>
            <button className="pill" onClick={() => setChanging(!changing)}>
              📍 {location.area}, {location.city} (change)
            </button>
            <input placeholder="Search for food or restaurants" value={search}
              onChange={(e) => setSearch(e.target.value)} />
          </>
        )}
      </header>

      {(!location || changing) && <LocationPicker onDone={() => setChanging(false)} />}

      {location && (
        <>
          <div className="offer">🎉 Free delivery on orders of ₹499 and above</div>

          <h2>What are you craving?</h2>
          <div className="cats">
            {categories.map(([name, tag]) => (
              <button key={name} className={search === name ? 'cat on' : 'cat'}
                onClick={() => setSearch(search === name ? '' : name)}>
                <Picture src={img(tag, 3)} alt="" />{name}
              </button>
            ))}
          </div>

          <h2>Recommended restaurants in {location.city}</h2>
          {!local.some(inArea) && (
            <p className="note">No restaurants are available in “{location.area}”. Showing others in {location.city}.</p>
          )}
          {shown.length === 0 && <p className="note">No restaurants match your search.</p>}
          <div className="grid">
            {shown.map((r) => (
              <Link to={`/menu/${r.id}`} key={r.id} className="card">
                <Picture src={r.image} alt={r.name} />
                <div className="body">
                  <h3>{r.name}</h3>
                  <p>⭐ {r.rating} &nbsp; 🕒 {r.time} min</p>
                  <p>{r.cuisine}</p>
                  <p>{r.address}</p>
                </div>
              </Link>
            ))}
          </div>

          <h2>Popular dishes</h2>
          <div className="grid">
            {popular.map((m) => <DishCard key={m.id} item={m} showHotel />)}
          </div>
          </>
      )}
    </>
  );
}
