import { useState } from "react";
import "../styles/navbar.css";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLinkClick = (id: string) => {
    setIsOpen(false);

    const target = document.querySelector(id);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  };

  return (
    <nav className="navbar">
      <span className="logo">Sara Covacho</span>

      {/* Botón hamburguesa */}
      <button
        className="hamburger"
        onClick={toggleMenu}
        aria-label="Abrir menú"
      >
        ☰
      </button>

      {/* Links */}
      <div className={`nav-links ${isOpen ? "active" : ""}`}>
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("#about");
          }}
        >
          Sobre mi
        </a>

        <a
          href="#projects"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("#projects");
          }}
        >
          Proyectos
        </a>

        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("#contact");
          }}
        >
          Contacto
        </a>
      </div>
    </nav>
  );
};
