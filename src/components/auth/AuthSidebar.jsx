import styles from "./AuthSidebar.module.css";

function AuthSidebar() {
  return (
    <section className={styles.sidebar}>
      <span className={styles.logo}>BELLOW</span>

      <h1>
        Write.
        <br />
        Reflect.
        <br />
        Grow.
      </h1>

      <p>
        A calm and secure personal space for your thoughts, goals, memories and
        daily reflections.
      </p>

      <blockquote>"Your thoughts deserve a voice."</blockquote>
    </section>
  );
}

export default AuthSidebar;
