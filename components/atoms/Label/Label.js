import styles from "./Label.module.css";

export default function Label({ htmlFor, children, optional = false }) {
  return (
    <label className={styles.label} htmlFor={htmlFor}>
      {children}
      {optional && <span className={styles.optional}>opcional</span>}
    </label>
  );
}
