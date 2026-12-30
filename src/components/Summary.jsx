export default function Summary({ items, subtotal, delivery, total }) {
  return (
    <table>
      <thead><tr><th>Item</th><th>Price</th><th>Qty</th><th>Amount</th></tr></thead>
      <tbody>
        {items.map((i) => (
          <tr key={i.id}><td>{i.name}</td><td>₹{i.price}</td><td>{i.qty}</td><td>₹{i.price * i.qty}</td></tr>
        ))}
      </tbody>
      <tfoot>
        <tr><td colSpan="3">Subtotal</td><td>₹{subtotal}</td></tr>
        <tr><td colSpan="3">Delivery charge</td><td>₹{delivery}</td></tr>
        <tr><th colSpan="3">Total</th><th>₹{total}</th></tr>
      </tfoot>
    </table>
  );
}
