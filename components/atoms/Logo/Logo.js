import styles from "./Logo.module.css";

export default function Logo({ className = "" }) {
  return (
    <img
      src="/logo-unime.png"
      alt="UNIME"
      className={`${styles.logo} ${className}`}
    />
  );
}
