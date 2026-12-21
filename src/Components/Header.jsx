import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "../context/CartContext";

function Header({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { totalItems } = useCart();

  const close = () => setOpen(false);

  const handleLogout = () => {
    onLogout();
    close();
    navigate("/");
  };

  return (
    <header className="header">
      <Link to="/#home" className="logo" onClick={close}>Maison Oak</Link>

      <nav className={`nav ${open ? "nav-open" : ""}`}>
        <Link to="/#home" onClick={close}>Home</Link>
        <Link to="/products" onClick={close}>Shop</Link>
        <Link to="/#about" onClick={close}>About</Link>
        <Link to="/#contact" onClick={close}>Contact</Link>

        <Link to="/cart" className="cart-link" onClick={close}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" strokeWidth="2" strokeLinecap="round"
               strokeLinejoin="round">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
          </svg>
          <span>Cart</span>
          {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
        </Link>

        {user ? (
          <>
            <span className="user-name">Hi, {user.name.split(" ")[0]} 🌿</span>
            <button className="nav-btn outline" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-btn outline" onClick={close}>
              Log in
            </Link>
            <Link to="/signup" className="nav-btn filled" onClick={close}>
              Sign up
            </Link>
          </>
        )}
      </nav>

      <button className="burger" onClick={() => setOpen(!open)}>
        {open ? "✕" : "☰"}
      </button>
    </header>
  );
}

export default Header;