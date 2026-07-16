import styles from "./AuthInput.module.css";

function AuthInput({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  name,
  error,
}) {
  return (
    <div className={styles.inputGroup}>
      <label className={styles.label}>{label}</label>

      <input
        className={`${styles.input} ${error ? styles.errorInput : ""}`}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        name={name}
      />

      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}

export default AuthInput;
