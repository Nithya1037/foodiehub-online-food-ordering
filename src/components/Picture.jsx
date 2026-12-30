// shows a plate icon box if an online image fails to load
const fallback = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><rect width='100%' height='100%' fill='%23ffe0b2'/><text x='300' y='230' font-size='90' text-anchor='middle'>🍽️</text></svg>";

export default function Picture({ src, alt }) {
  return <img src={src} alt={alt} loading="lazy"
    onError={(e) => { e.target.onerror = null; e.target.src = fallback; }} />;
}
