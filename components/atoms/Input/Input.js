import styles from "./Input.module.css";

export default function Input({
  id,
  value,
  onChange,
  placeholder,
  maxLength,
  type = "text",
  inputMode,
  autoComplete = "off",
}) {
  return (
    <input
      id={id}
      className={styles.input}
      type={type}
      inputMode={inputMode}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      maxLength={maxLength}
      autoComplete={autoComplete}
    />
  );
}
