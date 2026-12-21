import products from "../data/products";
import ProductCard from "../Components/ProductCard";

function Products() {
  return (
    <section className="shop">
      <div className="section-head">
        <p className="eyebrow">Shop</p>
        <h2>The collection</h2>
        <p className="section-text">
          Handpicked pieces for every room of your home.
        </p>
      </div>

      <div className="products-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

export default Products;