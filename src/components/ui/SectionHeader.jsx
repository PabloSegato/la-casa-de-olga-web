import styles from "./SectionHeader.module.css";

export function SectionHeader({ label, title, light = false }) {
  return (
    <>
      <p className={styles.label}>{label}</p>
      <h2
        className={`${styles.title} ${light ? styles.titleLight : ""}`}
        dangerouslySetInnerHTML={{ __html: title }}
      />
      <div className={styles.divider} />
    </>
  );
}
