// src/sections/About.tsx
import "../styles/about.css";
import powerbuilderIcon from "../assets/powerbuilder.png";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGit,
  FaWordpress,
} from "react-icons/fa";

import {
  SiTypescript,
  SiTailwindcss,
  SiPython,
  SiPhp,
  SiOracle,
  SiMongodb,
  SiPostgresql,
  SiPostman,
  SiOdoo,
  SiNotion,
} from "react-icons/si";

function About() {
  return (
    <section id="about" className="about">
      <h2>Sobre mí</h2>

      <div className="about-layout">
        <div className="aboutme">
          <p>
            Soy desarrolladora <strong>full-stack</strong> y me encanta crear
            aplicaciones web que hagan la vida más fácil a los negocios.
            Construyo soluciones claras, mantenibles y fáciles de escalar.
          </p>

          <p>
            Busco proyectos donde aportar soluciones prácticas, bien
            estructuradas y pensadas para aportar valor real desde el primer
            momento.
          </p>

          <div className="languages-card">
            <h3>Idiomas</h3>

            <div className="language-group">
              <div className="language-header">
                <span>Catalán / Castellano</span>
                <span>Nativo</span>
              </div>
              <div className="language-bar">
                <div className="language-level level-100"></div>
              </div>
            </div>

            <div className="language-group">
              <div className="language-header">
                <span>Inglés</span>
                <span>Profesional</span>
              </div>
              <div className="language-bar">
                <div className="language-level level-70"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="tecnologias">
          <section className="technologies">
            <div className="tech-grid">
              <div className="grup_tecno">
                <h3>Frontend</h3>
                <ul>
                  <li>
                    <FaHtml5 className="tech-icon html" /> HTML
                  </li>
                  <li>
                    <FaCss3Alt className="tech-icon css" /> CSS3
                  </li>
                  <li>
                    <FaJs className="tech-icon js" /> Javascript
                  </li>
                  <li>
                    <SiTypescript className="tech-icon ts" /> TypeScript
                  </li>
                  <li>
                    <FaReact className="tech-icon react" /> React
                  </li>
                  <li>
                    <SiTailwindcss className="tech-icon tailwind" /> Tailwind
                    CSS
                  </li>
                </ul>
              </div>

              <div className="grup_tecno">
                <h3>Backend</h3>
                <ul>
                  <li>
                    <FaNodeJs className="tech-icon node" /> Node.js
                  </li>
                  <li>
                    <SiPython className="tech-icon python" /> Python
                  </li>
                  <li>
                    <SiPhp className="tech-icon php" /> PHP
                  </li>
                  <li>
                    <img
                      src={powerbuilderIcon}
                      alt="Powerbuilder"
                      className="tech-icon-img"
                    />
                    Powerbuilder
                  </li>
                </ul>
              </div>

              <div className="grup_tecno">
                <h3>Database</h3>
                <ul>
                  <li>
                    <SiOracle className="tech-icon oracle" /> Oracle
                  </li>
                  <li>
                    <SiMongodb className="tech-icon mongo" /> MongoDB
                  </li>
                  <li>
                    <SiPostgresql className="tech-icon postgres" /> PostgreSQL
                  </li>
                </ul>
              </div>

              <div className="grup_tecno">
                <h3>Tools</h3>
                <ul>
                  <li>
                    <FaGit className="tech-icon git" /> Git
                  </li>
                  <li>
                    <SiNotion className="tech-icon notion" /> Notion
                  </li>
                  <li>
                    <SiPostman className="tech-icon postman" /> Postman
                  </li>
                  <li>
                    <FaWordpress className="tech-icon wordpress" /> WordPress
                  </li>
                  <li>
                    <SiOdoo className="tech-icon odoo" /> Odoo
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}

export default About;
