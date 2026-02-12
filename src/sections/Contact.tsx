// src/sections/Contact.tsx
import "../styles/contact.css";

function Contact() {
  return (
    <section id="contact">
      <div className="contact-divider"></div>

      <h2>Hablemos</h2>

      <p>
        ¿Tienes un proyecto entre manos o una idea que no sabes si puede
        funcionar?
      </p>
      <p>Escríbeme, estaré encantada de escucharte.</p>

      <div className="redes-sociales">
        <a
          href="mailto:covachosara@gmail.com"
          aria-label="Enviar email"
          className="social-link"
        >
          <span className="icon email"></span>
          Email
        </a>

        <a
          href="https://es.linkedin.com/in/saracovachosantiago"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="social-link"
        >
          <span className="icon linkedin"></span>
          Linkedin
        </a>

        <a
          href="https://github.com/covacho23"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="social-link"
        >
          <span className="icon github"></span>
          Github
        </a>
      </div>
    </section>
  );
}

export default Contact;
