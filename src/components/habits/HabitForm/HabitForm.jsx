import { useState } from "react";
import styles from "./HabitForm.module.css";

function HabitForm({ onAddHabit }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Health");
  const [color, setColor] = useState("#000080");
  const [icon, setIcon] = useState("🏃");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    onAddHabit({
      title,
      category,
      color,
      icon,
      description,
    });

    setTitle("");
    setCategory("Health");
    setColor("#000080");
    setIcon("🏃");
    setDescription("");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Habit name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <div className={styles.field}>
        <label>Icon</label>

        <div className={styles.iconPicker}>
          {["🏃", "📚", "💧", "🧘", "💻", "🎯"].map((emoji) => (
            <button
              key={emoji}
              type="button"
              className={
                icon === emoji ? styles.selectedIcon : styles.iconButton
              }
              onClick={() => setIcon(emoji)}
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Health</option>
        <option>Learning</option>
        <option>Fitness</option>
        <option>Work</option>
        <option>Personal</option>
      </select>

      {/* <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      /> */}
      <div className={styles.field}>
        <label>Color</label>

        <div className={styles.colorPicker}>
          {["#000080", "#F4C430", "#22C55E", "#EF4444", "#8B5CF6"].map(
            (item) => (
              <button
                key={item}
                type="button"
                className={styles.colorButton}
                style={{ background: item }}
                onClick={() => setColor(item)}
              />
            ),
          )}
        </div>
      </div>
      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit">Add Habit</button>
    </form>
  );
}

export default HabitForm;
