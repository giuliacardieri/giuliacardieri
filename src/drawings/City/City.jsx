import styles from "./City.module.css";

export function City() {
  return (
    <div class={styles.city}>
      <div class={styles.building}>
        <div class={styles.buildingLine1}></div>
        <div class={styles.buildingLine2}></div>
      </div>
      <div class={styles.building2}>
        <div class={styles.building2Line1}></div>
        <div class={styles.building2Line2}></div>
        <div class={styles.building2Line3}></div>
        <div class={styles.building2Line4}></div>
      </div>
      <div class={styles.building3}>
        <div class={styles.building3Line1}></div>
        <div class={styles.building3Line2}></div>
        <div class={styles.building3Line3}></div>
        <div class={styles.building3Line4}></div>
        <div class={styles.building3Line5}></div>
        <div class={styles.building3Line6}></div>
      </div>
    </div>
  );
}
