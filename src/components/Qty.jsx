import { useStore } from '../context/store';

export default function Qty({ item }) {
  const { cart, addItem, decrease } = useStore();
  const qty = cart.find((i) => i.id === item.id)?.qty;
  if (!qty) return <button onClick={() => addItem(item)}>Add to Cart</button>;
  return (
    <div className="qty">
      <button aria-label="Decrease" onClick={() => decrease(item.id)}>−</button>
      <b>{qty}</b>
      <button aria-label="Increase" onClick={() => addItem(item)}>+</button>
    </div>
  );
}
