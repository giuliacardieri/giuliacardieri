import styles from "./Cards.module.css";

export function Card({ card }) {
  const Drawing = card.drawing;

  return (
    <a href={card.link} target="_blank" class={styles.card}>
      <div class={styles.cardInner}>
        <div
          class={styles.cardDrawing}
          data-is-centered={card.drawingIsCentered}
        >
          <Drawing />
        </div>

        <h3>{card.title}</h3>
        <div>
          {card.description.map((paragraph) => (
            <p>{paragraph}</p>
          ))}
        </div>
      </div>
    </a>
  );
}
