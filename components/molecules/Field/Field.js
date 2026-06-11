import Label from "@/components/atoms/Label/Label";
import styles from "./Field.module.css";

export default function Field({ id, label, optional = false, hint, children }) {
  return (
    <div className={styles.field}>
      <Label htmlFor={id} optional={optional}>
        {label}
      </Label>
      {children}
      {hint && <p className={styles.hint}>{hint}</p>}
    </div>
  );
}
