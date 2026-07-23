import { useState, useEffect } from "react";

function GameContainer({ highScore, setScore, setHighScore, gameList }) {
  const [picked, setPicked] = useState([]);
  const [shuffled, setShuffled] = useState([]);

  function shuffleCards() {
    const shuffledArray = [...gameList].sort(() => Math.random() - 0.5);
    setShuffled(shuffledArray);
    console.log(shuffledArray);
  }

  useEffect(() => {
    shuffleCards();
  }, [gameList]);

  function handleClickedCard(name) {
    if (picked.includes(name)) {
      setScore(0);
      setPicked([]);
    } else {
      setPicked((prev) => [...prev, name]);
      setScore((prev) => {
        const newScore = prev + 1;
        if (newScore > highScore) setHighScore(newScore);
        return newScore;
      });
    }

    shuffleCards();
  }

  return (
    <div className="container">
      {shuffled.map((item) => {
        return (
          <div
            className="card"
            key={item.id}
            onClick={() => {
              handleClickedCard(item.name);
            }}
          >
            <img alt={item.name} src={item.image}></img>
            <p>{item.name}</p>
          </div>
        );
      })}
    </div>
  );
}

export default GameContainer;
