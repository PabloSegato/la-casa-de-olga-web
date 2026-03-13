import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";
import { StarRating } from "../ui/StarRating";
import { REVIEWS } from "../../constants/data";
import styles from "./Testimonios.module.css";

export function Testimonios() {
  return (
    <div className={styles.section}>
      <Section>
        <div className={styles.inner}>
          <SectionHeader
            label="Testimonios"
            title="Lo que dicen<br />quienes ya vinieron"
            light
          />
          <div className={styles.grid}>
            {REVIEWS.map((r) => (
              <div key={r.name} className={styles.card}>
                <StarRating rating={r.rating} />
                <p className={styles.text}>"{r.text}"</p>
                <div className={styles.footer}>
                  <span className={styles.name}>{r.name}</span>
                  <span className={styles.city}>{r.city}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
