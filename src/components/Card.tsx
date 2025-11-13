import type { CardType } from "../types";
export const Card = ({
  card,
  handleClick,
}: {
  card: CardType;
  handleClick: (card: CardType) => void;
}) => {
  return (
    <div
      className={`card ${card.isFlipped ? "flipped" : ""}`}
      onClick={() => handleClick(card)}
    >
      <div className="card-front">?</div>
      <div className="card-back">{card.value}</div>
    </div>
  );
};
