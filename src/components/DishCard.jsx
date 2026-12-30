import Picture from './Picture';
import Qty from './Qty';

export default function DishCard({ item, showHotel }) {
  return (
    <div className="card">
      <Picture src={item.image} alt={item.name} />
      <div className="body">
        <h3><span className={item.veg ? 'dot veg' : 'dot'} title={item.veg ? 'Veg' : 'Non-Veg'} />{item.name}</h3>
        <p>{showHotel ? item.restaurant : item.desc}</p>
        <p><b>₹{item.price}</b> &nbsp; ⭐ {item.rating}</p>
        <Qty item={item} />
      </div>
    </div>
  );
}
