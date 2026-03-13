import { useRef } from "react";
import { useIntersection } from "../../hooks/useIntersection";
import styles from "./Section.module.css";

export function Section({ children, className = "" }) {
  const ref = useRef();
  const visible = useIntersection(ref);
  return (
    <div
      ref={ref}
      className={`${styles.section} ${visible ? styles.visible : ""} ${className}`}
    >
      {children}
    </div>
  );
}
