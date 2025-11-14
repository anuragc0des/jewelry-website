import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import logo from "../assets/logo.jpg";

export default function Header() {
  const { cart } = useContext(CartContext);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <header className="header">
      <div className="container" style={{display:'flex',alignItems:'center',gap:18}}>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <Link to="/" className="logo-link">
            <img src={logo} alt="logo" className="site-logo" />
          </Link>
          <div style={{fontFamily:"'Playfair Display', Georgia, serif", fontSize:20, fontWeight:700}}>
            Luminia Jewelry
          </div>
        </div>

        <nav style={{marginLeft:'auto', display:'flex',gap:18,alignItems:'center'}}>
          <Link to="/">Home</Link>
          <Link to="/products">Collections</Link>
          <Link to="/cart">Cart ({count})</Link>
        </nav>
      </div>
    </header>
  );
}
