import { useState } from "react";
import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";
import { PHOTOS } from "../../constants/data";
import styles from "./Galeria.module.css";

export function Galeria() {
  const [active, setActive] = useState(0);

  return (
    <div id="galeria" className={styles.section}>
      <Section>
        <div className={styles.inner}>
          <SectionHeader
            label="Galería"
            title="Cada espacio,<br />una experiencia"
            light
          />

          <div className={styles.grid}>
            {PHOTOS.map((photo, i) => (
              <div
                key={photo.id}
                className={`${styles.thumb} ${active === i ? styles.thumbActive : ""}`}
                onClick={() => setActive(i)}
              >
                <img src={photo.src} alt={photo.label} loading="lazy" />
                <span className={styles.thumbLabel}>{photo.label}</span>
              </div>
            ))}
          </div>

          <div className={styles.preview}>
            <img
              src={PHOTOS[active].src}
              alt={PHOTOS[active].label}
              className={styles.previewImg}
            />
            <div className={styles.previewCaption}>
              <p className={styles.previewDesc}>{PHOTOS[active].desc}</p>
              <p className={styles.previewLabel}>{PHOTOS[active].label}</p>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
