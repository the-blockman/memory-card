import { useState, useEffect } from "react";

function ScoreDisplay({ score }) {
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score]);

  return (
    <>
      <p>Score: {score}</p>
      <p>HighScore: {highScore}</p>
    </>
  );
}

export default ScoreDisplay;
