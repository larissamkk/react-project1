function Footer() {
  return (
    <footer className="footer">
      <h3>Maison Oak</h3>
      <p>Beautiful interiors, made simple.</p>
      <div className="footer-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>
      <small>© {new Date().getFullYear()} Maison Oak. All rights reserved.</small>
    </footer>
  );
}

export default Footer;