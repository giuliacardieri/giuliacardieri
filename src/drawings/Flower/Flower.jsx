import styles from "./Flower.module.css";

export function Flower() {
  return (
    <div class={styles.flower}>
      <div class={styles.circle}></div>
      <div class={styles.petal} style="--i: 0"></div>
      <div class={styles.petal} style="--i: 1"></div>
      <div class={styles.petal} style="--i: 2"></div>
      <div class={styles.petal} style="--i: 3"></div>
      <div class={styles.petal} style="--i: 4"></div>
      <div class={styles.petal} style="--i: 5"></div>
      <div class={styles.petal} style="--i: 6"></div>
      <div class={styles.petal} style="--i: 7"></div>
      <div class={styles.petal} style="--i: 8"></div>
      <div class={styles.innerPetal} style="--j: 0"></div>
      <div class={styles.innerPetal} style="--j: 1"></div>
      <div class={styles.innerPetal} style="--j: 2"></div>
      <div class={styles.innerPetal} style="--j: 3"></div>
      <div class={styles.innerPetal} style="--j: 4"></div>
      <div class={styles.innerPetal} style="--j: 5"></div>
      <div class={styles.innerPetal} style="--j: 6"></div>
      <div class={styles.innerPetal} style="--j: 7"></div>
      <div class={styles.innerPetal} style="--j: 8"></div>
    </div>
  );
}
