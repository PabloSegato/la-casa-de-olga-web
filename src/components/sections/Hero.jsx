import { useScrollTo } from "../../hooks/useScrollTo";
import styles from "./Hero.module.css";

const STATS = [
  { num: "12+", label: "años recibiendo huéspedes" },
  { num: "★ 5.0", label: "valoración promedio" },
  { num: "6", label: "personas capacidad" },
];

export function Hero() {
  const scrollTo = useScrollTo();

  return (
    <div id="home" className={styles.hero}>
      <div className={styles.overlay} />

      <div className={styles.content}>
        <div className={`${styles.badge} fade-up-1`}>
          3er Microclima del Mundo · Merlo, San Luis
        </div>

        <h1 className={`${styles.title} fade-up-2`}>
          Tu refugio entre<br />
          <span className={styles.titleAccent}>las sierras</span>
        </h1>

        <p className={`${styles.subtitle} fade-up-3`}>
          Una casa diseñada para el descanso verdadero, rodeada de naturaleza pura
          y el aire más limpio de la Argentina.
        </p>

        <div className={`${styles.ctas} fade-up-4`}>
          <button className={styles.btnPrimary} onClick={() => scrollTo("contacto")}>
            Consultar disponibilidad
          </button>
          <button className={styles.btnOutline} onClick={() => scrollTo("galeria")}>
            Ver la casa
          </button>
        </div>
      </div>

      <div className={styles.stats}>
        {STATS.map(({ num, label }) => (
          <div key={label} className={styles.stat}>
            <span className={styles.statNum}>{num}</span>
            <span className={styles.statLabel}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
