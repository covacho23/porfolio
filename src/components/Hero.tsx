// src/components/Hero.tsx
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import "../styles/hero.css";

export const Hero = () => {
  const obsesiones = ["deportes nuevos", "la montaña", "nuevos libros"];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % obsesiones.length);
    }, 5000); // 5 segundos

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Full-stack
        <br />
        Developer
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Desarrollo aplicaciones web y experimento con ideas nuevas.
        <br />
        Obsesionada con descubrir{" "}
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {obsesiones[index]}
        </motion.span>
        .
      </motion.p>

      <motion.a
        href="#projects"
        className="hero-btn"
        whileHover={{ scale: 1.05 }}
      >
        Ver proyectos →
      </motion.a>

      {/* BLOQUE NUEVO: BOTONES DE REDES SOCIALES */}
      <motion.div
        className="hero-socials"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <a
          href="https://github.com/covacho23"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="social-link"
        >
          <span className="icon github"></span>
          GitHub
        </a>

        <a
          href="https://es.linkedin.com/in/saracovachosantiago"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="social-link"
        >
          <span className="icon linkedin"></span>
          LinkedIn
        </a>

        <a
          href="mailto:covachosara@gmail.com"
          aria-label="Email"
          className="social-link"
        >
          <span className="icon email"></span>
          Email
        </a>
      </motion.div>
    </section>
  );
};
