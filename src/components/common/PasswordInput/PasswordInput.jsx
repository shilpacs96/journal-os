import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import styles from "./PasswordInput.module.css";

function PasswordInput({ label, placeholder, value, onChange, name, error }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={styles.inputGroup}>
      <label className={styles.label}>{label}</label>

      <div className={styles.wrapper}>
        <input
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          name={name}
          className={`${styles.input} ${error ? styles.errorInput : ""}`}
        />

        <button
          type="button"
          className={styles.eye}
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}

export default PasswordInput;
