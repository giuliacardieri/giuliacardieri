import styles from "./Section.module.css";

export function Section({ title, isPink, children }) {
  return (
    <section class={styles.section} data-is-pink={isPink}>
      <main class={styles.sectionContent}>
        <h2 class={styles.sectionH2}>{title}</h2>
        {children}
      </main>
    </section>
  );
}
