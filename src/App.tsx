import { useEffect, useState } from "react";
import { Card } from "./components/Card";
import GameHeader from "./components/GameHeader";
import type { CardType } from "./types";

const cardValues = [
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
];
function App() {
  const [cards, setCards] = useState<CardType[]>([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [flippedCards, setFlippedCards] = useState<CardType[]>([]);
  const initializeGame = () => {
    const shuffleArray = (array: string[]) => {
      const shuffled = [...array];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    };

    const shuffledCards = shuffleArray(cardValues);

    const finalCards = shuffledCards.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false,
    }));

    setCards(finalCards);
  };

  const handleClick = (card: CardType) => {
    if (card.isFlipped || card.isMatched) return;
    if (flippedCards.length === 2) return;
    setCards((prev) => {
      return prev.map((cardItem) => {
        return card.id === cardItem.id
          ? { ...cardItem, isFlipped: true }
          : cardItem;
      });
    });

    if (flippedCards.length < 2) {
      setFlippedCards((prev) => [...prev, card]);
    }
    setMoves((prev) => prev + 1);
  };

  const checkMatching = () => {
    if (flippedCards.length === 2) {
      if (flippedCards[0].value === flippedCards[1].value) {
        setCards((prev) => {
          return prev.map((cardItem) => {
            return flippedCards.some((card) => card.id === cardItem.id)
              ? { ...cardItem, isFlipped: true }
              : cardItem;
          });
        });
        setFlippedCards([]);
        setScore((prev) => prev + 2);
      } else {
        setTimeout(() => {
          setCards((prev) => {
            return prev.map((cardItem) => {
              return flippedCards.some((card) => card.id === cardItem.id)
                ? { ...cardItem, isFlipped: false }
                : cardItem;
            });
          });
          setFlippedCards([]);
        }, 400);
        setScore((prev) => Math.max(0, prev - 2));
      }
    }
  };

  const [hasWon, setHasWon] = useState(false);
  const [showDialog, setShowDialog] = useState(false);

  const checkWin = () => {
    if (hasWon || cards.length === 0) return;
    if (cards.every((card) => card.isFlipped)) {
      setHasWon(true);
      setShowDialog(true);
    }
  };

  const resetGame = () => {
    initializeGame();
    setHasWon(false);
    setShowDialog(false);
    setFlippedCards([]);
    setMoves(0);
    setScore(0);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  useEffect(() => {
    checkMatching();
  }, [flippedCards]);

  useEffect(() => {
    checkWin();
  }, [cards]);

  return (
    <div className="relative">
      <div className="app">
        <GameHeader moves={moves} score={score} />
        <div className="cards-grid">
          {cards.map((card, i) => (
            <Card card={card} key={i} handleClick={handleClick}></Card>
          ))}
        </div>
      </div>
      {hasWon && showDialog && (
        <div className={hasWon ? `center active` : `center`}>
          <div className="center-2">
            Congrats you won !
            <div className="btn-container">
              <button className="btn" onClick={resetGame}>
                Play again
              </button>
              <button
                className="exit"
                onClick={() => {
                  setShowDialog(false);
                  setHasWon(false);
                }}
              >
                Exit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
