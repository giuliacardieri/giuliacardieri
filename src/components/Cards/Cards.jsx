import cards from "../../data/Cards.js";
import { Card } from "./Card.jsx";
import styles from "./Cards.module.css";

export function Cards() {
  return (
    <div class={styles.cards}>
      {cards.map((card) => (
        <Card card={card} />
      ))}
    </div>
  );
}
