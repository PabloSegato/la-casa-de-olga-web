import { useState } from "react";
import { useScrolled } from "../../hooks/useScrolled";
import { useScrollTo } from "../../hooks/useScrollTo";
import { NAV_LINKS } from "../../constants/data";
import styles from "./Navbar.module.css";

export function Navbar() {
  const scrolled = useScrolled(60);
  const scrollTo = useScrollTo();
  const [menuOpen, setMenuOpen] = useState(false);

  const navClass = `${styles.nav} ${scrolled ? styles.navScrolled : ""}`;

  const handleNav = (id) => {
    setMenuOpen(false);
    scrollTo(id);
  };

  return (
    <>
      <nav className={navClass}>
        <div className={styles.logo} onClick={() => handleNav("home")}>
          <span className={styles.logoText}>
            La Casa de Olga
            <span className={styles.logoSubtext}>MERLO · SAN LUIS</span>
          </span>
        </div>

        <div className={styles.links}>
          {NAV_LINKS.map(({ label, id }) => (
            <button
              key={id}
              className={styles.link}
              onClick={() => handleNav(id)}
            >
              {label}
            </button>
          ))}
          <button className={styles.cta} onClick={() => handleNav("contacto")}>
            Reservar
          </button>
        </div>

        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(true)}
          aria-label="Abrir menú"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ""}`}>
        <button
          className={styles.mobileClose}
          onClick={() => setMenuOpen(false)}
        >
          ×
        </button>
        {NAV_LINKS.map(({ label, id }) => (
          <button
            key={id}
            className={styles.mobileLink}
            onClick={() => handleNav(id)}
          >
            {label}
          </button>
        ))}
        <button
          className={styles.mobileCta}
          onClick={() => handleNav("contacto")}
        >
          Reservar ahora
        </button>
      </div>
    </>
  );
}
