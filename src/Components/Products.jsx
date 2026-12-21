import products from "../data/products";
import { useCart } from "../context/CartContext";

function Products() {
  const { cart, addToCart } = useCart();

  return (
    <section className="products">
      <h1>Our Products</h1>
      <div className="product-grid">
        {products.map((product) => {
          const inCart = cart.find((item) => item.id === product.id);
          return (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p className="price">${product.price}</p>
              <button className="btn" onClick={() => addToCart(product)}>
                {inCart ? `Add another (${inCart.qty} in cart)` : "Add to cart"}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Products;