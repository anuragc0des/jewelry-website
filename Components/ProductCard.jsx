import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <article className="card fade-in product-card">
      <div className="image-wrap">
        <img src={product.image} alt={product.name || product.title} />
        <div className="badge">Signature</div>
        <div className="price-badge">₹{product.price}</div>
      </div>

      <div style={{paddingTop:8}}>
        <h3>{product.name || product.title}</h3>
        <p className="text-muted">{product.description}</p>
      </div>

      <div style={{display:'flex',gap:8,alignItems:'center',marginTop:12}}>
        <button className="btn" onClick={() => addToCart(product)}>Add to Bag</button>
        <Link className="btn secondary" to={`/products/${product.id}`}>View</Link>
      </div>
    </article>
  );
}
