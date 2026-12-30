import { Navigate, useNavigate } from 'react-router-dom';
import { restaurants } from '../data/data';
import { useStore } from '../context/store';
import Summary from '../components/Summary';

export default function Checkout() {
  const { cart, setCart, subtotal, delivery, total, location, user, setOrder } = useStore();
  const navigate = useNavigate();

  if (!cart.length) return <Navigate to="/cart" replace />;
  if (!user) return <Navigate to="/login" state={{ from: '/checkout' }} replace />;

  const placeOrder = (e) => {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.target));
    const r = restaurants.find((x) => x.id === cart[0].restaurantId);
    setOrder({
      ...form, id: 'FH' + Date.now(), date: new Date().toLocaleString('en-IN'),
      items: cart, subtotal, delivery, total,
      restaurant: r.name, eta: r.time, city: location.city, area: location.area,
    });
    navigate('/order');
    setCart([]);
  };

  return (
    <form className="panel wide" onSubmit={placeOrder}>
      <h2>Checkout</h2>
      <p>📍 {location.area}, {location.city}</p>
      <input name="name" placeholder="Customer name" defaultValue={user.name} pattern=".*\S.*" required />
      <input name="mobile" type="tel" placeholder="10-digit mobile number" defaultValue={user.mobile}
        pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit mobile number" required />
      <textarea name="address" rows="3" placeholder="Door no., street and landmark" minLength="10" required />
      <select name="payment">
        <option>Cash on Delivery</option>
        <option>UPI (demo only)</option>
      </select>
      <Summary items={cart} subtotal={subtotal} delivery={delivery} total={total} />
      <button>Place Order</button>
    </form>
  );
}
