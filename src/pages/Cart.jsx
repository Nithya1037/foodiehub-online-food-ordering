import { Link } from 'react-router-dom';
import { useStore } from '../context/store';
import Picture from '../components/Picture';
import Qty from '../components/Qty';
import Summary from '../components/Summary';

export default function Cart() {
  const { cart, remove, subtotal, delivery, total, location } = useStore();
  if (!cart.length) return <div className="panel"><h2>Your cart is empty</h2><Link className="btn" to="/">Browse restaurants</Link></div>;

  return (
    <div className="panel wide">
      <h2>My Cart</h2>
      <p><b>{cart[0].restaurant}</b><br />Delivering to {location.area}, {location.city}</p>
      {cart.map((i) => (
        <div className="row" key={i.id}>
          <Picture src={i.image} alt={i.name} />
          <span>{i.name}</span>
          <Qty item={i} />
          <button className="plain" onClick={() => remove(i.id)}>Remove</button>
        </div>
      ))}
      <Summary items={cart} subtotal={subtotal} delivery={delivery} total={total} />
      <Link className="btn" to="/checkout">Proceed to checkout</Link>
    </div>
  );
}
