import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <img
          src="/images/logo copy.png"
          alt="La Casa de Olga"
          className={styles.logoImg}
        />
        <div>
          <p className={styles.brand}>La Casa de Olga</p>
          <p className={styles.location}>MERLO · SAN LUIS · ARGENTINA</p>
        </div>
        <p className={styles.copy}>
          © {new Date().getFullYear()} · Alquiler temporario familiar · Todos
          los derechos reservados
        </p>
        <p style={{ color: "rgba(255, 255, 255, 0.3)" }}>
          <small>
            <a
              href="https://www.linkedin.com/in/segato-pablo-nicolas/"
              target="_blanck"
              style={{
                textDecoration: "none",
                color: "rgba(255, 255, 255, 0.3)",
              }}
            >
              Desarrollado por PNS-DEV💻
            </a>
          </small>
        </p>
      </div>
    </footer>
  );
}
