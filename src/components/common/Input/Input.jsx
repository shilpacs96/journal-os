import styles from "./Input.module.css";

function Input({ label, type = "text", placeholder, value, onChange, name }) {
  return (
    <div className={styles.inputGroup}>
      <label className={styles.label}>{label}</label>

      <input
        className={styles.input}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        name={name}
      />
    </div>
  );
}

export default Input;
