import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";
import { AMENITIES } from "../../constants/data";
import styles from "./LaCasa.module.css";

const PROPERTY_STATS = [
  { num: "2", label: "Dormitorios" },
  { num: "1", label: "Baño completo" },
  { num: "1", label: "Aseo" },
  { num: "180m²", label: "Superficie" },
  { num: "200m²", label: "Jardín" },
];

export function LaCasa() {
  return (
    <div id="lacasa" className={styles.section}>
      <Section>
        <div className={styles.inner}>
          <div className={styles.grid}>
            <div className={styles.text}>
              <SectionHeader
                label="La casa"
                title="Un hogar que te<br />abraza desde que llegás"
              />
              <p>
                La Casa de Olga es una propiedad familiar de ladrillo visto y
                techos de madera enclavada en el corazón de Merlo, a solo
                minutos del centro y rodeada de flora autóctona. Cada rincón fue
                pensado para que sientas que llegaste a casa.
              </p>
              <p>
                Contamos con piscina propia, parrilla cubierta, jardín amplio y
                todos los servicios para que solo tengas que descansar. Nuestra
                anfitriona Olga tiene más de 12 años de experiencia recibiendo
                familias y parejas de todo el país.
              </p>

              <div className={styles.stats}>
                {PROPERTY_STATS.map(({ num, label }) => (
                  <div key={label} className={styles.stat}>
                    <span className={styles.statNum}>{num}</span>
                    <span className={styles.statLabel}>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.amenitiesGrid}>
              {AMENITIES.slice(0, 8).map((a) => (
                <div key={a.label} className={styles.amenityItem}>
                  <span className={styles.amenityIcon}>{a.icon}</span>
                  <span className={styles.amenityLabel}>{a.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.pills}>
            {AMENITIES.slice(8).map((a) => (
              <div key={a.label} className={styles.pill}>
                <span>{a.icon}</span>
                <span>{a.label}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
