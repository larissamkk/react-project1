import { useState } from "react";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <a href="#home" className="logo">Maison Oak</a>

      <nav className={`nav ${open ? "nav-open" : ""}`}>
        <a href="#home" onClick={() => setOpen(false)}>Home</a>
        <a href="#about" onClick={() => setOpen(false)}>About</a>
        <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
      </nav>

      <button className="burger" onClick={() => setOpen(!open)}>
        {open ? "✕" : "☰"}
      </button>
    </header>
  );
}

export default Header;