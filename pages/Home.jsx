import { products } from "../data/products";
import ProductCard from "../Components/ProductCard";

export default function Home() {
  return (
    <div className="container">
      <section className="hero" style={{display:'grid',gridTemplateColumns:'1fr 420px',gap:24,alignItems:'center',marginBottom:28}}>
        <div>
          <h1 style={{fontSize:34, margin:0}}>Discover Timeless Elegance</h1>
          <p className="text-muted" style={{maxWidth:520}}>Handcrafted jewelry inspired by classic forms and modern silhouettes. Each piece tells a story — find yours.</p>
          <div style={{marginTop:18}}>
            <a href="/products" className="btn">Shop Collections</a>
            <a href="/products" className="btn secondary" style={{marginLeft:12}}>Browse All</a>
          </div>
        </div>

        <div>
          <img src="https://source.unsplash.com/800x800/?jewelry,ring" alt="Hero" className="hero" />
        </div>
      </section>

      <h2 style={{marginTop:18}}>Featured Products</h2>
      <div className="grid">
        {products.slice(0, 8).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
