import { Link } from "react-router";


function Footer() {
  return (
    <footer className="footer">
      <h3>Maison Oak</h3>
      <p>Beautiful interiors, made simple.</p>
      <div className="footer-links">
        <Link to="/#home">Home</Link>
        <Link to="/#about">About</Link>
        <Link to="/#contact">Contact</Link>
        <Link to="/login">Log in</Link>
        <Link to="/signup">Sign up</Link>
        <Link to="/products">Shop</Link>
<Link to="/cart">Cart</Link>
      </div>
      <small>© {new Date().getFullYear()} Maison Oak. All rights reserved.</small>
    </footer>
  );
}

export default Footer;