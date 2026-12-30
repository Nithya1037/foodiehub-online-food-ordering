import { Link, NavLink } from 'react-router-dom';
import { useStore } from '../context/store';

export default function Navbar() {
  const { count, user, setUser, order } = useStore();
  return (
    <nav>
      <Link to="/" className="logo">🍽️ FoodieHub</Link>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/cart">My Cart <span className="badge">{count}</span></NavLink>
      {order && <NavLink to="/order">My Order</NavLink>}
      {user ? (
        <button className="plain" onClick={() => setUser(null)}>Log out ({user.name})</button>
      ) : (
        <>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/signup">Sign Up</NavLink>
        </>
      )}
    </nav>
  );
}
