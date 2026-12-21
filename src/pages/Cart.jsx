import { Link } from "react-router";
import { useCart } from "../context/CartContext";

function Cart() {
  const cartData = useCart() || {};

  const cart = cartData.cart || [];
  const addToCart = cartData.addToCart;
  const decreaseQty = cartData.decreaseQty;
  const removeFromCart = cartData.removeFromCart;
  const clearCart = cartData.clearCart;
  const totalItems = cartData.totalItems || 0;
  const totalPrice = cartData.totalPrice || 0;

  if (cart.length === 0) {
    return (
      <section className="cart">
        <h1>Your cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/products" className="btn">Browse products</Link>
      </section>
    );
  }

  return (
    <section className="cart">
      <h1>
        Your cart ({totalItems} {totalItems === 1 ? "item" : "items"})
      </h1>

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.name} />

          <div className="cart-info">
            <h3>{item.name}</h3>
            <p>${item.price}</p>
          </div>

          <div className="qty">
            <button onClick={() => decreaseQty(item.id)}>−</button>
            <span>{item.qty}</span>
            <button onClick={() => addToCart(item)}>+</button>
          </div>

          <p className="line-total">${item.price * item.qty}</p>

          <button className="remove" onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <div className="cart-summary">
        <h2>Total: ${totalPrice}</h2>
        <button className="btn-outline" onClick={clearCart}>
          Clear cart
        </button>
      </div>
    </section>
  );
}

export default Cart;