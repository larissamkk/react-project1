import { Link } from "react-router";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="eyebrow">Interior Design Studio & Shop</p>
        <h1>Make your home feel like you.</h1>
        <p className="hero-text">
          Handpicked furniture, warm textures and timeless decor for calm,
          beautiful spaces.
        </p>
        <Link to="/contact" className="btn">Book a Consultation</Link>
        <Link to="/products" className="btn">Shop the Collection</Link>
      </div>
    </section>
  );
}

export default Hero;