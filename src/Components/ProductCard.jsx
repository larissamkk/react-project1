import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1200);
    return () => clearTimeout(timer);
  }, [added]);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
  };

  return (
    <div className="product">
      <img src={product.image} alt={product.name} />
      <div className="product-info">
        <h3>{product.name}</h3>
        <div className="product-bottom">
          <span className="price">${product.price}</span>
          <button className="add-btn" onClick={handleAdd}>
            {added ? "Added ✓" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;