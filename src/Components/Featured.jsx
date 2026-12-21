import { Link } from "react-router";
import products from "../data/products";
import ProductCard from "./ProductCard";

function Featured() {
  return (
    <section className="featured" id="featured">
      <div className="section-head">
        <p className="eyebrow">Our Collection</p>
        <h2>Featured pieces</h2>
        <p className="section-text">
          A few favorites from our latest collection.
        </p>
      </div>

      <div className="products-grid">
        {products.slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <div className="center">
        <Link to="/shop" className="btn">View all products</Link>
      </div>
    </section>
  );
}

export default Featured;