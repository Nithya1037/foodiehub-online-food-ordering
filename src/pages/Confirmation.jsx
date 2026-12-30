import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useStore } from '../context/store';
import Summary from '../components/Summary';

export default function Confirmation() {
  const { order } = useStore();
  const [show, setShow] = useState(true);
  if (!order) return <Navigate to="/" replace />;

  const details = [
    ['Order ID', order.id], ['Date and time', order.date], ['Customer', order.name],
    ['Mobile', order.mobile], ['Restaurant', order.restaurant],
    ['Delivery address', `${order.address}, ${order.area}`], ['City', order.city],
    ['Payment method', order.payment], ['Estimated delivery', `${order.eta} minutes from order time`],
  ];

  return (
    <div className="panel wide">
      <div className="tick">✓</div>
      <h2>Your Order Has Been Placed Successfully!</h2>
      <button onClick={() => setShow(!show)}>{show ? 'Hide' : 'View'} order details</button>
      {show && (
        <>
          {details.map(([k, v]) => <p key={k}><b>{k}:</b> {v}</p>)}
          <Summary {...order} />
        </>
      )}
      <Link className="btn" to="/">Back to Home</Link>
    </div>
  );
}
