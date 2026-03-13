import styles from "./StarRating.module.css";

export function StarRating({ rating }) {
  return (
    <span className={styles.stars}>
      {"★".repeat(rating)}{"☆".repeat(5 - rating)}
    </span>
  );
}
