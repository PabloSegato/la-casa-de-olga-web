import { useState } from "react";
import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";
import { FAQS } from "../../constants/data";
import styles from "./FAQ.module.css";

export function FAQ() {
  const [open, setOpen] = useState(null);
  const toggle = (i) => setOpen(open === i ? null : i);

  return (
    <div className={styles.section}>
      <Section>
        <div className={styles.inner}>
          <SectionHeader
            label="Preguntas frecuentes"
            title="Todo lo que<br />necesitás saber"
          />
          {FAQS.map((faq, i) => (
            <div key={i} className={styles.item}>
              <button className={styles.trigger} onClick={() => toggle(i)}>
                <span className={styles.question}>{faq.q}</span>
                <span className={`${styles.icon} ${open === i ? styles.iconOpen : ""}`}>+</span>
              </button>
              {open === i && (
                <p className={styles.answer}>{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
