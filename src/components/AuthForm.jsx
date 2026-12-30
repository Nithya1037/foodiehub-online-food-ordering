import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../context/store';

export default function AuthForm({ signup }) {
  const { setUser } = useStore();
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { state } = useLocation();

  const submit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    let found = users.find((u) => u.email === data.email);
    if (signup) {
      if (found) return setError('This email is already registered. Please log in.');
      // demo only: real apps never store passwords in the browser
      localStorage.setItem('users', JSON.stringify([...users, data]));
      found = data;
    } else if (found?.password !== data.password) {
      return setError('Wrong email or password.');
    }
    setUser({ name: found.name, email: found.email, mobile: found.mobile });
    navigate(state?.from || '/');
  };

  return (
    <form key={signup ? 's' : 'l'} className="panel" onSubmit={submit}>
      <h2>{signup ? 'Create your account' : 'Welcome back'}</h2>
      {signup && <input name="name" placeholder="Name" pattern=".*\S.*" required />}
      <input name="email" type="email" placeholder="Email" required />
      {signup && <input name="mobile" type="tel" placeholder="10-digit mobile number" pattern="[6-9][0-9]{9}" required />}
      <input name="password" type="password" placeholder="Password (6+ characters)" minLength="6" required />
      {error && <p className="error">{error}</p>}
      <button>{signup ? 'Sign Up' : 'Log In'}</button>
      <Link to={signup ? '/login' : '/signup'} state={state} onClick={() => setError('')}>
        {signup ? 'Already registered? Log in' : 'New here? Sign up'}
      </Link>
    </form>
  );
}
