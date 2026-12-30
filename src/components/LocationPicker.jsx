import { useState } from 'react';
import { cities } from '../data/data';
import { useStore } from '../context/store';

export default function LocationPicker({ onDone }) {
  const { location, setLocation } = useStore();
  const [city, setCity] = useState(location?.city || '');
  const [area, setArea] = useState(location?.area || '');

  const submit = (e) => {
    e.preventDefault();
    setLocation({ city, area: area.trim() });
    onDone?.();
  };

  return (
    <form className="panel" onSubmit={submit}>
      <h2>📍 Choose your delivery location</h2>
      <select value={city} onChange={(e) => { setCity(e.target.value); setArea(''); }} required>
        <option value="">Select city</option>
        {Object.keys(cities).map((c) => <option key={c}>{c}</option>)}
      </select>
      <input list="areas" placeholder="Enter area or locality" value={area}
        onChange={(e) => setArea(e.target.value)} required />
      <datalist id="areas">{cities[city]?.map((a) => <option key={a} value={a} />)}</datalist>
      <button>Show restaurants</button>
    </form>
  );
}
