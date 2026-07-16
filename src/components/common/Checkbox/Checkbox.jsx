import styles from "./Checkbox.module.css";

function Checkbox({ checked, onChange, label, name }) {
  return (
    <label className={styles.container}>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        name={name}
      />

      <span>{label}</span>
    </label>
  );
}

export default Checkbox;
